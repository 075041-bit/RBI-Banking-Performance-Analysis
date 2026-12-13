# Data Quality and Validation Report

## 1. Project Overview

Project: Indian Banking Sector Performance Analysis Using RBI Data

Database: rbi_banking_project

Platform: MongoDB Atlas

Study Period: FY 2023–24 and FY 2024–25

## 2. Validation Objective

The objective of data validation is to ensure that financial information is sufficiently accurate, consistent, complete and reliable for managerial decision-making.

Validation was performed using MongoDB aggregation pipelines before conducting business analysis.

## 3. Record Count Verification

| Collection | Record Count | Status |
|---|---:|---|
| credit_data | 10 | Verified |
| npa_data | 10 | Verified |
| profitability_data | Pending confirmation | Review required |
| capital_adequacy | 10 | Verified |

MongoDB Operator: $count

Purpose: Confirm successful dataset import and identify potential record loss.

## 4. Duplicate Record Validation

MongoDB Operators: $group and $match

| Collection | Composite Business Key |
|---|---|
| credit_data | Sector + Year |
| npa_data | Bank_Group + Year |
| profitability_data | Bank_Group + Year |
| capital_adequacy | Bank_Group + Year |

Records sharing the same composite business key were identified as potential duplicates.

The credit data query was corrected to use Sector instead of Bank_Group.

No duplicate violations were reported following the completed validation workflow. Saved outputs should be retained as evidence.

## 5. Missing Value Validation

MongoDB Operators: $match, $or and $in

The validation examined required fields for:

- Missing values
- Null values
- Empty strings

| Collection | Reported Result |
|---|---|
| credit_data | No violations detected |
| npa_data | No violations detected |
| profitability_data | No violations detected in checked fields |
| capital_adequacy | No violations detected in checked fields |

Capital adequacy validation currently covers the confirmed core fields. Additional capital variables require schema verification.

## 6. Data Type Validation

MongoDB Operators: $type, $not and $match

| Variable Category | Expected Data Type |
|---|---|
| Sector | String |
| Bank_Group | String |
| Year | String |
| Outstanding Credit | Numeric |
| Credit Growth | Numeric |
| NPA Ratios | Numeric |
| Financial Returns | Numeric |
| Funding Costs | Numeric |
| CRAR | Numeric |

No data type violations were reported in the executed core validation queries.

## 7. Financial Range Validation

| Indicator | Validation Rule |
|---|---|
| Outstanding Credit | Greater than or equal to zero |
| YoY Credit Growth | Greater than or equal to -100% |
| Gross NPA Ratio | Between 0% and 100% |
| Net NPA Ratio | Between 0% and 100% |
| NPA Relationship | Net NPA should not exceed Gross NPA as a plausibility check |
| Cost of Borrowings | Non-negative |
| Cost of Deposits | Non-negative |
| Cost of Funds | Non-negative |
| CRAR | Non-negative |
| Financial Year | Within the selected study period |

No violations were reported under the implemented validation conditions.

These checks assess data plausibility and do not independently establish regulatory compliance.

## 8. Cross-Collection Relationship Validation

MongoDB Operator: $lookup

Collections integrated:

- capital_adequacy
- npa_data
- profitability_data

Relationship Key: Bank_Group + Year

Expected relationship: One matching record per joined collection.

The integrated pipeline returned five documents in preview.

Verified Foreign Banks output:

| Indicator | Value |
|---|---:|
| CRAR | 18.8% |
| Gross NPA | 0.9% |
| Net NPA | 0.1% |
| Funding Spread | 3.2 percentage points |
| Return on Funds | 7.4% |
| NPA Matches | 1 |
| Profitability Matches | 1 |

The visible output confirms a successful relationship for Foreign Banks.

Final verification of the remaining four records is required.

## 9. Dashboard Reconciliation

| KPI | FY 2024–25 Value |
|---|---:|
| Outstanding Bank Credit | INR 18,243,972 crore |
| Credit Growth | 11.0% |
| Gross NPA - SCBs | 2.2% |
| Net NPA - SCBs | 0.5% |
| CRAR - SCBs | 17.4% |
| Return on Funds - SCBs | 8.5% |

Credit values and NPA figures were confirmed against visible MongoDB outputs.

The remaining indicators are recorded from the project dashboard and require final query reconciliation.

## 10. Data Cleaning and Transformation Log

| Activity | Action | Affected Records |
|---|---|---|
| Record count verification | Read-only aggregation | 0 modified |
| Duplicate detection | Composite-key validation | 0 modified |
| Missing value detection | Required-field validation | 0 modified |
| Data type validation | Schema consistency checks | 0 modified |
| Range validation | Financial plausibility checks | 0 modified |
| Relationship validation | Cross-collection matching | 0 modified |
| Credit duplicate query correction | Corrected aggregation key | 0 modified |

The validation pipelines are read-only operations.

Any transformations performed before CSV import must be documented separately using the original and prepared datasets.

## 11. Data Quality Limitations

- Only two financial years are covered.
- Financial data is aggregated at banking-group and sector levels.
- Individual bank and borrower-level information is unavailable.
- Full capital adequacy schema validation remains pending.
- Original RBI source reconciliation remains pending.
- Aggregate banking categories must not be double-counted.
- Validation checks do not guarantee that source values are factually correct.

## 12. Final Verification Checklist

- [x] Credit record count verification
- [x] NPA record count verification
- [x] Capital adequacy record count verification
- [x] Core duplicate validation workflow
- [x] Core missing value validation workflow
- [x] Core data type and range validation
- [x] Integrated aggregation preview
- [ ] Confirm profitability record count
- [ ] Verify all five integrated records
- [ ] Validate remaining capital-related fields
- [ ] Reconcile all values with original RBI tables
- [ ] Attach query output screenshots
- [ ] Complete dashboard reconciliation

## 13. Managerial Significance

Data validation reduces the risk of inaccurate financial interpretation, misleading performance comparisons and inappropriate strategic recommendations.

The implemented validation framework supports evidence-based credit allocation, risk management, funding optimization and capital planning.

## 14. Conclusion

The core MongoDB validation workflow has been implemented successfully, with no reported violations under the executed checks.

The dataset supports preliminary business analysis, subject to completion of the remaining verification and reconciliation tasks.

---

FORE School of Management

PGDM - Business Data Analytics

Indian Banking Sector Performance Analysis
