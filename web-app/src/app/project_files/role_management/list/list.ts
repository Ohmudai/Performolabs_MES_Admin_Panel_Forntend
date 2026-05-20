import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
// import { UserList, User } from 'src/app/theme/shared/service/user-list';
import { RoleService } from 'src/app/theme/shared/service/role-service';
import { TenantService } from 'src/app/theme/shared/service/tenant-services';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-list',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List implements OnInit {
  isLoading: boolean = false;
  roles: any[] = [];
  selectedRole: any = {};
  searchText: string = '';
  filteredRoles: any[] = [];

  allowedFileTypes = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel'
  ];
  selectedUsers: any[] = [];



  constructor(
    private router: Router,
    private cd: ChangeDetectorRef,
    private tenantService: TenantService,
    private roleService: RoleService,
    private modalService: NgbModal,
    private toastr: ToastrService
  ) { }

  ngOnInit() {
    this.isLoading = true;

    this.roleService.getRoles().subscribe({
      next: (data) => {
        this.roles = data;
        this.filteredRoles = data;
        this.isLoading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        this.toastr.error('Failed to load roles');
        this.isLoading = false;
      }
    });
  }

  goToAdd() {
    this.router.navigate(['/admin/roles/add']);
  }

  editTenant(role: any) {
    this.router.navigate(['/admin/roles/edit', role.id]);
  }

  ConfigMenu(role: any) {
    this.router.navigate(['/admin/roles/menu_config'], {
      queryParams: { role_id: role.id }
    });
  }

  deleteTenant(role: any) {
    const role_ids = []
    role_ids.push(role.id)
    this.roleService.deleteRole(role_ids).subscribe({
      next: (deletedRole) => {
        this.roleService.getRoles().subscribe({
          next: (data) => {
            this.filteredRoles = data;
            this.roles = data;
            this.cd.detectChanges();
            this.toastr.success('Role deleted successfully');
            this.modalService.dismissAll();
          },
          error: (err) => {
            this.modalService.dismissAll();
            this.toastr.error(err.error.error);
          }
        });




      },
      error: (err) => {
        console.log(err.error)
        this.modalService.dismissAll();
        this.toastr.error(err.error.error);
      }
    });
  }
  openDeleteModal(templateRef: any, role: any) {
    this.selectedRole = { ...role };
    this.modalService.open(templateRef, { size: 'lg', centered: true });
  }
  filterData() {
    const search = this.searchText.toLowerCase().trim();

    if (!search) {
      this.filteredRoles = this.roles;
      return;
    }

    this.filteredRoles = this.roles.filter(role =>
      Object.keys(role).some(key =>
        String((role as any)[key]).toLowerCase().includes(search)
      )
    );
  }


}
