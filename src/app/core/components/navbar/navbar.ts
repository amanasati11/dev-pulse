import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '../../services/user';
import { LoggedOutFunctionality } from './logged-out-functionality/logged-out-functionality';
import { LoggedInFunctionality } from './logged-in-functionality/logged-in-functionality';
import { User as FireAuthUser, user } from '@angular/fire/auth';
import { IUser } from '../../models/user.model';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, LoggedOutFunctionality, LoggedInFunctionality],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  userService = inject(User);
  constructor() {
    this.userService.user$.subscribe({
      next: (user: FireAuthUser | null) => {
        if (user) {
          const applicationUser: IUser = {
            email: user.email!,
            id: user.uid,
          };
          
          this.userService.currentUser.set(applicationUser);
        }
      },
    });
  }
}
