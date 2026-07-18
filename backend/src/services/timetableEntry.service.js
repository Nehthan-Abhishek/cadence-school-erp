import ApiError from "../utils/ApiError.js";

import timetableEntryRepository from "../repositories/timetableEntry.repository.js";
import timetableRepository from "../repositories/timetable.repository.js";
import sectionRepository from "../repositories/section.repository.js";
import subjectRepository from "../repositories/subject.repository.js";
import teacherRepository from "../repositories/teacher.repository.js";
import roomRepository from "../repositories/room.repository.js";
import periodRepository from "../repositories/period.repository.js";
import teacherSubjectRepository from "../repositories/teacherSubject.repository.js";
import teacherAvailabilityRepository from "../repositories/teacherAvailability.repository.js";

const timetableEntryService = {

    async createTimetableEntry(schoolId, data) {

        const timetable = await timetableRepository.findById(data.timetableId);

        if (!timetable) {

            throw new ApiError(404, "Timetable Not Found");

        }

        const section = await sectionRepository.findById(data.sectionId);

        if (!section) {

            throw new ApiError(404, "Section Not Found");

        }

        const subject = await subjectRepository.findById(data.subjectId);

        if (!subject) {

            throw new ApiError(404, "Subject Not Found");

        }

        const teacher = await teacherRepository.findById(data.teacherId);

        if (!teacher) {

            throw new ApiError(404, "Teacher Not Found");

        }

        const room = await roomRepository.findById(data.roomId);

        if (!room) {

            throw new ApiError(404, "Room Not Found");

        }

        const period = await periodRepository.findById(data.periodId);

        if (!period) {

            throw new ApiError(404, "Period Not Found");

        }

        const teacherSubject = await teacherSubjectRepository.findByTeacherAndSubject(

            data.teacherId,

            data.subjectId

        );

        if (!teacherSubject) {

            throw new ApiError(

                400,

                "Teacher Is Not Assigned To This Subject"

            );

        }

        const teacherAvailability = await teacherAvailabilityRepository.findByTeacherDayPeriod(

            data.teacherId,

            period.workingDay.dayNumber,

            period.periodNumber

        );

        if (!teacherAvailability) {

            throw new ApiError(

                400,

                "Teacher Is Not Available During This Period"

            );

        }

        const teacherConflict = await timetableEntryRepository.findTeacherConflict(

            data.teacherId,

            data.periodId

        );

        if (teacherConflict) {

            throw new ApiError(

                409,

                "Teacher Already Assigned During This Period"

            );

        }

        const roomConflict = await timetableEntryRepository.findRoomConflict(

            data.roomId,

            data.periodId

        );

        if (roomConflict) {

            throw new ApiError(

                409,

                "Room Already Occupied During This Period"

            );

        }

        const sectionConflict = await timetableEntryRepository.findSectionConflict(

            data.sectionId,

            data.periodId

        );

        if (sectionConflict) {

            throw new ApiError(

                409,

                "Section Already Has A Class During This Period"

            );

        }

        return timetableEntryRepository.create({

            schoolId,

            ...data

        });

    },

    async getAllTimetableEntries(schoolId) {

        return timetableEntryRepository.findAll(

            schoolId

        );

    },

    async getTimetableEntryById(id) {

        const entry = await timetableEntryRepository.findById(id);

        if (!entry) {

            throw new ApiError(

                404,

                "Timetable Entry Not Found"

            );

        }

        return entry;

    },

    async deleteTimetableEntry(id) {

        const entry = await timetableEntryRepository.findById(id);

        if (!entry) {

            throw new ApiError(

                404,

                "Timetable Entry Not Found"

            );

        }

        return timetableEntryRepository.delete(id);

    }

};

export default timetableEntryService;