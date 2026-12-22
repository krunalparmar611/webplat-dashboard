import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { NavItem } from '../../core/models/dashboard.models';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Input() open = true;
  @Input() primaryNav: NavItem[] = [];
  @Input() secondaryNav: NavItem[] = [];
  @Input() darkMode = false;

  @Output() toggle = new EventEmitter<void>();
  @Output() darkModeChange = new EventEmitter<boolean>();

  activeItem = 'Dashboard';
  isMobile = window.innerWidth < 992;

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth < 992;
  }

  select(item: NavItem): void {
    this.activeItem = item.label;
    // On small screens the drawer closes after picking a menu item.
    if (this.isMobile && this.open) {
      this.toggle.emit();
    }
  }

  onDarkModeToggle(event: Event): void {
    this.darkModeChange.emit((event.target as HTMLInputElement).checked);
  }
}
