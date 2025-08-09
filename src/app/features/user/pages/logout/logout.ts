import { Component, inject } from '@angular/core';
import { User } from '../../../../core/services/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  imports: [],
  templateUrl: './logout.html',
  styleUrl: './logout.css',
})
export class Logout {
  userService = inject(User);
  router = inject(Router);

  constructor() {
    // call userService
    this.userService.logout().subscribe({
      next: () => {
        this.userService.currentUser.set(undefined);
        this.router.navigateByUrl('login');
      },
    });
  }
}
