import { NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter, forwardRef, OnChanges, SimpleChanges, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { HttpService } from '../../theme/shared/service/http.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'pl-multi-select',
  templateUrl: './multi-select.component.html',
  styleUrls: ['./multi-select.component.scss'],
  standalone: true,
  imports: [NgSelectModule, FormsModule, NgIf],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MultiSelectBoxComponent),
      multi: true
    }
  ]
})
export class MultiSelectBoxComponent implements ControlValueAccessor, OnChanges, OnDestroy {
  // ================== Inputs ==================
  @Input() options: any[] = [];
  @Input() optionsUrl: string = '';
  @Input() bindLabel: string = 'label';
  @Input() bindValue: string = 'value';
  @Input() name: string = '';
  @Input() id: string = '';
  @Input() title: string = '';
  @Input() required: boolean = false;
  @Input() show_title: boolean = true;
  @Input() readonly: boolean = false;
  @Input() multiple: boolean = true;
  @Input() returnObject: boolean = false; // 🔥 optional feature

  private optionsLoaded = false;

  // ================== Outputs ==================
  @Output() change = new EventEmitter<any>();

  // ================== Variables ==================
  selectedChoices: any[] = [];
  loading: boolean = false;
  private PreselectedChoices: any[] = [];

  private destroy$ = new Subject<void>();

  constructor(
    private httpService: HttpService,
    private cdRef: ChangeDetectorRef
  ) {}

  // ================== ControlValueAccessor ==================
  onChange = (value: any) => {};
  onTouched = () => {};

  writeValue(value: any): void {
    if (value) {
      if (this.optionsUrl !== '' && value) {
        this.loadOptions(value);
        this.cdRef.detectChanges();
      } else {
        this.selectedChoices = value;
        this.cdRef.detectChanges();
      }
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  // ================== Lifecycle ==================
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['optionsUrl'] && this.optionsUrl && !this.optionsLoaded) {
      this.loadOptions();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngAfterViewInit() {
    this.cdRef.detectChanges();
  }

  // ================== Core Logic ==================
  onSelectionChange(event: any[]): void {
    let EmitData: any = [];

    event.forEach((e: any) => {
      EmitData.push(e.value);
    });

    this.onChange(EmitData);
    this.change.emit(event);
    this.onTouched();
  }

  onClear(): void {
    this.selectedChoices = [];
    this.onChange([]);
    this.change.emit([]);
  }

  loadOptions(value: any[] = []): void {
    if (this.optionsLoaded) return;

    this.PreselectedChoices = value || [];
    this.loading = true;

    this.httpService.postData(this.optionsUrl, {}).subscribe((response: any) => {
      this.options = response.data || response.result || [];
      this.loading = false;
      this.cdRef.detectChanges()

      if (this.PreselectedChoices != undefined && this.PreselectedChoices != null && this.PreselectedChoices) {
        this.selectedChoices = [];
        let dt: any = [];
        this.PreselectedChoices.forEach((v: any) => {
          let ind = this.options.findIndex((o: any) => o.value == v);
          if (ind >= 0) {
            dt.push(this.options[ind]);
          }
        });
        this.selectedChoices = dt;
      }
    });
  }

  // ================== Helper ==================
  private setSelectedFromValue(values: any[]): void {
    if (!Array.isArray(values)) return;

    this.selectedChoices = this.options.filter((opt) => values.includes(opt[this.bindValue]));
  }
}
