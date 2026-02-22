import { signal } from '@angular/core';
import { TanksModel } from './tanks.model';

export class TanksFacade {
  readonly data = signal<TanksModel[]>([]);
}
