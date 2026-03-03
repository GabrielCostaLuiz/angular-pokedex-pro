import { ChangeDetectionStrategy, Component, inject, signal, OnInit, effect } from '@angular/core';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { IconComponent } from "../../components/shared/icon/icon";
import { PokemonService } from '../../services/pokemon.service';
import { PokemonRoot } from '@app/models/pokemon.model';
import { PokemonCard } from "@app/components/shared/pokemon-card/pokemon-card";
import { debounceTime, distinctUntilChanged, tap } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [IconComponent, PokemonCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class Home implements OnInit {
  private readonly pokemonService = inject(PokemonService); 
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected limit = signal(10);
  protected offset = signal(0);

  protected searchInput = signal(this.route.snapshot.queryParamMap.get('search') || "");

  protected debouncedSearch = toSignal(
    toObservable(this.searchInput).pipe(
      tap((term) => {
        this.router.navigate([], {
          queryParams: { search: term || null }, // Se vazio, remove o parâmetro
          queryParamsHandling: 'merge',
        });
      }),
      debounceTime(400),        // Espera 400ms sem digitação
      distinctUntilChanged()    // Só dispara se o texto REALMENTE mudou
    ),
      { initialValue: this.route.snapshot.queryParamMap.get('search') || "" }
  );

  protected pokemons = signal<PokemonRoot[] | undefined >(undefined);
  protected total = signal<number>(0);
  protected isLoading = signal(false);
  protected error = signal<string | null>(null);

constructor() {
  effect(async () => {
    const term = this.debouncedSearch();
    const limit = this.limit();
    const offset = this.offset();
   
    this.isLoading.set(true);
    this.error.set(null);

    try {
      const result = term 
        ? await this.pokemonService.getPokemon(limit, term, offset)
        : await this.pokemonService.getPokemonsList(limit, offset);

      this.pokemons.set(result.pokemons);
      this.total.set(result.count);
    } catch (e) {
      this.error.set('Erro ao carregar dados.');
    } finally {
      this.isLoading.set(false);
    }
  });
}

ngOnInit(): void {
  const initialSearch = this.route.snapshot.queryParamMap.get('search');
  if (initialSearch) {
    this.searchInput.set(initialSearch);
  }
}


  protected async fetchPokemon(term: string = "") {
      try {
      const list = await this.pokemonService.getPokemon(this.limit(), term, this.offset());
      this.pokemons.set(list.pokemons); 
      this.total.set(list.count);
    } catch (e) {
      console.error('Falha técnica no search:', e);
      this.error.set('Erro ao buscar pokémons...');
    } finally {
      this.isLoading.set(false);
    }
  }

  protected async fetchPokemonList(){
    try {
      const list = await this.pokemonService.getPokemonsList(this.limit());
      this.pokemons.set(list.pokemons);
    } catch (e) {
      console.error('Falha técnica:', e);
      this.error.set('Não foi possível carregar os Pokémons. Tente novamente mais tarde.');
    } finally {
      this.isLoading.set(false);
    }
  }

  protected loadMore() {
    this.offset.set(this.offset() + this.limit());
  }

  protected loadLess() {
    if (this.offset() > 0) {
      this.offset.set(this.offset() - this.limit());
    }
  }

  protected reset() {
    this.limit.set(10);
    this.searchInput.set('');
  }

  protected changeLimit(value: number) {
    this.limit.set(value);
  }

  
}


