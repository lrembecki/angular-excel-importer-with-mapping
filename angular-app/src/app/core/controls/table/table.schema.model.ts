import { TableColumnSchemaModel } from './table.column.schema.model';

export interface TableSchemaModel<T> {
  columns: TableColumnSchemaModel<T>[];
}
