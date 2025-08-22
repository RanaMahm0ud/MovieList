import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Movie } from '../movie-model';


@Injectable({
  providedIn: 'root'
})
export class Movieslist {
  url ='http://localhost:3000/movies'
  constructor(private http: HttpClient) {}
  getMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.url);
  }

}