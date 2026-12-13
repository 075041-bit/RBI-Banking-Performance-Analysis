// Indian Banking Sector Performance Analysis
// FORE School of Management
// PGDM - Business Data Analytics
// Script 07: PS3 - Profitability and Funding Analysis
// Owner: Ayush Raj

const bankingDB = db.getSiblingDB("rbi_banking_project");

// Query 1: Bank Group Financial Performance

print("PS3 - Bank Group Financial Performance");

const financialPerformance = bankingDB.profitability_data.aggregate([
    {
        $project: {
            _id: 0,
            Bank_Group: 1,
            Year: 1,
            Return_on_Advances_Percent: 1,
            Cost_of_Borrowings_Percent: 1,
            Cost_of_Deposits_Percent: 1,
            Cost_of_Funds_Percent: 1,
            Return_on_Funds_Percent: 1,
            Return_on_Investments_Percent: 1,
            Spread_Percent: 1
        }
    },
    {
        $sort: {
            Bank_Group: 1,
            Year: 1
        }
    }
]).toArray();

printjson(financialPerformance);

// Query 2: Funding Spread Deterioration Analysis

print("PS3 - Funding Spread Deterioration Analysis");

const fundingAnalysis = bankingDB.profitability_data.aggregate([
    {
        $match: {
            Year: { $in: ["2023-24", "2024-25"] }
        }
    },
    {
        $sort: {
            Year: 1
        }
    },
    {
        $group: {
            _id: "$Bank_Group",
            Previous_Spread: {
                $first: "$Spread_Percent"
            },
            Current_Spread: {
                $last: "$Spread_Percent"
            },
            Previous_Cost_of_Funds: {
                $first: "$Cost_of_Funds_Percent"
            },
            Current_Cost_of_Funds: {
                $last: "$Cost_of_Funds_Percent"
            },
            Records: { $sum: 1 },
            Years: { $addToSet: "$Year" }
        }
    },
    {
        $match: {
            Records: 2,
            "Years.1": { $exists: true }
        }
    },
    {
        $project: {
            _id: 0,
            Bank_Group: "$_id",
            Previous_Spread: 1,
            Current_Spread: 1,
            Previous_Cost_of_Funds: 1,
            Current_Cost_of_Funds: 1,
            Spread_Change: {
                $round: [
                    {
                        $subtract: [
                            "$Current_Spread",
                            "$Previous_Spread"
                        ]
                    }, 2
                ]
            },
            Cost_of_Funds_Change: {
                $round: [
                    {
                        $subtract: [
                            "$Current_Cost_of_Funds",
                            "$Previous_Cost_of_Funds"
                        ]
                    }, 2
                ]
            }
        }
    },
    {
        $sort: {
            Spread_Change: 1
        }
    }
]).toArray();

printjson(fundingAnalysis);

print("PS3 Profitability and Funding Analysis Completed.");
