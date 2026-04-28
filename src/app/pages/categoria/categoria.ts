import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { NavbarComponent } from '../../layout/navbar-component/navbar-component';
import { RouterLink } from '@angular/router';
import { Categoria as CategoriaInterface } from '../../models/categoria';
import { NgFor } from '@angular/common';
import { PreloadHelp } from '../../services/helps/preload-help';
import { CategoriaApi } from '../../services/apis/categoria-api';
import { ToastHelp } from '../../services/helps/toast-help';

@Component({
	selector: 'app-categoria',
  	imports: [NavbarComponent, RouterLink, NgFor],
	templateUrl: './categoria.html',
	styleUrl: './categoria.sass',
})
export class Categoria {

	private http    = inject(CategoriaApi);
	private preload = inject(PreloadHelp);
	private toast   = inject(ToastHelp);
	private cdr     = inject(ChangeDetectorRef);

	public categorias: CategoriaInterface[] = [];

	ngOnInit() {
		this.http.index().subscribe({
			next: (r) => {
				this.categorias = r;
				this.cdr.detectChanges();
			},
			error: (e) => {
				this.toast.show('Erro ao carregar categorias', 'error');
			},
			complete: () => {
				this.preload.hide();
			}
		});
	}

}
