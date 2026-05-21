import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { DepartmentService } from 'src/app/theme/shared/service/department-services';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { ClientUserService } from 'src/app/theme/shared/service/client-user';
@Component({
  selector: 'app-list',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List implements OnInit {
  isLoading: boolean = false;
  departments: any[] = [];
  selectedDepartment: any = {};
  searchText: string = '';
  filteredDepartments: any[] = [];
  managerList: any[] = [];
  allowedFileTypes = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'];
  selectedUsers: any[] = [];

  constructor(
    private router: Router,
    private cd: ChangeDetectorRef,
    private departmentService: DepartmentService,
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
    this.departmentService.getDepartments().subscribe({
      next: (data) => {
        this.departments = data;
        this.filteredDepartments = data;
        this.isLoading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching departments', err);
        this.isLoading = false;
      }
    });
  }

  goToAdd() {
    this.router.navigate(['/admin/department/add']);
  }

  editDepartment(department: any) {
    this.router.navigate(['/admin/department/edit', department.id]);
  }
  getManagerName(managerId: any): string {
    const manager = this.managerList.find((m) => m.user_id == managerId);
    return manager ? manager.username : 'N/A';
  }
  deleteDepartment(department: any) {
    const department_ids =[]
    department_ids.push(department.id)
    this.departmentService.deleteDepartment(department_ids).subscribe({
      next: (deletedDepartment) => {
        this.departmentService.getDepartments().subscribe({
          next: (data) => {
            this.filteredDepartments = data;
            this.departments = data;
            this.cd.detectChanges();
            this.toastr.success('Department deleted successfully');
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
  openDeleteModal(templateRef: any, department: any) {
    this.selectedDepartment = { ...department };
    this.modalService.open(templateRef, { size: 'lg', centered: true });
  }
  filterData() {
    const search = this.searchText.toLowerCase().trim();

    if (!search) {
      this.filteredDepartments = this.departments;
      return;
    }

    this.filteredDepartments = this.departments.filter((department) =>
      Object.keys(department).some((key) =>
        String((department as any)[key])
          .toLowerCase()
          .includes(search)
      )
    );
  }
}
