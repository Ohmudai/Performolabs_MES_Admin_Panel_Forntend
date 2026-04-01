import { NgIf, CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import {
  NG_VALUE_ACCESSOR,
  NG_VALIDATORS,
  FormsModule,
  ControlValueAccessor,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'pl-date',
  templateUrl: './date.component.html',
  styleUrls: ['./date.component.scss'],
  standalone: true,
  imports: [FormsModule, NgIf, CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DateboxComponent),
      multi: true,
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => DateboxComponent),
      multi: true,
    }
  ],
})
export class DateboxComponent implements ControlValueAccessor {

  @Input() title: string = '';
  @Input() required: any = false;
  @Input() show_title: boolean = true;
  @Input() name: string = '';
  @Input() id: string = '';
  @Input() min: string = '';
  @Input() max: string = '';
  @Input() readonly: any = false;

  @Output() valueChanged = new EventEmitter<any>();

  value: any = '';

  onChange = (_: any) => {};
  onTouched = () => {};

  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.readonly = isDisabled;
  }

  validate(control: AbstractControl): ValidationErrors | null {
    if (this.required && !this.value) {
      return { required: true };
    }
    return null;
  }

  onInputChange(event: any) {
    const val = event?.target ? event.target.value : event;
    this.value = val;
    this.onChange(this.value);
    this.onTouched();
    this.valueChanged.emit(this.value);
  }

  get isReadonly(): boolean {
    return this.readonly === true || this.readonly === 'true';
  }
}