import { ChangeDetectorRef, Component } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { FormsModule } from '@angular/forms';
import { TextboxComponent } from 'src/app/form_components/text-box/text.component';
import { SelectBoxComponent } from 'src/app/form_components/select-box/select.component';
import { Router } from '@angular/router';
import { HttpService } from 'src/app/theme/shared/service/http.service';
@Component({
  selector: 'app-add',
  imports: [SharedModule,FormsModule,
    TextboxComponent,
    SelectBoxComponent],
  templateUrl: './add.html',
  styleUrl: './add.scss',
})
export class Add {
  constructor(
    private router: Router,
    private HttpService: HttpService,
    private cd: ChangeDetectorRef
  ) {}
  
  goToList() {
    // Implement navigation to the list page
    this.router.navigate(['/admin/users/list']);
  }

}
