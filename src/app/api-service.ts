import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'https://dummyjson.com/recipes';

  constructor(private http: HttpClient) {}

  getRecipes() {
    return this.http.get<any>(this.baseUrl);
  }
}
