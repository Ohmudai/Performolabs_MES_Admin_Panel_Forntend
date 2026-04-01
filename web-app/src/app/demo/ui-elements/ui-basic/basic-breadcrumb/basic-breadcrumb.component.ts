// angular import
import { Component } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';

@Component({
  selector: 'app-basic-breadcrumb',
  imports: [SharedModule],
  templateUrl: './basic-breadcrumb.component.html',
  styleUrls: ['./basic-breadcrumb.component.scss']
})
export class BasicBreadcrumbComponent {
  isDisabled = true;

  toggleDisabled() {
    this.isDisabled = !this.isDisabled;
  }
}
