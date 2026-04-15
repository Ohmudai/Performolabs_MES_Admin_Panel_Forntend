import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
// import { UserList, User } from 'src/app/theme/shared/service/user-list';
import { CompanyService, Company } from 'src/app/theme/shared/service/company-services';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { User } from 'src/app/theme/shared/service/user-list';
@Component({
  selector: 'app-list',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List implements OnInit {
  isLoading: boolean = false;
  companies: Company[] = [];
  selectedCompany: any = {};
  searchText: string = '';
  filteredCompanies: Company[] = [];
  // isDropdownOpen = false;
  // selectedFile?: File | null = null;
  // fileTypeError:boolean = false;
  // fileError:boolean = false;
  // isFileSubmitted:boolean = false;
  // fileSizeError = false;

  //  allowedFileTypes = [
  //     'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  //     'application/vnd.ms-excel'
  //   ];
  //   selectedUsers: any[] = [];

  constructor(
    private router: Router,
    private cd: ChangeDetectorRef,
    private companyService: CompanyService,
    private modalService: NgbModal,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.isLoading = true;

    this.companyService.getCompanies().subscribe({
      next: (data) => {
        this.companies = data;
        this.filteredCompanies = data;
        this.isLoading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching companies', err);
        this.isLoading = false;
      }
    });
  }

  goToAdd() {
    this.router.navigate(['/admin/company/add']);
  }

  editCompany(company: Company) {
    this.router.navigate(['/admin/company/edit', company.id]);
  }
  filterData() {
    const search = this.searchText.toLowerCase().trim();

    // if (!search) {
    //   this.filteredCompanies = this.companies;
    //   return;
    // }

    this.filteredCompanies = this.companies.filter((company) =>
      Object.keys(company).some((key) =>
        String((company as any)[key])
          .toLowerCase()
          .includes(search)
      )
    );
  }

  deleteCompany(selectedCompany: any) {
    
    this.companyService.deleteCompany(selectedCompany.id).subscribe({
      next: (deletedCompany) => {
        this.companyService.getCompanies().subscribe({
          next: (data) => {
            this.companies = data;
            this.filteredCompanies = data;
            this.cd.detectChanges();
            this.toastr.success('Company deleted successfully');
            this.modalService.dismissAll();
          },
          error: (err) => {
            this.toastr.error('Failed to delete company');
          }
        });
      }
    });
  }
  openDeleteModal(templateRef: any, company: any) {
    this.selectedCompany = { ...company };
    this.modalService.open(templateRef, { size: 'lg', centered: true });
  }
  
  // toggleDropdown() {
  //   this.isDropdownOpen = !this.isDropdownOpen;
  // }
  // openBulkUploadModal(templateRef: any) {
  //   this.modalService.open(templateRef, { size: 'lg', centered: true });
  //   this.isDropdownOpen = false;
  //   this.fileTypeError = false;
  //   this.selectedFile = null;
  // }
  // handleFileInput(event: any) {
  //   this.selectedFile = event.target.files[0];
  // // 2MB file size limit
  //   const maxSizeInMB = 2;
  //   const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  //   this.fileSizeError = false;
  //   this.fileTypeError = false;
  //   this.fileError = false;
  //   if (!this.selectedFile) {
  //     this.fileError = true;
  //     return;
  //   }

  //   if (!this.allowedFileTypes.includes(this.selectedFile.type)) {
  //     this.fileTypeError = true;

  //     return;
  //   }

  //   if (this.selectedFile.size > maxSizeInBytes) {
  //     this.fileSizeError = true;
  //     return;
  //   }

  // }
  // submitBulkUpload() {
  //   this.isFileSubmitted = true;

  //   if(this.isFileSubmitted && !this.selectedFile) {
  //     this.fileError = true;
  //     return;
  //   }
  //   console.log('Submitting file:', this.selectedFile);
  //   this.modalService.dismissAll();
  // }

  // selectUser(user: any, event: any) {
  //   if (event.target.checked) {
  //     this.selectedUsers.push(user.user_id);
  //   } else {
  //     this.selectedUsers = this.selectedUsers.filter(u => u !== user.user_id);
  //   }

  // }
  // deleteAllSelectedUser() {
  //   if(this.selectedUsers.length === 0) {
  //     this.modalService.dismissAll();
  //     const allusers_ids = this.users.map(user => user.user_id);
  //     this.userService.bulkuserDelete(allusers_ids).subscribe({
  //     next: (response) => {
  //       this.userService.getUsers().subscribe({
  //         next: (data) => {
  //           this.users = data;
  //           this.filteredUsers = data;
  //           this.selectedUsers = [];
  //           this.cd.detectChanges();
  //           this.toastr.success(response.message);
  //           this.modalService.dismissAll();
  //         },
  //         error: (err) => {
  //           console.error('Error fetching updated users', err);
  //           this.toastr.error('Failed to delete selected users');
  //         }
  //       });
  //     }
  //   })

  //   }
  //   else{
  //     this.userService.bulkuserDelete(this.selectedUsers).subscribe({
  //     next: (response) => {
  //       this.userService.getUsers().subscribe({
  //         next: (data) => {
  //           this.users = data;
  //           this.filteredUsers = data;
  //           this.selectedUsers = [];
  //           this.cd.detectChanges();
  //           this.toastr.success(response.message);
  //           this.modalService.dismissAll();
  //         },
  //         error: (err) => {
  //           console.error('Error fetching updated users', err);
  //           this.toastr.error('Failed to delete selected users');
  //         }
  //       });
  //     }
  //   })
  //   }
  // }

  // openDeleteAllModal(templateRef:any) {
  //     this.modalService.open(templateRef, { size: 'lg',centered: true });
  //   }
  //   downloadSampleFile() {
  //   const link = document.createElement('a');
  //   link.href = '/assets/files/bulkUploadSample.xlsx';
  //   link.download = 'bulkUpload_sample.xlsx';
  //   link.click();
  // }
}
