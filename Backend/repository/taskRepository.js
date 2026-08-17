const Task=require("../models/task");

const createTask=async (task)=>{
    return await Task.create(task);
}


const findById=async (taskId)=>{
    return await Task.findById(taskId)
    .populate("createdBy","name email role")
    .populate("assignedTo","name email role")
}

const buildFilter = (baseFilter, { status, priority }) => {
    const filter = { ...baseFilter };

    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    return filter;
};

const findTasksByUser=async (userId, options = {})=>{

    const { status, priority, page = 1, limit = 10 } = options;
    const filter = buildFilter({ assignedTo: userId }, { status, priority });
    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
        Task.find(filter)
            .populate("createdBy","name email role")
            .populate("assignedTo","name email role")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),
        Task.countDocuments(filter)
    ]);

    return { tasks, total, page: Number(page), limit: Number(limit) };
}


const findTaskCreatedByUser=async (userId, options = {})=>{

    const { status, priority, page = 1, limit = 10 } = options;
    const filter = buildFilter({ createdBy: userId }, { status, priority });
    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
        Task.find(filter)
            .populate("createdBy","name email role")
            .populate("assignedTo","name email role")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),
        Task.countDocuments(filter)
    ]);

    return { tasks, total, page: Number(page), limit: Number(limit) };
}

const updateTask=async (taskId,updatedData)=>{

return await Task.findByIdAndUpdate(taskId,updatedData,{
    new :true,
    runValidators :true
}).populate("createdBy" ,"name email role").populate("assignedTo","name email role");

};

const deleteTask=async (taskId)=>{
    return await Task.findByIdAndDelete(taskId);
}

module.exports={createTask,findById,findTasksByUser,findTaskCreatedByUser,updateTask,deleteTask};