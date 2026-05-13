import { Component, OnInit, ChangeDetectorRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
// import { UserList, User } from 'src/app/theme/shared/service/user-list';
import { ClientUserService, User } from 'src/app/theme/shared/service/client-user';
import {AdminUserService} from 'src/app/theme/shared/service/admin-user-services';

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

  editUser(user: User) {
    this.router.navigate(['/admin/admin_users/edit', user.user_id]);
  }

  updatePaginatedUsers() {
    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;

    this.paginatedUsers = this.filteredUsers.slice(startIndex, endIndex);

    this.length = this.filteredUsers.length;
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;

    this.updatePaginatedUsers();
  }

  deleteUser(user: any) {
    this.userService.deleteUser(user.user_id).subscribe({
      next: (deletedUser) => {
        this.userService.getUsers().subscribe({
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
  submitBulkUpload() {
    this.isFileSubmitted = true;

    if (this.isFileSubmitted && !this.selectedFile) {
      this.fileError = true;
      return;
    }
    this.userService.bulkUploadCompanies(this.selectedFile!).subscribe({
      next: (response: any) => {
        this.userService.getUsers().subscribe({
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
            this.modalService.dismissAll();
            console.error('Error fetching updated users', err);
            this.toastr.error('Failed to upload user');
          }
        });
      },
      error: (err) => {
        this.modalService.dismissAll();
        this.toastr.error(err.error?.message);
      }
    });
  }
  selectUser(user: any, event: any) {
    if (event.target.checked) {
      this.selectedUsers.push(user.user_id);
    } else {
      this.selectedUsers = this.selectedUsers.filter((u) => u !== user.user_id);
    }
  }
  deleteAllSelectedUser() {
    if (this.selectedUsers.length === 0) {
      this.modalService.dismissAll();
      const allusers_ids = this.users.map((user) => user.user_id);
      this.userService.bulkuserDelete(allusers_ids).subscribe({
        next: (response) => {
          this.userService.getUsers().subscribe({
            next: (data) => {
              this.users = data;
              this.filteredUsers = data;
              this.selectedUsers = [];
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
      this.userService.bulkuserDelete(this.selectedUsers).subscribe({
        next: (response) => {
          this.userService.getUsers().subscribe({
            next: (data) => {
              this.users = data;
              this.filteredUsers = data;
              this.selectedUsers = [];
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
    if (this.isFilterActive) {
      console.log(this.users);
      this.filteredUsers = this.users.filter((user) => user.role__name?.toLowerCase() === 'admin');
      this.cd.detectChanges();
      console.log(this.filteredUsers);
    } else {
      this.filteredUsers = this.users;
    }
  }
}
