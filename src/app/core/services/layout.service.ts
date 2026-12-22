import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

/** Shared UI state: sidebar open/collapsed and dark mode. */
@Injectable({ providedIn: 'root' })
export class LayoutService {
  private readonly sidebarOpenSubject = new BehaviorSubject<boolean>(window.innerWidth >= 992);
  readonly sidebarOpen$ = this.sidebarOpenSubject.asObservable();

  private readonly darkModeSubject = new BehaviorSubject<boolean>(false);
  readonly darkMode$ = this.darkModeSubject.asObservable();

  get sidebarOpen(): boolean {
    return this.sidebarOpenSubject.value;
  }

  toggleSidebar(): void {
    this.sidebarOpenSubject.next(!this.sidebarOpenSubject.value);
  }

  setSidebar(open: boolean): void {
    this.sidebarOpenSubject.next(open);
  }

  toggleDarkMode(enabled: boolean): void {
    this.darkModeSubject.next(enabled);
    document.body.classList.toggle('theme-dark', enabled);
  }
}
