import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
// import { UserList, User } from 'src/app/theme/shared/service/user-list';
import { ClientUserService, User } from 'src/app/theme/shared/service/client-user';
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
  users: User[] = [];
  selectedUser:any = {};
  searchText: string = '';
filteredUsers: User[] = [];

  constructor(
    private router: Router,
    private cd: ChangeDetectorRef,
    private userService: ClientUserService,
    private modalService: NgbModal,
     private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.isLoading = true;

    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
this.filteredUsers = data;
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
    this.router.navigate(['/admin/client_users/add']);
  }

  editUser(user: User) {
    this.router.navigate(['/admin/client_users/edit', user.user_id]);
  }

   deleteUser(user: any) {
     this.userService.deleteUser(user.user_id).subscribe({
      next: (deletedUser) => {
        this.userService.getUsers().subscribe({
        next: (data) => {
          console.log('Updated users after deletion:', data);
          this.users = data;      
          this.cd.detectChanges();
          this.toastr.success('User deleted successfully');
          this.modalService.dismissAll(); 
        },
        error: (err) => {console.error('Error fetching updated users', err)
          this.toastr.error('Failed to delete users');}
      });
      

      }
    });
  }
   openDeleteModal(templateRef: any,user:any) {
    this.selectedUser = { ...user };
    this.modalService.open(templateRef, { size: 'lg',centered: true });
  }
  filterData() {
  const search = this.searchText.toLowerCase().trim();

  if (!search) {
    this.filteredUsers = this.users;
    return;
  }

  this.filteredUsers = this.users.filter(user =>
    Object.keys(user).some(key =>
      String((user as any)[key]).toLowerCase().includes(search)
    )
  );
}

}
