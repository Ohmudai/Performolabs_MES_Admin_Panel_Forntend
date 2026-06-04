import { Component, Input, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'pl-textarea',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './textarea.component.html',
    styleUrls: ['./textarea.component.scss'],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => TextareaComponent),
            multi: true
        }
    ]
})
export class TextareaComponent implements ControlValueAccessor {

    @Input() title = '';
    @Input() name = '';
    @Input() id = '';
    @Input() required = false;
    @Input() readonly = false;
    @Input() show_title = true;
    @Input() rows = 4;

    value: any = '';

    onChange = (_: any) => { };
    onTouched = () => { };

    writeValue(value: any): void {
        this.value = value;
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }

    onInputChange(value: any) {
        this.value = value;
        this.onChange(value);
    }

    get isReadonly(): boolean {
        return this.readonly === true;
    }
}
