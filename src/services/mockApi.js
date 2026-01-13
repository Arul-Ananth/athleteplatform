export const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchTalentScore() {
  await delay();
  return { score: 84, confidence: 0.86 };
}

export async function fetchDailyGoals() {
  await delay();
  return { date: 'Today', tasks: ['Mobility session', 'Acceleration drills'], isRestDay: false };
}

export async function submitReport(report) {
  await delay(400);
  return { ...report, status: 'submitted' };
}

export async function uploadVideo(payload) {
  await delay(900);
  return { id: 'new-video', ...payload };
}

// TODO: Replace with real backend services when available.
