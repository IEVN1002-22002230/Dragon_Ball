import { Pipe, PipeTransform } from '@angular/core';
import { IHeroes } from '../heroes';

@Pipe({
  name: 'heroesFilter',
  standalone: false,
})
export class HeroesFilterPipe implements PipeTransform {
  transform(value: IHeroes[] | null, args: string): IHeroes[] {
    if (!value) {
      return [];
    }

    const filter = args ? args.toLocaleLowerCase().trim() : '';

    if (!filter) {
      return value;
    }

    return value.filter((hero: IHeroes) =>
      hero.name.toLocaleLowerCase().includes(filter)
    );
  }
}