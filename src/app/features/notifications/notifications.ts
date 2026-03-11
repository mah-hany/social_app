import { Component, inject, PLATFORM_ID, OnInit } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ApiServices } from '../../core/services/api_services/api-services';
import { AppNotification } from '../../core/interfaces/appNotification/app-notification';
import { Navbar } from '../navbar/navbar';


@Component({
  selector: 'app-notifications',
  imports: [Navbar],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications implements OnInit {

  private readonly apiServices = inject(ApiServices);
  private readonly platformId = inject(PLATFORM_ID);
  token: any;
  activeTab: 'all' | 'unread' = 'all';
  notifications: AppNotification[] = [];
  unreadCount: number = 0; 

  get filteredNotifications() {
    return this.activeTab === 'unread'
      ? this.notifications.filter(n => !n.isRead)
      : this.notifications;
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.token = localStorage.getItem('token');
      this.getNotifications();
      this.getUnreadCount(); 
    }
  }

  getNotifications() {
    this.apiServices.getNotifications(this.token).subscribe({
      next: (res) => {
        this.notifications = res.data.notifications;
        console.log(this.notifications);
      },
      error: (err) => { console.log(err); }
    });
  }

  getUnreadCount() {
    this.apiServices.getUnreadCount(this.token).subscribe({
      next: (res) => {
        this.unreadCount = res.data.count;
      },
      error: (err) => { console.log(err); }
    });
  }
  markAsRead(id: string) {
    this.apiServices.markNotificationAsRead(this.token, id).subscribe({
      next: () => {
        const n = this.notifications.find(n => n._id === id);
        if (n) {
          n.isRead = true;
          this.unreadCount = Math.max(0, this.unreadCount - 1); // ✅ update count
        }
      },
      error: (err) => { console.log(err); }
    });
  }
  markAllAsRead() {
    this.apiServices.markAllNotificationsAsRead(this.token).subscribe({
      next: () => {
        this.notifications.forEach(n => n.isRead = true);
        this.unreadCount = 0; // ✅ reset count
      },
      error: (err) => { console.log(err); }
    });
  }
}