import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { ThemeService } from './services/theme.service';
import { NotificationService } from './services/notification.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  showDropdown = false;
  showNotifications = false;
  @ViewChild('profileMenu') profileMenu!: ElementRef;
  @ViewChild('notificationMenu') notificationMenu!: ElementRef;

  constructor(
    public authService: AuthService,
    public themeService: ThemeService,
    public notificationService: NotificationService
  ) { }

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
    if (this.showDropdown) this.showNotifications = false;
  }

  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
    if (this.showNotifications) this.showDropdown = false;
  }

  @HostListener('document:click', ['$event'])
  clickout(event: any) {
    if (this.showDropdown && this.profileMenu && !this.profileMenu.nativeElement.contains(event.target)) {
      this.showDropdown = false;
    }
    if (this.showNotifications && this.notificationMenu && !this.notificationMenu.nativeElement.contains(event.target)) {
      this.showNotifications = false;
    }
  }

  getInitials(): string {
    const user = this.authService.getUser();
    if (!user || !user.username) return '';
    return user.username.substring(0, 2).toUpperCase();
  }

  logout() {
    this.showDropdown = false;
    this.authService.logout();
  }
}
