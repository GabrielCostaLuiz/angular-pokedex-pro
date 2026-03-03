import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Apollo } from 'apollo-angular';
import { GET_POKEMON, GET_POKEMONS } from '@app/graphql/pokemon.queries';
import { Pokemon, PokemonResponse, PokemonRoot } from '@app/models/pokemon.model';

@Injectable({
  providedIn: 'root' // Isso diz ao Angular que o serviço é Global (Singleton)
})
export class PokemonService {
  //REST################
  // private readonly http = inject(HttpClient);
  // private readonly baseUrl = 'https://pokeapi.co/api/v2';
  
  private apollo = inject(Apollo);


  // Opção 1: Usando Promises (parecido com o que você faria no Axios)
  // Útil se você quiser usar async/await
  // async getPokemonList(limit: number = 20) {
  //   const response = await firstValueFrom(
  //     this.http.get<any>(`${this.baseUrl}/pokemon?limit=${limit}`)
  //   );
  //   const poke2 = await this.getPokemon(limit);
  //   console.log(poke2)
  //   return response.results;
  // }

  //GraphQL################
  
  async getPokemonsList(limit: number = 20, offset: number = 0) {
    // Usamos o watchQuery para observar os dados
    const source$ = this.apollo.query<{ pokemon: PokemonRoot[], pokemon_aggregate: any }>({
      query: GET_POKEMONS,
      variables: { limit, offset }
    });
    // Traduzimos para Promise (como você gosta!) usando firstValueFrom
    const result = await firstValueFrom(source$);

    return {
      pokemons: result.data?.pokemon,
      count: result.data?.pokemon_aggregate.aggregate.count
    }
  }

  async getPokemon(limit: number, name: string, offset: number) {
    const source$ = this.apollo.query<{ pokemon: PokemonRoot[], pokemon_aggregate: any }>({
    query: GET_POKEMON,
    variables: { limit, name, offset }
  });
    const result = await firstValueFrom(source$);

    return {
      pokemons: result.data?.pokemon,
      count: result.data?.pokemon_aggregate.aggregate.count
    }
  }

}
