import { Role } from './role';

export class User {
  refresh_token!: string;
  token!: string;
  session_message?: string;
  user!: {
    username: string;
    firstName?: string;
    lastName?: string;
    id: string;
    email: string;
    password: string;
    name: string;
    role: Role;
  };
}
