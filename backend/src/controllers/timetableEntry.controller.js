import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import timetableEntryService from "../services/timetableEntry.service.js";

export const createTimetableEntry = asyncHandler(async (req, res) => {

    const entry = await timetableEntryService.createTimetableEntry(

        req.user.schoolId,

        req.body

    );

    return res.status(201).json(

        new ApiResponse(

            201,

            entry,

            "Timetable Entry Created Successfully"

        )

    );

});

export const getAllTimetableEntries = asyncHandler(async (req, res) => {

    const entries = await timetableEntryService.getAllTimetableEntries(

        req.user.schoolId

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            entries,

            "Timetable Entries Retrieved Successfully"

        )

    );

});

export const getTimetableEntryById = asyncHandler(async (req, res) => {

    const entry = await timetableEntryService.getTimetableEntryById(

        req.params.id

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            entry,

            "Timetable Entry Retrieved Successfully"

        )

    );

});

export const deleteTimetableEntry = asyncHandler(async (req, res) => {

    await timetableEntryService.deleteTimetableEntry(

        req.params.id

    );

    return res.status(200).json(

        new ApiResponse(

            200,

            null,

            "Timetable Entry Deleted Successfully"

        )

    );

});