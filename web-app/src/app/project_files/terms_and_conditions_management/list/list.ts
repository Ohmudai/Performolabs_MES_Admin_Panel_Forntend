import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { DepartmentService } from 'src/app/theme/shared/service/department-services';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { ClientUserService } from 'src/app/theme/shared/service/client-user';
import { TermsAndConditionsService } from 'src/app/theme/shared/service/terms-and-conditions-services';
@Component({
  selector: 'app-list',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List implements OnInit {
  isLoading: boolean = false;
  termsAndConditions: any[] = [];
  selectedTermsAndConditions: any = {};
  searchText: string = '';
  filteredTermsAndConditions: any[] = [];
  managerList: any[] = [];
  allowedFileTypes = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'];
  selectedUsers: any[] = [];
  isFilterActive: boolean = false;


  constructor(
    private router: Router,
    private cd: ChangeDetectorRef,
    private termsAndConditionsService: TermsAndConditionsService,
    private modalService: NgbModal,
    private toastr: ToastrService,
    private clientUserService: ClientUserService
  ) {}

  ngOnInit() {
    this.isLoading = true;
    this.clientUserService.getUsers().subscribe((res) => {
      this.managerList = res;
      this.cd.detectChanges();
    });
    this.termsAndConditionsService.getTermsAndConditions().subscribe({
      next: (data) => {
        this.termsAndConditions = data;
        this.filteredTermsAndConditions = data;
        this.isLoading = false;
        console.log(this.filteredTermsAndConditions);
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching terms and conditions', err);
        this.isLoading = false;
      }
    });
  }

  goToAdd() {
    this.router.navigate(['/admin/terms-and-conditions/add']);
  }

  editTermsAndConditions(termsAndConditions: any) {
    this.router.navigate(['/admin/terms-and-conditions/edit', termsAndConditions.id]);
  }
  getManagerName(managerId: any): string {
    const manager = this.managerList.find((m) => m.user_id == managerId);
    return manager ? manager.username : 'N/A';
  }
  deleteTermsAndConditions(termsAndConditions: any) {
    const ids = [];
    ids.push(termsAndConditions.id);
    this.termsAndConditionsService.deleteTermsAndConditions(ids).subscribe({
      next: (deletedTermsAndConditions) => {
        this.termsAndConditionsService.getTermsAndConditions().subscribe({
          next: (data) => {
            this.filteredTermsAndConditions = data;
            this.termsAndConditions = data;
            this.cd.detectChanges();
            this.toastr.success('Terms and conditions deleted successfully');
            this.modalService.dismissAll();
          },
          error: (err) => {
            this.modalService.dismissAll();
            this.toastr.error(err.error.error);
          }
        });
      },
      error: (err) => {
        console.log(err.error);
        this.modalService.dismissAll();
        this.toastr.error(err.error.error);
      }
    });
  }
  openDeleteModal(templateRef: any, termsAndConditions: any) {
    this.selectedTermsAndConditions = { ...termsAndConditions };
    this.modalService.open(templateRef, { size: 'lg', centered: true });
  }
  filterData() {
    const search = this.searchText.toLowerCase().trim();

    if (!search) {
      this.filteredTermsAndConditions = this.termsAndConditions;
      return;
    }
    this.isFilterActive=false
    this.cd.detectChanges();

    this.filteredTermsAndConditions = this.termsAndConditions.filter((termsAndConditions) =>
      Object.keys(termsAndConditions).some((key) =>
        String((termsAndConditions as any)[key])
          .toLowerCase()
          .includes(search)
      )
    );
  }


onFilterByStatus() {
  this.isFilterActive = !this.isFilterActive;

  if (!this.termsAndConditions) {
    this.filteredTermsAndConditions = this.termsAndConditions;
    this.cd.detectChanges();
    return;
  }

  if (this.isFilterActive) {
    this.filteredTermsAndConditions = this.termsAndConditions.filter(
      item => item.is_active == true
    );
    this.cd.detectChanges();
  } else {
    this.filteredTermsAndConditions = [...this.termsAndConditions];
  }

  
}
}
