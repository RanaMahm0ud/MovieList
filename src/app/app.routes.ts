import { Routes } from '@angular/router';
import { MoviesList } from './movies-list/movies-list';



export const routes: Routes = [ 
    { path: 'movies', component: MoviesList},
    { path: '', redirectTo: '/movies', pathMatch: 'full' },

    { path: '**', redirectTo: '/movies' }
];
