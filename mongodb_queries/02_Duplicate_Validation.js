// Indian Banking Sector Performance Analysis
// FORE School of Management
// PGDM - Business Data Analytics
// Script 02: Duplicate Record Validation

const bankingDB = db.getSiblingDB("rbi_banking_project");

const collections = [
    { name: "credit_data", key: "$Sector" },
    { name: "npa_data", key: "$Bank_Group" },
    { name: "profitability_data", key: "$Bank_Group" },
    { name: "capital_adequacy", key: "$Bank_Group" }
];

collections.forEach(function(collection) {

    const duplicates = bankingDB
        .getCollection(collection.name)
        .aggregate([
            {
                $group: {
                    _id: {
                        Category: collection.key,
                        Year: "$Year"
                    },
                    Count: { $sum: 1 }
                }
            },
            {
                $match: {
                    Count: { $gt: 1 }
                }
            }
        ]).toArray();

    print("Collection: " + collection.name);

    if (duplicates.length === 0) {
        print("PASS: No duplicate keys detected.");
    } else {
        print("FAIL: Duplicate keys detected.");
        printjson(duplicates);
    }

    print("------------------------------");
});
