import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../api-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card implements OnInit {

  cards: any[] = [];

  constructor(
    private api_service: ApiService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.api_service.getRecipes().subscribe({
      next: (data: any) => {
        console.log(data);           // 👈 CHECK CONSOLE
        this.cards = data.recipes;   // ✅ CORRECT
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  viewRecipeDetail(recipe: any) {
    this.router.navigate(['/recipes', recipe.id], {
      state: { recipe }
    });
  }
}
