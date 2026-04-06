import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { HttpService } from 'src/app/theme/shared/service/http.service';
import { UserList, User } from 'src/app/theme/shared/service/user-list';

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
    private cd: ChangeDetectorRef,
    private userService: UserList
  ) {}

  ngOnInit() {
     this.userService.getUsers().subscribe({
      next: (data) => {this.users = data
        console.log('the users are :',this.users);
      },
      error: (err) => console.error('Error fetching users', err)
    });
    
  }


  goToAdd() {
    this.router.navigate(['/admin/users/add']);
  
  }

  editUser(userId: any) {
    // TODO: Navigate to edit page with user ID
    console.log('Edit user with ID:', userId);
  }
  

  deleteUser(userId: any) {
    // TODO: Implement user deletion logic
    console.log('Delete user with ID:', userId);
  }
}
