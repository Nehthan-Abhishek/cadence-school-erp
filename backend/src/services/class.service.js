import classRepository from "../repositories/class.repository.js";
import ApiError from "../utils/ApiError.js";
import generateSchoolCode from "../utils/generateSchoolCode.js";

const createClass = async (schoolId, data) => {

    // Verify Academic Year exists
    const academicYear = await classRepository.findAcademicYearById(
        data.academicYearId
    );

    if (!academicYear || academicYear.schoolId !== schoolId) {

        throw new ApiError(
            404,
            "Academic Year not found."
        );

    }

    // Check duplicate class
    const existing = await classRepository.findByName(

        schoolId,

        data.academicYearId,

        data.name

    );

    if (existing) {

        throw new ApiError(

            409,

            "Class already exists in this Academic Year."

        );

    }

    return classRepository.create({

        code: generateSchoolCode().replace("SCH", "CLS"),

        schoolId,

        academicYearId: data.academicYearId,

        name: data.name,

        displayOrder: data.displayOrder

    });

};

const getAllClasses = async (schoolId) => {

    return classRepository.findAll(schoolId);

};

const getClassById = async (id) => {

    const classData = await classRepository.findById(id);

    if (!classData) {

        throw new ApiError(

            404,

            "Class not found."

        );

    }

    return classData;

};

const updateClass = async (id, data) => {

    const classData = await classRepository.findById(id);

    if (!classData) {

        throw new ApiError(

            404,

            "Class not found."

        );

    }

    // Verify Academic Year exists
    const academicYear = await classRepository.findAcademicYearById(
        data.academicYearId
    );

    if (!academicYear || academicYear.schoolId !== classData.schoolId) {

        throw new ApiError(
            404,
            "Academic Year not found."
        );

    }

    // Check duplicate name
    const existing = await classRepository.findByName(

        classData.schoolId,

        data.academicYearId,

        data.name

    );

    if (existing && existing.id !== id) {

        throw new ApiError(

            409,

            "Class already exists in this Academic Year."

        );

    }

    return classRepository.update(id, {

        academicYearId: data.academicYearId,

        name: data.name,

        displayOrder: data.displayOrder

    });

};

const deleteClass = async (id) => {

    const classData = await classRepository.findById(id);

    if (!classData) {

        throw new ApiError(

            404,

            "Class not found."

        );

    }

    await classRepository.delete(id);

};

export default {

    createClass,

    getAllClasses,

    getClassById,

    updateClass,

    deleteClass

};