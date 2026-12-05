export type HomeActivity = {
  from: string;
  to: string;
  timeZone: string;
  currentStreakDays: number;
  days: { date: string; activityCount: number }[];
};

export type HomeActivityRepository = {
  get: (token: string) => Promise<HomeActivity>;
};
