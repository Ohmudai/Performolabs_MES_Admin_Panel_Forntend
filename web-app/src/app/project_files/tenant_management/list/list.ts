import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
// import { UserList, User } from 'src/app/theme/shared/service/user-list';
import { ClientUserService, User } from 'src/app/theme/shared/service/client-user';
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
  tenants: any[] = [];
  selectedTenant:any = {};
  searchText: string = '';
filteredTenants: any[] = [];
isDropdownOpen = false;
selectedFile?: File | null = null;
fileTypeError:boolean = false;
fileError:boolean = false;
isFileSubmitted:boolean = false;
fileSizeError = false;

 allowedFileTypes = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel'
  ];
  selectedUsers: any[] = [];



  constructor(
    private router: Router,
    private cd: ChangeDetectorRef,
    private userService: ClientUserService,
    private tenantService: TenantService,
    private modalService: NgbModal,
     private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.isLoading = true;

    this.tenantService.getTenants().subscribe({
      next: (data) => {
        this.tenants = data;
        this.filteredTenants = data;
        this.isLoading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching tenants', err);
        this.isLoading = false;
      }
    });
  }

  goToAdd() {
    this.router.navigate(['/admin/tenant/add']);
  }

  editTenant(tenant: any) {
    this.router.navigate(['/admin/tenant/edit', tenant.id]);
  }

   deleteTenant(tenant : any) {
     this.tenantService.deleteTenant(tenant.id).subscribe({
      next: (deletedTenant) => {
        this.tenantService.getTenants().subscribe({
        next: (data) => {
          this.filteredTenants = data;
          this.tenants = data;      
          this.cd.detectChanges();
          this.toastr.success('Tenant deleted successfully');
          this.modalService.dismissAll(); 
        },
        error: (err) => {
          this.modalService.dismissAll();
          this.toastr.error(err.error.error);}
      });

    
      

      },
      error: (err) => { 
        console.log(err.error) 
        this.modalService.dismissAll(); 
        this.toastr.error(err.error.error);
      }
    });
  }
   openDeleteModal(templateRef: any,tenant:any) {
    this.selectedTenant = { ...tenant };
    this.modalService.open(templateRef, { size: 'lg',centered: true });
  }
  filterData() {
  const search = this.searchText.toLowerCase().trim();

  if (!search) {
    this.filteredTenants = this.tenants;
    return;
  }

  this.filteredTenants = this.tenants.filter(tenant =>
    Object.keys(tenant).some(key =>
      String((tenant as any)[key]).toLowerCase().includes(search)
    )
  );
}


}
