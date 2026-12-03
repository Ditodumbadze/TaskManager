import { effect, Injectable, signal } from "@angular/core";
import { UserModal } from "../models/user-model";


@Injectable({
  providedIn: 'root'
})

export class Users {

  private readonly storageKey = 'users';


  constructor() {
    effect(() => {
      localStorage.setItem(
        this.storageKey,
        JSON.stringify(this.Userdata()));
    })
  }


  Userdata = signal<UserModal[]>([{

    id: 0,
    name: "დიტო",
    lastName: "დუმბაძე",
    email: "dumbadzedito@gmail.com",
    mobile: "123456789",
    address: "ozurgeti",
    password: "123456",
    role: "ადმინისტრატორი",
    status: "აქტიური",
    avatar: 'users/user-1.jpg',
    created: '2024-06-10T12:00:00Z',
    updated: '2024-06-10T12:00:00Z',
  },{
    id: 1,
    name: "სახელი-1",
    lastName: "გვარი-1",
    email: "ელექტრონული_ფოსტა@example.com",
    mobile: "123456789",
    address: "მისამართი_1",
    password: "123456",
    role: "რედაქტორი",
    status: "აქტიური",
    avatar: "users/user-2.jpg",
    created: '2024-06-10T12:00:00Z',
    updated: '2024-06-10T12:00:00Z',
  },{
    id: 2,
    name: "სახელი-2",
    lastName: "გვარი-2",
    email: "ელექტრონული_ფოსტა_2@example.com",
    mobile: "123456789",
    address: "მისამართი_2",
    password: "123456",
    role: "მომხმარებელი",
    status: 'არააქტიური',
    avatar: "users/user-3.jpg",
    created: '2024-06-10T12:00:00Z',
    updated: '2024-06-10T12:00:00Z',
  },{
    id: 3,
    name: "სახელი-3",
    lastName: "გვარი-3",
    email: "ელექტრონული_ფოსტა_3@example.com",
    mobile: "123456789",
    address: "მისამართი_3",
    password: "123456",
    role: "სტაჟიორი",
    status: 'აქტიური',
    avatar: "users/user-4.jpg",
    created: '2024-06-10T12:00:00Z',
    updated: '2024-06-10T12:00:00Z',
  },{
    id: 4,
    name: "სახელი-4",
    lastName: "გვარი-4",
    email: "ელექტრონული_ფოსტა_4@example.com",
    mobile: "123456789",
    address: "მისამართი_4",
    password: "123456",
    role: "სტაჟიორი",
    status: 'არააქტიური',
    avatar: "users/user-5.jpg",
    created: '2024-06-10T12:00:00Z',
    updated: '2024-06-10T12:00:00Z',
  }])


}