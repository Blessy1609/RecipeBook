import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-recipe-details',
  imports: [],
  templateUrl: './recipe-details.html',
  styleUrl: './recipe-details.css',
})
export class RecipeDetails implements OnInit {
    recipe: any;

    constructor(private route: ActivatedRoute) { }

    ngOnInit() {
        this.route.queryParams.subscribe(() => {})
        this.route.queryParams.subscribe((params) => {
            if (history.state && history.state.recipe) {
                this.recipe = history.state.recipe;
            }
        });
      }}