import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Genre } from '../../models/genre.model';

@Injectable({
  providedIn: 'root',
})
export class GenreService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/genres`;
  
  getAllGenres() : Observable<Genre[]> {
    return this.http.get<Genre[]>(this.apiUrl);
  }
}
