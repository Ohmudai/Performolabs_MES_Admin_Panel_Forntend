import { Component, OnInit, ChangeDetectorRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
// import { UserList} from 'src/app/theme/shared/service/user-list';
import { ClientUserService } from 'src/app/theme/shared/service/client-user';
import { AdminUserService, User } from 'src/app/theme/shared/service/admin-user-services';

import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { colorSchemeDark } from 'ag-grid-community';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
@Component({
  selector: 'app-list',
  standalone: true,
  imports: [SharedModule, MatPaginatorModule],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  isLoading: boolean = false;
  users: User[] = [];
  selectedUser: any = {};
  searchText: string = '';
  isFilterActive: boolean = false;
  paginatedUsers: User[] = [];

  pageIndex = 0;
  pageSize = 10;
  length = 0;
  filteredUsers: User[] = [];
  fileTypeError: boolean = false;
  selectedFile?: File | null = null;
  fileSizeError = false;
  fileError: boolean = false;
  isFileSubmitted: boolean = false;
  showBulkUploadModal: boolean = false;
  bulkUploadLoading: boolean = false;
  bulkUploadResult: any = null;
  allowedFileTypes = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'text/csv',
    'application/csv'
  ];
  selectedUsers: any[] = [];

  constructor(
    private router: Router,
    private cd: ChangeDetectorRef,
    private userService: ClientUserService,
    private adminUserService: AdminUserService,
    private modalService: NgbModal,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.isLoading = true;

    this.adminUserService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.filteredUsers = data;
        this.updatePaginatedUsers();
        this.isLoading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching users', err);
        this.isLoading = false;
      }
    });
  }

  goToAdd() {
    this.router.navigate(['/admin/admin_users/add']);
  }

  editUser(user: any) {
    this.router.navigate(['/admin/admin_users/edit', user.admin_user_id]);
  }

  updatePaginatedUsers() {
    let dataToPaginate = this.filteredUsers;

    // Apply admin filter
    if (this.isFilterActive) {
      dataToPaginate = this.filteredUsers.filter((user) => user.role_id === 4);
    }

    // Set correct paginator length
    this.length = dataToPaginate.length;

    // Pagination
    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;

    this.paginatedUsers = dataToPaginate.slice(startIndex, endIndex);

    this.cd.detectChanges();
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;

    this.updatePaginatedUsers();
  }

  deleteUser(user: any) {
    const ids = [user.admin_user_id];
    this.adminUserService.deleteUser(ids).subscribe({
      next: (deletedUser) => {
        this.adminUserService.getUsers().subscribe({
          next: (data) => {
            console.log('Updated users after deletion:', data);
            this.filteredUsers = data;
            this.users = data;

            this.pageIndex = 0;
            this.updatePaginatedUsers();
            this.cd.detectChanges();
            this.toastr.success('User deleted successfully');
            this.modalService.dismissAll();
          },
          error: (err) => {
            console.error('Error fetching updated users', err);
            this.toastr.error('Failed to delete users');
          }
        });
      }
    });
  }
  openDeleteModal(templateRef: any, user: any) {
    this.selectedUser = { ...user };
    this.modalService.open(templateRef, { size: 'lg', centered: true });
  }
  filterData() {
    const search = this.searchText.toLowerCase().trim();

    if (!search) {
      this.filteredUsers = this.users;
    } else {
      this.filteredUsers = this.users.filter((user) =>
        Object.keys(user).some((key) =>
          String((user as any)[key])
            .toLowerCase()
            .includes(search)
        )
      );
    }

    this.pageIndex = 0;

    if (this.paginator) {
      this.paginator.firstPage();
    }

    this.updatePaginatedUsers();
  }
  // toggleDropdown() {
  //   this.isDropdownOpen = !this.isDropdownOpen;
  // }
  openBulkUploadModal() {
    this.showBulkUploadModal = true;
    // this.bulkUploadFile = null;
    // this.bulkUploadLoading = false;
    // this.bulkUploadResult = null;
    // this.isDropdownOpen = false;
    this.fileTypeError = false;
    this.selectedFile = null;
    this.cd.detectChanges();
  }
  closeBulkUploadModal() {
    this.showBulkUploadModal = false;
    // this.bulkUploadFile = null;
    this.bulkUploadResult = null;
    this.cd.detectChanges();
  }

  handleFileInput(event: any) {
    this.selectedFile = event.target.files[0];
    // 2MB file size limit
    const maxSizeInMB = 2;
    const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
    this.fileSizeError = false;
    this.fileTypeError = false;
    this.fileError = false;
    if (!this.selectedFile) {
      this.fileError = true;
      return;
    }

    if (!this.allowedFileTypes.includes(this.selectedFile.type)) {
      this.fileTypeError = true;

      return;
    }

    if (this.selectedFile.size > maxSizeInBytes) {
      this.fileSizeError = true;
      return;
    }
  }
  // submitBulkUpload() {
  //   this.isFileSubmitted = true;

  //   if (this.isFileSubmitted && !this.selectedFile) {
  //     this.fileError = true;
  //     return;
  //   }
  //   this.userService.bulkUploadCompanies(this.selectedFile!).subscribe({
  //     next: (response: any) => {
  //       this.userService.getUsers().subscribe({
  //         next: (data) => {
  //           this.users = data;
  //           this.filteredUsers = data;
  //           this.selectedUsers = [];
  //           this.pageIndex = 0;
  //           this.updatePaginatedUsers();
  //           this.cd.detectChanges();
  //           this.toastr.success(response.message);
  //           this.modalService.dismissAll();
  //         },
  //         error: (err) => {
  //           this.modalService.dismissAll();
  //           console.error('Error fetching updated users', err);
  //           this.toastr.error('Failed to upload user');
  //         }
  //       });
  //     },
  //     error: (err) => {
  //       this.modalService.dismissAll();
  //       this.toastr.error(err.error?.message);
  //     }
  //   });
  // }
  selectUser(user: any, event: any) {
    if (event.target.checked) {
      this.selectedUsers.push(user.admin_user_id);
    } else {
      this.selectedUsers = this.selectedUsers.filter((u) => u !== user.admin_user_id);
    }
  }
  deleteAllSelectedUser() {
    if (this.selectedUsers.length === 0) {
      this.modalService.dismissAll();
      const allusers_ids = this.users.map((user) => user.admin_user_id);
      console.log('All user ids for deletion:', allusers_ids);
      this.adminUserService.deleteUser(allusers_ids).subscribe({
        next: (response) => {
          this.adminUserService.getUsers().subscribe({
            next: (data) => {
              this.users = data;
              this.filteredUsers = data;
              this.selectedUsers = [];
              this.pageIndex = 0;
              this.updatePaginatedUsers();
              this.cd.detectChanges();
              this.toastr.success(response.message);
              this.modalService.dismissAll();
            },
            error: (err) => {
              console.error('Error fetching updated users', err);
              this.toastr.error('Failed to delete selected users');
            }
          });
        }
      });
    } else {
      this.adminUserService.deleteUser(this.selectedUsers).subscribe({
        next: (response) => {
          this.adminUserService.getUsers().subscribe({
            next: (data) => {
              this.users = data;
              this.filteredUsers = data;
              this.selectedUsers = [];
              this.pageIndex = 0;
              this.updatePaginatedUsers();
              this.cd.detectChanges();
              this.toastr.success(response.message);
              this.modalService.dismissAll();
            },
            error: (err) => {
              console.error('Error fetching updated users', err);
              this.toastr.error('Failed to delete selected users');
            }
          });
        }
      });
    }
  }

  openDeleteAllModal(templateRef: any) {
    this.modalService.open(templateRef, { size: 'lg', centered: true });
  }
  downloadSampleFile() {
    const link = document.createElement('a');
    link.href = '/assets/files/bulkUploadSample.xlsx';
    link.download = 'bulkUpload_sample.xlsx';
    link.click();
  }
  onFilterByAdmin() {
    this.isFilterActive = !this.isFilterActive;

    this.pageIndex = 0;

    if (this.paginator) {
      this.paginator.firstPage();
    }

    this.updatePaginatedUsers();
  }
}
