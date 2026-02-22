import { computed, signal } from '@angular/core';

import * as XLSX from 'xlsx';

export class ExcelReaderService {
  readonly fileData = signal<ExcelReaderParseResult>(null!);
  readonly excelSheets = signal<string[]>([]);
  readonly selectedSheet = signal<string>(null!);
  readonly selectedSheetData = computed(() => this.readExcelSheet(this.selectedSheet()));
  readonly headerData = computed(() => this.getHeaderData(this.selectedSheetData()?.rawData || []));
  readonly excelData = signal<Record<string, unknown>[]>([]);

  readExcelSheet(sheetName: string): ExcelReaderSheetData {
    if (this.fileData()) {
      const sheetData = this.fileData().sheets[sheetName];
      return sheetData;
    }

    return null!;
  }

  readExcelFile(data: ArrayBuffer): ExcelReaderParseResult {
    const workbook = XLSX.read(data, { type: 'array' });
    const result: ExcelReaderParseResult = {
      sheetNames: workbook.SheetNames,
      sheets: workbook.SheetNames.reduce((acc: Record<string, ExcelReaderSheetData>, sheetName) => {
        const worksheet = workbook.Sheets[sheetName];
        const rawData = XLSX.utils.sheet_to_json(worksheet, {
          header: 1,
          blankrows: true,
        });

        const headerData = this.getHeaderData(rawData);
        const data = this.readData(headerData, rawData);

        acc[sheetName] = {
          name: sheetName,
          rawData,
          headerData,
          data,
        };

        return acc;
      }, {}),
    };

    if (!workbook.SheetNames.length) {
      return result;
    }

    this.selectedSheet.set(workbook.SheetNames[0]);
    this.excelSheets.set(workbook.SheetNames);
    this.fileData.set(result);
    this.excelData.set(result.sheets[workbook.SheetNames[0]].data);

    return result;
  }

  readData(headers: string[], rawData: unknown[]): Record<string, unknown>[] {
    const result: Record<string, unknown>[] = [];
    if (!rawData.length) {
      return [];
    }

    for (let i = 1; i < rawData.length; i++) {
      const row = rawData[i] as unknown[];
      const rowData: Record<string, unknown> = {};

      for (const header of headers) {
        const index = headers.indexOf(header);
        rowData[header] = row[index];
      }
      result.push(rowData);
    }

    return result;
  }

  getHeaderData(rawData: unknown[]): string[] {
    const [header] = rawData as string[][];
    return header;
  }
}

export interface ExcelReaderParseResult {
  sheetNames: string[];
  sheets: Record<string, ExcelReaderSheetData>;
}

export interface ExcelReaderSheetData {
  name: string;
  headerData: string[];
  rawData: unknown[];
  data: Record<string, unknown>[];
}
