import { computed, Injectable, signal } from '@angular/core';
import { User } from './user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly users: User[] = [
    {
      username: 'admin',
      password: 'Admin!',
      isAdmin: true
    },
    {
      username: 'pepe',
      password: '1234Pass',
      isAdmin: false
    }
  ];

  private readonly user = signal<User | undefined>(undefined);

  readonly isAdmin = computed(() => this.user()?.isAdmin);
  readonly isLoggedIn = computed(() => this.user() !== undefined);

  login(username: string, password: string) {
    const i = this.users.findIndex(u => u.username === username && u.password == password);
    if (i >= 0) {
      this.user.set(this.users[i]);
      return true;
    }
    return false;
  }
  
  logout() {
    this.user.set(undefined);
  }
}

