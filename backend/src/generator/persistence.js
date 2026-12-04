import ApiError from "../utils/ApiError.js";
import timetableEntryRepository from "../repositories/timetableEntry.repository.js";

const persistence = {

    async save(matrix, timetableId, schoolId) {

        const existingEntries = await timetableEntryRepository.findByTimetableId(

            timetableId

        );

        if (existingEntries.length > 0) {

            throw new ApiError(

                409,

                "Timetable Already Generated. Please Delete Existing Timetable Before Generating Again."

            );

        }

        const entries = [];

        Object.keys(matrix).forEach(sectionId => {

            const sectionMatrix = matrix[sectionId];

            Object.keys(sectionMatrix).forEach(day => {

                Object.keys(sectionMatrix[day]).forEach(period => {

                    const slot = sectionMatrix[day][period];

                    /* Every column of TimetableEntry is required by the
                     * database, so incomplete slots (for example a subject
                     * with no free teacher or room) are not persisted. */

                    if (

                        !slot.subjectId ||

                        !slot.teacherId ||

                        !slot.roomId ||

                        !slot.periodId ||

                        slot.teacherConflict ||

                        slot.roomConflict

                    ) {

                        return;

                    }

                    entries.push({

                        schoolId,

                        timetableId,

                        sectionId,

                        subjectId: slot.subjectId,

                        teacherId: slot.teacherId,

                        roomId: slot.roomId,

                        periodId: slot.periodId

                    });

                });

            });

        });

        if (entries.length === 0) {

            throw new ApiError(

                400,

                "Generation produced no complete periods. Check subject requirements, teacher-subject mapping and room availability."

            );

        }

        await timetableEntryRepository.createMany(

            entries

        );

        return entries.length;

    }

};

export default persistence;