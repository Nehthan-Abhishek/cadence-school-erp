import prisma from "../../src/config/prisma.js";
import EDUCATION_BOARDS from "../../src/constants/boards.js";

async function seedBoards() {

    console.log("Seeding Education Boards...");

    for (const board of EDUCATION_BOARDS) {

        await prisma.educationBoard.upsert({

            where: {
                code: board.code
            },

            update: {},

            create: board

        });

    }

    console.log("Education Boards Seeded Successfully.");

}

export default seedBoards;