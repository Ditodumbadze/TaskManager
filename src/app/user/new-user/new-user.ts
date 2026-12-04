import { Component, inject, signal } from '@angular/core';
import { UserRole } from '../../models/user-model';
import { Users } from '../../service/userService';
import { newTask } from '../../service/taskService';



@Component({
  imports: [],
  selector: 'div[appnewuser]',
  styleUrl: './new-user.css',
  templateUrl: './new-user.html',
})
export class NewUser {
  private readonly data = inject(Users);
  private readonly taskService = inject(newTask);

  readonly roleOptions: UserRole[] = ['ადმინისტრატორი', 'რედაქტორი', 'მომხმარებელი', 'სტაჟიორი'];
  readonly formError = signal<string | null>(null);

  
  onCreateUser(
    nameInput: string,
    lastNameInput: string,
    emailInput: string,
    pass: string,
    repass: string,
    mobileInput: string,
    addressInput: string,
  ) {
    const name = nameInput.trim();
    const lastName = lastNameInput.trim();
    const email = emailInput.trim();
  
    if (!name || !lastName || !email || !pass) {
      this.formError.set('შეავსე სავალდებულო ველები');
      return;
    }
    if (!this.validateEmail(email)) {
      this.formError.set('ელფოსტა არასწორია');
      return;
    }
    if (pass !== repass) {
      this.formError.set('პაროლები არ ემთხვევა');
      return;
    }
  
    this.data.addUser({
      name,
      lastName,
      email,
      mobile: mobileInput,
      address: addressInput,
      role: 'მომხმარებელი',
    });
    this.formError.set(null);
  }

  private validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
