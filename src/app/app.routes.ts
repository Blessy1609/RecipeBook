import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Recipes } from './pages/recipes/recipes';
import { RecipeDetails } from './pages/recipe-details/recipe-details';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
    {
        path:'',
        component:Home
    },
    {
        path:'rec',
        component:Recipes
    },
    {
        path:'recipes/:id',
        component: RecipeDetails
    },
    {
        path:'about',
        component:About
    },
    {
        path:'contact',
        component:Contact
    }
];
