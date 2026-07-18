import prisma from "../../src/config/prisma.js";

async function seedCities() {

    const tamilNadu = await prisma.state.findFirst({

        where: {

            code: "TN"

        }

    });

    if (!tamilNadu) {

        console.log("Tamil Nadu not found.");

        return;

    }

    const cities = [

        {

            code: "CBE",

            name: "Coimbatore",

            stateId: tamilNadu.id

        }

    ];

    for (const city of cities) {

        await prisma.city.upsert({

            where: {

                stateId_name: {

                    stateId: city.stateId,

                    name: city.name

                }

            },

            update: {},

            create: city

        });

    }

    console.log("Cities Seeded");

}

export default seedCities;