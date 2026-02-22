export interface TableColumnSchemaModel<T> {
  readonly field?: keyof T;
  readonly header: string;
}
