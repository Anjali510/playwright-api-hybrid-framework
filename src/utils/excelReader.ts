// @ts-ignore -- xlsx is supplied by the project runtime.
import * as XLSX from 'xlsx';
import path from 'path';

export type UserTestData = {
  testCase: string;
  userId: number;
  expectedStatus: number;
  expectedName: string;
  enabled: boolean;
};

/**
 * Reads rows from the first worksheet. The first row must contain column headers.
 * Keep Excel files under the project's test-data directory.
 */
export function readUserTestData(fileName = 'api-test-data.xlsx'): UserTestData[] {
  const filePath = path.resolve(process.cwd(), 'test-data', fileName);
  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' });

  return rows
    .filter((row: Record<string, unknown>) => String(row.Enabled).toLowerCase() === 'true')
    .map((row: Record<string, unknown>) => ({
      testCase: String(row.TestCase),
      userId: Number(row.UserId),
      expectedStatus: Number(row.ExpectedStatus),
      expectedName: String(row.ExpectedName),
      enabled: true
    }));
}