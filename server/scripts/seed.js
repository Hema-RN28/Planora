import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import StudyPlan from '../models/StudyPlan.js';

dotenv.config();

const seed = async () => {
  await connectDB();
  await User.deleteMany({});
  await StudyPlan.deleteMany({});

  const user = await User.create({
    name: 'Hema',
    email: 'hema@example.com',
    password: '$2a$10$KmXqwH0q9kW5Oh1tjJwZJOqS7aS1Fj4o7Hs3YzGAW4y6D7Qi6e2aK',
    streak: 12,
    xp: 1880,
    level: 7
  });

  await StudyPlan.create({
    user: user._id,
    subjects: [
      { title: 'Math', examDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), difficulty: 'hard', hours: 14 },
      { title: 'Biology', examDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), difficulty: 'medium', hours: 9 }
    ],
    completedTasks: [
      { title: 'Review chapter 5', dueDate: new Date(), completed: true }
    ]
  });

  console.log('Database seeded.');
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
