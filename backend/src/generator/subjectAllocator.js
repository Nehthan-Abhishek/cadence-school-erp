import slotEvaluator from "./slotEvaluator.js";

const subjectAllocator = {

    allocate(matrix, workload, data) {

        Object.keys(workload).forEach(sectionId => {

            const sectionMatrix = matrix[sectionId];

            workload[sectionId].forEach(workloadItem => {

                while (workloadItem.remainingPeriods > 0) {

                    const bestSlot = this.findBestSlot(

                        sectionMatrix,

                        workloadItem,

                        data

                    );

                    if (!bestSlot) {

                        break;

                    }

                    const slot = sectionMatrix[bestSlot.day][bestSlot.period];

                    slot.subjectId = workloadItem.subjectId;

                    workloadItem.remainingPeriods--;

                    workloadItem.allocatedPeriods++;

                    workloadItem.lastAllocatedDay = bestSlot.day;

                    workloadItem.lastAllocatedPeriod = bestSlot.period;

                    if (workloadItem.remainingPeriods === 0) {

                        workloadItem.completed = true;

                    }

                }

            });

        });

        return matrix;

    },

    findBestSlot(sectionMatrix, workloadItem, data) {

        let bestSlot = null;

        let highestScore = -Infinity;

        const days = Object.keys(sectionMatrix)
            .map(Number)
            .sort(() => Math.random() - 0.5);

        days.forEach(day => {

            const periods = Object.keys(sectionMatrix[day])
                .map(Number)
                .sort((a, b) => a - b);

            periods.forEach(period => {

                const slot = sectionMatrix[day][period];

                if (slot.subjectId) {

                    return;

                }

                const score = slotEvaluator.evaluate(

                    sectionMatrix,

                    workloadItem,

                    day,

                    period,

                    data

                );

                if (score > highestScore) {

                    highestScore = score;

                    bestSlot = {

                        day,

                        period

                    };

                }

            });

        });

        return bestSlot;

    }

};

export default subjectAllocator;