import { Component, input } from '@angular/core';
import { TableSchemaModel } from './table.schema.model';
import { TableColumnSchemaModel } from './table.column.schema.model';

@Component({
  selector: 'app-table',
  imports: [],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class Table {
  public readonly schema = input.required<TableSchemaModel<unknown>>();
  public readonly data = input.required<unknown[]>();

  renderValue(row: unknown, column: TableColumnSchemaModel<unknown>): string {
    if (column.field) {
      return (row as any)[column.field] || null;
    }

    return null!;
  }
}
