

import { Component } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { TextboxComponent } from './../../../form_components/text-box/text.component';
import { NumberboxComponent } from './../../../form_components/number-box/number.component';
import { SelectBoxComponent } from './../../../form_components/select-box/select.component';
import { DateboxComponent } from './../../../form_components/date-box/date.component';

@Component({
  selector: 'app-uom',
  standalone: true,
  imports: [SharedModule, TextboxComponent, NumberboxComponent, SelectBoxComponent, DateboxComponent],
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddUomComponent {

  SampleFormData: any = {
  };

  constructor() {

  }


  ngOnInit() {
  }

  save() {

  }

}
