import studentEnrollmentRepository from "../repositories/studentEnrollment.repository.js";
import ApiError from "../utils/ApiError.js";

const createStudentEnrollment = async (data) => {

    const existing = await studentEnrollmentRepository.findByStudentAndAcademicYear(

        data.studentId,

        data.academicYearId

    );

    if (existing) {

        throw new ApiError(

            409,

            "Student is already enrolled in this Academic Year."

        );

    }

    return studentEnrollmentRepository.create({

        studentId: data.studentId,

        academicYearId: data.academicYearId,

        sectionId: data.sectionId,

        rollNumber: data.rollNumber,

        joinedOn: data.joinedOn ?? new Date()

    });

};

const getAllStudentEnrollments = async () => {

    return studentEnrollmentRepository.findAll();

};

const getStudentEnrollmentById = async (id) => {

    const enrollment = await studentEnrollmentRepository.findById(id);

    if (!enrollment) {

        throw new ApiError(

            404,

            "Student Enrollment not found."

        );

    }

    return enrollment;

};

const updateStudentEnrollment = async (id, data) => {

    const enrollment = await studentEnrollmentRepository.findById(id);

    if (!enrollment) {

        throw new ApiError(

            404,

            "Student Enrollment not found."

        );

    }

    if (

        enrollment.studentId !== data.studentId ||

        enrollment.academicYearId !== data.academicYearId

    ) {

        const existing = await studentEnrollmentRepository.findByStudentAndAcademicYear(

            data.studentId,

            data.academicYearId

        );

        if (existing) {

            throw new ApiError(

                409,

                "Student is already enrolled in this Academic Year."

            );

        }

    }

    return studentEnrollmentRepository.update(

        id,

        {

            studentId: data.studentId,

            academicYearId: data.academicYearId,

            sectionId: data.sectionId,

            rollNumber: data.rollNumber,

            joinedOn: data.joinedOn

        }

    );

};

const deleteStudentEnrollment = async (id) => {

    const enrollment = await studentEnrollmentRepository.findById(id);

    if (!enrollment) {

        throw new ApiError(

            404,

            "Student Enrollment not found."

        );

    }

    await studentEnrollmentRepository.delete(id);

};

export default {

    createStudentEnrollment,

    getAllStudentEnrollments,

    getStudentEnrollmentById,

    updateStudentEnrollment,

    deleteStudentEnrollment

};