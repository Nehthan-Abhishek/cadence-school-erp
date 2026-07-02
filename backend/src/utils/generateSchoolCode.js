const stateCodes = {

    "Tamil Nadu": "TN",

    "Kerala": "KL",

    "Karnataka": "KA",

    "Andhra Pradesh": "AP",

    "Telangana": "TS",

    "Maharashtra": "MH",

    "Delhi": "DL",

    "Gujarat": "GJ",

    "Punjab": "PB",

    "Haryana": "HR"

};

const generateSchoolCode = (state, number) => {

    const prefix = stateCodes[state] || "IN";

    return `${prefix}-${String(number).padStart(4, "0")}`;

};

export default generateSchoolCode;