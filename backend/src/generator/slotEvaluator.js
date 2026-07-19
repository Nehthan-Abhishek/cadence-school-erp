import distributionAnalyzer from "./distributionAnalyzer.js";
import dailyLoadAnalyzer from "./dailyLoadAnalyzer.js";

const slotEvaluator = {

    evaluate(sectionMatrix, workloadItem, dayNumber, periodNumber, data) {

        const slot = sectionMatrix[dayNumber][periodNumber];

        if (!slot) {

            return -1000;

        }

        if (slot.subjectId !== null) {

            return -1000;

        }

        let score = 100;

        const previous = sectionMatrix[dayNumber][periodNumber - 1];

        const next = sectionMatrix[dayNumber][periodNumber + 1];

        // Avoid consecutive periods of the same subject

        if (

            workloadItem.avoidConsecutive &&

            previous &&

            previous.subjectId === workloadItem.subjectId

        ) {

            score -= 60;

        }

        if (

            workloadItem.avoidConsecutive &&

            next &&

            next.subjectId === workloadItem.subjectId

        ) {

            score -= 60;

        }

        // Prefer morning periods

        score -= (periodNumber - 1) * 2;

        // Avoid putting the same subject twice on the same day

        Object.values(sectionMatrix[dayNumber]).forEach(existingSlot => {

            if (

                existingSlot.subjectId === workloadItem.subjectId

            ) {

                score -= 50;

            }

        });

        // Encourage spreading across different days

        if (

            workloadItem.lastAllocatedDay !== null

        ) {

            const difference = Math.abs(

                workloadItem.lastAllocatedDay - dayNumber

            );

            if (difference === 0) {

                score -= 40;

            }

            else if (difference === 1) {

                score -= 15;

            }

            else {

                score += 10;

            }

        }

        // Future preference support

        if (

            workloadItem.preferredDays.length > 0 &&

            workloadItem.preferredDays.includes(dayNumber)

        ) {

            score += 20;

        }

        if (

            workloadItem.preferredPeriods.length > 0 &&

            workloadItem.preferredPeriods.includes(periodNumber)

        ) {

            score += 20;

        }

        score += distributionAnalyzer.calculate(

            sectionMatrix,

            workloadItem,

            dayNumber

        );

        score += dailyLoadAnalyzer.calculate(

            sectionMatrix,

            workloadItem,

            dayNumber,

            data

        );

        return score;

    }

};

export default slotEvaluator;