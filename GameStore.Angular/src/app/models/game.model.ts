// Maps to backend DTOs: GameSummaryDTO, GameDetailsDTO, CreateGameDTOs, UpdateGameDTO

/**
 * Represents a game in list view (GET /games)
 * Maps to GameSummaryDTO
 */
export interface GameSummary {
  id: number;
  name: string;
  genre: string;
  price: number;
  releaseDate: string;
}

/**
 * Represents a single game details (GET /games/{id})
 * Maps to GameDetailsDTO
 */
export interface GameDetails {
  id: number;
  name: string;
  genreId: number;
  price: number;
  releaseDate: string;
}

/**
 * Payload for creating a new game (POST /games)
 * Maps to CreateGameDTOs
 */
export interface CreateGame {
  name: string;
  genreId: number;
  price: number;
  releaseDate: string;
}

/**
 * Payload for updating a game (PUT /games/{id})
 * Maps to UpdateGameDTO
 */
export interface UpdateGame {
  name: string;
  genreId: number;
  price: number;
  releaseDate: string;
}
