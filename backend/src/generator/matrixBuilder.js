const matrixBuilder = {

    build(data) {

        const timetableMatrix = {};

        data.sections.forEach(section => {

            timetableMatrix[section.id] = {};

            data.workingDays.forEach(day => {

                if (!day.isWorking) {

                    return;

                }

                timetableMatrix[section.id][day.dayNumber] = {};

                const dayPeriods = data.periods.filter(

                    period => period.workingDayId === day.id

                );

                dayPeriods.forEach(period => {

                    timetableMatrix[section.id][day.dayNumber][period.periodNumber] = {

                        sectionId: section.id,

                        classId: section.classId,

                        dayNumber: day.dayNumber,

                        periodNumber: period.periodNumber,

                        periodId: period.id,

                        subjectId: null,

                        teacherId: null,

                        roomId: null,

                        locked: false

                    };

                });

            });

        });

        return timetableMatrix;

    }

};

export default matrixBuilder;