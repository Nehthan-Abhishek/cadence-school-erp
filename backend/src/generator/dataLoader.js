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

    async load(schoolId) {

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

        return {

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

        };

    }

};

export default dataLoader;