import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BackgroundComponent } from './layout/background-component/background-component';
import { NavbarComponent } 		from './layout/navbar-component/navbar-component';
import { PreloadComponent } from './layout/preload-component/preload-component';
import { ToastComponent } from './components/toast-component/toast-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, BackgroundComponent, NavbarComponent, PreloadComponent, ToastComponent],
  templateUrl: './app.html',
  styleUrl: './app.sass'
})
export class App {
  protected readonly title = signal('life-app');
}
