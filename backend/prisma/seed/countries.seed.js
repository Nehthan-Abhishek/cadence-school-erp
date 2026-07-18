import prisma from "../../src/config/prisma.js";

async function seedCountries() {

    console.log("Seeding Countries...");

    const countries = [

        {
            code: "IN",
            name: "India"
        }

    ];

    for (const country of countries) {

        await prisma.country.upsert({

            where: {
                code: country.code
            },

            update: {},

            create: country

        });

    }

    console.log("Countries Seeded Successfully.");

}

export default seedCountries;