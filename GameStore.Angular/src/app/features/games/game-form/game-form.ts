import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { GameService } from '../../../core/services/game.service';
import { GenreService } from '../../../core/services/genre.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Genre } from '../../../models/genre.model';
import { form } from '@angular/forms/signals';
import { LoadingSpinner } from '../../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-game-form',
  imports: [LoadingSpinner, ReactiveFormsModule],
  templateUrl: './game-form.html',
  styleUrl: './game-form.css',
})
export class GameForm implements OnInit {
  private readonly gameService = inject(GameService);
  private readonly genreService = inject(GenreService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  // Reactive state
  protected readonly genres = signal<Genre[]>([]);
  protected readonly loading = signal<boolean>(false);
  protected readonly formError = signal<string | null>(null);
  protected readonly submitting = signal<boolean>(false);
  protected readonly gameId = signal<number | null>(null);

  // Computed properties
  protected readonly isEditMode = computed(() => this.gameId() !== null);

  // Reactive form
  protected gameForm!: FormGroup;

  constructor() {
    this.gameForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      genreId: ['', [Validators.required]],
      price: [null, [Validators.required, Validators.min(1)]],
      releaseDate: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.loadGenres();
    this.checkEditMode();
  }

  private checkEditMode(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id && !isNaN(Number(id))) {
      this.gameId.set(Number(id));
      this.loadGameForEdit(Number(id));
    }
  }

  private loadGenres(): void {
    this.genreService.getAllGenres().subscribe({
      next: (genres) => this.genres.set(genres),
      error: (err) => {
        console.error('Error loading genres:', err);
        this.formError.set('Failed to load genres');
      },
    });
  }

  private loadGameForEdit(id: number): void {
    this.loading.set(true);

    this.gameService.getGameById(id).subscribe({
      next: (game) => {
        this.gameForm.patchValue({
          name: game.name,
          genreId: game.genreId,
          price: game.price,
          releaseDate: game.releaseDate,
        });
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading game details:', err);
        this.formError.set('Failed to load game details');
        this.loading.set(false);
      },
    });
  }

  protected isFieldInvalid(filename: string): boolean {
    const control = this.gameForm.get(filename);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  protected onSubmit(): void {
    if (this.gameForm.invalid) {
      Object.keys(this.gameForm.controls).forEach((key) => {
        this.gameForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.submitting.set(true);
    this.formError.set(null);

    const formValue = this.gameForm.value;

    if (this.isEditMode()) {
      // Update existing game
      this.gameService.updateGame(this.gameId()!, formValue).subscribe({
        next: () => {
          this.router.navigate(['/games', this.gameId()]);
        },
        error: (err) => {
          console.error('Error updating game:', err);
          this.formError.set(err.message || 'Failed to update game. Please try again.');
          this.submitting.set(false);
        },
      });
    } else {
      // Create new game
      this.gameService.createGame(formValue).subscribe({
        next: (result) => {
          this.router.navigate(['/games', result.id]);
        },
        error: (err) => {
          console.error('Error creating game:', err);
          this.formError.set(err.message || 'Failed to create game. Please try again.');
          this.submitting.set(false);
        },
      });
    }
  }

  protected onCancel(): void {
    if (this.isEditMode()) {
      this.router.navigate(['/games', this.gameId()]);
    } else {
      this.router.navigate(['/games']);
    }
  }
}
