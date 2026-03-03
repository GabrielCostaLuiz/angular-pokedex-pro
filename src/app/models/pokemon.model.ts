export type Pokemon = PokemonResponse

export interface PokemonResponse {
  pokemon: PokemonRoot[]
}

export interface PokemonRoot {
  __typename: string
  id: number
  name: string
  pokemonsprites: Pokemonsprite[]
}

export interface Pokemonsprite {
  __typename: string
  sprites: Sprites
}

export interface Sprites {
  other: Other
  versions: Versions
  back_shiny: string
  back_female?: string
  front_shiny: string
  back_default: string
  front_female?: string
  front_default: string
  back_shiny_female?: string
  front_shiny_female?: string
}

export interface Other {
  home: Home
  showdown: Showdown
  dream_world: DreamWorld
  "official-artwork": OfficialArtwork
}

export interface Home {
  front_shiny: string
  front_female?: string
  front_default: string
  front_shiny_female?: string
}

export interface Showdown {
  back_shiny: string
  back_female?: string
  front_shiny: string
  back_default: string
  front_female?: string
  front_default: string
  back_shiny_female: any
  front_shiny_female?: string
}

export interface DreamWorld {
  front_female: any
  front_default: string
}

export interface OfficialArtwork {
  front_shiny: string
  front_default: string
}

export interface Versions {
  "generation-i": GenerationI
  "generation-v": GenerationV
  "generation-ii": GenerationIi
  "generation-iv": GenerationIv
  "generation-ix": GenerationIx
  "generation-vi": GenerationVi
  "generation-iii": GenerationIii
  "generation-vii": GenerationVii
  "generation-viii": GenerationViii
}

export interface GenerationI {
  yellow: Yellow
  "red-blue": RedBlue
}

export interface Yellow {
  back_gray: string
  front_gray: string
  back_default: string
  front_default: string
  back_transparent: string
  front_transparent: string
}

export interface RedBlue {
  back_gray: string
  front_gray: string
  back_default: string
  front_default: string
  back_transparent: string
  front_transparent: string
}

export interface GenerationV {
  "black-white": BlackWhite
}

export interface BlackWhite {
  animated: Animated
  back_shiny: string
  back_female?: string
  front_shiny: string
  back_default: string
  front_female?: string
  front_default: string
  back_shiny_female?: string
  front_shiny_female?: string
}

export interface Animated {
  back_shiny: string
  back_female?: string
  front_shiny: string
  back_default: string
  front_female?: string
  front_default: string
  back_shiny_female?: string
  front_shiny_female?: string
}

export interface GenerationIi {
  gold: Gold
  silver: Silver
  crystal: Crystal
}

export interface Gold {
  back_shiny: string
  front_shiny: string
  back_default: string
  front_default: string
  front_transparent: string
}

export interface Silver {
  back_shiny: string
  front_shiny: string
  back_default: string
  front_default: string
  front_transparent: string
}

export interface Crystal {
  back_shiny: string
  front_shiny: string
  back_default: string
  front_default: string
  back_transparent: string
  front_transparent: string
  back_shiny_transparent: string
  front_shiny_transparent: string
}

export interface GenerationIv {
  platinum: Platinum
  "diamond-pearl": DiamondPearl
  "heartgold-soulsilver": HeartgoldSoulsilver
}

export interface Platinum {
  back_shiny: string
  back_female?: string
  front_shiny: string
  back_default: string
  front_female?: string
  front_default: string
  back_shiny_female?: string
  front_shiny_female?: string
}

export interface DiamondPearl {
  back_shiny: string
  back_female?: string
  front_shiny: string
  back_default: string
  front_female?: string
  front_default: string
  back_shiny_female?: string
  front_shiny_female?: string
}

export interface HeartgoldSoulsilver {
  back_shiny: string
  back_female?: string
  front_shiny: string
  back_default: string
  front_female?: string
  front_default: string
  back_shiny_female?: string
  front_shiny_female?: string
}

export interface GenerationIx {
  "scarlet-violet": ScarletViolet
}

export interface ScarletViolet {
  front_female: any
  front_default?: string
}

export interface GenerationVi {
  "x-y": XY
  "omegaruby-alphasapphire": OmegarubyAlphasapphire
}

export interface XY {
  front_shiny: string
  front_female?: string
  front_default: string
  front_shiny_female?: string
}

export interface OmegarubyAlphasapphire {
  front_shiny: string
  front_female?: string
  front_default: string
  front_shiny_female?: string
}

export interface GenerationIii {
  emerald: Emerald
  "ruby-sapphire": RubySapphire
  "firered-leafgreen": FireredLeafgreen
}

export interface Emerald {
  front_shiny: string
  front_default: string
}

export interface RubySapphire {
  back_shiny: string
  front_shiny: string
  back_default: string
  front_default: string
}

export interface FireredLeafgreen {
  back_shiny: string
  front_shiny: string
  back_default: string
  front_default: string
}

export interface GenerationVii {
  icons: Icons
  "ultra-sun-ultra-moon": UltraSunUltraMoon
}

export interface Icons {
  front_female: any
  front_default: string
}

export interface UltraSunUltraMoon {
  front_shiny: string
  front_female?: string
  front_default: string
  front_shiny_female?: string
}

export interface GenerationViii {
  icons: Icons2
  "brilliant-diamond-shining-pearl": BrilliantDiamondShiningPearl
}

export interface Icons2 {
  front_female: any
  front_default: string
}

export interface BrilliantDiamondShiningPearl {
  front_female: any
  front_default: string
}
