// Indian Banking Sector Performance Analysis
// FORE School of Management
// PGDM - Business Data Analytics
// Script 05: PS1 - Credit Performance Analysis
// Owner: Shibalik Dey

const bankingDB = db.getSiblingDB("rbi_banking_project");

// Query 1: Year-wise Credit Performance

print("PS1 - Year-wise Credit Performance");

const yearlyCredit = bankingDB.credit_data.aggregate([
    {
        $match: {
            Sector: "Gross Bank Credit"
        }
    },
    {
        $project: {
            _id: 0,
            Year: 1,
            Outstanding_Credit_INR_Crore: 1,
            YoY_Growth_Percent: 1
        }
    },
    {
        $sort: {
            Year: 1
        }
    }
]).toArray();

printjson(yearlyCredit);

// Query 2: Sector-wise Credit Opportunities

print("PS1 - Sector-wise Credit Opportunities");

const sectorAnalysis = bankingDB.credit_data.aggregate([
    {
        $match: {
            Sector: { $ne: "Gross Bank Credit" }
        }
    },
    {
        $group: {
            _id: "$Sector",
            Average_Outstanding_Credit: {
                $avg: "$Outstanding_Credit_INR_Crore"
            },
            Average_Credit_Growth: {
                $avg: "$YoY_Growth_Percent"
            },
            Records: { $sum: 1 }
        }
    },
    {
        $project: {
            _id: 0,
            Sector: "$_id",
            Average_Outstanding_Credit: {
                $round: ["$Average_Outstanding_Credit", 2]
            },
            Average_Credit_Growth: {
                $round: ["$Average_Credit_Growth", 2]
            },
            Records: 1
        }
    },
    {
        $sort: {
            Average_Credit_Growth: -1
        }
    }
]).toArray();

printjson(sectorAnalysis);

print("PS1 Credit Performance Analysis Completed.");
