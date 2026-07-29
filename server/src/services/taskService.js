const Task = require("../models/Task");

const getAllTasks = async (query) => {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 10;

    const skip = (page - 1) * limit;

    const filter = {};

    if (query.search) {
        filter.title = {
            $regex: query.search,
            $options: "i",
        };
    }

    if (query.status) {
        filter.status = query.status;
    }

    if (query.priority) {
        filter.priority = query.priority;
    }

    const sort = query.sort || "-createdAt";

    const tasks = await Task.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit);

    const total = await Task.countDocuments(filter);

    return {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        data: tasks,
    };
};

const createTask = async (taskData) => {
    return await Task.create(taskData);
};

const updateTask = async (id, taskData) => {
    return await Task.findByIdAndUpdate(
        id,
        taskData,
        {
            new: true,
            runValidators: true
        }
    );
};

const deleteTask = async (id) => {
    return await Task.findByIdAndDelete(id);
};

module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask
};