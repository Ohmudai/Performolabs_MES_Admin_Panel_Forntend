// angular import
import { Component } from '@angular/core';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { CommonContentComponent } from '../common-content/common-content.component';

@Component({
  selector: 'app-theme-dark',
  imports: [SharedModule, CommonContentComponent],
  templateUrl: './theme-dark.component.html',
  styleUrls: ['./theme-dark.component.scss']
})
export class ThemeDarkComponent {}
