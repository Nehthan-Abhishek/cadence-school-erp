import studentRepository from "../repositories/student.repository.js";
import ApiError from "../utils/ApiError.js";
import generateSchoolCode from "../utils/generateSchoolCode.js";

const createStudent = async (schoolId, data) => {

    const admission = await studentRepository.findByAdmissionNumber(

        schoolId,

        data.admissionNumber

    );

    if (admission) {

        throw new ApiError(

            409,

            "Admission Number already exists."

        );

    }

    if (data.email) {

        const email = await studentRepository.findByEmail(

            schoolId,

            data.email

        );

        if (email) {

            throw new ApiError(

                409,

                "Email already exists."

            );

        }

    }

    if (data.phoneNumber) {

        const phone = await studentRepository.findByPhone(

            schoolId,

            data.phoneNumber

        );

        if (phone) {

            throw new ApiError(

                409,

                "Phone Number already exists."

            );

        }

    }

    return studentRepository.create({

        code: generateSchoolCode().replace("SCH", "STU"),

        schoolId,

        parentId: data.parentId,

        admissionNumber: data.admissionNumber,

        rollNumber: data.rollNumber,

        firstName: data.firstName,

        lastName: data.lastName,

        gender: data.gender,

        dateOfBirth: data.dateOfBirth,

        bloodGroup: data.bloodGroup,

        email: data.email,

        phoneNumber: data.phoneNumber,

        admissionDate: data.admissionDate

    });

};

const getAllStudents = async (schoolId) => {

    return studentRepository.findAll(

        schoolId

    );

};

const getStudentById = async (id) => {

    const student = await studentRepository.findById(

        id

    );

    if (!student) {

        throw new ApiError(

            404,

            "Student not found."

        );

    }

    return student;

};

const updateStudent = async (id, data) => {

    const student = await studentRepository.findById(

        id

    );

    if (!student) {

        throw new ApiError(

            404,

            "Student not found."

        );

    }

    if (data.admissionNumber !== student.admissionNumber) {

        const admission = await studentRepository.findByAdmissionNumber(

            student.schoolId,

            data.admissionNumber

        );

        if (admission) {

            throw new ApiError(

                409,

                "Admission Number already exists."

            );

        }

    }

    if (data.email && data.email !== student.email) {

        const email = await studentRepository.findByEmail(

            student.schoolId,

            data.email

        );

        if (email) {

            throw new ApiError(

                409,

                "Email already exists."

            );

        }

    }

    if (data.phoneNumber && data.phoneNumber !== student.phoneNumber) {

        const phone = await studentRepository.findByPhone(

            student.schoolId,

            data.phoneNumber

        );

        if (phone) {

            throw new ApiError(

                409,

                "Phone Number already exists."

            );

        }

    }

    return studentRepository.update(

        id,

        {

            parentId: data.parentId,

            admissionNumber: data.admissionNumber,

            rollNumber: data.rollNumber,

            firstName: data.firstName,

            lastName: data.lastName,

            gender: data.gender,

            dateOfBirth: data.dateOfBirth,

            bloodGroup: data.bloodGroup,

            email: data.email,

            phoneNumber: data.phoneNumber,

            admissionDate: data.admissionDate,

            status: data.status

        }

    );

};

const deleteStudent = async (id) => {

    const student = await studentRepository.findById(

        id

    );

    if (!student) {

        throw new ApiError(

            404,

            "Student not found."

        );

    }

    const enrollmentCount = await studentRepository.countEnrollments(

        id

    );

    if (enrollmentCount > 0) {

        throw new ApiError(

            400,

            "Cannot delete Student because Enrollments exist."

        );

    }

    const attendanceCount = await studentRepository.countAttendances(

        id

    );

    if (attendanceCount > 0) {

        throw new ApiError(

            400,

            "Cannot delete Student because Attendance records exist."

        );

    }

    await studentRepository.delete(

        id

    );

};

export default {

    createStudent,

    getAllStudents,

    getStudentById,

    updateStudent,

    deleteStudent

};