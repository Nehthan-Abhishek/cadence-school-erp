import workingDayRepository from "../repositories/workingDay.repository.js";
import ApiError from "../utils/ApiError.js";

const createWorkingDay = async (schoolId, data) => {

    const existing = await workingDayRepository.findByDayNumber(

        schoolId,

        data.dayNumber

    );

    if (existing) {

        throw new ApiError(

            409,

            "Working Day already exists."

        );

    }

    return workingDayRepository.create({

        schoolId,

        dayNumber: data.dayNumber,

        dayName: data.dayName,

        isWorking: data.isWorking

    });

};

const getAllWorkingDays = async (schoolId) => {

    return workingDayRepository.findAll(

        schoolId

    );

};

const getWorkingDayById = async (id) => {

    const workingDay = await workingDayRepository.findById(

        id

    );

    if (!workingDay) {

        throw new ApiError(

            404,

            "Working Day not found."

        );

    }

    return workingDay;

};

const updateWorkingDay = async (id, data) => {

    const workingDay = await workingDayRepository.findById(

        id

    );

    if (!workingDay) {

        throw new ApiError(

            404,

            "Working Day not found."

        );

    }

    if (data.dayNumber !== workingDay.dayNumber) {

        const existing = await workingDayRepository.findByDayNumber(

            workingDay.schoolId,

            data.dayNumber

        );

        if (existing) {

            throw new ApiError(

                409,

                "Working Day already exists."

            );

        }

    }

    return workingDayRepository.update(

        id,

        {

            dayNumber: data.dayNumber,

            dayName: data.dayName,

            isWorking: data.isWorking

        }

    );

};

const deleteWorkingDay = async (id) => {

    const workingDay = await workingDayRepository.findById(

        id

    );

    if (!workingDay) {

        throw new ApiError(

            404,

            "Working Day not found."

        );

    }

    await workingDayRepository.delete(

        id

    );

};

export default {

    createWorkingDay,

    getAllWorkingDays,

    getWorkingDayById,

    updateWorkingDay,

    deleteWorkingDay

};