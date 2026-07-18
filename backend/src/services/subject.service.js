import subjectRepository from "../repositories/subject.repository.js";
import ApiError from "../utils/ApiError.js";
import generateSchoolCode from "../utils/generateSchoolCode.js";

const createSubject = async (schoolId, data) => {

    const existing = await subjectRepository.findByName(

        schoolId,

        data.name

    );

    if (existing) {

        throw new ApiError(

            409,

            "Subject already exists."

        );

    }

    return subjectRepository.create({

        code: generateSchoolCode().replace("SCH", "SUB"),

        schoolId,

        name: data.name,

        shortName: data.shortName,

        isLab: data.isLab ?? false

    });

};

const getAllSubjects = async (schoolId) => {

    return subjectRepository.findAll(

        schoolId

    );

};

const getSubjectById = async (id) => {

    const subject = await subjectRepository.findById(id);

    if (!subject) {

        throw new ApiError(

            404,

            "Subject not found."

        );

    }

    return subject;

};

const updateSubject = async (id, data) => {

    const subject = await subjectRepository.findById(id);

    if (!subject) {

        throw new ApiError(

            404,

            "Subject not found."

        );

    }

    if (data.name !== subject.name) {

        const existing = await subjectRepository.findByName(

            subject.schoolId,

            data.name

        );

        if (existing) {

            throw new ApiError(

                409,

                "Subject already exists."

            );

        }

    }

    return subjectRepository.update(id, {

        name: data.name,

        shortName: data.shortName,

        isLab: data.isLab

    });

};

const deleteSubject = async (id) => {

    const subject = await subjectRepository.findById(id);

    if (!subject) {

        throw new ApiError(

            404,

            "Subject not found."

        );

    }

    const teacherCount = await subjectRepository.countTeacherSubjects(id);

    if (teacherCount > 0) {

        throw new ApiError(

            400,

            "Cannot delete Subject because Teachers are assigned."

        );

    }

    const requirementCount = await subjectRepository.countSubjectRequirements(id);

    if (requirementCount > 0) {

        throw new ApiError(

            400,

            "Cannot delete Subject because Subject Requirements exist."

        );

    }

    const timetableCount = await subjectRepository.countTimetableEntries(id);

    if (timetableCount > 0) {

        throw new ApiError(

            400,

            "Cannot delete Subject because Timetable Entries exist."

        );

    }

    await subjectRepository.delete(id);

};

export default {

    createSubject,

    getAllSubjects,

    getSubjectById,

    updateSubject,

    deleteSubject

};