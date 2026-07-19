const dailyLoadAnalyzer = {

    calculate(sectionMatrix, workloadItem, dayNumber, data) {

        let score = 0;

        const daySlots = Object.values(

            sectionMatrix[dayNumber]

        );

        const allocatedSubjects = daySlots.filter(

            slot => slot.subjectId !== null

        );

        // Prefer days with fewer allocated subjects

        score += (daySlots.length - allocatedSubjects.length) * 5;

        // Prevent too many subjects in one day

        if (

            allocatedSubjects.length >=

            Math.ceil(daySlots.length * 0.8)

        ) {

            score -= 30;

        }

        // Avoid putting the same subject twice on one day

        allocatedSubjects.forEach(slot => {

            if (

                slot.subjectId === workloadItem.subjectId

            ) {

                score -= 100;

            }

        });

        // Future Support:
        // Subject Difficulty
        // (Hard subjects like Maths, Physics, Chemistry)

        const hardSubjects = [];

        allocatedSubjects.forEach(slot => {

            if (

                hardSubjects.includes(slot.subjectId)

            ) {

                score -= 5;

            }

        });

        // Future Support:
        // Morning preference

        if (

            workloadItem.preferredPeriods.length > 0

        ) {

            score += 5;

        }

        return score;

    }

};

export default dailyLoadAnalyzer;