import { Component, OnInit, signal } from '@angular/core';
import { DragonBallService } from '../../services/dragon-ball';
import { Character } from '../../models/character.interface';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './character-list.html',
  styleUrl: './character-list.css',
})
export class CharacterListComponent implements OnInit {
  characters = signal<Character[]>([]);
  isLoading = signal<boolean>(false);
  errorMessage = signal<string>('');

  currentPage = signal<number>(1);
  totalPages = signal<number>(1);

  searchTerm: string = '';
  private searchTimeout: any;

  constructor(private dbService: DragonBallService) {}

  ngOnInit(): void {
    this.loadCharacters();
  }

  loadCharacters(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.dbService.getCharacters(this.currentPage(), this.searchTerm).subscribe({
      next: (response: any) => {
        console.log('API:', response);

        try {
          if (Array.isArray(response)) {
            this.characters.set(response);
            this.totalPages.set(1);
          } else if (response && typeof response === 'object') {
            this.characters.set(response.items || []);
            this.totalPages.set(response.meta?.totalPages || 1);
            this.currentPage.set(response.meta?.currentPage || 1);
          } else {
            this.characters.set([]);
          }
        } catch (error) {
          console.error('Error interno leyendo los datos:', error);
          this.errorMessage.set('Hubo un problema procesando la información.');
        }

        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error de red o del servidor:', err);
        this.errorMessage.set(err.message);
        this.characters.set([]);
        this.isLoading.set(false);
      }
    });
  }

  onSearchChange(event: any): void {
    this.searchTerm = event.target.value;
    this.currentPage.set(1);

    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }

    this.searchTimeout = setTimeout(() => {
      this.loadCharacters();
    }, 500);
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
      this.loadCharacters();
    }
  }

  previousPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
      this.loadCharacters();
    }
  }
}