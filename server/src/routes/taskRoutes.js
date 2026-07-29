const express = require("express");
const validate = require("../middleware/validate");
const { taskSchema } = require("../schemas/taskSchema");
const router = express.Router();

const {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} = require("../controllers/taskController");


router.get("/", getTasks);

router.post(
    "/",
    validate(taskSchema),
    createTask
);

router.put("/:id", updateTask);

router.delete("/:id", deleteTask);


module.exports = router;