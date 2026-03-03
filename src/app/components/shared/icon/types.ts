import * as icons from '@ng-icons/lucide';

export const ICON_MAP = {
  search: 'lucideSearch',
  home: 'lucideHome',
  user: 'lucideUser',
  chevronRight: 'lucideChevronRight',
  chevronLeft: 'lucideChevronLeft',
} as const;

// 2. Criamos o tipo baseado nas CHAVES do nosso mapa
// Isso fará com que o autocomplete sugira 'search', 'home', etc.
export type IconNames = keyof typeof ICON_MAP;

// Tipo auxiliar para os nomes reais da biblioteca (apenas para controle interno)
export type LibIconNames = typeof ICON_MAP[IconNames];
