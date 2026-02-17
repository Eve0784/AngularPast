import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  readonly URL = 'https://pokeapi.co/api/v2/pokemon'

  constructor(private http: HttpClient) { }

  getData() {
    // return fetch(this.URL)
    // .then(resp => resp.json())
    // .then(data => data.results)
    // .then(results => results[0])
    // .then(pokemon => pokemon.name);

    return this.http.get<any>(this.URL).pipe(
      map(data => data.results)
      // map(results => results[0]),
      // map(pokemon => pokemon.name))
      )

  }
}
// il pipe sarebbe come il .then, e se voglio ottenere un data specifico dell'array dell'api si usa il map. nel primo esempio otteniamo il primo elemento e nel secondo il nome
// return this.http.get<any>(this.URL).pipe(
// map(data => data.results),             -------> uguale a map(data => data.results[0].name) e si eliminano le line di codice di sotto perche e compatto in una sola riga
//       map(results => results[0]),
//       map(pokemon => pokemon.name))
