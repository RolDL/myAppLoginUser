import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private storageKey = 'users';

  constructor() {}
  
  register(email: string, password: string): {success: boolean; message: string} {
    const users = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    
    //Validate if user already exists or not
    if (users.find((u: any) => u.email === email)) {
      return { success: false, message: 'User already exists' };
    }

    //Add new user
    users.push({ email, password });
    localStorage.setItem(this.storageKey, JSON.stringify(users));
    return { success: true, message: 'Registration successful' };
  }

  login(email: string, password: string): {success: boolean; message: string} {
    const users = JSON.parse(localStorage.getItem(this.storageKey) || '[]');

    //Validate user credentials
    const user = users.find((u: any) => u.email === email && u.password === password);
    if (user) {
      return { success: true, message: 'Login successful' };
    } else {
      return { success: false, message: 'Invalid email or password' };
    }
  }    
}
