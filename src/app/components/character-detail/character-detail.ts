import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnInit, signal } from '@angular/core';
import { DragonBallService } from '../../services/dragon-ball';
import { Character } from '../../models/character.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-character-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './character-detail.html',
  styleUrls: ['./character-detail.css']
})
export class CharacterDetailComponent implements OnInit {
  isLoading = signal<boolean>(false);
  character = signal<Character | undefined>(undefined);
  errorMessage = signal<string>('');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dbService: DragonBallService
  ) {}

  ngOnInit(): void {
    this.isLoading.set(true);
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.dbService.getCharacterById(id).subscribe({
      next: (data) => {
        this.character.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/characters']);
  }
}