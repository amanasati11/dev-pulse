import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Navbar {
  hideUserMenu = signal(true);

  toggleNavbarMenu() {
    this.hideUserMenu.set(!this.hideUserMenu());
  }
}
