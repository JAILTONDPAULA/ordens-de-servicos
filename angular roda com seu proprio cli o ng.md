
# CRIANDO PROJETO
Projeto em angular usa seu próprio CLI então faz necessário a instalação.

---
---
### iniciando um novo projeto
`ng new name-app --style=sass`

adicionar o **--style=sass** para o projeto iniciar configurado como sass.

### instalado sass após projeto criado

- instalando sass: `npm i sass`
- alterar todos **.css** para **.sass**
- no **angular.json** mudar **styles.css** para **style.sass**
- configurando novos componentes para iniciar como sass execute: `ng config schematics.@schematics/angular:component.style scss`
---
---
### Criando componente
`ng g c dir/name`

---
---
### Serviços
`ng g s service/dir/name-service`

---
---

### Compartilhamento do componente pai para o componente filho
`[name]="userName"`
- **[name]** como se chama a variável no componente filho.
- No componente filho declarar a variável assim: `@Input() name = "";`
- **"userName"** entre parenteses o nome da variável no componente pai.

### comunicado do componente filho para o componente pai

#### No componente filho
- (emit)="método()"
- precisa importar Output e um EventEmitter
- @Output changeNumber(): EventEmitter<any> = new EventEmmitter();
- emissor() {
	this.changeNumber.emit();
}
#### No componente pai

- (changeNumber)="onChangeNumber()" - método enviado - método do pai;

---
---
### Diretivas

- [ngStyle]="{color: red, font-size: 12px}"
- [ngClass]="variável" 
---
---

### Renderização conicional

- *ngIf="condicional"
- *ngIf="condicional; else componente(ng-template)"
---
---

### Eventos

- (click)="método"
- (emit)="método"
- (ngSubmit)="método()" - já vem com preventDefault configurado.
---
---

### Método padrão

- ngOnInit(): void
---
---

#### LOOP

- *ngFor="let i fo variável"
- @for para angular novo, não precisa importação.
---
---

### Operadores PIPE

- | uppercase
- | money
---
---

### Formulário

- FormsModule
- [(ngModel)]="variável do input"

#### No form
- Ter um nome `#formName="ngForm"`.
- Adicionar evento de submit `(ngSubmit)="método()"`.
- Classificar como formGroup `[formGroup]="momentForm"`.
```
momentForm!: FormGroup

ngOnInit() {
	this.momentForm = new FormGroup({
		id: new FormControl(''),
		nome: new FormControl('', [Validator.required]),
	})
}
```

#### No front

No input adicionar **formControlName** para vincular a propriedade.



---
---

### Rotas
- routerLink
- rota dinamica
```
	path: '/categoria/:id'
```
#### HTTP

- HttpClientModule
```
    	private apiUrl = `http://`
	
	constructor(private http: HttpClient) {}	

    	getAll(): Observable<any> {
        	return this.http.get<any[]>(this.apiurl)
	}

	getAll().subscrible((a) => {})
```

