// Indian Banking Sector Performance Analysis
// FORE School of Management
// PGDM - Business Data Analytics
// Script 08: PS4 - Integrated Banking Analysis
// Owner: Entire Project Team

const bankingDB = db.getSiblingDB("rbi_banking_project");

// Query 1: Capital Adequacy Comparison

print("PS4 - Capital Adequacy Comparison");

const capitalAnalysis = bankingDB.capital_adequacy.aggregate([
    {
        $project: {
            _id: 0,
            Bank_Group: 1,
            Year: 1,
            CRAR_Percent: 1
        }
    },
    {
        $sort: {
            Bank_Group: 1,
            Year: 1
        }
    }
]).toArray();

printjson(capitalAnalysis);

// Query 2: Integrated Banking Performance

print("PS4 - Integrated Banking Performance");

const integratedAnalysis = bankingDB.capital_adequacy.aggregate([
    {
        $match: {
            Year: "2024-25"
        }
    },
    {
        $lookup: {
            from: "npa_data",
            let: {
                bank: "$Bank_Group",
                year: "$Year"
            },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $and: [
                                { $eq: ["$Bank_Group", "$$bank"] },
                                { $eq: ["$Year", "$$year"] }
                            ]
                        }
                    }
                }
            ],
            as: "NPA_Data"
        }
    },
    {
        $lookup: {
            from: "profitability_data",
            let: {
                bank: "$Bank_Group",
                year: "$Year"
            },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $and: [
                                { $eq: ["$Bank_Group", "$$bank"] },
                                { $eq: ["$Year", "$$year"] }
                            ]
                        }
                    }
                }
            ],
            as: "Profitability_Data"
        }
    },
    {
        $project: {
            _id: 0,
            Bank_Group: 1,
            Year: 1,
            CRAR_Percent: 1,
            Gross_NPA_Ratio: {
                $arrayElemAt: ["$NPA_Data.Gross_NPA_Ratio", 0]
            },
            Net_NPA_Ratio: {
                $arrayElemAt: ["$NPA_Data.Net_NPA_Ratio", 0]
            },
            Funding_Spread: {
                $arrayElemAt: ["$Profitability_Data.Spread_Percent", 0]
            },
            Return_on_Funds: {
                $arrayElemAt: ["$Profitability_Data.Return_on_Funds_Percent", 0]
            },
            NPA_Matches: {
                $size: "$NPA_Data"
            },
            Profitability_Matches: {
                $size: "$Profitability_Data"
            }
        }
    },
    {
        $sort: {
            Bank_Group: 1
        }
    }
]).toArray();

printjson(integratedAnalysis);

// Query 3: Relationship Validation

print("PS4 - Relationship Validation");

const invalidMatches = integratedAnalysis.filter(
    function(record) {
        return record.NPA_Matches !== 1 ||
               record.Profitability_Matches !== 1;
    }
);

print("Integrated Records: " + integratedAnalysis.length);
print("Invalid Relationships: " + invalidMatches.length);

if (integratedAnalysis.length === 5 &&
    invalidMatches.length === 0) {
    print("PASS: Expected relationship checks successful.");
} else {
    print("FAIL: Review collection relationships.");
    printjson(invalidMatches);
}

print("PS4 Integrated Banking Analysis Completed.");
