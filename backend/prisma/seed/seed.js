import prisma from "../../src/config/prisma.js";

import seedCountries from "./countries.seed.js";
import seedStates from "./states.seed.js";
import seedBoards from "./boards.seed.js";
import seedCities from "./cities.seed.js";

async function main() {

    console.log("====================================");
    console.log("Starting Database Seeding...");
    console.log("====================================");

    await seedCountries();

    await seedStates();

    await seedBoards();

    await seedCities();

    console.log("====================================");
    console.log("Database Seed Completed Successfully");
    console.log("====================================");

}

main()
    .catch((error) => {

        console.error(error);

        process.exit(1);

    })
    .finally(async () => {

        await prisma.$disconnect();

    });