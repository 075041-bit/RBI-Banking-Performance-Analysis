# RBI Banking Datasets

Source: Reserve Bank of India (RBI)

Report: Report on Trend and Progress of Banking in India, 2024-25

Study Period: FY 2023-24 and FY 2024-25

## Datasets

1. Credit Data
2. NPA Data
3. Profitability Data
4. Capital Adequacy Data

These datasets support the four business problem statements
and MongoDB Atlas dashboard.

Official Source: https://data.rbi.org.in/

Database: rbi_banking_project

The datasets contain aggregated banking-sector financial
information. No individual customer information is included.

## Dataset Import Instructions

1. Download the four CSV files from this folder.
2. Open MongoDB Compass and connect to an authorized cluster.
3. Create a database named rbi_banking_project.
4. Create the following collections and import their corresponding CSV files.

| CSV File | MongoDB Collection | Expected Records |
|---|---|---:|
| Credit_Data.csv | credit_data | 10 |
| NPA_Data.csv | npa_data | 10 |
| Profitability_Data.csv | profitability_data | 12 |
| Capital_Adequacy.csv | capital_adequacy | 10 |

## Import Validation

- Preserve Year, Source, Sector and Bank_Group as strings.
- Import financial amounts and percentage fields as numeric values.
- Verify that the total document count is 42.
- Check for duplicate keys and missing values.
- Do not import twice into existing populated collections.

After importing, execute the eight scripts in the mongodb_queries folder in numerical order.

## Data Source

Reserve Bank of India:
Report on Trend and Progress of Banking in India 2024-25.

https://data.rbi.org.in/
