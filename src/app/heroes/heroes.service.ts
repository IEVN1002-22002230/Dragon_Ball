import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { DragonBallApiResponse, IHeroes } from './heroes';

@Injectable({
  providedIn: 'root',
})
export class HeroesService {
  private readonly apiUrl = 'https://dragonball-api.com/api/characters?limit=50';

  constructor(private http: HttpClient) {}

  getHeroes(): Observable<IHeroes[]> {
    return this.http.get<DragonBallApiResponse | IHeroes[]>(this.apiUrl).pipe(
      map((response) => {
        if (Array.isArray(response)) {
          return response;
        }
        return response.items ?? [];
      })
    );
  }
}