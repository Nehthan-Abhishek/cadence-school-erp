import prisma from "../../src/config/prisma.js";

async function seedStates() {

    console.log("Seeding States...");

    const india = await prisma.country.findUnique({

        where: {

            code: "IN"

        }

    });

    if (!india) {

        throw new Error("India not found. Run countries seed first.");

    }

    const states = [

        {

            code: "TN",

            name: "Tamil Nadu",

            countryId: india.id

        }

    ];

    for (const state of states) {

        await prisma.state.upsert({

            where: {

                countryId_code: {

                    countryId: state.countryId,

                    code: state.code

                }

            },

            update: {},

            create: state

        });

    }

    console.log("States Seeded Successfully.");

}

export default seedStates;