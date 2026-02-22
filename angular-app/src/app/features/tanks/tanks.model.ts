export class TanksModel {
  id: number = null!;
  name: string = null!;

  constructor(init?: Partial<TanksModel>) {
    Object.assign(this, init);
  }
}
