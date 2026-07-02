const generatePassword = (schoolName) => {

    const year = new Date().getFullYear();

    const prefix = schoolName
        .replace(/\s+/g, "")
        .substring(0, 5)
        .toUpperCase();

    return `${prefix}@${year}`;

};

export default generatePassword;