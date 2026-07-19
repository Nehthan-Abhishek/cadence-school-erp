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

                    if (

                        !slot.subjectId ||

                        !slot.teacherId ||

                        !slot.periodId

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

        for (const entry of entries) {

            await timetableEntryRepository.create(

                entry

            );

        }

        return entries.length;

    }

};

export default persistence;