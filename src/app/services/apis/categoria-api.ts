import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Categoria as CategoriaInterface } from '../../models/categoria';
@Injectable({
	providedIn: 'root',
})
export class CategoriaApi {

	private url = 'http://192.168.1.5:8080/categorias';

	constructor(private http: HttpClient) {}

	getSelectable(): Observable<CategoriaInterface[]> {
		return this.http.get<CategoriaInterface[]>(`${this.url}?selectable=true`);
	}

	save(categoria: CategoriaInterface): Observable<CategoriaInterface> {
		if (categoria.id) {
			return this.http.put<CategoriaInterface>(`${this.url}/${categoria.id}`, categoria);
		} else {
			return this.http.post<CategoriaInterface>(this.url, categoria);
		}
	}

	index(): Observable<CategoriaInterface[]> {
		return this.http.get<CategoriaInterface[]>(this.url);
	}

	getById(id: number): Observable<CategoriaInterface> {
		return this.http.get<CategoriaInterface>(`${this.url}/${id}`);
	}

}
