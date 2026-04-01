import { NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter, forwardRef, output, ChangeDetectorRef } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { HttpService } from '../../project_services/http.service';
import { NG_VALUE_ACCESSOR } from '@angular/forms';

import * as _ from 'lodash';

@Component({
  selector: 'pl-multi-select',
  templateUrl: './multi-select.component.html',
  styleUrls: ['./multi-select.component.css'],
  standalone: true,
  imports: [NgSelectModule, FormsModule, NgIf],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MultiSelectBoxComponent),
      multi: true,
    },
  ],
})
export class MultiSelectBoxComponent {

  error_class: string = "py-2 px-3 min-h-[36px] ti-form-input border-red-500 focus:border-red-500 focus:ring-red-500";
  success_class: string = "py-2 px-3 min-h-[36px] ti-form-input border-green-500 focus:border-green-500 focus:ring-green-500";


  selectedChoices: any = [];

  @Input() options: any = [];
  @Input() optionsUrl: string = '';
  @Input() bindLabel: string = 'label';
  @Input() bindValue: string = 'value';
  @Input() name: string = 'value';
  @Input() title: string = '';
  @Input() required: string = 'false';
  @Input() show_title: any = true;
  @Input() readonly: any = false;
  @Input() multiple: any = false;
  @Output() change: EventEmitter<any> = new EventEmitter<any>();  // Emit change event to parent
  @Output() RowChange: EventEmitter<any> = new EventEmitter<any>();  // Emit change event to parent



  loading: boolean = false;


  @Output() valueChange: EventEmitter<any> = new EventEmitter<any>();

  selectedValue: any;
  PreselectedChoices: any;


  onChange = (value: any) => {

  };
  onTouched = () => { };

  writeValue(value: any): void {
    if (value) {
      if (this.optionsUrl !== '' && value) {
        this.loadOptions(value);
      }
      else {
        this.selectedChoices = value;
      }
    }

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
    let EmitData: any = [];

    event.forEach((e: any) => {
      EmitData.push(e.value);
    });

    this.onChange(EmitData);
    this.change.emit(event);
    this.onTouched();
  }

  constructor(private HttpService: HttpService, private cdRef: ChangeDetectorRef) {
  }


  ngOnChanges() {
    if (this.optionsUrl !== '') {
      this.loadOptions();
    }
  }

  loadOptions(value: any = []) {

    this.PreselectedChoices = value;

    this.loading = true;

    this.HttpService.postData(this.optionsUrl, {}).subscribe((response: any) => {
      this.options = response.result;
      this.loading = false;

      if (this.PreselectedChoices != undefined && this.PreselectedChoices != null && this.PreselectedChoices) {
        this.selectedChoices = [];
        let dt: any = [];
        this.PreselectedChoices.forEach((v: any) => {
          let ind = _.findIndex(this.options, function (o: any) { return o.value == v; });
          if (ind >= 0) {
            dt.push(this.options[ind])
          }
        });
        this.selectedChoices = dt;
      }
    });
  }
}
