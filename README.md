# Indian Banking Sector Performance Analysis Using RBI Data

## 1. Project Overview

This project evaluates the financial performance, credit growth, asset quality, funding efficiency and capital adequacy of the Indian banking sector using RBI data and MongoDB Atlas.

The objective is to transform financial data into actionable managerial insights through database management, aggregation pipelines, interactive dashboards and integrated financial analysis.

**Institution:** FORE School of Management  
**Programme:** PGDM – Business Data Analytics  
**Study Period:** FY 2023–24 and FY 2024–25

## 2. Team Members

| Team Member | Enrollment No. | Responsibility |
|---|---|---|
| Shibalik Dey | 075041 | Credit Performance and Sector Opportunities |
| Vaibhav Singh | 075049 | Asset Quality and NPA Risk Analysis |
| Ayush Raj | 075018 | Financial Performance and Funding Efficiency |
| Entire Team | Collaborative | Integrated Financial Stability Analysis |

## 3. Business Problem Statements

### PS1: Credit Performance and Sector Opportunities

- Evaluate year-on-year bank credit growth.
- Identify sectors with stronger credit demand.
- Support selective credit allocation decisions.
- Stakeholder: Credit Strategy and Business Development Management.

### PS2: Asset Quality and NPA Risk Analysis

- Compare gross and net NPA ratios across banking groups.
- Identify deteriorating asset quality.
- Recommend appropriate credit risk interventions.
- Stakeholder: Chief Risk Officer.

### PS3: Financial Performance and Funding Efficiency

- Compare funding costs and financial returns.
- Identify changes in funding spreads.
- Support funding optimization and risk-adjusted pricing.
- Stakeholder: Chief Financial Officer and Treasury Management.

### PS4: Integrated Financial Stability Analysis

- Integrate capital adequacy, asset quality and profitability indicators.
- Evaluate financial resilience across banking groups.
- Incorporate sector-level credit trends into strategic decisions.
- Stakeholder: Executive Management and Strategic Planning Committee.

## 4. Data Source

Primary Source: Reserve Bank of India (RBI).

- Report on Trend and Progress of Banking in India, 2024–25.
- RBI Database on Indian Economy (DBIE).
- Official Portal: https://data.rbi.org.in/
- Study Period: FY 2023–24 and FY 2024–25.

The dataset contains aggregated banking-sector financial indicators rather than individual customer or transaction-level records.

Original table references and reconciliation evidence will be documented alongside the datasets.

## 5. MongoDB Database Architecture

Database Name: rbi_banking_project

| Collection | Analytical Purpose | Business Key |
|---|---|---|
| credit_data | Credit growth and sector performance | Sector + Year |
| npa_data | Asset quality and credit risk | Bank_Group + Year |
| profitability_data | Financial returns and funding efficiency | Bank_Group + Year |
| capital_adequacy | Capital strength and financial resilience | Bank_Group + Year |

The collections are organized according to their analytical dimensions.

Bank-group collections are integrated using Bank_Group and Year through MongoDB's $lookup operator.

Credit data is analyzed separately because its granularity is sector-based rather than bank-group-based.

## 6. Data Preparation and Validation

The following data quality checks were implemented using MongoDB aggregation pipelines:

- Record count verification.
- Composite-key duplicate detection.
- Missing and null value detection.
- Numerical and categorical data type validation.
- Financial indicator range validation.
- Cross-collection relationship validation.
- Financial year consistency checks.

The executed core validation checks returned no detected violations, as reported during testing.

Remaining capital-related fields, complete join outputs and reconciliation with original RBI tables require final verification.

No records should be deleted or modified without documenting the reason and affected record count.

## 7. Technology Stack

- MongoDB Atlas
- MongoDB Aggregation Framework
- MongoDB Atlas Charts
- CSV datasets
- GitHub
- Microsoft PowerPoint
- Microsoft Excel

## 8. Analytical Workflow

RBI Financial Data
→ Data Extraction
→ Dataset Preparation
→ MongoDB Atlas Import
→ Data Quality Validation
→ Aggregation Pipelines
→ Interactive Dashboard
→ Integrated Financial Analysis
→ Managerial Recommendations

## 9. Executive KPI Dashboard

### FY 2024–25

| Key Performance Indicator | Value |
|---|---:|
| Gross Bank Credit | INR 182.44 lakh crore |
| Year-on-Year Credit Growth | 11.0% |
| Gross NPA Ratio – SCBs | 2.2% |
| Net NPA Ratio – SCBs | 0.5% |
| Capital Adequacy Ratio – SCBs | 17.4% |
| Return on Funds – SCBs | 8.5% |

SCBs refers to Scheduled Commercial Banks and is treated as an aggregate benchmark.

Credit values are reported in INR crore in the underlying database. Ratios and returns are expressed as percentages.

## 10. Aggregation Pipeline Mapping

| Problem ID | Saved Aggregation Pipeline | Dashboard Output |
|---|---|---|
| PS1 | PS1_Year_Wise_Credit_Performance | Credit Growth and Outstanding Credit |
| PS1 | PS1_Sector_Wise_Credit_Opportunities | Sector-wise Credit Performance |
| PS2 | PS2_Bank_Group_NPA_Comparison | Gross and Net NPA Comparison |
| PS2 | PS2_NPA_Risk_Deterioration_Analysis | Changes in Asset Quality |
| PS3 | PS3_Bank_Group_Financial_Performance | Returns and Funding Costs |
| PS3 | PS3_Funding_Spread_Deterioration_Analysis | Funding Efficiency |
| PS4 | PS4_Capital_Adequacy_Comparison | Capital Adequacy |
| PS4 | PS4_Integrated_Banking_Performance_Analysis | Integrated Financial Assessment |

## 11. Key Analytical Findings

### Credit Performance

Gross bank credit increased from INR 164.32 lakh crore in FY 2023–24 to INR 182.44 lakh crore in FY 2024–25.

However, annual credit growth moderated from 20.2% to 11.0%, representing a decline of 9.2 percentage points.

This indicates continued credit expansion at a slower growth rate.

### Asset Quality

The gross NPA ratio of Scheduled Commercial Banks declined from 2.7% to 2.2%.

Small Finance Banks demonstrated deteriorating asset quality:

- Gross NPA increased from 2.4% to 3.6%.
- Net NPA increased from 0.8% to 1.4%.

Public Sector Banks demonstrated an improvement in gross NPA from 3.5% to 2.6%.

### Financial Performance

Funding costs, returns on advances, returns on investments and funding spreads are evaluated to identify financial efficiency opportunities.

Final bank-group spread changes will be reconciled against the executed aggregation outputs.

### Capital Adequacy and Integrated Analysis

Scheduled Commercial Banks recorded a capital adequacy ratio of 17.4% in FY 2024–25 according to the project dashboard.

The integrated aggregation pipeline connects capital adequacy, NPA and profitability collections.

The Foreign Banks output confirmed one matching NPA record and one matching profitability record.

Complete relationship verification across all five output records remains part of the final submission checks.

## 12. Strategic Managerial Recommendations

### Credit Strategy

- Prioritize selective and risk-adjusted credit expansion.
- Evaluate sector opportunities using credit growth, exposure and borrower risk.
- Avoid excessive concentration in rapidly growing sectors.

### Risk Management

- Strengthen early-warning systems.
- Improve borrower screening and loan recovery.
- Prioritize asset-quality monitoring for Small Finance Banks.

### Financial Efficiency

- Optimize deposit and borrowing structures.
- Improve asset-liability management.
- Implement risk-adjusted loan pricing.
- Monitor funding spread deterioration.

### Capital Management

- Maintain appropriate capital buffers.
- Integrate credit risk, financial returns and capital strength into management decisions.
- Conduct periodic financial stress assessments.

## 13. Final Managerial Decision

Adopt a risk-adjusted growth strategy that balances credit expansion, asset quality, funding efficiency and capital resilience.

Management should pursue sustainable growth rather than maximizing lending volumes independently of financial risk.

## 14. Repository Structure

Planned submission structure:

    RBI-Banking-Performance-Analysis/
    ├── README.md
    ├── .gitignore
    ├── datasets/
    ├── mongodb_queries/
    ├── dashboard/
    └── documentation/

The repository will contain datasets, executable queries, validation documentation, dashboard screenshots and the final presentation.

## 15. Reproduction Instructions

1. Create a MongoDB Atlas account and cluster.
2. Create the database rbi_banking_project.
3. Create the four collections listed in Section 5.
4. Import the corresponding prepared CSV datasets using MongoDB Compass or mongoimport.
5. Ensure numerical fields are imported as numbers and Year as text.
6. Execute record count and data validation queries.
7. Execute PS1 credit analysis queries.
8. Execute PS2 asset quality queries.
9. Execute PS3 financial performance queries.
10. Execute PS4 capital adequacy and integrated analysis queries.
11. Connect the collections to MongoDB Atlas Charts.
12. Reconcile dashboard indicators against aggregation outputs.

Executable scripts and exact import commands will be included with the final repository files.

## 16. Expected Results

- Credit data record count: 10.
- NPA data record count: 10.
- Capital adequacy record count: 10.
- Profitability record count: To be confirmed.
- Credit performance query: 2 financial-year records.
- Sector opportunity query: 4 sector records.
- NPA comparison query: 10 records.
- Integrated financial analysis: 5 bank-group records.
- Expected relationship matches: 1 per joined collection for each bank group.

## 17. Dashboard Access and Evidence

MongoDB Atlas Charts dashboard access link and supporting screenshots will be added before final submission.

Dashboard screenshots will provide fallback evidence if direct dashboard access is restricted.

## 18. Project Limitations

- The study covers only two financial years.
- Data is aggregated at banking-group and sector levels.
- Individual bank and borrower-level data is unavailable.
- Growth rates do not independently establish profitability.
- NPA ratios do not establish absolute financial exposure.
- Funding spread is not equivalent to net profit.
- SCBs are an aggregate benchmark and should not be added to their constituent banking groups.
- Observed relationships do not establish causation.
- Findings are intended for academic and managerial analysis, not investment advice.

## 19. Data Security and Responsible Use

Only appropriate public-source financial data and academic analytical outputs will be shared.

Database passwords, connection credentials, API keys and sensitive information must not be uploaded to this repository.

## 20. AI Usage Disclosure

Generative AI was used to assist with aggregation query development, documentation, analytical interpretation and presentation structuring. The project team is responsible for executing, verifying and interpreting the final results.

## 21. Conclusion

This project demonstrates how MongoDB can transform structured financial information into actionable business intelligence by integrating data management, financial analytics, visualization and strategic managerial decision-making.

The analytical framework supports sustainable credit growth, proactive risk management, funding optimization and financial resilience within the Indian banking sector.

---

Academic Team Project  
FORE School of Management  
PGDM – Business Data Analytics
