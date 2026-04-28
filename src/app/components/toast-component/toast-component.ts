import { Component, inject } from '@angular/core';
import { ToastHelp } from '../../services/helps/toast-help';
import { NgClass } from '@angular/common';

@Component({
	selector: 'app-toast-component',
	imports: [NgClass],
	templateUrl: './toast-component.html',
	styleUrl: './toast-component.sass',
})
export class ToastComponent {

	public toastService = inject(ToastHelp);

	salvar() {
		this.toastService.show('Salvo com sucesso!', 'success');
	}
}
