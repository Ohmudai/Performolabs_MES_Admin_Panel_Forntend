import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// import { AddColorComponent } from './add/add.component';
// import { ListColorComponent } from './list/list.component';

const routes: Routes = [
  //   {
  //     path: 'add',
  //     component: AddColorComponent
  //   },
  //   {
  //     path: 'list',
  //     component: ListColorComponent
  //   }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserManagementRoutingModule {}
