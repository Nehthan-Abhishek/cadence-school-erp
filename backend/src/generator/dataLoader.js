import workingDayRepository from "../repositories/workingDay.repository.js";
import periodRepository from "../repositories/period.repository.js";
import classRepository from "../repositories/class.repository.js";
import sectionRepository from "../repositories/section.repository.js";
import subjectRepository from "../repositories/subject.repository.js";
import subjectRequirementRepository from "../repositories/subjectRequirement.repository.js";
import teacherRepository from "../repositories/teacher.repository.js";
import teacherSubjectRepository from "../repositories/teacherSubject.repository.js";
import teacherAvailabilityRepository from "../repositories/teacherAvailability.repository.js";
import teacherPreferenceRepository from "../repositories/teacherPreference.repository.js";
import roomRepository from "../repositories/room.repository.js";

const dataLoader = {

    async load(schoolId, academicYearId) {

        const [

            workingDays,

            periods,

            classes,

            sections,

            subjects,

            subjectRequirements,

            teachers,

            teacherSubjects,

            teacherAvailability,

            teacherPreferences,

            rooms

        ] = await Promise.all([

            workingDayRepository.findAll(schoolId),

            periodRepository.findAll(schoolId),

            classRepository.findAll(schoolId),

            sectionRepository.findAll(schoolId),

            subjectRepository.findAll(schoolId),

            subjectRequirementRepository.findAll(schoolId),

            teacherRepository.findAll(schoolId),

            teacherSubjectRepository.findAll(schoolId),

            teacherAvailabilityRepository.findAll(schoolId),

            teacherPreferenceRepository.findAll(schoolId),

            roomRepository.findAll(schoolId)

        ]);

        /* Only classes (and therefore sections) of the requested
         * academic year take part in generation. Without this filter a
         * school would generate timetables for old and future years. */

        const yearClasses = academicYearId
            ? classes.filter(
                item => item.academicYearId === academicYearId
            )
            : classes;

        const yearClassIds = new Set(
            yearClasses.map(item => item.id)
        );

        const yearSections = academicYearId
            ? sections.filter(
                item => yearClassIds.has(item.classId)
            )
            : sections;

        const classById = new Map(
            classes.map(item => [item.id, item])
        );

        /**
         * Sections are queried with their class included for convenience
         * in the pages, but generators expect a plain list. Also make sure
         * every section carries its academic year so later stages can use it.
         */

        const normalizedSections = yearSections.map(section => ({
            ...section,
            academicYearId:
                section.academicYearId ??
                classById.get(section.classId)?.academicYearId ??
                null,
            strength: section.strength ?? 0,
        }));

        const normalizedClasses = yearClasses.map(({
            sections: _sections,
            academicYear: _academicYear,
            school: _school,
            ...classItem
        }) => classItem);

        return {

            workingDays,

            periods,

            classes: normalizedClasses,

            sections: normalizedSections,

            subjects,

            subjectRequirements,

            teachers,

            teacherSubjects,

            teacherAvailability,

            teacherPreferences,

            rooms

        };

    }

};

export default dataLoader;