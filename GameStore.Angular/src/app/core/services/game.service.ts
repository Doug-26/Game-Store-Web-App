import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { CreateGame, GameDetails, GameSummary, UpdateGame } from '../../models/game.model';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private readonly http = inject(HttpClient);

  getAllGames(): Observable<GameSummary[]> {
    return this.http.get<GameSummary[]>('/games');
  }

  getGameById(id: number): Observable<GameDetails> {
    return this.http.get<GameDetails>(`/games/${id}`);
  }

  createGame(game: CreateGame): Observable<GameDetails> {
    return this.http.post<GameDetails>('/games', game);
  }

  updateGame(id: number, game: UpdateGame): Observable<void> {
    return this.http.put<void>(`/games/${id}`, game);
  }

  deleteGame(id: number): Observable<void> {
    return this.http.delete<void>(`/games/${id}`);
  }
}
