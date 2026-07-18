import crypto from "crypto";

const generateSchoolCode = () => {

    return `SCH-${crypto.randomUUID().split("-")[0].toUpperCase()}`;

};

export default generateSchoolCode;