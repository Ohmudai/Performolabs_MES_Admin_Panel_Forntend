
import { Injectable, signal, inject } from '@angular/core';
import { Component, Input, Output, EventEmitter, forwardRef, output, ChangeDetectorRef } from '@angular/core';
import { FormsModule, NgModel, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'pl-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  standalone: true,
  imports: [NgSelectModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectBoxComponent),
      multi: true,
    },
  ],
})
export class SelectBoxComponent implements ControlValueAccessor {

  private http = inject(HttpClient);

  @Input() options: any = [];
  @Input() optionsUrl: string = '';
  @Input() bindLabel: string = 'label';
  @Input() bindValue: string = 'value';
  @Input() name: string = 'value';
  @Input() title: string = '';
  @Input() required: string = 'false';
  @Input() default_select: string = 'false';
  @Input() show_title: any = true;
  @Input() readonly: any = false;
  @Input() multiple: any = false;
  @Output() change: EventEmitter<any> = new EventEmitter<any>();  // Emit change event to parent
  @Output() RowChange: EventEmitter<any> = new EventEmitter<any>();  // Emit change event to parent



  loading: boolean = false;


  @Output() valueChange: EventEmitter<any> = new EventEmitter<any>();

  selectedValue: any = null;  // Holds the selected value
  private _pendingValue: any = null;


  // The function that will be triggered when the model changes
  onChange = (value: any) => {

  };
  onTouched = () => { };

  // Write value function (to update the view)
  writeValue(value: any): void {
    // this.selectedValue = value;

    if (this.options.length === 0) {
      // Store the value until options are ready
      this._pendingValue = value;
    } else {
      this.setValue(value);
    }
  }

  setValue(val: any) {
    const match = this.options.find((o: any) => o.value === val);
    this.selectedValue = match ? match.value : null;
  }


  // Register the onChange function
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  // Register the onTouched function
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  // Handle selection change
  onSelectionChange(event: any): void {
    const selectedValue = event?.value ?? null;
    this.onChange(selectedValue);
    if (event) {
      this.change.emit(event);
    }
    this.onTouched();
  }

  // Handle ngModelChange from template
  onModelChange(event: any): void {
    this.selectedValue = event;
    this.onChange(event);
    this.change.emit(event);
    this.onTouched();
  }

  onClear() {
    this.change.emit(null);
  }


  constructor(private cdRef: ChangeDetectorRef) {
  }


  ngOnChanges() {
    if (this.optionsUrl) {
      this.loadOptions();
    }
  }

  loadOptions() {
    this.loading = true;

    this.http.post(this.optionsUrl, {}).subscribe((response: any) => {
      this.options = response.result;
      this.loading = false;

      this.setDefaultValue();

      if (this._pendingValue !== null) {
        this.setValue(this._pendingValue);
        this._pendingValue = null;
      }
    })
  }

  setDefaultValue() {
    if (this.default_select === 'true') {
      let selectedValue = this.options[0].value;
      this.writeValue(selectedValue);
    }
  }
}
