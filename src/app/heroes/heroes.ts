export interface IHeroes {
  id: number;
  name: string;
  description: string;
  race: string;
  ki: string;
  image: string;
}

export interface DragonBallApiResponse {
  items: IHeroes[];
}