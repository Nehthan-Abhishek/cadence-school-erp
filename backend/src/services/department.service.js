import departmentRepository from "../repositories/department.repository.js";
import ApiError from "../utils/ApiError.js";
import generateSchoolCode from "../utils/generateSchoolCode.js";

const createDepartment = async (schoolId, data) => {

    const existing = await departmentRepository.findByName(

        schoolId,

        data.name

    );

    if (existing) {

        throw new ApiError(

            409,

            "Department already exists."

        );

    }

    return departmentRepository.create({

        code: generateSchoolCode().replace("SCH", "DEP"),

        schoolId,

        name: data.name,

        description: data.description

    });

};

const getAllDepartments = async (schoolId) => {

    return departmentRepository.findAll(

        schoolId

    );

};

const getDepartmentById = async (id) => {

    const department = await departmentRepository.findById(

        id

    );

    if (!department) {

        throw new ApiError(

            404,

            "Department not found."

        );

    }

    return department;

};

const updateDepartment = async (id, data) => {

    const department = await departmentRepository.findById(

        id

    );

    if (!department) {

        throw new ApiError(

            404,

            "Department not found."

        );

    }

    if (data.name !== department.name) {

        const existing = await departmentRepository.findByName(

            department.schoolId,

            data.name

        );

        if (existing) {

            throw new ApiError(

                409,

                "Department already exists."

            );

        }

    }

    return departmentRepository.update(

        id,

        {

            name: data.name,

            description: data.description

        }

    );

};

const deleteDepartment = async (id) => {

    const department = await departmentRepository.findById(

        id

    );

    if (!department) {

        throw new ApiError(

            404,

            "Department not found."

        );

    }

    const teacherCount = await departmentRepository.countTeachers(

        id

    );

    if (teacherCount > 0) {

        throw new ApiError(

            400,

            "Cannot delete Department because Teachers exist."

        );

    }

    await departmentRepository.delete(

        id

    );

};

export default {

    createDepartment,

    getAllDepartments,

    getDepartmentById,

    updateDepartment,

    deleteDepartment

};