// Indian Banking Sector Performance Analysis
// FORE School of Management
// PGDM - Business Data Analytics
// Script 04: Data Type and Range Validation

const bankingDB = db.getSiblingDB("rbi_banking_project");

const validYears = ["2023-24", "2024-25"];

const configurations = [
    {
        name: "credit_data",
        category: "Sector",
        numericFields: [
            "Outstanding_Credit_INR_Crore",
            "YoY_Growth_Percent"
        ],
        rangeChecks: [
            { Outstanding_Credit_INR_Crore: { $lt: 0 } },
            { YoY_Growth_Percent: { $lt: -100 } }
        ]
    },
    {
        name: "npa_data",
        category: "Bank_Group",
        numericFields: [
            "Gross_NPA_Ratio",
            "Net_NPA_Ratio"
        ],
        rangeChecks: [
            { Gross_NPA_Ratio: { $lt: 0 } },
            { Gross_NPA_Ratio: { $gt: 100 } },
            { Net_NPA_Ratio: { $lt: 0 } },
            { Net_NPA_Ratio: { $gt: 100 } },
            {
                $expr: {
                    $gt: ["$Net_NPA_Ratio", "$Gross_NPA_Ratio"]
                }
            }
        ]
    },
    {
        name: "profitability_data",
        category: "Bank_Group",
        numericFields: [
            "Return_on_Advances_Percent",
            "Cost_of_Borrowings_Percent",
            "Cost_of_Deposits_Percent",
            "Cost_of_Funds_Percent",
            "Return_on_Funds_Percent",
            "Return_on_Investments_Percent",
            "Spread_Percent"
        ],
        rangeChecks: [
            { Cost_of_Borrowings_Percent: { $lt: 0 } },
            { Cost_of_Deposits_Percent: { $lt: 0 } },
            { Cost_of_Funds_Percent: { $lt: 0 } }
        ]
    },
    {
        name: "capital_adequacy",
        category: "Bank_Group",
        numericFields: [
            "CRAR_Percent"
        ],
        rangeChecks: [
            { CRAR_Percent: { $lt: 0 } }
        ]
    }
];

configurations.forEach(function(config) {

    const conditions = [
        {
            [config.category]: {
                $not: { $type: "string" }
            }
        },
        {
            Year: {
                $not: { $type: "string" }
            }
        },
        {
            Year: { $nin: validYears }
        }
    ];

    config.numericFields.forEach(function(field) {
        conditions.push({
            [field]: {
                $not: { $type: "number" }
            }
        });
    });

    conditions.push(...config.rangeChecks);

    const violations = bankingDB
        .getCollection(config.name)
        .aggregate([
            {
                $match: {
                    $or: conditions
                }
            }
        ]).toArray();

    print("Collection: " + config.name);
    print("Invalid Records: " + violations.length);

    if (violations.length === 0) {
        print("PASS: No type or range violations detected.");
    } else {
        print("FAIL: Validation violations detected.");
        printjson(violations);
    }

    print("------------------------------");
});

print("Core data type and range validation completed.");
