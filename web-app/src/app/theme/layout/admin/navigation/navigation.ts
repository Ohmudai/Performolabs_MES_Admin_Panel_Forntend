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
        id: 'company_management',
        title: 'Company Details',
        type: 'collapse',
        icon: 'feather icon-briefcase',
        role: [Role.Admin, Role.SuperAdmin],
        children: [
          {
            id: 'company_view_user',
            title: 'View Companies',
            type: 'item',
            url: '/admin/company/list'
          },
          {
            id: 'company_add_user',
            title: 'Add Companies',
            type: 'item',
            url: '/admin/company/add'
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
        ]
      }
    ]
  },
  {
    id: 'admin_user_management_group',
    title: 'Admin Users',
    type: 'group',
    icon: 'feather icon-settings',
    role: [Role.Admin, Role.SuperAdmin],
    isMainParent: true,
    children: [
      {
        id: 'admin_user_management',
        title: 'User Management',
        type: 'collapse',
        icon: 'feather icon-briefcase',
        role: [Role.Admin, Role.SuperAdmin],
        children: [
          {
            id: 'admin_view_user',
            title: 'View Admin Users',
            type: 'item',
            url: '/admin/admin_users/list'
          },
          {
            id: 'admin_add_user',
            title: 'Add Admin Users',
            type: 'item',
            url: '/admin/admin_users/add'
          }
        ]
      }
    ]
  },
  // {
  //   id: 'tenant_management_group',
  //   title: 'Unit Management',
  //   type: 'group',
  //   icon: 'feather icon-settings',
  //   role: [Role.Admin, Role.SuperAdmin],
  //   children: [
  //     {
  //       id: 'tenant_management',
  //       title: 'Unit Details',
  //       type: 'collapse',
  //       icon: 'feather icon-briefcase',
  //       role: [Role.Admin, Role.SuperAdmin],
  //       children: [
  //         {
  //           id: 'tenant_view_user',
  //           title: 'View Units',
  //           type: 'item',
  //           url: '/admin/tenant/list'
  //         },
  //         {
  //           id: 'tenant_add_user',
  //           title: 'Add Units',
  //           type: 'item',
  //           url: '/admin/tenant/add'
  //         }
  //       ]
  //     }
  //   ]
  // },
  {
    id: 'tenant_management_group',
    title: 'Role Management',
    type: 'group',
    icon: 'feather icon-settings',
    role: [Role.Admin, Role.SuperAdmin],
    children: [
      {
        id: 'roles_management',
        title: 'Role Management',
        type: 'collapse',
        icon: 'feather icon-briefcase',
        role: [Role.Admin, Role.SuperAdmin],
        children: [
          {
            id: 'role_view',
            title: 'View Roles',
            type: 'item',
            url: '/admin/roles/list'
          },
          {
            id: 'role_add',
            title: 'Add Roles',
            type: 'item',
            url: '/admin/roles/add'
          }
        ]
      }
    ]
  },
  {
    id: 'terms_and_conditions_management_group',
    title: 'Terms and Conditions',
    type: 'group',
    icon: 'feather icon-settings',
    role: [Role.Admin, Role.SuperAdmin],
    isMainParent: true,
    children: [
      {
        id: 'terms_and_conditions_management',
        title: 'T&C Management',
        type: 'collapse',
        icon: 'feather icon-briefcase',
        role: [Role.Admin, Role.SuperAdmin],
        children: [
          {
            id: 'terms_and_conditions_view',
            title: 'View',
            type: 'item',
            url: '/admin/terms-and-conditions/list'
          },
          {
            id: 'terms_and_conditions_add',
            title: 'Add',
            type: 'item',
            url: '/admin/terms-and-conditions/add'
          }
        ]
      }
    ]
  },
  {
    id: 'tenant_management_group',
    title: 'Department Management',
    type: 'group',
    icon: 'feather icon-settings',
    role: [Role.Admin, Role.SuperAdmin],
    children: [
      {
        id: 'department_management',
        title: 'Departments',
        type: 'collapse',
        icon: 'feather icon-briefcase',
        role: [Role.Admin, Role.SuperAdmin],
        children: [
          {
            id: 'department_view',
            title: 'View Departments',
            type: 'item',
            url: '/admin/department/list'
          },
          {
            id: 'department_add',
            title: 'Add Departments',
            type: 'item',
            url: '/admin/department/add'
          }
        ]
      }
    ]
  },
  {
    id: 'menu_mgmt',
    title: 'Menu Management',
    type: 'group',
    icon: 'feather icon-settings',
    role: [Role.Admin, Role.SuperAdmin],
    children: [
      {
        id: 'menu',
        title: 'Menu',
        type: 'collapse',
        icon: 'feather icon-briefcase',
        role: [Role.Admin, Role.SuperAdmin],
        children: [
          {
            id: 'menu',
            title: 'Menu',
            type: 'item',
            url: '/admin/menu_mgmt/menu_group/list'
          }
        ]
      }
    ]
  },
  {
    id: 'export_management_group',
    title: 'Export',
    type: 'group',
    icon: 'feather icon-download',
    role: [Role.Admin, Role.SuperAdmin],
    children: [
      {
        id: 'export_company',
        title: 'Company Export',
        type: 'item',
        url: '/admin/export/company-export'
      }
    ]
  },
  {
    id: 'api_mgmt',
    title: 'Api Management',
    type: 'group',
    icon: 'feather icon-settings',
    role: [Role.Admin, Role.SuperAdmin],
    children: [
      {
        id: 'company_auth',
        title: 'Api',
        type: 'collapse',
        icon: 'feather icon-briefcase',
        role: [Role.Admin, Role.SuperAdmin],
        children: [
          {
            id: 'menu',
            title: 'Auth Type config',
            type: 'item',
            url: '/admin/api_mgmt/company_auth/list'
          },
          {
            id: 'api_config',
            title: 'API Config',
            type: 'item',
            url: '/admin/api_mgmt/api/list'
          }
        ]
      }
    ]
  },
  {
    id: 'actitvity_log_management',
    title: 'Activity Log Management',
    type: 'group',
    icon: 'feather icon-settings',
    role: [Role.Admin, Role.SuperAdmin],
    children: [
      {
        id: 'activity_log',
        title: 'Activity Log',
        type: 'collapse',
        icon: 'feather icon-briefcase',
        role: [Role.Admin, Role.SuperAdmin],
        children: [
          {
            id: 'user_activity_log',
            title: 'User Activity Log',
            type: 'item',
            url: '/admin/activity-log/list'
          },
          
        ]
      }
    ]
  }
];
