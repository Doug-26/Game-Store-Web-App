import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { GameSummary } from './models/game.model';
import { GameService } from './core/services/game.service';
import { Header } from './shared/components/header/header';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Header, RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit {
  protected readonly title = signal('GameStore.Angular');
  protected readonly games = signal<GameSummary[]>([]);

  private readonly gameService = inject(GameService);

  ngOnInit(): void {
    this.gameService.getAllGames().subscribe({
      next: (game) => {
        console.log(game);
        this.games.set(game);
      },
      error: (err) => console.error('Error fetching games:', err),
    });
  }
}
