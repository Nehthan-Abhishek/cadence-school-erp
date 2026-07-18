import ApiError from "../utils/ApiError.js";

import timetableRepository from "../repositories/timetable.repository.js";
import academicYearRepository from "../repositories/academicYear.repository.js";

import generateSchoolCode from "../utils/generateSchoolCode.js";

const timetableService = {

    async createTimetable(schoolId, data) {

        const academicYear = await academicYearRepository.findById(
            data.academicYearId
        );

        if (!academicYear) {

            throw new ApiError(
                404,
                "Academic Year Not Found"
            );

        }

        const existingTimetable = await timetableRepository.findByName(
            schoolId,
            data.academicYearId,
            data.name
        );

        if (existingTimetable) {

            throw new ApiError(
                409,
                "Timetable Already Exists"
            );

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

        return timetableRepository.findAll(
            schoolId
        );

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

    }

};

export default timetableService;