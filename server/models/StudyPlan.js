import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  title: String,
  examDate: Date,
  difficulty: { type: String, default: 'medium' },
  hours: Number
});

const studyPlanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subjects: [subjectSchema],
  completedTasks: [{ title: String, dueDate: Date, completed: Boolean }],
  updatedAt: { type: Date, default: Date.now }
});

const StudyPlan = mongoose.models.StudyPlan || mongoose.model('StudyPlan', studyPlanSchema);
export default StudyPlan;
