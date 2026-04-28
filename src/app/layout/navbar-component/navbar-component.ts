import { Component } from '@angular/core';

@Component({
	selector: 'app-navbar-component',
	standalone: true,
	imports: [],
	templateUrl: './navbar-component.html',
	styleUrl: './navbar-component.sass',
})
export class NavbarComponent {

	public user: string = 'não identificado';

}
