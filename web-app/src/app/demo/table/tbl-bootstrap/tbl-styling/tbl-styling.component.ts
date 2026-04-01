// Angular Import
import { Component } from '@angular/core';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';

@Component({
  selector: 'app-tbl-styling',
  imports: [SharedModule],
  templateUrl: './tbl-styling.component.html',
  styleUrls: ['./tbl-styling.component.scss']
})
export class TblStylingComponent {}
