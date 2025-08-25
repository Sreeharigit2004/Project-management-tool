const express = require('express');
const router = express.Router();

const {
  addTask,
  assignExistingTask,
  getAllTasks,
  assignByName, // 👈 new controller
  getTasksByUsername
} = require('../controllers/taskcontroller');

// Add new task
router.post('/add', addTask);

// Get all tasks
router.get('/all', getAllTasks);

// Assign task using IDs (legacy)
router.post('/assign-existing', assignExistingTask);

// ✅ Assign task using username and task title
router.post('/assign-by-name', assignByName);


router.get('/user/:username', getTasksByUsername);


module.exports = router;
