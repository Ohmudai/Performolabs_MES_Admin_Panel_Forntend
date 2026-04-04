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
  isMainParent?: boolean; // specify if item is main parent
}

export const NavigationItems: NavigationItem[] = [
  {
    id: 'user_managemnet',
    title: 'User Management',
    type: 'group',
    icon: 'feather icon-settings',
    role: [Role.Admin, Role.User],
    children: [
      {
        id: 'user_management',
        title: 'User Management',
        type: 'collapse',
        icon: 'feather icon-briefcase',
        role: [Role.Admin, Role.User],
        children: [
          {
            id: 'view_user',
            title: 'View Users',
            type: 'item',
            url: '/admin/users/list'
          },
          {
            id: 'add_user',
            title: 'Add Users',
            type: 'item',
            url: '/admin/users/add'
          }
        ]
      }
    ]
  }
];
