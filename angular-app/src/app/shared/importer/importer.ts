import { Component, computed, inject, signal } from '@angular/core';
import { Button } from '../../core/controls/button/button';
import { Table } from '../../core/controls/table/table';
import { TableSchemaModel } from '../../core/controls/table/table.schema.model';
import { ExcelReaderService } from '../../core/services/excel-reader.service';
import { JsonPipe } from '@angular/common';
import { TableColumnSchemaModel } from '../../core/controls/table/table.column.schema.model';

@Component({
  selector: 'app-importer',
  imports: [Button, Table, JsonPipe],
  templateUrl: './importer.html',
  styleUrl: './importer.scss',
  providers: [ExcelReaderService],
})
export class Importer {
  private readonly _excelReader = inject(ExcelReaderService);

  protected readonly excelSheets = this._excelReader.excelSheets;
  protected readonly tableSchema = computed<TableSchemaModel<any>>(() => ({
    columns: [
      ...(this._excelReader.selectedSheetData()
        ? this._excelReader.headerData().map(this.convertToTableColumnSchemaModel)
        : []),
    ],
  }));
  protected readonly excelData = this._excelReader.excelData;

  convertToTableColumnSchemaModel(columnName: string): TableColumnSchemaModel<any> {
    return {
      header: columnName,
      field: columnName,
    };
  }

  selectSheet(sheetName: string): void {
    this._excelReader.selectedSheet.set(sheetName);
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      this._excelReader.readExcelFile(e.target?.result as ArrayBuffer);
    };
    reader.readAsArrayBuffer(input.files[0]);
  }
}
