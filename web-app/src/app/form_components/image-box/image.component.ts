import {
  Component, ElementRef, EventEmitter, Input,
  Output, ViewChild, forwardRef, ChangeDetectorRef, AfterViewChecked
} from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'pl-image',
  templateUrl: './image.component.html',
  styleUrls: ['./image.component.scss'],
  standalone: true,
  imports: [NgIf, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ImageBoxComponent),
      multi: true,
    },
  ],
})
export class ImageBoxComponent implements AfterViewChecked {

  @Input() aspectRatio = 1;
  @Input() resizeToWidth = 300;
  @Input() resizeToHeight = 300;
  @Input() cropperMinWidth = 50;
  @Input() cropperMinHeight = 50;
  @Input() maintainAspectRatio = true;
  @Input() roundCropper = false;
  @Input() name = '';
  @Input() id = '';
  @Input() title = '';
  @Input() show_title = true;
  @Input() required = 'false';

  @Output() imageCropped = new EventEmitter<string>();
  @Output() imageLoaded = new EventEmitter<void>();

  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('fileInput') fileInputRef!: ElementRef<HTMLInputElement>;

  croppedImage: string | undefined = undefined;
  srcImage: string | undefined = undefined;

  cropShape = 'free';

  isDragging = false;
  isResizing = false;
  isDrawing = false;       // ← free draw flag
  resizeHandle = '';

  crop = { x: 0, y: 0, w: 150, h: 150 };

  private startMouse = { x: 0, y: 0 };
  private startCrop = { x: 0, y: 0, w: 0, h: 0 };
  private img = new Image();
  private scale = 1;
  private imgOffset = { x: 0, y: 0 };
  private canvasReady = false;   // ← AfterViewChecked flag

  private onChange: (_: any) => void = () => { };
  private onTouched: () => void = () => { };

  writeValue(value: string) { this.croppedImage = value; }
  registerOnChange(fn: any) { this.onChange = fn; }
  registerOnTouched(fn: any) { this.onTouched = fn; }
  setDisabledState(_: boolean) { }

  constructor(private cd: ChangeDetectorRef) { }

  // ── AfterViewChecked: init canvas once it appears in DOM ──────────
  ngAfterViewChecked() {
    if (this.srcImage && this.canvasRef?.nativeElement && !this.canvasReady) {
      this.canvasReady = true;
      this.initCanvas();
    }
  }

  // // ── file selected ─────────────────────────────────────────────────
  onFileChange(event: any) {
    const file = event.target.files?.[0];
    this.cd.detectChanges()
    if (!file) return;

    // ── allowed formats ───────────────────────────────────────────
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif', 'image/bmp'];
    const allowedExts = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp'];
    const ext = '.' + file.name.split('.').pop()?.toLowerCase();

    if (!allowedTypes.includes(file.type) || !allowedExts.includes(ext)) {
      alert('Invalid file type. Only JPG, PNG, WEBP, GIF, BMP are allowed.');
      this.resetFileInput();
      return;
    }

    const maxSize = 5 * 1024 * 1024;   // 5MB
    if (file.size > maxSize) {
      alert('File too large. Maximum size is 5MB.');
      this.resetFileInput();
      return;

    }

    // ── rest stays exactly the same ───────────────────────────────
    this.onTouched();
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.canvasReady = false;
      this.srcImage = e.target.result;
      this.croppedImage = undefined;
      this.img.onload = () => {
        this.imageLoaded.emit();
        this.cd.detectChanges();
      };
      this.img.src = this.srcImage!;
    };
    reader.readAsDataURL(file);
  }
  private initCanvas() {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;

    // Fixed width
    canvas.width = 250;

    // Calculate height from image ratio
    canvas.height =
      (this.img.naturalHeight / this.img.naturalWidth) * canvas.width;

    this.scale = canvas.width / this.img.naturalWidth;

    this.imgOffset = { x: 0, y: 0 };

    const imgWidth = this.img.naturalWidth * this.scale;
    const imgHeight = this.img.naturalHeight * this.scale;

    // Crop inside image area
    const cropWidth = imgWidth * 0.8;
    const cropHeight = this.maintainAspectRatio
      ? cropWidth / this.aspectRatio
      : imgHeight * 0.8;

    this.crop = {
      x: (canvas.width - cropWidth) / 2,
      y: (canvas.height - cropHeight) / 2,
      w: cropWidth,
      h: cropHeight
    };

    this.draw();
  }

  // ── crop shape ────────────────────────────────────────────────────
  setCropShape(shape: 'rect' | 'circle' | 'free') {
    this.cropShape = shape;
    if (shape === 'circle') {
      this.roundCropper = true;
      this.maintainAspectRatio = true;
    } else {
      this.roundCropper = false;
    }
    if (this.srcImage) this.draw();
  }

  // ── draw ──────────────────────────────────────────────────────────
  draw() {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(this.img, 0, 0, canvas.width, canvas.height);

    // dark overlay
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // clear crop area with correct shape
    ctx.save();
    ctx.beginPath();
    if (this.cropShape === 'circle') {
      ctx.ellipse(
        this.crop.x + this.crop.w / 2,
        this.crop.y + this.crop.h / 2,
        Math.abs(this.crop.w / 2),
        Math.abs(this.crop.h / 2),
        0, 0, Math.PI * 2
      );
    } else {
      ctx.rect(this.crop.x, this.crop.y, this.crop.w, this.crop.h);
    }
    ctx.clip();
    ctx.drawImage(
      this.img,
      this.crop.x / this.scale, this.crop.y / this.scale,
      this.crop.w / this.scale, this.crop.h / this.scale,
      this.crop.x, this.crop.y, this.crop.w, this.crop.h
    );
    ctx.restore();

    // border
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 3]);
    ctx.beginPath();
    if (this.cropShape === 'circle') {
      ctx.ellipse(
        this.crop.x + this.crop.w / 2,
        this.crop.y + this.crop.h / 2,
        Math.abs(this.crop.w / 2),
        Math.abs(this.crop.h / 2),
        0, 0, Math.PI * 2
      );
    } else {
      ctx.rect(this.crop.x, this.crop.y, this.crop.w, this.crop.h);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // handles (not during free draw)
    if (this.cropShape !== 'free' || !this.isDrawing) {
      this.drawHandles(ctx);
    }


    this.cd.detectChanges();
  }

  private drawHandles(ctx: CanvasRenderingContext2D) {
    const { x, y, w, h } = this.crop;
    const handles = [
      { hx: x, hy: y },
      { hx: x + w, hy: y },
      { hx: x, hy: y + h },
      { hx: x + w, hy: y + h },
      { hx: x + w / 2, hy: y },
      { hx: x + w / 2, hy: y + h },
      { hx: x, hy: y + h / 2 },
      { hx: x + w, hy: y + h / 2 },
    ];
    handles.forEach(({ hx, hy }) => {
      ctx.beginPath();
      ctx.arc(hx, hy, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.strokeStyle = '#0d6efd';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  }

  // ── mouse / touch ─────────────────────────────────────────────────
  onMouseDown(e: MouseEvent) { this.startInteraction(e.offsetX, e.offsetY); }
  onMouseMove(e: MouseEvent) { this.moveInteraction(e.offsetX, e.offsetY); }
  onMouseUp() { this.endInteraction(); }

  onTouchStart(e: TouchEvent) {
    const r = (e.target as HTMLElement).getBoundingClientRect();
    const t = e.touches[0];
    this.startInteraction(t.clientX - r.left, t.clientY - r.top);
  }
  onTouchMove(e: TouchEvent) {
    e.preventDefault();
    const r = (e.target as HTMLElement).getBoundingClientRect();
    const t = e.touches[0];
    this.moveInteraction(t.clientX - r.left, t.clientY - r.top);
  }
  onTouchEnd() { this.endInteraction(); }

  private startInteraction(mx: number, my: number) {
    this.startMouse = { x: mx, y: my };
    this.startCrop = { ...this.crop };

    if (this.cropShape === 'free') {
      // ── free: start drawing new box from scratch ──────────────
      this.isDrawing = true;
      this.crop = { x: mx, y: my, w: 0, h: 0 };
      return;
    }

    this.resizeHandle = this.getHandle(mx, my);
    this.isResizing = !!this.resizeHandle;
    this.isDragging = !this.isResizing && this.insideCrop(mx, my);
  }

  private moveInteraction(mx: number, my: number) {
    const dx = mx - this.startMouse.x;
    const dy = my - this.startMouse.y;
    const canvas = this.canvasRef.nativeElement;

    // ── free draw: update w/h live ────────────────────────────────
    if (this.isDrawing) {
      this.crop.w = mx - this.crop.x;
      this.crop.h = my - this.crop.y;
      this.draw();
      return;
    }

    // ── drag ──────────────────────────────────────────────────────
    if (this.isDragging) {
      this.crop.x = Math.max(0, Math.min(canvas.width - this.crop.w, this.startCrop.x + dx));
      this.crop.y = Math.max(0, Math.min(canvas.height - this.crop.h, this.startCrop.y + dy));
      this.draw();
      return;
    }

    // ── resize ────────────────────────────────────────────────────
    if (this.isResizing) {
      let { x, y, w, h } = this.startCrop;
      const minW = this.cropperMinWidth;
      const minH = this.cropperMinHeight;

      if (this.resizeHandle.includes('right')) w = Math.max(minW, w + dx);
      if (this.resizeHandle.includes('bottom')) h = Math.max(minH, h + dy);
      if (this.resizeHandle.includes('left')) {
        const nw = Math.max(minW, w - dx); x += w - nw; w = nw;
      }
      if (this.resizeHandle.includes('top')) {
        const nh = Math.max(minH, h - dy); y += h - nh; h = nh;
      }

      if (this.maintainAspectRatio) h = w / this.aspectRatio;

      w = Math.min(w, canvas.width - x);
      h = Math.min(h, canvas.height - y);
      this.crop = { x, y, w, h };
      this.draw();
    }
  }

  private endInteraction() {
    if (this.isDrawing) {
      // normalize negative w/h (drawn right-to-left or bottom-to-top)
      if (this.crop.w < 0) { this.crop.x += this.crop.w; this.crop.w = Math.abs(this.crop.w); }
      if (this.crop.h < 0) { this.crop.y += this.crop.h; this.crop.h = Math.abs(this.crop.h); }
      this.isDrawing = false;
      this.draw();
      return;
    }
    this.isDragging = this.isResizing = false;
  }

  private getHandle(mx: number, my: number): string {
    const { x, y, w, h } = this.crop;
    const r = 10;
    const corners: Record<string, [number, number]> = {
      'top-left': [x, y],
      'top-right': [x + w, y],
      'bottom-left': [x, y + h],
      'bottom-right': [x + w, y + h],
      'top-mid': [x + w / 2, y],
      'bottom-mid': [x + w / 2, y + h],
      'left-mid': [x, y + h / 2],
      'right-mid': [x + w, y + h / 2],
    };
    for (const [name, [cx, cy]] of Object.entries(corners)) {
      if (Math.abs(mx - cx) < r && Math.abs(my - cy) < r) return name;
    }
    return '';
  }

  private insideCrop(mx: number, my: number): boolean {
    if (this.cropShape === 'circle') {
      const cx = this.crop.x + this.crop.w / 2;
      const cy = this.crop.y + this.crop.h / 2;
      return (Math.pow(mx - cx, 2) / Math.pow(this.crop.w / 2, 2)) +
        (Math.pow(my - cy, 2) / Math.pow(this.crop.h / 2, 2)) <= 1;
    }
    return mx > this.crop.x && mx < this.crop.x + this.crop.w &&
      my > this.crop.y && my < this.crop.y + this.crop.h;
  }

  // ── zoom ──────────────────────────────────────────────────────────
  zoomIn() { this.scale = Math.min(this.scale + 0.1, 3); this.draw(); }
  zoomOut() { this.scale = Math.max(this.scale - 0.1, 0.1); this.draw(); }
  resetZoom() { this.scale = 1; this.initCanvas(); }

  // ── crop & emit ───────────────────────────────────────────────────
  cropAndEmit() {
    const out = document.createElement('canvas');
    out.width = this.resizeToWidth;
    out.height = this.maintainAspectRatio
      ? this.resizeToWidth / this.aspectRatio
      : this.resizeToHeight;

    const ctx = out.getContext('2d')!;

    if (this.cropShape === 'circle') {
      ctx.beginPath();
      ctx.ellipse(out.width / 2, out.height / 2, out.width / 2, out.height / 2, 0, 0, Math.PI * 2);
      ctx.clip();
    }

    ctx.drawImage(
      this.img,
      this.crop.x / this.scale, this.crop.y / this.scale,
      this.crop.w / this.scale, this.crop.h / this.scale,
      0, 0, out.width, out.height
    );

    const base64 = out.toDataURL('image/png');
    this.croppedImage = base64;
    this.srcImage = undefined;
    this.onChange(base64);
    this.imageCropped.emit(base64);
    this.resetFileInput();
  }

  // ── reset ─────────────────────────────────────────────────────────
  resetCrop() {
    this.srcImage = undefined;
    this.croppedImage = undefined;
    this.scale = 1;
    this.canvasReady = false;
    this.onChange(undefined);
    this.resetFileInput();
  }

  resetFileInput() {
    if (this.fileInputRef) this.fileInputRef.nativeElement.value = '';
  }

  error_class = 'block w-full border border-red-500 rounded-md text-sm file:border-0 file:bg-gray-100 file:py-2 file:px-4';
  success_class = 'block w-full border border-gray-300 rounded-md text-sm file:border-0 file:bg-gray-100 file:py-2 file:px-4';
}