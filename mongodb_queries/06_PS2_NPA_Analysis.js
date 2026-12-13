// Indian Banking Sector Performance Analysis
// FORE School of Management
// PGDM - Business Data Analytics
// Script 06: PS2 - NPA and Asset Quality Analysis
// Owner: Vaibhav Singh

const bankingDB = db.getSiblingDB("rbi_banking_project");

// Query 1: Bank Group NPA Comparison

print("PS2 - Bank Group NPA Comparison");

const npaComparison = bankingDB.npa_data.aggregate([
    {
        $project: {
            _id: 0,
            Bank_Group: 1,
            Year: 1,
            Gross_NPA_Ratio: 1,
            Net_NPA_Ratio: 1
        }
    },
    {
        $sort: {
            Bank_Group: 1,
            Year: 1
        }
    }
]).toArray();

printjson(npaComparison);

// Query 2: NPA Risk Deterioration Analysis

print("PS2 - NPA Risk Deterioration Analysis");

const riskAnalysis = bankingDB.npa_data.aggregate([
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
            Previous_Gross_NPA: {
                $first: "$Gross_NPA_Ratio"
            },
            Current_Gross_NPA: {
                $last: "$Gross_NPA_Ratio"
            },
            Previous_Net_NPA: {
                $first: "$Net_NPA_Ratio"
            },
            Current_Net_NPA: {
                $last: "$Net_NPA_Ratio"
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
            Previous_Gross_NPA: 1,
            Current_Gross_NPA: 1,
            Previous_Net_NPA: 1,
            Current_Net_NPA: 1,
            Gross_NPA_Change: {
                $round: [
                    {
                        $subtract: [
                            "$Current_Gross_NPA",
                            "$Previous_Gross_NPA"
                        ]
                    }, 2
                ]
            },
            Net_NPA_Change: {
                $round: [
                    {
                        $subtract: [
                            "$Current_Net_NPA",
                            "$Previous_Net_NPA"
                        ]
                    }, 2
                ]
            }
        }
    },
    {
        $sort: {
            Gross_NPA_Change: -1
        }
    }
]).toArray();

printjson(riskAnalysis);

print("PS2 NPA and Asset Quality Analysis Completed.");
