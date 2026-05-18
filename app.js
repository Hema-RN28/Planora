const subjectForm = document.getElementById('subjectForm');
const subjectName = document.getElementById('subjectName');
const examDate = document.getElementById('examDate');
const subjectList = document.getElementById('subjectList');
const todayTasks = document.getElementById('todayTasks');
const scheduleCards = document.getElementById('scheduleCards');
const streakCount = document.getElementById('streakCount');
const subjectCount = document.getElementById('subjectCount');
const nextExamDate = document.getElementById('nextExamDate');
const nextExam = document.getElementById('nextExam');
const dailyGoalCount = document.getElementById('dailyGoalCount');
const clearSubjects = document.getElementById('clearSubjects');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatWindow = document.getElementById('chatWindow');
const confettiRoot = document.getElementById('confetti');

const STORAGE_KEYS = {
  subjects: 'planora_subjects',
  streak: 'planora_streak',
  lastComplete: 'planora_last_complete',
  streakUpdated: 'planora_streak_updated'
};

let subjects = loadSubjects();
let streak = loadStreak();
let lastComplete = localStorage.getItem(STORAGE_KEYS.lastComplete);

function loadSubjects() {
  const raw = localStorage.getItem(STORAGE_KEYS.subjects);
  return raw ? JSON.parse(raw) : [];
}

function saveSubjects() {
  localStorage.setItem(STORAGE_KEYS.subjects, JSON.stringify(subjects));
}

function loadStreak() {
  const raw = localStorage.getItem(STORAGE_KEYS.streak);
  return raw ? Number(raw) : 0;
}

function saveStreak() {
  localStorage.setItem(STORAGE_KEYS.streak, String(streak));
}

function formatFriendlyDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function daysUntil(dateString) {
  const today = new Date();
  const target = new Date(dateString);
  const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  return diff;
}

function updateSummary() {
  subjectCount.textContent = subjects.length;
  if (!subjects.length) {
    nextExamDate.textContent = 'No exams yet';
    dailyGoalCount.textContent = 'Add a subject to start';
    todayTasks.innerHTML = '<li class="task-item"><strong>Planora is ready when you are.</strong><span>Add a subject to generate your first custom study guide.</span></li>';
    scheduleCards.innerHTML = '<div class="schedule-card"><h3>Wake up your routine</h3><p>Track your performance, stay consistent, and build a streak that feels rewarding.</p></div>';
    return;
  }

  const next = subjects.slice().sort((a, b) => new Date(a.examDate) - new Date(b.examDate))[0];
  nextExamDate.textContent = `${next.subject} • ${formatFriendlyDate(next.examDate)}`;

  const totalDays = subjects.reduce((acc, subject) => acc + Math.max(daysUntil(subject.examDate), 1), 0);
  const dailySessions = Math.max(Math.ceil(subjects.length * 1.3), 1);
  dailyGoalCount.textContent = `${dailySessions} sessions`;

  const plan = buildDailyPlan(subjects);
  renderTodayTasks(plan.todayTasks);
  renderSchedule(plan.schedule);
}

function buildDailyPlan(subjects) {
  const today = new Date();
  const sorted = subjects.slice().sort((a, b) => daysUntil(a.examDate) - daysUntil(b.examDate));
  const todayTasks = [];
  const schedule = [];

  for (let day = 0; day < 5; day += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() + day);
    const label = day === 0 ? 'Today' : day === 1 ? 'Tomorrow' : `In ${day} days`;
    const tasks = sorted.slice(0, 3).map((subject, index) => {
      const due = daysUntil(subject.examDate);
      const intensity = Math.min(5, Math.max(1, Math.ceil((10 - due) / 2)));
      return `✦ ${subject.subject} — ${intensity} focus block${intensity > 1 ? 's' : ''}`;
    });
    schedule.push({ label, date: formatFriendlyDate(date.toISOString()), tasks });
    if (day === 0) {
      todayTasks.push(...tasks.slice(0, 3).map((text, idx) => ({ text, subject: sorted[idx]?.subject || 'Focus' })));
    }
  }

  return { todayTasks, schedule };
}

function renderTodayTasks(tasks) {
  if (!tasks.length) {
    todayTasks.innerHTML = '<li class="task-item"><strong>Your focus list is empty.</strong><span>Add subjects to see a tailored plan.</span></li>';
    return;
  }
  todayTasks.innerHTML = tasks.slice(0, 4).map((task) => `
      <li class="task-item">
        <strong>${task.text}</strong>
        <span>${formatFriendlyDate(new Date().toISOString().split('T')[0])}</span>
      </li>
    `).join('');
}

function renderSchedule(schedule) {
  scheduleCards.innerHTML = schedule.map((day) => `
      <div class="schedule-card">
        <h3>${day.label}</h3>
        <p>${day.tasks.join('\n')}</p>
      </div>
    `).join('');
}

function renderSubjects() {
  subjectList.innerHTML = subjects.map((subject, index) => `
      <li class="subject-card">
        <div>
          <strong>${subject.subject}</strong>
          <small>${formatFriendlyDate(subject.examDate)} • ${Math.max(daysUntil(subject.examDate), 0)} days left</small>
        </div>
        <button type="button" data-index="${index}">Remove</button>
      </li>
    `).join('');
}

function updateStreakDisplay() {
  streakCount.textContent = streak;
}

function resetStreak() {
  streak = 0;
  saveStreak();
  updateStreakDisplay();
}

function incrementStreak() {
  const todayKey = new Date().toISOString().slice(0, 10);
  const previousKey = lastComplete;
  if (previousKey) {
    const lastDate = new Date(previousKey);
    lastDate.setDate(lastDate.getDate() + 1);
    const expected = lastDate.toISOString().slice(0, 10);
    if (todayKey === expected) {
      streak += 1;
    } else if (todayKey !== previousKey) {
      streak = 1;
    }
  } else {
    streak = 1;
  }
  lastComplete = todayKey;
  localStorage.setItem(STORAGE_KEYS.lastComplete, todayKey);
  saveStreak();
  updateStreakDisplay();
  showConfetti();
}

function showConfetti() {
  confettiRoot.innerHTML = '';
  confettiRoot.classList.add('active');
  for (let i = 0; i < 16; i += 1) {
    const particle = document.createElement('div');
    particle.className = 'confetti-piece';
    particle.style.left = `${10 + Math.random() * 80}%`;
    particle.style.top = `${Math.random() * 60 + 10}%`;
    particle.style.background = `hsl(${Math.random() * 360}, 90%, 72%)`;
    particle.style.animationDelay = `${Math.random() * 0.3}s`;
    confettiRoot.appendChild(particle);
  }
  setTimeout(() => confettiRoot.classList.remove('active'), 1200);
}

function handleSubjectSubmit(event) {
  event.preventDefault();
  const subject = subjectName.value.trim();
  const exam = examDate.value;
  if (!subject || !exam) return;
  if (daysUntil(exam) < 0) {
    alert('Please choose an exam date in the future.');
    return;
  }
  subjects.push({ subject, examDate: exam, id: Date.now() });
  saveSubjects();
  renderSubjects();
  updateSummary();
  subjectForm.reset();
  chatReply(`Nice! I saved ${subject} and set the clock for ${formatFriendlyDate(exam)}. I'll keep your routine aligned to your exam energy.`);
}

function handleSubjectRemove(event) {
  if (event.target.matches('button[data-index]')) {
    const index = Number(event.target.dataset.index);
    const removed = subjects.splice(index, 1)[0];
    saveSubjects();
    renderSubjects();
    updateSummary();
    chatReply(`Removed ${removed.subject}. Your study flow is now leaner and more focused.`);
  }
}

function handleClearSubjects() {
  if (!subjects.length) return;
  if (!confirm('Clear all subjects and reset your plan?')) return;
  subjects = [];
  saveSubjects();
  renderSubjects();
  updateSummary();
  chatReply('Your planner is fresh again. Ready to add new goals whenever you are.');
}

function renderChatMessage(text, role = 'bot') {
  const message = document.createElement('div');
  message.className = `chat-message ${role}`;
  message.textContent = text;
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function chatReply(text) {
  setTimeout(() => renderChatMessage(text, 'bot'), 150);
}

function determineChatResponse(prompt) {
  const lower = prompt.toLowerCase();
  if (!subjects.length) {
    return 'Let’s get started by adding a subject and exam date. I’ll turn that into a study path with daily momentum.';
  }
  if (lower.includes('exam') || lower.includes('test') || lower.includes('prep')) {
    return 'I recommend fewer, deeper sessions when exams are near. Focus on problem solving for your toughest topic and keep your streak alive with one small win each day.';
  }
  if (lower.includes('motivate') || lower.includes('tired') || lower.includes('burnout')) {
    return 'You’re doing great. Break your study time into bite-sized blocks, celebrate progress, and remember: consistency is the habit that outperforms bursts.';
  }
  if (lower.includes('subject') || lower.includes('schedule') || lower.includes('plan')) {
    return 'Your schedule blends upcoming deadlines with steady effort. I’ll show you a gentle daily rhythm so you feel prepared without feeling rushed.';
  }
  if (lower.includes('streak') || lower.includes('daily') || lower.includes('momentum')) {
    return 'Aim to complete at least one task each day. Your streak isn’t just a number — it’s your progress muscle strengthening over time.';
  }
  return 'I’m here to support your study plan. Tell me what you want to improve today, and I’ll help you shape a calm, consistent path.';
}

function handleChatSubmit(event) {
  event.preventDefault();
  const prompt = chatInput.value.trim();
  if (!prompt) return;
  renderChatMessage(prompt, 'user');
  chatInput.value = '';
  const response = determineChatResponse(prompt);
  chatReply(response);
}

subjectForm.addEventListener('submit', handleSubjectSubmit);
subjectList.addEventListener('click', handleSubjectRemove);
clearSubjects.addEventListener('click', handleClearSubjects);
chatForm.addEventListener('submit', handleChatSubmit);

renderSubjects();
updateSummary();
updateStreakDisplay();
renderChatMessage('Hi, I’m Planora. Tell me what you want to accomplish today, and I’ll help you stay on track.', 'bot');
