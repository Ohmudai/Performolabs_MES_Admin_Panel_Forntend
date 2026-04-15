// Angular Import
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

//type
import { Role } from 'src/app/theme/shared/_helpers/role';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'dropzone',
        loadComponent: () => import('./dropzone/dropzone.component').then((c) => c.DropzoneComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'files-dropzone',
        loadComponent: () => import('./files-uploader/files-uploader.component').then((c) => c.FilesUploaderComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FileUploadRoutingModule {}
