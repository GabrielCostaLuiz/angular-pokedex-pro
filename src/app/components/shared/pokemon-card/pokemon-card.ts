import { Component, input } from '@angular/core';
import { Pokemonsprite } from '@app/models/pokemon.model';
import { NgClass } from "@angular/common";

@Component({
  selector: 'app-pokemon-card',
  imports: [NgClass],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css',
})
export class PokemonCard {
  sprites = input.required<Pokemonsprite[]>();
  name = input.required<string>();
  pokeId = input.required<number>();
}
