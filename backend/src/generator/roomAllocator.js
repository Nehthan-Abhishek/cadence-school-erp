/**
 * Assigns a room to every scheduled slot.
 *
 * Rules
 * - Lab subjects are placed in lab rooms, theory subjects in regular rooms.
 * - Room capacity must fit the section strength (when known).
 * - A room can only be used once per day + period across all sections.
 * - A section keeps the same room for the same subject during the day when
 *   possible, which avoids unnecessary room changes.
 */

const roomAllocator = {

    allocate(matrix, data) {

        const roomUsage = {};

        const sectionRooms = {};

        const sectionById = new Map(
            data.sections.map(section => [section.id, section])
        );

        const requirementBySection = new Map();

        data.subjectRequirements.forEach(requirement => {

            if (!requirementBySection.has(requirement.sectionId)) {

                requirementBySection.set(requirement.sectionId, new Map());

            }

            requirementBySection
                .get(requirement.sectionId)
                .set(requirement.subjectId, requirement);

        });

        const allowedRooms = data.rooms.filter(
            room => !room.isDeleted
        );

        Object.keys(matrix).forEach(sectionId => {

            const sectionMatrix = matrix[sectionId];

            const section = sectionById.get(sectionId);

            sectionRooms[sectionId] = {};

            const strength = section?.strength || 0;

            Object.keys(sectionMatrix).forEach(day => {

                Object.keys(sectionMatrix[day]).forEach(period => {

                    const slot = sectionMatrix[day][period];

                    if (!slot.subjectId) {

                        return;

                    }

                    const requirement = requirementBySection
                        .get(sectionId)
                        ?.get(slot.subjectId);

                    const isLab = requirement?.isLab ?? false;

                    const key = `${day}-${period}`;

                    const subjectKey = slot.subjectId;

                    const previousRoom =
                        sectionRooms[sectionId][subjectKey];

                    const candidates = allowedRooms
                        .filter(room => {

                            const labOk = isLab
                                ? room.isLab
                                : !room.isLab;

                            if (!labOk) {

                                return false;

                            }

                            if (room.capacity && strength > 0) {

                                return room.capacity >= strength;

                            }

                            return true;

                        })
                        .sort((a, b) => {

                            const aUsed = roomUsage[
                                `${a.id}-${key}`
                            ] ? 1 : 0;

                            const bUsed = roomUsage[
                                `${b.id}-${key}`
                            ] ? 1 : 0;

                            if (aUsed !== bUsed) {

                                return aUsed - bUsed;

                            }

                            if (previousRoom) {

                                if (a.id === previousRoom) return -1;

                                if (b.id === previousRoom) return 1;

                            }

                            const aCapacity = a.capacity || 0;
                            const bCapacity = b.capacity || 0;

                            return aCapacity - bCapacity;

                        });

                    const room = candidates.find(
                        candidate =>
                            !roomUsage[`${candidate.id}-${key}`]
                    );

                    if (!room) {

                        slot.roomId = null;

                        slot.roomConflict = true;

                        return;

                    }

                    roomUsage[`${room.id}-${key}`] = slot;

                    slot.roomId = room.id;

                    sectionRooms[sectionId][subjectKey] = room.id;

                });

            });

        });

        return matrix;

    }

};

export default roomAllocator;
