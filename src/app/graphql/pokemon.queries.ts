import { gql } from "apollo-angular";

export const GET_POKEMONS = gql`
  query GetPokemons($limit: Int, $offset: Int) {
    pokemon(limit: $limit, offset: $offset) {
        id
        name
        pokemonsprites {
            sprites
        }
    }
  pokemon_aggregate {
        aggregate {
            count
        }
    }
   
}
`;

export const GET_POKEMON = gql`
  query GetPokemon($limit: Int, $name: String, $offset: Int) {
    pokemon(limit: $limit, where: { name: { _iregex: $name } }, offset: $offset) {
        id
        name
        pokemonsprites {
            sprites
        }
    }
    
    pokemon_aggregate(where: { name: { _iregex: $name } }) {
      aggregate {
        count
      }
    }
  }
`;
