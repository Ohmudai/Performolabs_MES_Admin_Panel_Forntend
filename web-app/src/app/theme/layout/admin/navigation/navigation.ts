import { DOCS_LINK } from 'src/app/app-config';
import { Role } from 'src/app/theme/shared/_helpers/role';

export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  exactMatch?: boolean;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  badge?: {
    title?: string;
    type?: string;
  };
  children?: NavigationItem[];
  role?: string[];
  disabled?: boolean;
  isMainParent?: boolean;
}

export const NavigationItems: NavigationItem[] = [
  {
    id: 'company_management_group',
    title: 'Company Details',
    type: 'group',
    icon: 'feather icon-settings',
    role: [Role.Admin, Role.SuperAdmin],
    isMainParent: true,

    children: [
      {
        id: 'tenant_user_management',
        title: 'Company Details',
        type: 'collapse',
        icon: 'feather icon-briefcase',
        role: [Role.Admin, Role.SuperAdmin],
        children: [
          {
            id: 'tenant_view_user',
            title: 'View Users',
            type: 'item',
            url: '/admin/users/list'
          },
          {
            id: 'tenant_add_user',
            title: 'Add Users',
            type: 'item',
            url: '/admin/users/add'
          },
          {
            id: 'tenant_edit_user',
            title: 'Edit User',
            type: 'item',
            url: '/admin/users/edit/:id' // dynamic route param
          }
        ]
      }
    ]
  },
  {
    id: 'client_user_management_group',
    title: 'Client Users',
    type: 'group',
    icon: 'feather icon-settings',
    role: [Role.Admin, Role.SuperAdmin],
    isMainParent: true,
    children: [
      {
        id: 'client_user_management',
        title: 'User Management',
        type: 'collapse',
        icon: 'feather icon-briefcase',
        role: [Role.Admin, Role.SuperAdmin],
        children: [
          {
            id: 'client_view_user',
            title: 'View Users',
            type: 'item',
            url: '/admin/client_users/list'
          },
          {
            id: 'client_add_user',
            title: 'Add Users',
            type: 'item',
            url: '/admin/client_users/add'
          }
          // {
          //   id: 'client_edit_user',
          //   title: 'Edit User',
          //   type: 'item',
          //   url: '/admin/client_users/edit/:id'
          // }
        ]
      }
    ]
  }
  // {
  //   id: 'client_admin_management_group',
  //   title: 'Client Admins',
  //   type: 'group',
  //   icon: 'feather icon-settings',
  //   role: [Role.Admin, Role.SuperAdmin],
  //   isMainParent: true,
  //   children: [
  //     {
  //       id: 'client_admin_user_management',
  //       title: 'User Management',
  //       type: 'collapse',
  //       icon: 'feather icon-briefcase',
  //       role: [Role.Admin, Role.SuperAdmin],
  //       children: [
  //         {
  //           id: 'client_admin_view_user',
  //           title: 'View Users',
  //           type: 'item',
  //           url: '/client_user/users/list'
  //         },
  //         {
  //           id: 'client_admin_add_user',
  //           title: 'Add Users',
  //           type: 'item',
  //           url: '/client_user/users/add'
  //         },
  //         {
  //           id: 'client_admin_edit_user',
  //           title: 'Edit User',
  //           type: 'item',
  //           url: '/client_user/users/edit/:id'
  //         }
  //       ]
  //     }
  //   ]
  // },
  // {
  //   id: 'admin_panel_user_management_group',
  //   title: 'Admin Panel Users',
  //   type: 'group',
  //   icon: 'feather icon-settings',
  //   role: [Role.Admin, Role.SuperAdmin],
  //   isMainParent: true,
  //   children: [
  //     {
  //       id: 'admin_panel_user_management',
  //       title: 'User Management',
  //       type: 'collapse',
  //       icon: 'feather icon-briefcase',
  //       role: [Role.Admin, Role.SuperAdmin],
  //       children: [
  //         {
  //           id: 'admin_panel_view_user',
  //           title: 'View Users',
  //           type: 'item',
  //           url: '/admin/users/list'
  //         },
  //         {
  //           id: 'admin_panel_add_user',
  //           title: 'Add Users',
  //           type: 'item',
  //           url: '/admin/users/add'
  //         },
  //         {
  //           id: 'admin_panel_edit_user',
  //           title: 'Edit User',
  //           type: 'item',
  //           url: '/admin/users/edit/:id'
  //         }
  //       ]
  //     }
  //   ]
  // }
];
