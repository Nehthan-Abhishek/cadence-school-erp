import ApiError from "../utils/ApiError.js";

import buildingRepository from "../repositories/building.repository.js";

import generateSchoolCode from "../utils/generateSchoolCode.js";

const buildingService = {

    async createBuilding(schoolId, data) {

        const existingBuilding = await buildingRepository.findByName(

            schoolId,

            data.name

        );

        if (existingBuilding) {

            throw new ApiError(

                409,

                "Building Already Exists"

            );

        }

        const code = await generateSchoolCode(

            "BLD"

        );

        return buildingRepository.create({

            schoolId,

            code,

            name: data.name,

            description: data.description

        });

    },

    async getAllBuildings(schoolId) {

        return buildingRepository.findAll(

            schoolId

        );

    },

    async getBuildingById(id) {

        const building = await buildingRepository.findById(

            id

        );

        if (!building) {

            throw new ApiError(

                404,

                "Building Not Found"

            );

        }

        return building;

    },

    async updateBuilding(id, data) {

        const building = await buildingRepository.findById(

            id

        );

        if (!building) {

            throw new ApiError(

                404,

                "Building Not Found"

            );

        }

        const existingBuilding = await buildingRepository.findByName(

            building.schoolId,

            data.name

        );

        if (

            existingBuilding &&

            existingBuilding.id !== id

        ) {

            throw new ApiError(

                409,

                "Building Already Exists"

            );

        }

        return buildingRepository.update(

            id,

            {

                name: data.name,

                description: data.description

            }

        );

    },

    async deleteBuilding(id) {

        const building = await buildingRepository.findById(

            id

        );

        if (!building) {

            throw new ApiError(

                404,

                "Building Not Found"

            );

        }

        const roomCount = await buildingRepository.countRooms(

            id

        );

        if (roomCount > 0) {

            throw new ApiError(

                400,

                "Cannot Delete Building With Existing Rooms"

            );

        }

        return buildingRepository.delete(

            id

        );

    }

};

export default buildingService;