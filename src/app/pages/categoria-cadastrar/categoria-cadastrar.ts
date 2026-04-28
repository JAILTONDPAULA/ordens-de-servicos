import { ChangeDetectorRef, Component, EventEmitter, inject, Output } from '@angular/core';
import { NavbarComponent } from '../../layout/navbar-component/navbar-component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Categoria as CategoriaInterface} from '../../models/categoria';
import { FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoriaApi } from '../../services/apis/categoria-api';
import { PreloadHelp } from '../../services/helps/preload-help';
import { ToastHelp } from '../../services/helps/toast-help';
import { NgClass } from '@angular/common';

@Component({
	selector: 'app-categoria-cadastrar',
	imports: [NavbarComponent, RouterLink, FormsModule, ReactiveFormsModule, NgClass],
	templateUrl: './categoria-cadastrar.html',
	styleUrl: './categoria-cadastrar.sass',
})
export class CategoriaCadastrar {

	public  categorias: CategoriaInterface[] = [];
	private http                             = inject(CategoriaApi);
	private cdr                              = inject(ChangeDetectorRef);
	private preload                          = inject(PreloadHelp);
	private toast 						     = inject(ToastHelp);
	private route                            = inject(ActivatedRoute);
	public  momentForm!: FormGroup;
	public  id = this.route.snapshot.paramMap.get('id');


	public categoria:CategoriaInterface = {
		id: null,
		icone: 'fa-store-alt',
		nome: '',
		categoriaPai: undefined,
	}

	ngOnInit() {
		this.momentForm = new FormGroup({
			id: new FormControl(this.categoria.id),
			nome: new FormControl(this.categoria.nome, [Validators.required]),
			icone: new FormControl(this.categoria.icone, [Validators.required]),
			categoriaPai: new FormControl(this.categoria.categoriaPai?.id||''),
		});

		if (this.id) {
			this.preload.show();
			this.http.getById(+this.id).subscribe({
				next: (r) => {
					this.categoria = r;
					this.momentForm.get('id')?.setValue(r.id);
					this.momentForm.get('nome')?.setValue(r.nome);
					this.momentForm.get('icone')?.setValue(r.icone);
					this.categoria.icone = r.icone || 'fa-store-alt';
					this.momentForm.get('categoriaPai')?.setValue(r.categoriaPai?.id || '');
					this.cdr.detectChanges();
				},
				error: (e) => {
					this.toast.show('Erro ao carregar categoria', 'error');
				},
				complete: () => {
					this.preload.hide();
				}
			});
		} else {
			this.preload.hide();
		}

	}

	ngAfterViewInit() {
		this.http.getSelectable().subscribe({
			next: (r) => {
				this.categorias = r;
				this.cdr.detectChanges();
			},
			error: (e) => {
				this.toast.show('Erro ao carregar categorias', 'error');
			}
		});
	}

	submit() {
		if (this.momentForm.invalid) {
			this.toast.show('Formulário inválido', 'error');
			return;
		}

		this.categoria = {
			id: this.momentForm.value.id,
			nome: this.momentForm.value.nome,
			icone: this.momentForm.value.icone,
			categoriaPai: this.categorias.find(c => c.id === +this.momentForm.value.categoriaPai) || null,
		}

		this.preload.show();

		this.http.save(this.categoria).subscribe({
			next: (r) => {
				this.toast.show('Categoria salva com sucesso!', 'success');
				this.categoria.id = r.id;
				this.momentForm.get('id')?.setValue(r.id);
				this.cdr.detectChanges();
			},
			error: (e) => {
				this.toast.show('Erro ao salvar categoria', 'error');
			},
			complete: () => {
				this.preload.hide();
			}
		});



	}

	selectIcone(icone: string) {
		this.categoria.icone = icone;
		this.momentForm.get('icone')?.setValue(icone);
		this.cdr.detectChanges();
	}

}
