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
        path: 'text-editor',
        loadComponent: () => import('./text-editor/text-editor.component').then((c) => c.TextEditorComponent),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'quill-editor',
        loadComponent: () => import('./quill-editor/quill-editor.component').then((c) => c.QuillEditorComponent),
        data: { roles: [Role.Admin, Role.User] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EditorRoutingModule {}
