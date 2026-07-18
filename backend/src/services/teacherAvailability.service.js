import teacherAvailabilityRepository from "../repositories/teacherAvailability.repository.js";
import ApiError from "../utils/ApiError.js";

const createTeacherAvailability = async (data) => {

    const existing = await teacherAvailabilityRepository.findByTeacherDayPeriod(

        data.teacherId,

        data.dayOfWeek,

        data.periodNumber

    );

    if (existing) {

        throw new ApiError(

            409,

            "Availability already exists for this Teacher, Day and Period."

        );

    }

    return teacherAvailabilityRepository.create({

        teacherId: data.teacherId,

        dayOfWeek: data.dayOfWeek,

        periodNumber: data.periodNumber,

        available: data.available ?? true

    });

};

const getAllTeacherAvailabilities = async () => {

    return teacherAvailabilityRepository.findAll();

};

const getTeacherAvailabilityById = async (id) => {

    const availability = await teacherAvailabilityRepository.findById(id);

    if (!availability) {

        throw new ApiError(

            404,

            "Teacher Availability not found."

        );

    }

    return availability;

};

const updateTeacherAvailability = async (id, data) => {

    const availability = await teacherAvailabilityRepository.findById(id);

    if (!availability) {

        throw new ApiError(

            404,

            "Teacher Availability not found."

        );

    }

    if (

        availability.teacherId !== data.teacherId ||

        availability.dayOfWeek !== data.dayOfWeek ||

        availability.periodNumber !== data.periodNumber

    ) {

        const existing = await teacherAvailabilityRepository.findByTeacherDayPeriod(

            data.teacherId,

            data.dayOfWeek,

            data.periodNumber

        );

        if (existing) {

            throw new ApiError(

                409,

                "Availability already exists for this Teacher, Day and Period."

            );

        }

    }

    return teacherAvailabilityRepository.update(

        id,

        {

            teacherId: data.teacherId,

            dayOfWeek: data.dayOfWeek,

            periodNumber: data.periodNumber,

            available: data.available

        }

    );

};

const deleteTeacherAvailability = async (id) => {

    const availability = await teacherAvailabilityRepository.findById(id);

    if (!availability) {

        throw new ApiError(

            404,

            "Teacher Availability not found."

        );

    }

    await teacherAvailabilityRepository.delete(id);

};

export default {

    createTeacherAvailability,

    getAllTeacherAvailabilities,

    getTeacherAvailabilityById,

    updateTeacherAvailability,

    deleteTeacherAvailability

};