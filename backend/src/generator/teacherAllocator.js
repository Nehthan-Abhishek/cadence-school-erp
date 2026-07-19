const teacherAllocator = {

    allocate(matrix, data) {

        const teacherLoad = {};

        data.teachers.forEach(teacher => {

            teacherLoad[teacher.id] = 0;

        });

        Object.keys(matrix).forEach(sectionId => {

            const sectionMatrix = matrix[sectionId];

            Object.keys(sectionMatrix).forEach(day => {

                Object.keys(sectionMatrix[day]).forEach(period => {

                    const slot = sectionMatrix[day][period];

                    if (!slot.subjectId) {

                        return;

                    }

                    const eligibleTeachers = data.teacherSubjects.filter(

                        teacherSubject =>

                            teacherSubject.subjectId === slot.subjectId

                    );

                    if (eligibleTeachers.length === 0) {

                        return;

                    }

                    // Future:
                    // Admin Manual Teacher Assignment
                    // If available, use it directly.

                    eligibleTeachers.sort((a, b) => {

                        return (

                            teacherLoad[a.teacherId] -

                            teacherLoad[b.teacherId]

                        );

                    });

                    const selectedTeacher = eligibleTeachers[0];

                    slot.teacherId = selectedTeacher.teacherId;

                    teacherLoad[selectedTeacher.teacherId]++;

                });

            });

        });

        return matrix;

    }

};

export default teacherAllocator;