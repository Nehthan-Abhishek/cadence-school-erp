const teacherConflictResolver = {

    resolve(matrix, data) {

        const teacherSchedule = {};

        Object.keys(matrix).forEach(sectionId => {

            const sectionMatrix = matrix[sectionId];

            Object.keys(sectionMatrix).forEach(day => {

                Object.keys(sectionMatrix[day]).forEach(period => {

                    const slot = sectionMatrix[day][period];

                    if (

                        !slot.subjectId ||

                        !slot.teacherId

                    ) {

                        return;

                    }

                    const scheduleKey = `${slot.teacherId}-${day}-${period}`;

                    if (!teacherSchedule[scheduleKey]) {

                        teacherSchedule[scheduleKey] = slot;

                        return;

                    }

                    const availableTeachers = data.teacherSubjects

                        .filter(

                            teacherSubject =>

                                teacherSubject.subjectId === slot.subjectId

                        )

                        .sort(

                            (a, b) =>

                                (a.priority ?? 999) -

                                (b.priority ?? 999)

                        );

                    let assigned = false;

                    for (const teacher of availableTeachers) {

                        const newKey = `${teacher.teacherId}-${day}-${period}`;

                        if (!teacherSchedule[newKey]) {

                            slot.teacherId = teacher.teacherId;

                            teacherSchedule[newKey] = slot;

                            assigned = true;

                            break;

                        }

                    }

                    if (!assigned) {

                        slot.teacherConflict = true;

                    }

                });

            });

        });

        return matrix;

    }

};

export default teacherConflictResolver;