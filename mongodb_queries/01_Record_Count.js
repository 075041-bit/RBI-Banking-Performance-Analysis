// Indian Banking Sector Performance Analysis
// FORE School of Management
// PGDM - Business Data Analytics
// Script 01: Record Count Verification

const bankingDB = db.getSiblingDB("rbi_banking_project");

const collections = [
    "credit_data",
    "npa_data",
    "profitability_data",
    "capital_adequacy"
];

let totalRecords = 0;

collections.forEach(function(collectionName) {
    const result = bankingDB
        .getCollection(collectionName)
        .aggregate([
            {
                $count: "Total_Records"
            }
        ]).toArray();

    const count = result.length > 0
        ? result[0].Total_Records
        : 0;

    print(collectionName + ": " + count);

    totalRecords += count;
});

print("Total Dataset Records: " + totalRecords);
