import teacherRepository from "../repositories/teacher.repository.js";
import ApiError from "../utils/ApiError.js";
import generateSchoolCode from "../utils/generateSchoolCode.js";

const createTeacher = async (schoolId, data) => {

    const employee = await teacherRepository.findByEmployeeId(
        schoolId,
        data.employeeId
    );

    if (employee) {

        throw new ApiError(
            409,
            "Employee ID already exists."
        );

    }

    if (data.email) {

        const email = await teacherRepository.findByEmail(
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

        const phone = await teacherRepository.findByPhone(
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

    return teacherRepository.create({

        code: generateSchoolCode().replace("SCH", "TCH"),

        schoolId,

        departmentId: data.departmentId,

        employeeId: data.employeeId,

        firstName: data.firstName,

        lastName: data.lastName,

        gender: data.gender,

        email: data.email,

        phoneNumber: data.phoneNumber,

        qualification: data.qualification,

        specialization: data.specialization,

        experienceYears: data.experienceYears,

        joiningDate: data.joiningDate,

        employmentType: data.employmentType,

        maxPeriodsPerDay: data.maxPeriodsPerDay,

        maxPeriodsPerWeek: data.maxPeriodsPerWeek,

        isClassTeacher: data.isClassTeacher ?? false

    });

};

const getAllTeachers = async (schoolId) => {

    return teacherRepository.findAll(schoolId);

};

const getTeacherById = async (id) => {

    const teacher = await teacherRepository.findById(id);

    if (!teacher) {

        throw new ApiError(
            404,
            "Teacher not found."
        );

    }

    return teacher;

};

const updateTeacher = async (id, data) => {

    const teacher = await teacherRepository.findById(id);

    if (!teacher) {

        throw new ApiError(
            404,
            "Teacher not found."
        );

    }

    if (data.employeeId !== teacher.employeeId) {

        const employee = await teacherRepository.findByEmployeeId(
            teacher.schoolId,
            data.employeeId
        );

        if (employee) {

            throw new ApiError(
                409,
                "Employee ID already exists."
            );

        }

    }

    if (data.email && data.email !== teacher.email) {

        const email = await teacherRepository.findByEmail(
            teacher.schoolId,
            data.email
        );

        if (email) {

            throw new ApiError(
                409,
                "Email already exists."
            );

        }

    }

    if (data.phoneNumber && data.phoneNumber !== teacher.phoneNumber) {

        const phone = await teacherRepository.findByPhone(
            teacher.schoolId,
            data.phoneNumber
        );

        if (phone) {

            throw new ApiError(
                409,
                "Phone Number already exists."
            );

        }

    }

    return teacherRepository.update(id, data);

};

const deleteTeacher = async (id) => {

    const teacher = await teacherRepository.findById(id);

    if (!teacher) {

        throw new ApiError(
            404,
            "Teacher not found."
        );

    }

    const subjectCount = await teacherRepository.countTeacherSubjects(id);

    if (subjectCount > 0) {

        throw new ApiError(
            400,
            "Cannot delete Teacher because Subjects are assigned."
        );

    }

    const timetableCount = await teacherRepository.countTimetableEntries(id);

    if (timetableCount > 0) {

        throw new ApiError(
            400,
            "Cannot delete Teacher because Timetable Entries exist."
        );

    }

    await teacherRepository.delete(id);

};

export default {

    createTeacher,

    getAllTeachers,

    getTeacherById,

    updateTeacher,

    deleteTeacher

};