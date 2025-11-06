import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navigation-listener',
  template: `
    <div class="navigation-listener">
      <h3>Navigation Listener Component</h3>
      <p *ngIf="currentUrl">Current URL: {{ currentUrl }}</p>
      <p *ngIf="isNavigating">🔄 Đang chuyển trang...</p>
    </div>
  `,
  styles: [`
    .navigation-listener {
      padding: 1rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      background: #f9f9f9;
    }
  `]
})
export class NavigationListenerComponent implements OnInit, OnDestroy {
  currentUrl: string = '';
  isNavigating: boolean = false;
  private routerSub!: Subscription;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Lắng nghe các sự kiện của Router
    this.routerSub = this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.isNavigating = true;
        console.log('NavigationStart:', event.url);
        this.currentUrl = event.url;
        // Bạn có thể thực hiện logic khác ở đây, ví dụ: hiển thị loader
      }
      if (event instanceof NavigationEnd || event instanceof NavigationCancel 
        || event instanceof NavigationError
      ) {
        this.isNavigating = false;
        console.log('NavigationStart:', event.url);
        this.currentUrl = event.url;
        // Bạn có thể thực hiện logic khác ở đây, ví dụ: hiển thị loader
      }
    });
  }

  ngOnDestroy(): void {
    // Hủy đăng ký để tránh memory leak
    if (this.routerSub) {
      this.routerSub.unsubscribe();
    }
  }
}