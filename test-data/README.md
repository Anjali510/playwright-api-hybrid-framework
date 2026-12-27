Place the Excel workbook `api-test-data.xlsx` in this folder.
The first worksheet must contain these exact column headers:

| TestCase | UserId | ExpectedStatus | ExpectedName | Enabled |
|---|---:|---:|---|---|
| Valid user 1 | 1 | 200 | Leanne Graham | true |
| Valid user 2 | 2 | 200 | Ervin Howell | true |

Only rows with Enabled=true are executed.