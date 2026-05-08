import { Component, ChangeDetectionStrategy, computed, signal, ChangeDetectorRef } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { HttpService } from '../../../theme/shared/service/http.service';
import { NgFor } from '@angular/common';

import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { SharedModule } from 'src/app/theme/shared/shared.module';


@Component({
  selector: 'app-user_role',
  standalone: true,
  imports: [MatCardModule, MatMenuModule, SharedModule, MatIconModule, MatButtonModule,  FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatDatepickerModule, MatNativeDateModule, MatRadioModule, MatCheckboxModule],
  templateUrl: './menu_config.component.html',
  styleUrl: './menu_config.component.scss'
})
export class ConfigMenuComponent {

  private _unsubscribeAll: Subject<any>;

  Menu_list: any[] = [];


  MenuConfigFormData: any = {
  };
  MenuConfigFormSubmitted: boolean = false;

  user_role: any = '';

  constructor(private _activatedRoute: ActivatedRoute,
    private HttpService: HttpService,
    private cd: ChangeDetectorRef,
    private _router: Router,) {

    this._unsubscribeAll = new Subject();



    this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
      if (params.has('role_id')) {
        this.MenuConfigFormData.role_id = params.get('role_id');
        this.HttpService.postData('api/admin/get_menu_config/' + this.MenuConfigFormData.role_id + '/', {}).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {
          this.MenuConfigFormData.group_list = response.data.group_list;
          this.cd.detectChanges();
          console.log(this.MenuConfigFormData)
        });
      }
    });
  }




  ngOnInit() {
  }


  save() {
    let d: any = {
      value: JSON.stringify(this.MenuConfigFormData)
    }
    this.HttpService.postData('api/admin/save_menu_config/', d).pipe(takeUntil(this._unsubscribeAll)).subscribe(response => {
      this._router.navigateByUrl('/admin/roles/list');
      this.MenuConfigFormSubmitted = false;
    });

  }

  
  goToList() {
    this._router.navigate(['/admin/roles/list']);

  }


  onGroupChange(group: any): void {
    console.log(group.checked);
    group.sub_group_list.forEach((sub_group: any) => {
      sub_group.checked = group.checked;
      this.onSubGroupChange(sub_group, group);
    });

  }

  UpdateGroupInterminate(group: any): void {
    const allChecked = group.sub_group_list.every((sg: any) => sg.checked);
    const noneChecked = group.sub_group_list.every((sg: any) => !sg.checked);

    if (allChecked) {
      group.checked = true;
      group.indeterminate = false;
    } else if (noneChecked) {
      group.checked = false;
      group.indeterminate = false;
    } else {
      group.indeterminate = true;
      group.checked = true;
    }
  }

  onHomePageSelect(selectedChild: any) {
    this.MenuConfigFormData.group_list.forEach((group: any) => {
      group.sub_group_list.forEach((sg: any) => {
        sg.menu_list.forEach((c: any) => {
          if (c !== selectedChild) {
            c.homepage = false;
          }
        });
      });
    });

  }


  isHomePageAvailable(): boolean {
    for (const group of this.MenuConfigFormData.group_list) {
      for (const sg of group.sub_group_list) {
        for (const c of sg.menu_list) {
          if (c.homepage === true || c.homepage == '1') {
            return false;   // Already selected
          }
        }
      }
    }
    return true; // None selected
  }





  onSubGroupChange(sub_group: any, group: any): void {
    console.log(sub_group);
    sub_group.menu_list.forEach((child: any) => {
      child.checked = sub_group.checked;
      child.add_rights = sub_group.checked;
      child.delete_rights = sub_group.checked;
      child.edit_rights = sub_group.checked;
      child.view_rights = sub_group.checked;
    });

    this.UpdateGroupInterminate(group);
  }

  onChildChange(child: any, sub_group: any, group: any): void {
    child.add_rights = child.checked;
    child.edit_rights = child.checked;
    child.view_rights = child.checked;
    child.delete_rights = child.checked;
    this.updateSubTitleIntermiate(sub_group);
    this.UpdateGroupInterminate(group);
  }

  onRightsChange(child: any, sub_group: any, group: any): void {
    child.checked = child.add_rights || child.edit_rights || child.view_rights || child.delete_rights;
    this.updateIndeterminateState(child, sub_group, group);
  }

  Index(index: any, user: any) {
    return index;
  }

  // Update the indeterminate state of the group
  updateIndeterminateState(child: any, sub_group: any, group: any): void {
    const allChecked = child.add_rights && child.edit_rights && child.view_rights && child.delete_rights;
    const noneChecked = !child.add_rights && !child.edit_rights && !child.view_rights && !child.delete_rights;

    if (allChecked) {
      child.checked = true;
      child.indeterminate = false;
    } else if (noneChecked) {
      child.checked = false;
      child.indeterminate = false;
    } else {
      child.indeterminate = true;
    }

    this.updateSubTitleIntermiate(sub_group)    
    this.UpdateGroupInterminate(group);
  }

  updateSubTitleIntermiate(sub_group: any): void {
    const allChecked = sub_group.menu_list.every((child: any) => child.checked);
    const noneChecked = sub_group.menu_list.every((child: any) => !child.checked);

    if (allChecked) {
      sub_group.checked = true;
      sub_group.indeterminate = false;
    } else if (noneChecked) {
      sub_group.checked = false;
      sub_group.indeterminate = false;
    } else {
      sub_group.indeterminate = true;
      sub_group.checked = true;
    }
  }
}
