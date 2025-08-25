const Task = require('../models/Task')

const User = require('../models/User');


exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate('assignedTo', 'username');
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tasks', details: err.message });
  }
};



exports.addTask = async (req, res) => {
    const { title, description, assignedTo, dueDate } = req.body

    try {
        const newTask = await Task.create({ title, description, assignedTo, dueDate })
        res.status(201).json({ message: 'Task created successfully', task: newTask })
    } catch (err) {
        res.status(500).json({ error: 'Failed to create task', details: err.message })
    }
}



exports.assignExistingTask = async (req, res) => {
  const { userId, taskId } = req.body;

  try {
    const user = await User.findById(userId);
    const task = await Task.findById(taskId);

    if (!user || !task) {
      return res.status(404).json({ error: 'User or Task not found' });
    }

    // Update task's assignedTo field
    task.assignedTo = user._id;
    await task.save();

    // Add task to user's assignedTasks array if not already present
    if (!user.assignedTasks.includes(taskId)) {
      user.assignedTasks.push(taskId);
      await user.save();
    }

    res.status(200).json({ message: 'Task assigned successfully', task });
  } catch (err) {
    console.error('Error assigning task:', err);
    res.status(500).json({ error: 'Server error while assigning task' });
  }
};



// ✅ Assign task using username and task title
exports.assignByName = async (req, res) => {
  const { username, title } = req.body;

  try {
    const user = await User.findOne({ username });
    const task = await Task.findOne({ title });

    if (!user || !task) {
      return res.status(404).json({ error: 'User or Task not found' });
    }

    // Assign task to user
    task.assignedTo = user._id;
    await task.save();

    // Add task to user's assignedTasks array if not already present
    if (!user.assignedTasks.includes(task._id)) {
      user.assignedTasks.push(task._id);
      await user.save();
    }

    res.status(200).json({ message: 'Task assigned by name successfully', task });
  } catch (err) {
    console.error('Error assigning task by name:', err);
    res.status(500).json({ error: 'Server error while assigning task by name' });
  }
};





// ✅ Get tasks assigned to a specific user by username
exports.getTasksByUsername = async (req, res) => {
  const { username } = req.params;

  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const tasks = await Task.find({ assignedTo: user._id }).populate('assignedTo', 'username');
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user tasks', details: err.message });
  }
};




// module.exports = {
//   getAllTasks,
//   addTask,
//   assignExistingTask,
//   assignByName,
//   getTasksByUsername
// };


