import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgIconComponent } from '@ng-icons/core';
import { ICON_MAP, IconNames } from './types';

@Component({
  selector: 'app-icon',
  imports: [NgIconComponent],
  template: `
    <ng-icon 
      [name]="realIconName()" 
      [size]="size()" 
      [color]="color()" 
      [strokeWidth]="strokeWidth()"
      [class]="className()">
    </ng-icon>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class IconComponent {

  name = input.required<IconNames>();
  
  protected realIconName = computed(() => ICON_MAP[this.name()]);

  size = input('18px'); 
  color = input<string | undefined>();
  strokeWidth = input<number | string | undefined>();
  className = input('', { alias: 'class' });
}
