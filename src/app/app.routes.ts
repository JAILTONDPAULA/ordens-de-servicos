import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Categoria } from './pages/categoria/categoria';
import { CategoriaCadastrar } from './pages/categoria-cadastrar/categoria-cadastrar';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
	path: 'categoria',
	component: Categoria,
  },
  {
	path: 'categoria/cadastrar',
	component: CategoriaCadastrar
  },
  {
	path: 'categoria/:id',
	component: CategoriaCadastrar
  }
];
