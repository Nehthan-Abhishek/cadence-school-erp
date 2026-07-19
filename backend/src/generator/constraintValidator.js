import ApiError from "../utils/ApiError.js";

const constraintValidator = {

    validate(data) {

        const checks = [

            { name: "Working Days", value: data.workingDays },
            { name: "Periods", value: data.periods },
            { name: "Classes", value: data.classes },
            { name: "Sections", value: data.sections },
            { name: "Subjects", value: data.subjects },
            { name: "Subject Requirements", value: data.subjectRequirements },
            { name: "Teachers", value: data.teachers },
            { name: "Teacher Subject Mapping", value: data.teacherSubjects },
            { name: "Teacher Availability", value: data.teacherAvailability },
            { name: "Teacher Preferences", value: data.teacherPreferences },
            { name: "Rooms", value: data.rooms }

        ];

        const missing = [];

        let report = "\n========== GENERATOR DATA ==========\n";

        checks.forEach(item => {

            const count = item.value ? item.value.length : 0;

            report += `${item.name.padEnd(28)} : ${count}\n`;

            if (count === 0) {

                missing.push(item.name);

            }

        });

        report += "====================================";

        console.log(report);

        if (missing.length > 0) {

            throw new ApiError(

                400,

                `Generator prerequisites are incomplete.\n\n${report}\n\nMissing:\n• ${missing.join("\n• ")}`

            );

        }

        return true;

    }

};

export default constraintValidator;