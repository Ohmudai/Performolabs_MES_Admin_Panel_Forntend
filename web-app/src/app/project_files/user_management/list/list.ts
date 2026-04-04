import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { HttpService } from 'src/app/theme/shared/service/http.service';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List implements OnInit {
  isLoading: boolean = false;
  userList: any[] = [];
  user: any[] = [{
    name: 'John Doe',
    email: "john.doe@example.com",
    userName: "johndoe",
  },
  {
    name: 'Jane Smith',
    email: "jane.smith@example.com",
    userName: "janesmith",
  }
];

  constructor(
    private router: Router,
    private HttpService: HttpService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;
    this.HttpService.getData('api/admin/user-list/').subscribe(
      (response: any) => {
        this.isLoading = false;

        if (response.status === 'success' && response.users) {
          this.userList = response.users.map((user: any) => ({
            id: user.id,
            username: user.username,
            email: user.email,
            full_name: user.full_name || user.username,
            is_active: user.is_active,
            status: user.is_active ? 'Active' : 'Inactive',
            status_bool: user.is_active
          }));
        } else {
          console.error('Failed to load users:', response.message);
          this.userList = [];
        }

        this.cd.detectChanges();
      },
      (error: any) => {
        this.isLoading = false;
        console.error('Error loading colors:', error);
        this.userList = [];
        this.cd.detectChanges();
      }
    );
  }

  goToAdd() {
    this.router.navigate(['/admin/users/add']);
  }

  editUser(userId: any) {
    // TODO: Navigate to edit page with user ID
    console.log('Edit user with ID:', userId);
  }
}
