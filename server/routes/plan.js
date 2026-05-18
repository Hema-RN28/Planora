import express from 'express';
import protect from '../middleware/auth.js';
import StudyPlan from '../models/StudyPlan.js';

const router = express.Router();

router.get('/', protect, async (req, res) => {
  const plan = await StudyPlan.findOne({ user: req.user.id });
  res.json(plan || { subjects: [], completedTasks: [] });
});

router.post('/generate', protect, async (req, res) => {
  const { subjects } = req.body;
  const schedule = subjects.map((subject, index) => ({
    subject: subject.title,
    examDate: subject.examDate,
    sessions: Math.max(1, Math.ceil(subject.hours / 2)),
    priority: Math.max(1, 5 - index)
  }));
  const plan = await StudyPlan.findOneAndUpdate(
    { user: req.user.id },
    { subjects, completedTasks: [], updatedAt: new Date() },
    { upsert: true, new: true }
  );
  res.json({ plan, schedule, message: 'Study plan generated successfully.' });
});

router.post('/complete', protect, async (req, res) => {
  const { task } = req.body;
  const plan = await StudyPlan.findOne({ user: req.user.id });
  if (!plan) return res.status(404).json({ message: 'Plan not found.' });
  plan.completedTasks.push({ title: task, dueDate: new Date(), completed: true });
  await plan.save();
  res.json({ message: 'Task marked complete.', plan });
});

export default router;
