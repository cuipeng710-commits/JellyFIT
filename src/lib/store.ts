import { useState, useEffect } from 'react';
import { addDays, parseISO, isWithinInterval, startOfDay, endOfDay } from 'date-fns';
import { RAW_PLAN_DATA } from '../data/planData';

export type SetRecord = {
  weight: string;
  reps: string;
  completed: boolean;
};

// store structure: { [weekId_dayId_exerciseId]: { [setIndex]: SetRecord } }
export type WorkoutLogs = Record<string, Record<number, SetRecord>>;

export type WeeklyReview = {
  weight: string;
  waist: string;
  progress: string;
  problem: string;
  adjustment: string;
};

export const START_DATE = new Date(2026, 5, 8); // June 8, 2026

export const getDateForWorkout = (weekId: number, dayOfWeek: number) => {
  const daysOffset = (weekId - 1) * 7 + (dayOfWeek - 1);
  return addDays(START_DATE, daysOffset);
};

export const useStore = () => {
  const [logs, setLogs] = useState<WorkoutLogs>({});
  const [reviews, setReviews] = useState<Record<number, WeeklyReview>>({});

  useEffect(() => {
    const savedLogs = localStorage.getItem('workoutLogs');
    if (savedLogs) setLogs(JSON.parse(savedLogs));

    const savedReviews = localStorage.getItem('weeklyReviews');
    if (savedReviews) setReviews(JSON.parse(savedReviews));
  }, []);

  const saveSet = (workoutKey: string, setIndex: number, record: SetRecord) => {
    const newLogs = { ...logs };
    if (!newLogs[workoutKey]) newLogs[workoutKey] = {};
    newLogs[workoutKey][setIndex] = record;
    setLogs(newLogs);
    localStorage.setItem('workoutLogs', JSON.stringify(newLogs));
  };

  const saveReview = (weekId: number, review: WeeklyReview) => {
    const newReviews = { ...reviews, [weekId]: review };
    setReviews(newReviews);
    localStorage.setItem('weeklyReviews', JSON.stringify(newReviews));
  };

  const getStatsForRange = (startDate: Date, endDate: Date) => {
    let totalSets = 0;
    let totalReps = 0;
    let totalVolume = 0;

    // We can iterate over logs and map back string key to date
    Object.keys(logs).forEach(key => {
      // key format: "weekId_dayId_exerciseId"
      const [wStr, dStr] = key.split('_');
      const weekId = parseInt(wStr);
      // dStr is like "w1-d1"
      // Wait we need to look up the daily plan dayOfWeek
      const week = RAW_PLAN_DATA.find(w => w.id === weekId);
      const day = week?.days.find(d => d.id === dStr);
      if (day) {
        const date = getDateForWorkout(weekId, day.dayOfWeek);
        if (isWithinInterval(date, { start: startOfDay(startDate), end: endOfDay(endDate) })) {
           const sets = logs[key];
           Object.values(sets).forEach(set => {
             if (set.completed) {
               totalSets += 1;
               const reps = parseInt(set.reps) || 0;
               const weight = parseFloat(set.weight) || 0;
               totalReps += reps;
               totalVolume += reps * weight;
             }
           });
        }
      }
    });

    return { totalSets, totalReps, totalVolume };
  };

  return { logs, saveSet, reviews, saveReview, getStatsForRange };
};
