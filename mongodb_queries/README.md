# MongoDB Query Execution Guide

## Database
rbi_banking_project

## Required Collections
- credit_data
- npa_data
- profitability_data
- capital_adequacy

## Query Execution Order

| Order | Script | Purpose |
|---|---|---|
| 1 | 01_Record_Count.js | Record count validation |
| 2 | 02_Duplicate_Validation.js | Duplicate detection |
| 3 | 03_Missing_Value_Validation.js | Missing value checks |
| 4 | 04_Type_Range_Validation.js | Data quality checks |
| 5 | 05_PS1_Credit_Analysis.js | Credit performance |
| 6 | 06_PS2_NPA_Analysis.js | Asset quality |
| 7 | 07_PS3_Financial_Analysis.js | Financial performance |
| 8 | 08_PS4_Integrated_Analysis.js | Integrated analysis |

## Execution Instructions

1. Create a MongoDB Atlas database.
2. Import the four CSV datasets into their corresponding collections.
3. Ensure financial amounts and ratios are stored as numeric values.
4. Connect to the database using MongoDB Shell.
5. Execute each JavaScript file separately.

Example command:

mongosh "$MONGODB_URI" --file mongodb_queries/01_Record_Count.js

Set MONGODB_URI locally using your own authorized connection string.

## Expected Results

- Credit Data: 10 records
- NPA Data: 10 records
- Profitability Data: 12 records
- Capital Adequacy: 10 records
- Total: 42 records
- Integrated FY 2024-25 output: 5 documents
- Expected NPA and profitability matches: 1 per document

## Security

Database credentials must not be published.

## Verification

Atlas aggregation previews have been inspected.
Independent execution of all standalone scripts
and fresh database import require final testing.
