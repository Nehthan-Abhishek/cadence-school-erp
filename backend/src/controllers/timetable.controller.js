import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import timetableService from "../services/timetable.service.js";

export const createTimetable = asyncHandler(async (req, res) => {

    const timetable = await timetableService.createTimetable(

        req.user.schoolId,
        req.body

    );

    return res.status(201).json(

        new ApiResponse(
            201,
            timetable,
            "Timetable Created Successfully"
        )

    );

});

export const getAllTimetables = asyncHandler(async (req, res) => {

    const timetables = await timetableService.getAllTimetables(

        req.user.schoolId

    );

    return res.status(200).json(

        new ApiResponse(
            200,
            timetables,
            "Timetables Retrieved Successfully"
        )

    );

});

export const getTimetableById = asyncHandler(async (req, res) => {

    const timetable = await timetableService.getTimetableById(

        req.params.id

    );

    return res.status(200).json(

        new ApiResponse(
            200,
            timetable,
            "Timetable Retrieved Successfully"
        )

    );

});

export const updateTimetable = asyncHandler(async (req, res) => {

    const timetable = await timetableService.updateTimetable(

        req.params.id,
        req.body

    );

    return res.status(200).json(

        new ApiResponse(
            200,
            timetable,
            "Timetable Updated Successfully"
        )

    );

});

export const deleteTimetable = asyncHandler(async (req, res) => {

    await timetableService.deleteTimetable(

        req.params.id

    );

    return res.status(200).json(

        new ApiResponse(
            200,
            null,
            "Timetable Deleted Successfully"
        )

    );

});

/* ------------------------------------------------ */
/* Generated Timetable */
/* ------------------------------------------------ */

export const getSectionTimetable = asyncHandler(async (req, res) => {

    const timetable = await timetableService.getSectionTimetable(

        req.params.sectionId

    );

    return res.status(200).json(

        new ApiResponse(
            200,
            timetable,
            "Section Timetable Retrieved Successfully"
        )

    );

});

export const getTeacherTimetable = asyncHandler(async (req, res) => {

    const timetable = await timetableService.getTeacherTimetable(

        req.params.teacherId

    );

    return res.status(200).json(

        new ApiResponse(
            200,
            timetable,
            "Teacher Timetable Retrieved Successfully"
        )

    );

});

export const regenerateTimetable = asyncHandler(async (req, res) => {

    const timetable = await timetableService.regenerateTimetable(

        req.params.id,
        req.user.schoolId

    );

    return res.status(200).json(

        new ApiResponse(
            200,
            timetable,
            "Timetable Regenerated Successfully"
        )

    );

});