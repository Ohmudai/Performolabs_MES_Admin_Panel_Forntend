import { Injectable, signal, inject, OnInit } from '@angular/core';
import { Component, Input, Output, EventEmitter, forwardRef, output, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule, NgModel, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { HttpService } from '../../theme/shared/service/http.service';
import { consumerPollProducersForChange } from 'node_modules/@angular/core/types/_formatter-chunk';

@Component({
  selector: 'pl-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgSelectModule, FormsModule, CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectBoxComponent),
      multi: true
    }
  ]
})
export class SelectBoxComponent implements ControlValueAccessor, OnInit {
  private http = inject(HttpClient);

  @Input() options: any = [];
  @Input() optionsUrl: string = '';
  @Input() bindLabel: string = 'label';
  @Input() bindValue: string = 'value';
  @Input() name: string = '';
  @Input() id: string = '';
  @Input() title: string = '';
  @Input() required: string = 'false';
  @Input() default_select: string = 'false';
  @Input() show_title: any = true;
  @Input() readonly: any = false;
  @Input() searchable: any = true;
  @Output() change: EventEmitter<any> = new EventEmitter<any>(); // Emit change event to parent
  @Output() RowChange: EventEmitter<any> = new EventEmitter<any>(); // Emit change event to parent

  loading: boolean = false;

  @Output() valueChange: EventEmitter<any> = new EventEmitter<any>();

  selectedValue: string | null = null;
  private _pendingValue: any = null;

  // The function that will be triggered when the model changes
  onChange = (value: any) => { };
  onTouched = () => { };

  // Write value function (to update the view)
  writeValue(value: any): void {
    // this.selectedValue = value;

    if (this.options.length === 0) {
      // Store the value until options are ready
      this._pendingValue = String(value);
      this.cdRef.detectChanges();
    } else {
      this.setValue(value);
    }
  }

  ngAfterViewInit() {
    this.cdRef.detectChanges();
  }

  setValue(val: any) {
    if (typeof val === 'boolean') {

      this.selectedValue = val ? '1' : '0';

    } else if (
      val === null ||
      val === undefined ||
      String(val).trim().toLowerCase() === '' ||
      String(val).trim().toLowerCase() === 'null' ||
      String(val).trim().toLowerCase() === 'undefined'
    ) {

      this.selectedValue = null;

    } else {

      this.selectedValue = String(val);

    }


    this.cdRef.detectChanges();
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
    if (event) {
      this.change.emit(event);
    }
    this.onTouched();
  }

  // Handle ngModelChange from template
  onModelChange(event: any): void {
    this.selectedValue = event !== undefined && event !== null ? String(event) : null;

    this.onChange(this.selectedValue);
    this.change.emit(this.selectedValue);
    this.onTouched();
    this.cdRef.markForCheck();
  }

  onClear() {
    this.change.emit(null);
  }

  ngOnInit(): void {
  }

  constructor(
    private cdRef: ChangeDetectorRef,
    private HttpService: HttpService
  ) { }

  ngOnChanges() {
    if (this.optionsUrl) {
      this.loadOptions();
    }
    else {
      this.options = this.options.map((item: any) => ({
        ...item,
        [this.bindValue]:
          item[this.bindValue] !== undefined &&
            item[this.bindValue] !== null
            ? String(item[this.bindValue])
            : null
      }));
    }
  }

  loadOptions() {
    this.loading = true;

    this.HttpService.postData(this.optionsUrl, {}).subscribe((response: any) => {
      this.options = response.data.map((item: any) => ({
        ...item,
        [this.bindValue]: item[this.bindValue] !== undefined && item[this.bindValue] !== null ? String(item[this.bindValue]) : null
      }));

      // this.options = response.data;
      this.loading = false;

      this.setDefaultValue();

      if (this._pendingValue !== null) {
        this.setValue(this._pendingValue);
        this._pendingValue = null;
      }
    });
  }

  setDefaultValue() {
    if (this.default_select === 'true' && this.options && this.options.length > 0) {
      let selectedValue = String(this.options[0].value);
      this.writeValue(selectedValue);
    }
  }
}
