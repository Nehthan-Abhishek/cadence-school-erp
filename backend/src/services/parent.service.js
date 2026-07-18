import parentRepository from "../repositories/parent.repository.js";
import ApiError from "../utils/ApiError.js";
import generateSchoolCode from "../utils/generateSchoolCode.js";

const createParent = async (schoolId, data) => {

    const phone = await parentRepository.findByPhone(

        schoolId,

        data.phoneNumber

    );

    if (phone) {

        throw new ApiError(

            409,

            "Phone Number already exists."

        );

    }

    if (data.email) {

        const email = await parentRepository.findByEmail(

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

    return parentRepository.create({

        code: generateSchoolCode().replace("SCH", "PAR"),

        schoolId,

        fatherName: data.fatherName,

        motherName: data.motherName,

        guardianName: data.guardianName,

        email: data.email,

        phoneNumber: data.phoneNumber,

        occupation: data.occupation,

        address: data.address,

        relationship: data.relationship

    });

};

const getAllParents = async (schoolId) => {

    return parentRepository.findAll(

        schoolId

    );

};

const getParentById = async (id) => {

    const parent = await parentRepository.findById(

        id

    );

    if (!parent) {

        throw new ApiError(

            404,

            "Parent not found."

        );

    }

    return parent;

};

const updateParent = async (id, data) => {

    const parent = await parentRepository.findById(

        id

    );

    if (!parent) {

        throw new ApiError(

            404,

            "Parent not found."

        );

    }

    if (data.phoneNumber !== parent.phoneNumber) {

        const phone = await parentRepository.findByPhone(

            parent.schoolId,

            data.phoneNumber

        );

        if (phone) {

            throw new ApiError(

                409,

                "Phone Number already exists."

            );

        }

    }

    if (data.email && data.email !== parent.email) {

        const email = await parentRepository.findByEmail(

            parent.schoolId,

            data.email

        );

        if (email) {

            throw new ApiError(

                409,

                "Email already exists."

            );

        }

    }

    return parentRepository.update(

        id,

        {

            fatherName: data.fatherName,

            motherName: data.motherName,

            guardianName: data.guardianName,

            email: data.email,

            phoneNumber: data.phoneNumber,

            occupation: data.occupation,

            address: data.address,

            relationship: data.relationship

        }

    );

};

const deleteParent = async (id) => {

    const parent = await parentRepository.findById(

        id

    );

    if (!parent) {

        throw new ApiError(

            404,

            "Parent not found."

        );

    }

    const studentCount = await parentRepository.countStudents(

        id

    );

    if (studentCount > 0) {

        throw new ApiError(

            400,

            "Cannot delete Parent because Students are linked."

        );

    }

    await parentRepository.delete(

        id

    );

};

export default {

    createParent,

    getAllParents,

    getParentById,

    updateParent,

    deleteParent

};