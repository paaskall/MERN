const taskService = require("../services/taskService");
// const Task = require("../models/Task");
const asyncHandler = require("../middleware/asyncHandler");

const getTasks = asyncHandler(async (req, res) => {
    const result = await taskService.getAllTasks(req.query);

    res.status(200).json({
        success: true,
        ...result
    });
});

const createTask = async (req, res) => {
    try {
        const task = await taskService.createTask(req.body);

        res.status(201).json(task);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateTask = async (req, res) => {
    try {
        const task = await taskService.updateTask(
            req.params.id,
            req.body
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const deleteTask = async (req, res) => {
    try {
        await taskService.deleteTask(
            req.params.id
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};