import sectionRepository from "../repositories/section.repository.js";
import ApiError from "../utils/ApiError.js";
import generateSchoolCode from "../utils/generateSchoolCode.js";

const createSection = async (schoolId, data) => {

    // Verify Class exists
    const classData = await sectionRepository.findClassById(
        data.classId
    );

    if (!classData || classData.schoolId !== schoolId) {

        throw new ApiError(
            404,
            "Class not found."
        );

    }

    // Check duplicate section
    const existing = await sectionRepository.findByName(
        schoolId,
        data.classId,
        data.name
    );

    if (existing) {

        throw new ApiError(
            409,
            "Section already exists in this Class."
        );

    }

    return sectionRepository.create({

        code: generateSchoolCode().replace("SCH", "SEC"),

        schoolId,

        classId: data.classId,

        name: data.name,

        strength: data.strength ?? 0

    });

};

const getAllSections = async (schoolId) => {

    return sectionRepository.findAll(schoolId);

};

const getSectionById = async (id) => {

    const section = await sectionRepository.findById(id);

    if (!section) {

        throw new ApiError(
            404,
            "Section not found."
        );

    }

    return section;

};

const updateSection = async (id, data) => {

    const section = await sectionRepository.findById(id);

    if (!section) {

        throw new ApiError(
            404,
            "Section not found."
        );

    }

    // Verify Class exists
    const classData = await sectionRepository.findClassById(
        data.classId
    );

    if (!classData || classData.schoolId !== section.schoolId) {

        throw new ApiError(
            404,
            "Class not found."
        );

    }

    // Check duplicate section
    const existing = await sectionRepository.findByName(
        section.schoolId,
        data.classId,
        data.name
    );

    if (existing && existing.id !== id) {

        throw new ApiError(
            409,
            "Section already exists in this Class."
        );

    }

    return sectionRepository.update(id, {

        classId: data.classId,

        name: data.name,

        strength: data.strength

    });

};

const deleteSection = async (id) => {

    const section = await sectionRepository.findById(id);

    if (!section) {

        throw new ApiError(
            404,
            "Section not found."
        );

    }

    await sectionRepository.delete(id);

};

export default {

    createSection,

    getAllSections,

    getSectionById,

    updateSection,

    deleteSection

};