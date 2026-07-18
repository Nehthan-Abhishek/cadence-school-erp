import teacherPreferenceRepository from "../repositories/teacherPreference.repository.js";
import ApiError from "../utils/ApiError.js";

const createTeacherPreference = async (data) => {

    const existing = await teacherPreferenceRepository.findByTeacherId(

        data.teacherId

    );

    if (existing) {

        throw new ApiError(

            409,

            "Teacher Preference already exists."

        );

    }

    return teacherPreferenceRepository.create({

        teacherId: data.teacherId,

        preferredDay: data.preferredDay,

        preferredPeriod: data.preferredPeriod,

        avoidFirstPeriod: data.avoidFirstPeriod ?? false,

        avoidLastPeriod: data.avoidLastPeriod ?? false,

        preferMorning: data.preferMorning ?? false,

        preferAfternoon: data.preferAfternoon ?? false

    });

};

const getAllTeacherPreferences = async () => {

    return teacherPreferenceRepository.findAll();

};

const getTeacherPreferenceById = async (id) => {

    const preference = await teacherPreferenceRepository.findById(id);

    if (!preference) {

        throw new ApiError(

            404,

            "Teacher Preference not found."

        );

    }

    return preference;

};

const updateTeacherPreference = async (id, data) => {

    const preference = await teacherPreferenceRepository.findById(id);

    if (!preference) {

        throw new ApiError(

            404,

            "Teacher Preference not found."

        );

    }

    if (preference.teacherId !== data.teacherId) {

        const existing = await teacherPreferenceRepository.findByTeacherId(

            data.teacherId

        );

        if (existing) {

            throw new ApiError(

                409,

                "Teacher Preference already exists."

            );

        }

    }

    return teacherPreferenceRepository.update(

        id,

        {

            teacherId: data.teacherId,

            preferredDay: data.preferredDay,

            preferredPeriod: data.preferredPeriod,

            avoidFirstPeriod: data.avoidFirstPeriod,

            avoidLastPeriod: data.avoidLastPeriod,

            preferMorning: data.preferMorning,

            preferAfternoon: data.preferAfternoon

        }

    );

};

const deleteTeacherPreference = async (id) => {

    const preference = await teacherPreferenceRepository.findById(id);

    if (!preference) {

        throw new ApiError(

            404,

            "Teacher Preference not found."

        );

    }

    await teacherPreferenceRepository.delete(id);

};

export default {

    createTeacherPreference,

    getAllTeacherPreferences,

    getTeacherPreferenceById,

    updateTeacherPreference,

    deleteTeacherPreference

};