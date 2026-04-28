import { Injectable, signal } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class PreloadHelp {

	visible = signal(true);

	show(): void {
		this.visible.set(true);
	}

	hide(): void {
		this.visible.set(false);
	}

}
