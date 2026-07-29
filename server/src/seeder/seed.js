const mongoose = require("mongoose");
const { faker } = require("@faker-js/faker");
require("dotenv").config();

const Task = require("../models/Task");

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        await Task.deleteMany();

        const statuses = ["pending", "in progress", "done"];
        const priorities = ["low", "medium", "high"];

        const tasks = [];

        for (let i = 0; i < 100; i++) {
            tasks.push({
                title: faker.company.buzzPhrase(),
                description: faker.lorem.sentences(2),
                status: faker.helpers.arrayElement(statuses),
                priority: faker.helpers.arrayElement(priorities),
            });
        }

        await Task.insertMany(tasks);

        console.log("100 Tasks Inserted");

        process.exit();

    } catch (err) {
        console.log(err);

        process.exit(1);
    }
}

seed();