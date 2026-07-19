const distributionAnalyzer = {

    calculate(sectionMatrix, workloadItem, dayNumber) {

        let score = 0;

        const occupiedDays = [];

        Object.keys(sectionMatrix).forEach(day => {

            Object.values(sectionMatrix[day]).forEach(slot => {

                if (

                    slot.subjectId === workloadItem.subjectId

                ) {

                    occupiedDays.push(Number(day));

                }

            });

        });

        if (occupiedDays.length === 0) {

            return 30;

        }

        // Never prefer the same day twice

        if (occupiedDays.includes(dayNumber)) {

            return -150;

        }

        const distances = occupiedDays.map(day =>

            Math.abs(day - dayNumber)

        );

        const minimumDistance = Math.min(...distances);

        if (minimumDistance === 0) {

            score -= 150;

        }

        else if (minimumDistance === 1) {

            score -= 30;

        }

        else if (minimumDistance === 2) {

            score += 10;

        }

        else if (minimumDistance === 3) {

            score += 20;

        }

        else {

            score += 30;

        }

        // Reward wider spread across the week

        const averageGap = distances.reduce(

            (sum, distance) => sum + distance,

            0

        ) / distances.length;

        score += averageGap * 2;

        // Future support:
        // If administrator later allows double periods,
        // this penalty can simply be ignored.

        if (

            workloadItem.allowDoublePeriod

        ) {

            score += 15;

        }

        return score;

    }

};

export default distributionAnalyzer;