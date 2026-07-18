import subjectRequirementRepository from "../repositories/subjectRequirement.repository.js";
import ApiError from "../utils/ApiError.js";

const createSubjectRequirement = async (data) => {

    const existing = await subjectRequirementRepository.findBySectionAndSubject(

        data.sectionId,

        data.subjectId

    );

    if (existing) {

        throw new ApiError(

            409,

            "Subject Requirement already exists for this Section."

        );

    }

    return subjectRequirementRepository.create({

        sectionId: data.sectionId,

        subjectId: data.subjectId,

        periodsPerWeek: data.periodsPerWeek,

        isMandatory: data.isMandatory ?? true

    });

};

const getAllSubjectRequirements = async () => {

    return subjectRequirementRepository.findAll();

};

const getSubjectRequirementById = async (id) => {

    const requirement = await subjectRequirementRepository.findById(id);

    if (!requirement) {

        throw new ApiError(

            404,

            "Subject Requirement not found."

        );

    }

    return requirement;

};

const updateSubjectRequirement = async (id, data) => {

    const requirement = await subjectRequirementRepository.findById(id);

    if (!requirement) {

        throw new ApiError(

            404,

            "Subject Requirement not found."

        );

    }

    if (

        requirement.sectionId !== data.sectionId ||

        requirement.subjectId !== data.subjectId

    ) {

        const existing = await subjectRequirementRepository.findBySectionAndSubject(

            data.sectionId,

            data.subjectId

        );

        if (existing) {

            throw new ApiError(

                409,

                "Subject Requirement already exists for this Section."

            );

        }

    }

    return subjectRequirementRepository.update(

        id,

        {

            sectionId: data.sectionId,

            subjectId: data.subjectId,

            periodsPerWeek: data.periodsPerWeek,

            isMandatory: data.isMandatory

        }

    );

};

const deleteSubjectRequirement = async (id) => {

    const requirement = await subjectRequirementRepository.findById(id);

    if (!requirement) {

        throw new ApiError(

            404,

            "Subject Requirement not found."

        );

    }

    await subjectRequirementRepository.delete(id);

};

export default {

    createSubjectRequirement,

    getAllSubjectRequirements,

    getSubjectRequirementById,

    updateSubjectRequirement,

    deleteSubjectRequirement

};