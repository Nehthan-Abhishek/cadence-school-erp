import academicYearRepository from "../repositories/academicYear.repository.js";
import ApiError from "../utils/ApiError.js";
import crypto from "crypto";

const createAcademicYear = async (schoolId, data) => {

    const existing = await academicYearRepository.findByName(
        schoolId,
        data.name
    );

    if (existing) {

        throw new ApiError(
            409,
            "Academic Year already exists."
        );

    }

    if (data.isCurrent) {

        await academicYearRepository.resetCurrent(
            schoolId
        );

    }

    return academicYearRepository.create({

        code: `AY-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,

        schoolId,

        name: data.name,

        startDate: data.startDate,

        endDate: data.endDate,

        isCurrent: data.isCurrent ?? false

    });

};

const getAcademicYears = async (schoolId) => {

    return academicYearRepository.findAll(
        schoolId
    );

};

const updateAcademicYear = async (schoolId, id, data) => {

    const academicYear = await academicYearRepository.findById(
        id
    );

    if (!academicYear || academicYear.schoolId !== schoolId) {

        throw new ApiError(
            404,
            "Academic Year not found."
        );

    }

    if (data.name && data.name !== academicYear.name) {

        const existing = await academicYearRepository.findByName(
            schoolId,
            data.name
        );

        if (existing) {

            throw new ApiError(
                409,
                "Academic Year already exists."
            );

        }

    }

    if (data.isCurrent) {

        await academicYearRepository.resetCurrent(
            schoolId
        );

    }

    return academicYearRepository.update(
        id,
        data
    );

};

const deleteAcademicYear = async (schoolId, id) => {

    const academicYear = await academicYearRepository.findById(
        id
    );

    if (!academicYear || academicYear.schoolId !== schoolId) {

        throw new ApiError(
            404,
            "Academic Year not found."
        );

    }

    // Check if any active classes exist
    const classCount = await academicYearRepository.countClasses(id);

    if (classCount > 0) {

        throw new ApiError(
            400,
            "Cannot delete Academic Year because Classes exist."
        );

    }

    return academicYearRepository.delete(
        id
    );

};

export default {

    createAcademicYear,

    getAcademicYears,

    updateAcademicYear,

    deleteAcademicYear

};