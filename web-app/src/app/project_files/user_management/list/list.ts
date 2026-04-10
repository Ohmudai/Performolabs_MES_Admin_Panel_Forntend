import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
// import { UserList, User } from 'src/app/theme/shared/service/user-list';
import { ClientUserService, User } from 'src/app/theme/shared/service/client-user';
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

  constructor(
    private router: Router,
    private cd: ChangeDetectorRef,
    private userService: ClientUserService
  ) {}

  ngOnInit() {
    this.isLoading = true;

    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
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

  deleteUser(user: User) {
    console.log('Delete user with ID:', user.user_id);
  }
}
