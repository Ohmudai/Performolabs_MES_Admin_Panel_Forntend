import { NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'pl-file',
  templateUrl: './file.component.html',
  styleUrls: ['./file.component.scss'],
  standalone: true,
  imports: [FormsModule, NgIf],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FileboxComponent),
      multi: true,
    },
  ],
})
export class FileboxComponent {
  @Input() title: string = '';
  @Input() required: string = 'false';
  @Input() show_title: any = true;
  @Input() name: string = '';
  @Input() id: string = '';

  @Output() filesSelected = new EventEmitter<FileList>();



  error_class: string = "block w-full border border-red-500 focus:shadow-sm dark:focus:shadow-white/10 rounded-md text-sm focus:z-10 focus:outline-0 focus:border-gray-200 dark:focus:border-white/10 dark:border-white/10 dark:text-white/70 file:border-0 file:bg-gray-100 ltr:file:mr-4 rtl:file:ml-4 file:py-2 file:px-4 dark:file:bg-black/20 dark:file:text-white/70";
  success_class: string = "block w-full border border-green-500 focus:shadow-sm dark:focus:shadow-white/10 rounded-md text-sm focus:z-10 focus:outline-0 focus:border-gray-200 dark:focus:border-white/10 dark:border-white/10 dark:text-white/70 file:border-0 file:bg-gray-100 ltr:file:mr-4 rtl:file:ml-4 file:py-2 file:px-4 dark:file:bg-black/20 dark:file:text-white/70";


  fileList: FileList | null = null;

  isDragging = false;

  private onChange = (_: any) => { };
  private onTouched = () => { };

  writeValue(value: FileList | null): void {
    if (value instanceof FileList) {
      this.fileList = value;
    } else {
      this.fileList = null;
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  onFileChange(event: any): void {
    this.fileList = event.target.files;
    this.onChange(this.fileList);
    this.onTouched();
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;
    if (event.dataTransfer?.files.length) {
      this.fileList = event.dataTransfer.files;
      this.onChange(this.fileList);
      this.onTouched();
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;
  }

  reset(): void {
    this.fileList = null;
    this.onChange(null);
  }

}
