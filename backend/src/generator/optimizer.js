const optimizer = {

    optimize(matrix) {

        Object.keys(matrix).forEach(sectionId => {

            const sectionMatrix = matrix[sectionId];

            Object.keys(sectionMatrix).forEach(day => {

                const periods = Object.keys(sectionMatrix[day])

                    .map(Number)

                    .sort((a, b) => a - b);

                let previousSubject = null;

                let consecutiveCount = 0;

                periods.forEach(period => {

                    const slot = sectionMatrix[day][period];

                    if (!slot.subjectId) {

                        slot.optimizationFlag = "EMPTY_SLOT";

                        previousSubject = null;

                        consecutiveCount = 0;

                        return;

                    }

                    if (slot.subjectId === previousSubject) {

                        consecutiveCount++;

                    }

                    else {

                        previousSubject = slot.subjectId;

                        consecutiveCount = 1;

                    }

                    // Triple period warning

                    if (consecutiveCount >= 3) {

                        slot.optimizationFlag = "CONSECUTIVE_WARNING";

                    }

                    // Double period warning

                    else if (consecutiveCount === 2) {

                        slot.optimizationFlag = "DOUBLE_PERIOD_WARNING";

                    }

                    // Teacher conflict

                    if (slot.teacherConflict) {

                        slot.optimizationFlag = "TEACHER_CONFLICT";

                    }

                    // Count subject occurrences in the day

                    let occurrences = 0;

                    periods.forEach(currentPeriod => {

                        if (

                            sectionMatrix[day][currentPeriod].subjectId ===

                            slot.subjectId

                        ) {

                            occurrences++;

                        }

                    });

                    if (occurrences > 1 && !slot.optimizationFlag) {

                        slot.optimizationFlag = "SAME_DAY_REPEAT";

                    }

                });

            });

        });

        return matrix;

    }

};

export default optimizer;