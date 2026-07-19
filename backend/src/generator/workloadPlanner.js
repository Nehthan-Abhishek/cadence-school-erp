const workloadPlanner = {

    build(data) {

        const workload = {};

        data.sections.forEach(section => {

            workload[section.id] = [];

            const sectionRequirements = data.subjectRequirements.filter(

                requirement => requirement.classId === section.classId

            );

            sectionRequirements.forEach(requirement => {

                workload[section.id].push({

                    sectionId: section.id,

                    classId: section.classId,

                    subjectId: requirement.subjectId,

                    requiredPeriods: requirement.periodsPerWeek,

                    allocatedPeriods: 0,

                    remainingPeriods: requirement.periodsPerWeek,

                    completed: false,

                    isLab: requirement.isLab,

                    priority: requirement.priority ?? 999,

                    allowDoublePeriod: false,

                    avoidConsecutive: true,

                    preferredDays: [],

                    preferredPeriods: [],

                    lastAllocatedDay: null,

                    lastAllocatedPeriod: null

                });

            });

            workload[section.id].sort((a, b) => {

                if (a.priority !== b.priority) {

                    return a.priority - b.priority;

                }

                return b.requiredPeriods - a.requiredPeriods;

            });

        });

        return workload;

    }

};

export default workloadPlanner;