import { Component } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { IHeroes } from '../heroes';
import { HeroesService } from '../heroes.service';

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  styleUrl: './heroes-list.css',
  templateUrl: './heroes-list.html',
})
export class HeroesList {
  imageWidth = 40;
  imageMargin = 2;
  muestraImage = true;
  listFilter = '';
  errorMsg = '';
  heroes$: Observable<IHeroes[]>;

  constructor(private heroesService: HeroesService) {
    this.heroes$ = this.heroesService.getHeroes().pipe(
      catchError(() => {
        this.errorMsg = 'No se pudieron cargar los personajes de la API.';
        return of([]);
      })
    );
  }

  showImage(): void {
    this.muestraImage = !this.muestraImage;
  }
}