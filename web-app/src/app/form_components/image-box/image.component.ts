import { NgIf } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, Output, ViewChild, forwardRef } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';

import { ImageCroppedEvent, ImageCropperComponent } from 'ngx-image-cropper';
import { ImageTransform } from 'ngx-image-cropper';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'pl-image',
  templateUrl: './image.component.html',
  styleUrls: ['./image.component.css'],
  standalone: true,
  imports: [ImageCropperComponent, NgIf, MatIconModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ImageBoxComponent),
      multi: true,
    },
  ],
})
export class ImageBoxComponent {
  @Input() aspectRatio = 1 / 1;
  @Input() resizeToWidth = 1 / 1;
  @Input() cropperMinWidth = 200;
  @Input() cropperMinHeight = 200;
  @Input() resizeToHeight = 200;
  @Input() maintainAspectRatio = true;
  @Input() roundCropper = true;
  @Output() imageCropped = new EventEmitter<string>();
  @Output() imageLoaded = new EventEmitter<void>();
  @Input() name: string = '';
  @Input() id: string = '';
  @Input() title: string = '';
  @Input() show_title: boolean = true || 'true';
  @Input() required: string = 'false';

  transform: ImageTransform = {
    scale: 1
  };

  imageChangedEvent: any = '';

  @ViewChild('fileInput') fileInputRef!: ElementRef<HTMLInputElement>;


  private onChange: (_: any) => void = () => { };
  private onTouched: () => void = () => { };

  croppedImage: string | undefined = undefined;

  writeValue(value: string): void {
    this.croppedImage = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }


  zoomIn(): void {
    const scale = this.transform?.scale ?? 1;
    this.transform = {
      ...this.transform,
      scale: scale + 0.1
    };
  }

  zoomOut(): void {
    const currentScale = this.transform?.scale ?? 1;
    const newScale = Math.max(0.1, currentScale - 0.1); // Prevent going below 0.1

    this.transform = {
      ...this.transform,
      scale: newScale
    };
  }

  setDisabledState?(isDisabled: boolean): void {
    // Add logic if you want to support disabling the input
  }


  onFileChange(event: any): void {
    this.imageChangedEvent = event;
    this.onTouched();
  }

  onImageCropped(event: ImageCroppedEvent): void {
    if (event.base64) {
      this.imageCropped.emit(event.base64);
      this.onChange(event.base64);
      this.croppedImage = event.base64;
    } else if (event.blob) {
      const reader = new FileReader();
      reader.onload = () => {
        this.onChange(reader.result as string);
        this.croppedImage = reader.result as string;
        this.imageCropped.emit(reader.result as string);
      };
      reader.readAsDataURL(event.blob);
    } else {
      console.warn('No base64 or blob data found in cropped event.');
    }
    this.resetFileInput();
  }

  onImageLoaded(): void {
    this.imageLoaded.emit();
  }

  resetFileInput() {
    if (this.fileInputRef) {
      this.fileInputRef.nativeElement.value = '';
    }
  }

  error_class: string = "block w-full border border-red-500 focus:shadow-sm dark:focus:shadow-white/10 rounded-md text-sm focus:z-10 focus:outline-0 focus:border-gray-200 dark:focus:border-white/10 dark:border-white/10 dark:text-white/70 file:border-0 file:bg-gray-100 ltr:file:mr-4 rtl:file:ml-4 file:py-2 file:px-4 dark:file:bg-black/20 dark:file:text-white/70";
  success_class: string = "block w-full border border-green-500 focus:shadow-sm dark:focus:shadow-white/10 rounded-md text-sm focus:z-10 focus:outline-0 focus:border-gray-200 dark:focus:border-white/10 dark:border-white/10 dark:text-white/70 file:border-0 file:bg-gray-100 ltr:file:mr-4 rtl:file:ml-4 file:py-2 file:px-4 dark:file:bg-black/20 dark:file:text-white/70";
}
