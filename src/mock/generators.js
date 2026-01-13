export const mergeSports = (existing, incoming) => {
  const set = new Set(existing);
  incoming.forEach((sport) => {
    if (sport && typeof sport === 'string') {
      set.add(sport.trim());
    }
  });
  return Array.from(set).filter(Boolean);
};

const metricNames = [
  'Explosiveness',
  'Endurance',
  'Decision Speed',
  'Technique',
  'Agility',
  'Consistency',
  'Power',
  'Focus',
  'Timing',
  'Recovery'
];

export const generateMetrics = (sport, count = 6) => {
  const list = [];
  for (let i = 0; i < count; i += 1) {
    const name = metricNames[(i + sport.length) % metricNames.length];
    list.push({
      name,
      value: Math.floor(60 + Math.random() * 40),
      insight: `Strong ${name.toLowerCase()} for ${sport}`
    });
  }
  return list;
};

export const generateTalentScore = (metrics) => {
  if (!metrics.length) return 0;
  const avg = metrics.reduce((sum, metric) => sum + metric.value, 0) / metrics.length;
  return Math.round(avg);
};

export const generateWeekPlan = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const restIndex = Math.floor(Math.random() * days.length);
  return days.map((day, index) => {
    if (index === restIndex) {
      return { date: day, isRestDay: true, tasks: [] };
    }
    const tasks = ['Sprint mechanics', 'Mobility session', 'Strength circuit', 'Reaction drills'];
    return {
      date: day,
      isRestDay: false,
      tasks: tasks.map((task, taskIndex) => ({
        id: `${day}-${taskIndex}`,
        task,
        done: false
      }))
    };
  });
};
