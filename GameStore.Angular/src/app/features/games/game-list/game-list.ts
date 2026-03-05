import { Component, inject, OnInit, signal } from '@angular/core';
import { GameService } from '../../../core/services/game.service';
import { GameSummary } from '../../../models/game.model';
import { RouterLink } from '@angular/router';
import { LoadingSpinner } from '../../../shared/components/loading-spinner/loading-spinner';
import { DatePipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-game-list',
  imports: [RouterLink, LoadingSpinner, DatePipe, DecimalPipe],
  templateUrl: './game-list.html',
  styleUrl: './game-list.css',
})
export class GameList implements OnInit {
  private readonly gameService = inject(GameService);

  // Reactive state using signals
  protected readonly games = signal<GameSummary[]>([]);
  protected readonly loading = signal<boolean>(true);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.LoadGames();
  }

  protected LoadGames(): void {
    this.loading.set(true);
    this.error.set(null);

    this.gameService.getAllGames().subscribe({
      next: (games) => {
        this.games.set(games);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load games. Please try again later.');
        this.loading.set(false);
      },
    });
  }
}
