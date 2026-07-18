import teacherSubjectRepository from "../repositories/teacherSubject.repository.js";
import ApiError from "../utils/ApiError.js";

const createTeacherSubject = async (data) => {

    const existing = await teacherSubjectRepository.findByTeacherAndSubject(

        data.teacherId,

        data.subjectId

    );

    if (existing) {

        throw new ApiError(

            409,

            "Teacher is already assigned to this Subject."

        );

    }

    return teacherSubjectRepository.create({

        teacherId: data.teacherId,

        subjectId: data.subjectId,

        priority: data.priority ?? 1

    });

};

const getAllTeacherSubjects = async () => {

    return teacherSubjectRepository.findAll();

};

const getTeacherSubjectById = async (id) => {

    const teacherSubject = await teacherSubjectRepository.findById(

        id

    );

    if (!teacherSubject) {

        throw new ApiError(

            404,

            "Teacher Subject not found."

        );

    }

    return teacherSubject;

};

const updateTeacherSubject = async (id, data) => {

    const teacherSubject = await teacherSubjectRepository.findById(

        id

    );

    if (!teacherSubject) {

        throw new ApiError(

            404,

            "Teacher Subject not found."

        );

    }

    if (

        teacherSubject.teacherId !== data.teacherId ||

        teacherSubject.subjectId !== data.subjectId

    ) {

        const existing = await teacherSubjectRepository.findByTeacherAndSubject(

            data.teacherId,

            data.subjectId

        );

        if (existing) {

            throw new ApiError(

                409,

                "Teacher is already assigned to this Subject."

            );

        }

    }

    return teacherSubjectRepository.update(

        id,

        {

            teacherId: data.teacherId,

            subjectId: data.subjectId,

            priority: data.priority

        }

    );

};

const deleteTeacherSubject = async (id) => {

    const teacherSubject = await teacherSubjectRepository.findById(

        id

    );

    if (!teacherSubject) {

        throw new ApiError(

            404,

            "Teacher Subject not found."

        );

    }

    await teacherSubjectRepository.delete(

        id

    );

};

export default {

    createTeacherSubject,

    getAllTeacherSubjects,

    getTeacherSubjectById,

    updateTeacherSubject,

    deleteTeacherSubject

};