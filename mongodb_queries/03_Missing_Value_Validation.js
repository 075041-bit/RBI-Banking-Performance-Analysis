// Indian Banking Sector Performance Analysis
// FORE School of Management
// PGDM - Business Data Analytics
// Script 03: Missing Value Validation

const bankingDB = db.getSiblingDB("rbi_banking_project");

const collections = [
    {
        name: "credit_data",
        fields: [
            "Sector",
            "Year",
            "Outstanding_Credit_INR_Crore",
            "YoY_Growth_Percent",
            "Source"
        ]
    },
    {
        name: "npa_data",
        fields: [
            "Bank_Group",
            "Year",
            "Gross_NPA_Ratio",
            "Net_NPA_Ratio",
            "Source"
        ]
    },
    {
        name: "profitability_data",
        fields: [
            "Bank_Group",
            "Year",
            "Return_on_Advances_Percent",
            "Cost_of_Borrowings_Percent",
            "Cost_of_Deposits_Percent",
            "Cost_of_Funds_Percent",
            "Return_on_Funds_Percent",
            "Return_on_Investments_Percent",
            "Spread_Percent",
            "Source"
        ]
    },
    {
        name: "capital_adequacy",
        fields: [
            "Bank_Group",
            "Year",
            "CRAR_Percent",
            "Source"
        ]
    }
];

collections.forEach(function(collection) {

    const conditions = collection.fields.map(
        function(field) {
            return {
                [field]: { $in: [null, ""] }
            };
        }
    );

    const missingRecords = bankingDB
        .getCollection(collection.name)
        .aggregate([
            {
                $match: {
                    $or: conditions
                }
            }
        ]).toArray();

    print("Collection: " + collection.name);
    print("Records with missing values: " +
        missingRecords.length);

    if (missingRecords.length === 0) {
        print("PASS: No missing values detected.");
    } else {
        print("FAIL: Missing values detected.");
        printjson(missingRecords);
    }

    print("------------------------------");
});
