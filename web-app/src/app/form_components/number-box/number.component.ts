import { NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import {
  NG_VALUE_ACCESSOR,
  NG_VALIDATORS,
  FormsModule,
  ControlValueAccessor,
  Validator,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, NgZone, AfterViewInit } from '@angular/core';

@Component({
  selector: 'pl-number',
  templateUrl: './number.component.html',
  styleUrls: ['./number.component.scss'],
  standalone: true,
  imports: [FormsModule, NgIf, CommonModule],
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
  @Input() title = '';
  @Input() placeholder = '';
  @Input() name = '';
  @Input() id: string = '';
  @Input() min: number | string = 0;
  @Input() max: number = 99999999999999999;
  @Input() decimal: number = 0;
  @Input() required: any = false;
  @Input() readonly: any = false;
  @Input() show_title: boolean | string = true;

  @Output() valueChanged = new EventEmitter<number>();
  @Output() blur = new EventEmitter<void>();

  value: any = null;

  onChange = (_: any) => {};
  onTouched = () => {};

  constructor(
    private cd: ChangeDetectorRef,
    private zone: NgZone
  ) {}
  // writeValue(value: any): void {
  //   this.zone.run(() => {
  //     if (value === null || value === undefined || value === '') {
  //       this.value = 0;
  //       this.onChange(0);
  //     } else {
  //       this.value = Number(value).toFixed(this.decimal);
  //     }

  //     // Mark for check safely
  //     this.cd.markForCheck();
  //   });
  // }
  writeValue(value: any): void {
    if (value === null || value === undefined || value === '') {
      this.value = 0; // No detectChanges here
      this.onChange(0);
    } else {
      this.value = Number(value).toFixed(this.decimal);
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  onInputChange(event: any) {
    const val = event;

    if (val === '') {
      this.value = null;
      this.onChange(null);
    } else {
      this.value = Number(parseFloat(val).toFixed(this.decimal));
      this.onChange(this.value);
    }

    this.valueChanged.emit(Number(this.value));
  }

  OnBlur(e: any) {
    if (this.value === null || this.value === undefined || this.value === '' || Number.isNaN(this.value)) {
      this.value = Number((0).toFixed(this.decimal));
    } else {
      this.value = Number(this.value).toFixed(this.decimal);
    }

    this.onChange(this.value);
    this.onTouched();
    this.blur.emit();
  }

  validate(control: AbstractControl): ValidationErrors | null {
    const value = control.value;

    if (this.readonly !== true && this.readonly !== 'true' && this.required && (value === null || value === undefined || value === '')) {
      return { required: true };
    }

    if (this.readonly !== true && this.readonly !== 'true' && this.min !== undefined && value !== null && value < this.min) {
      return {
        min: {
          min: this.min,
          actual: value
        }
      };
    }

    if (
      this.readonly !== true &&
      this.readonly !== 'true' &&
      this.max !== undefined &&
      value !== null &&
      this.max != 0 &&
      value > this.max
    ) {
      return {
        max: {
          max: this.max,
          actual: value
        }
      };
    }

    return null;
  }

  ngOnInit() {}

  get isReadonly(): boolean {
    return this.readonly === true || this.readonly === 'true';
  }
}
