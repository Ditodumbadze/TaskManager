
export interface UserModal {
  id: number,
  name: string,
  lastName: string,
  email: string,
  mobile: string,
  address: string,
  password: string,
  role: 'რედაქტორი' | 'ადმინისტრატორი' | 'მომხმარებელი' | 'სტაჟიორი',
  status: 'აქტიური' | 'არააქტიური',
  avatar: string,
  created: string,
  updated: string,
}


