import { Component } from '@angular/core';
import { Movieslist } from '../services/movieslist';
import { CommonModule} from '@angular/common';
import { RouterLink } from '@angular/router';
import { Movie } from '../movie-model';

@Component({
  selector: 'app-movies-list',
  imports: [CommonModule,RouterLink],
  templateUrl: './movies-list.html',
  styleUrl: './movies-list.css'
})

export class MoviesList {
  listOfMovies: Movie[] = [];
  paginatedMovies: Movie[] = [];
  favorites = new Set<number>();

  totalPages = 1;
  currentPage = 1;
  limit = 12; 
  pageNumbers: number[] = [];

  constructor(private movServObj: Movieslist) {}

  ngOnInit() {
    this.movServObj.getMovies().subscribe({
      next: (data) => {
        this.listOfMovies = data.map((movie: any) => ({
          ...movie,
          imgURL: `http://localhost:3000/${movie.imgURL}`,
          date: new Date(movie.date.split('/').reverse().join('-'))
        }));
        this.totalPages = Math.ceil(this.listOfMovies.length / this.limit);
        this.pageNumbers = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        this.updatePage(); 
      },
      error: (err) => console.error('Error fetching movies:', err)
    });
  }


  updatePage() {
    const start = (this.currentPage - 1) * this.limit;
    const end = this.currentPage * this.limit;
    this.paginatedMovies = this.listOfMovies.slice(start, end);
  }
  goToPage(page: number): void {
    this.currentPage = page;
    this.updatePage();
  }
  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePage();
    }
  }
  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePage();
    }
  }


  /**  favorite */
  Fav(movieId: number,event?: Event) {
    event?.stopPropagation()
    event?.preventDefault();
    this.favorites.has(movieId)
      ? this.favorites.delete(movieId)
      : this.favorites.add(movieId); 
  }
  isFavorite(movieId: number): boolean {
    return this.favorites.has(movieId);
  }

  
}
