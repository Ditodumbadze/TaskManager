
export type UserRole = 'რედაქტორი' | 'ადმინისტრატორი' | 'მომხმარებელი' | 'სტაჟიორი';

export type UserStatus = 'აქტიური' | 'არააქტიური';

export type UserStatusFilter = 'ყველა' | UserStatus;

export interface UserModal {
  id: number;
  name: string;
  lastName: string;
  email: string;
  mobile: string;
  address: string;
  password?: string;
  role: UserRole;
  status: UserStatus;
  avatar: string;
  created: string;
  updated: string;
}

export type UserModel = UserModal;


