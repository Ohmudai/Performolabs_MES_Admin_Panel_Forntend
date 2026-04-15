// Angular Import
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// type
import { Role } from 'src/app/theme/shared/_helpers/role';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'list',
        loadComponent: () => import('./task-list/task-list.component').then((c) => c.TaskListComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'board',
        loadComponent: () => import('./task-board/task-board.component').then((c) => c.TaskBoardComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'detail',
        loadComponent: () => import('./task-detail/task-detail.component').then((c) => c.TaskDetailComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TaskRoutingModule {}
