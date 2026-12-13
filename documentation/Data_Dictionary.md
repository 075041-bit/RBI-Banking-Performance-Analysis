# Data Dictionary

## 1. Dataset Overview

Database: rbi_banking_project

Source: Reserve Bank of India (RBI)

Study Period: FY 2023–24 and FY 2024–25

The database contains four collections representing credit performance, asset quality, financial efficiency and capital adequacy.

## 2. Credit Data Collection

Collection: credit_data

Business Key: Sector + Year

Verified Record Count: 10

| Field Name | Data Type | Unit | Business Significance |
|---|---|---|---|
| _id | ObjectId | Identifier | Unique document identifier |
| Sector | String | Category | Economic sector or aggregate credit category |
| Year | String | Financial Year | Reporting period |
| Outstanding_Credit_INR_Crore | Numeric | INR Crore | Outstanding bank credit |
| YoY_Growth_Percent | Numeric | Percentage | Annual credit growth |
| Source | String | Reference | Original RBI data source |

## 3. NPA Data Collection

Collection: npa_data

Business Key: Bank_Group + Year

Verified Record Count: 10

| Field Name | Data Type | Unit | Business Significance |
|---|---|---|---|
| _id | ObjectId | Identifier | Unique document identifier |
| Bank_Group | String | Category | Banking group classification |
| Year | String | Financial Year | Reporting period |
| Gross_NPA_Ratio | Numeric | Percentage | Gross non-performing assets relative to gross advances |
| Net_NPA_Ratio | Numeric | Percentage | Net non-performing assets relative to net advances |
| Source | String | Reference | Original RBI data source |

## 4. Profitability Data Collection

Collection: profitability_data

Business Key: Bank_Group + Year

| Field Name | Data Type | Unit | Business Significance |
|---|---|---|---|
| _id | ObjectId | Identifier | Unique document identifier |
| Bank_Group | String | Category | Banking group classification |
| Year | String | Financial Year | Reporting period |
| Return_on_Advances_Percent | Numeric | Percentage | Return generated from lending |
| Cost_of_Borrowings_Percent | Numeric | Percentage | Cost associated with borrowed funds |
| Cost_of_Deposits_Percent | Numeric | Percentage | Cost associated with deposits |
| Cost_of_Funds_Percent | Numeric | Percentage | Overall funding cost |
| Return_on_Funds_Percent | Numeric | Percentage | Return generated from funds |
| Return_on_Investments_Percent | Numeric | Percentage | Return generated from investments |
| Spread_Percent | Numeric | Percentage Points | Difference between return on funds and cost of funds |
| Source | String | Reference | Original RBI data source |

## 5. Capital Adequacy Collection

Collection: capital_adequacy

Business Key: Bank_Group + Year

Verified Record Count: 10

| Field Name | Data Type | Unit | Business Significance |
|---|---|---|---|
| _id | ObjectId | Identifier | Unique document identifier |
| Bank_Group | String | Category | Banking group classification |
| Year | String | Financial Year | Reporting period |
| CRAR_Percent | Numeric | Percentage | Capital relative to risk-weighted assets |
| Source | String | Reference | Original RBI data source |

Additional capital-related variables include capital funds, risk-weighted assets, Tier 1 capital and Tier 2 capital.

Their exact database field names and units require final schema verification.

## 6. Banking Group Abbreviations

| Abbreviation | Full Form |
|---|---|
| PSBs | Public Sector Banks |
| PVBs | Private Sector Banks |
| FBs | Foreign Banks |
| SFBs | Small Finance Banks |
| SCBs | Scheduled Commercial Banks |
| PBs | Payments Banks |

## 7. Collection Relationships

The following collections are connected using Bank_Group and Year:

- capital_adequacy
- npa_data
- profitability_data

MongoDB's $lookup operator integrates these collections for financial stability analysis.

The credit_data collection is analyzed independently because it uses Sector and Year as its business key.

## 8. Data Quality Rules

- Business keys should be unique.
- Required fields should not contain null or empty values.
- Financial indicators should contain numerical values.
- Outstanding credit should be non-negative.
- NPA ratios should remain within plausible percentage ranges.
- Financial years should correspond to the study period.
- Integrated records should have one matching document per joined collection.

## 9. Analytical Considerations

- SCBs represent an aggregate banking benchmark.
- Aggregate records should not be added to their constituent categories.
- Percentage-point changes must be distinguished from percentage growth.
- Outstanding credit is measured in INR crore.
- Funding spread is not equivalent to net profit.
- Bank-group ratios should not be combined without appropriate denominators or weights.

## 10. Verification Status

Core data quality checks have been executed in MongoDB Atlas.

Full capital adequacy schema verification, profitability record count confirmation and original RBI source reconciliation remain final verification tasks.

---

FORE School of Management

PGDM – Business Data Analytics

Indian Banking Sector Performance Analysis
