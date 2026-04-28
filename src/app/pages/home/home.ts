import { NavbarComponent } from './../../layout/navbar-component/navbar-component';
import { Component, inject } from '@angular/core';
import { RouterLink } from "@angular/router";
import { PreloadHelp } from '../../services/helps/preload-help';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NavbarComponent, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.sass',
})
export class Home {

	private prelaod = inject(PreloadHelp);

	ngAfterViewInit() {
		this.prelaod.hide();
	}

}
