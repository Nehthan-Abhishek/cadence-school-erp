import ApiError from "../utils/ApiError.js";

import roomRepository from "../repositories/room.repository.js";
import buildingRepository from "../repositories/building.repository.js";

import generateSchoolCode from "../utils/generateSchoolCode.js";

const roomService = {

    async createRoom(schoolId, data) {

        const building = await buildingRepository.findById(

            data.buildingId

        );

        if (!building) {

            throw new ApiError(

                404,

                "Building Not Found"

            );

        }

        const existingRoom = await roomRepository.findByName(

            schoolId,

            data.roomName

        );

        if (existingRoom) {

            throw new ApiError(

                409,

                "Room Already Exists"

            );

        }

        if (data.roomNumber) {

            const existingRoomNumber = await roomRepository.findByNumber(

                data.buildingId,

                data.roomNumber

            );

            if (existingRoomNumber) {

                throw new ApiError(

                    409,

                    "Room Number Already Exists In This Building"

                );

            }

        }

        const code = await generateSchoolCode("ROM");

        return roomRepository.create({

            schoolId,

            code,

            ...data

        });

    },

    async getAllRooms(schoolId) {

        return roomRepository.findAll(

            schoolId

        );

    },

    async getRoomById(id) {

        const room = await roomRepository.findById(id);

        if (!room) {

            throw new ApiError(

                404,

                "Room Not Found"

            );

        }

        return room;

    },

    async updateRoom(id, data) {

        const room = await roomRepository.findById(id);

        if (!room) {

            throw new ApiError(

                404,

                "Room Not Found"

            );

        }

        const existingRoom = await roomRepository.findByName(

            room.schoolId,

            data.roomName

        );

        if (

            existingRoom &&

            existingRoom.id !== id

        ) {

            throw new ApiError(

                409,

                "Room Already Exists"

            );

        }

        if (data.roomNumber) {

            const existingRoomNumber = await roomRepository.findByNumber(

                data.buildingId,

                data.roomNumber

            );

            if (

                existingRoomNumber &&

                existingRoomNumber.id !== id

            ) {

                throw new ApiError(

                    409,

                    "Room Number Already Exists In This Building"

                );

            }

        }

        return roomRepository.update(

            id,

            data

        );

    },

    async deleteRoom(id) {

        const room = await roomRepository.findById(id);

        if (!room) {

            throw new ApiError(

                404,

                "Room Not Found"

            );

        }

        return roomRepository.delete(

            id

        );

    }

};

export default roomService;