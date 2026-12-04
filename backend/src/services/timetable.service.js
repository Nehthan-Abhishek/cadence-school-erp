import ApiError from "../utils/ApiError.js";

import timetableRepository from "../repositories/timetable.repository.js";
import academicYearRepository from "../repositories/academicYear.repository.js";
import timetableEntryRepository from "../repositories/timetableEntry.repository.js";

import sectionRepository from "../repositories/section.repository.js";
import teacherRepository from "../repositories/teacher.repository.js";

import generateSchoolCode from "../utils/generateSchoolCode.js";

import generatorService from "../generator/generator.service.js";

const timetableService = {

    async createTimetable(schoolId, data) {

        const academicYear = await academicYearRepository.findById(
            data.academicYearId
        );

        if (!academicYear) {
            throw new ApiError(404, "Academic Year Not Found");
        }

        if (academicYear.schoolId !== schoolId) {
            throw new ApiError(403, "Unauthorized");
        }

        const existingTimetable = await timetableRepository.findByName(
            schoolId,
            data.academicYearId,
            data.name
        );

        if (existingTimetable) {
            throw new ApiError(409, "Timetable Already Exists");
        }

        const code = await generateSchoolCode("TT");

        return timetableRepository.create({

            schoolId,

            code,

            academicYearId: data.academicYearId,

            name: data.name,

            isPublished: data.isPublished ?? false

        });

    },

    async getAllTimetables(schoolId) {

        return timetableRepository.findAll(schoolId);

    },

    async getTimetableById(id) {

        const timetable = await timetableRepository.findById(id);

        if (!timetable) {

            throw new ApiError(
                404,
                "Timetable Not Found"
            );

        }

        return timetable;

    },

    async updateTimetable(id, data) {

        const timetable = await timetableRepository.findById(id);

        if (!timetable) {

            throw new ApiError(
                404,
                "Timetable Not Found"
            );

        }

        const existingTimetable = await timetableRepository.findByName(

            timetable.schoolId,

            data.academicYearId,

            data.name

        );

        if (

            existingTimetable &&
            existingTimetable.id !== id

        ) {

            throw new ApiError(
                409,
                "Timetable Already Exists"
            );

        }

        return timetableRepository.update(id, {

            academicYearId: data.academicYearId,

            name: data.name,

            isPublished: data.isPublished

        });

    },

    async deleteTimetable(id) {

        const timetable = await timetableRepository.findById(id);

        if (!timetable) {

            throw new ApiError(
                404,
                "Timetable Not Found"
            );

        }

        return timetableRepository.delete(id);

    },

    /* -------------------------------------------------- */
    /* Generated Timetable APIs                           */
    /* -------------------------------------------------- */

    async getSectionTimetable(sectionId) {

        const section = await sectionRepository.findById(sectionId);

        if (!section) {

            throw new ApiError(
                404,
                "Section Not Found"
            );

        }

        return timetableEntryRepository.findBySection(sectionId);

    },

    async getTeacherTimetable(teacherId) {

        const teacher = await teacherRepository.findById(teacherId);

        if (!teacher) {

            throw new ApiError(
                404,
                "Teacher Not Found"
            );

        }

        return timetableEntryRepository.findByTeacher(teacherId);

    },

    async regenerateTimetable(timetableId, schoolId) {

        const timetable = await timetableRepository.findById(timetableId);

        if (!timetable) {

            throw new ApiError(
                404,
                "Timetable Not Found"
            );

        }

        if (timetable.schoolId !== schoolId) {

            throw new ApiError(
                403,
                "Unauthorized"
            );

        }

        await timetableEntryRepository.deleteByTimetable(
            timetableId
        );

        return generatorService.generate(

            schoolId,

            timetable.academicYearId,

            timetableId

        );

    }

};

export default timetableService;