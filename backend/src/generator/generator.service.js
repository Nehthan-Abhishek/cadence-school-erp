import dataLoader from "./dataLoader.js";
import constraintValidator from "./constraintValidator.js";
import matrixBuilder from "./matrixBuilder.js";
import workloadPlanner from "./workloadPlanner.js";
import subjectAllocator from "./subjectAllocator.js";
import teacherAllocator from "./teacherAllocator.js";
import teacherConflictResolver from "./teacherConflictResolver.js";
import roomAllocator from "./roomAllocator.js";
import optimizer from "./optimizer.js";
import persistence from "./persistence.js";

const generatorService = {

    async generate(

        schoolId,

        academicYearId,

        timetableId

    ) {

        const data = await dataLoader.load(

            schoolId,

            academicYearId

        );

        constraintValidator.validate(data);

        const matrix = matrixBuilder.build(data);

        const workload = workloadPlanner.build(data);

        subjectAllocator.allocate(

            matrix,

            workload,

            data

        );

        teacherAllocator.allocate(

            matrix,

            data

        );

        teacherConflictResolver.resolve(

            matrix,

            data

        );

        roomAllocator.allocate(

            matrix,

            data

        );

        optimizer.optimize(

            matrix

        );

        const generatedEntries = await persistence.save(

            matrix,

            timetableId,

            schoolId

        );

        return {

            success: true,

            generatedEntries,

            matrix

        };

    }

};

export default generatorService;