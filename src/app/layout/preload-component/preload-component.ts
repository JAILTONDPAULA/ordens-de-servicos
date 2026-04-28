import { Component, inject, signal } from '@angular/core';
import { PreloadHelp } from '../../services/helps/preload-help';

@Component({
	selector: 'app-preload-component',
	imports: [],
	templateUrl: './preload-component.html',
	styleUrl: './preload-component.sass',
})
export class PreloadComponent {
	visible = inject(PreloadHelp);
}
