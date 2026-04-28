export interface Categoria {
	id: number|null;
	nome: string;
	icone?: string;
	categoriaPai?: Categoria|null;
}
