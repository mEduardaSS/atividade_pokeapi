import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Pokemon {
  name: string;
  url: string;
}




interface PokemonResponse {
  count: number;
  next: string;
  previous: string;
  results: Pokemon[];
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  private apiUrl = 'https://pokeapi.co/api/v2/pokemon?limit=20';

  constructor(private http: HttpClient) {}

  getPokemons(): Observable<PokemonResponse> {
    return this.http.get<PokemonResponse>(this.apiUrl);
  }
}
