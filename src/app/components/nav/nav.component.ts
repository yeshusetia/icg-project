import { Component } from '@angular/core';
import { navConfig, NavItemConfig } from './nav-config';

@Component({
  selector: 'app-nav',
  standalone: false,
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss',
})
export class NavComponent {
  isMobileMenuOpen = false;

  navItems: NavItemConfig[] = navConfig;

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}
