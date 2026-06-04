import { Component, Input, Output, EventEmitter, forwardRef, ChangeDetectorRef } from '@angular/core';
import {
  NG_VALUE_ACCESSOR,
  NG_VALIDATORS,
  ControlValueAccessor,
  Validator,
  AbstractControl,
  ValidationErrors,
  FormsModule
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'pl-number',
  templateUrl: './number.component.html',
  styleUrls: ['./number.component.scss'],
  standalone: true,
  imports: [FormsModule, CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NumberboxComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => NumberboxComponent),
      multi: true
    }
  ]
})
export class NumberboxComponent implements ControlValueAccessor, Validator {

  constructor(private cd : ChangeDetectorRef)
  {

  }

  @Input() title = '';
  @Input() placeholder = '';
  @Input() name = '';
  @Input() id = '';
  @Input() min: number = 0;
  @Input() max: number = Number.MAX_SAFE_INTEGER;
  @Input() decimal: number = 0;
  @Input() required = false;
  @Input() readonly: boolean | string = false;
  @Input() show_title: boolean | string = true;

  @Output() valueChanged = new EventEmitter<number | null>();
  @Output() blur = new EventEmitter<void>();

  value: number | null = null;

  // ControlValueAccessor handlers
  private onChange: (value: number | null) => void = () => {};
  private onTouched: () => void = () => {};

  // -----------------------------
  // WRITE VALUE (from form)
  // -----------------------------
  writeValue(value: any): void {
    if (value === null || value === undefined || value === '') {
      this.value = null;
    } else {
      this.value = Number(value);
    }
    this.cd.detectChanges();
  }

  registerOnChange(fn: (value: number | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  // -----------------------------
  // INPUT CHANGE (typing)
  // -----------------------------
  onInputChange(val: string): void {
    if (val === '') {
      this.value = null;
      this.onChange(null);
      this.valueChanged.emit(null);
      return;
    }

    const num = Number(val);

    if (!isNaN(num)) {
      this.value = num;
      this.onChange(num);
      this.valueChanged.emit(num);
    }
  }

  // -----------------------------
  // BLUR (format display)
  // -----------------------------
  onBlur(): void {
    if (this.value === null || isNaN(this.value)) {
      this.value = this.required ? 0 : null;
    } else {
      // format ONLY for display
      this.value = +this.value.toFixed(this.decimal);
    }

    this.onChange(this.value);
    this.onTouched();
    this.blur.emit();
  }

  // -----------------------------
  // VALIDATION
  // -----------------------------
  validate(control: AbstractControl): ValidationErrors | null {
    const value = control.value;

    if (this.isReadonly) return null;

    if (this.required && (value === null || value === undefined || value === '')) {
      return { required: true };
    }

    if (value !== null && value < this.min) {
      return {
        min: { min: this.min, actual: value }
      };
    }

    if (value !== null && this.max !== 0 && value > this.max) {
      return {
        max: { max: this.max, actual: value }
      };
    }

    return null;
  }

  // -----------------------------
  // HELPERS
  // -----------------------------
  get isReadonly(): boolean {
    return this.readonly === true || this.readonly === 'true';
  }
}