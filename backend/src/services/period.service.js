import ApiError from "../utils/ApiError.js";
import periodRepository from "../repositories/period.repository.js";
import workingDayRepository from "../repositories/workingDay.repository.js";

const periodService = {

    async createPeriod(schoolId, data) {

        const workingDay = await workingDayRepository.findById(data.workingDayId);

        if (!workingDay) {

            throw new ApiError(404, "Working Day Not Found");

        }

        const existingPeriod = await periodRepository.findByWorkingDayAndPeriod(

            data.workingDayId,

            data.periodNumber

        );

        if (existingPeriod) {

            throw new ApiError(

                409,

                "Period Already Exists For This Working Day"

            );

        }

        return periodRepository.create({

            schoolId,

            ...data

        });

    },

    async getAllPeriods(schoolId) {

        return periodRepository.findAll(schoolId);

    },

    async getPeriodById(id) {

        const period = await periodRepository.findById(id);

        if (!period) {

            throw new ApiError(404, "Period Not Found");

        }

        return period;

    },

    async updatePeriod(id, data) {

        const period = await periodRepository.findById(id);

        if (!period) {

            throw new ApiError(404, "Period Not Found");

        }

        const existingPeriod = await periodRepository.findByWorkingDayAndPeriod(

            data.workingDayId,

            data.periodNumber

        );

        if (existingPeriod && existingPeriod.id !== id) {

            throw new ApiError(

                409,

                "Period Already Exists For This Working Day"

            );

        }

        return periodRepository.update(id, data);

    },

    async deletePeriod(id) {

        const period = await periodRepository.findById(id);

        if (!period) {

            throw new ApiError(404, "Period Not Found");

        }

        return periodRepository.delete(id);

    }

};

export default periodService;