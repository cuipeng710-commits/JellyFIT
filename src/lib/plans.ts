export interface Exercise {
  name: string;
  sets: number;
  reps: number;
  rpe: number;
  percentage: number;
  type: "squat" | "bench" | "deadlift" | "ohp" | "accessory";
}

export interface PlanDay {
  name: string;
  exercises: Exercise[];
}

export interface TrainingPlan {
  id: string;
  name: string;
  desc: string;
  days: PlanDay[];
}

export const TRAINING_PLANS: TrainingPlan[] = [
  {
    id: "5x5",
    name: "5x5 极限力量",
    desc: "高强度、低容量的经典力量训练，建立绝对力量基础。",
    days: [
      {
        name: "训练 A (推、蹲为主)",
        exercises: [
          { name: "深蹲 (Squat)", sets: 5, reps: 5, rpe: 8, percentage: 80, type: "squat" },
          { name: "卧推 (Bench Press)", sets: 5, reps: 5, rpe: 8, percentage: 80, type: "bench" },
          { name: "杠铃划船 (Barbell Row) - 辅助", sets: 5, reps: 5, rpe: 8, percentage: 60, type: "accessory" },
        ]
      },
      {
        name: "训练 B (拉、举为主)",
        exercises: [
          { name: "深蹲 (Squat) - 恢复周", sets: 5, reps: 5, rpe: 7, percentage: 70, type: "squat" },
          { name: "过头推举 (OHP)", sets: 5, reps: 5, rpe: 8, percentage: 80, type: "ohp" },
          { name: "硬拉 (Deadlift)", sets: 1, reps: 5, rpe: 8.5, percentage: 80, type: "deadlift" },
        ]
      }
    ]
  },
  {
    id: "3x8",
    name: "3x8 肌肥大",
    desc: "中等容量、均衡发展，适合大多数形体训练者。",
    days: [
      {
        name: "全身肌肥大 (Full Body)",
        exercises: [
          { name: "深蹲 (Squat)", sets: 3, reps: 8, rpe: 7.5, percentage: 70, type: "squat" },
          { name: "卧推 (Bench Press)", sets: 3, reps: 8, rpe: 7.5, percentage: 70, type: "bench" },
          { name: "罗马尼亚硬拉 (RDL)", sets: 3, reps: 8, rpe: 7.5, percentage: 65, type: "deadlift" },
          { name: "高位下拉 (Lat Pulldown) - 辅助", sets: 3, reps: 10, rpe: 8, percentage: 0, type: "accessory" },
        ]
      }
    ]
  },
  {
    id: "ppl",
    name: "PPL 三分化",
    desc: "推(Push)、拉(Pull)、腿(Legs) 经典三天循环，兼顾力量与围度。",
    days: [
      {
        name: "Push (推 - 胸肩三头)",
        exercises: [
          { name: "卧推 (Bench Press)", sets: 3, reps: 5, rpe: 8.5, percentage: 80, type: "bench" },
          { name: "上斜哑铃卧推 - 辅助", sets: 3, reps: 8, rpe: 8, percentage: 0, type: "accessory" },
          { name: "过头推举 (OHP)", sets: 3, reps: 8, rpe: 8, percentage: 70, type: "ohp" },
          { name: "侧平举 - 辅助", sets: 3, reps: 12, rpe: 9, percentage: 0, type: "accessory" },
          { name: "三头下压 - 辅助", sets: 3, reps: 12, rpe: 9, percentage: 0, type: "accessory" },
        ]
      },
      {
        name: "Pull (拉 - 背二头)",
        exercises: [
          { name: "硬拉 (Deadlift)", sets: 1, reps: 5, rpe: 8.5, percentage: 80, type: "deadlift" },
          { name: "杠铃划船 (Barbell Row) - 辅助", sets: 3, reps: 8, rpe: 8, percentage: 0, type: "accessory" },
          { name: "高位下拉 - 辅助", sets: 3, reps: 10, rpe: 8, percentage: 0, type: "accessory" },
          { name: "面拉 (Face Pulls) - 辅助", sets: 3, reps: 12, rpe: 9, percentage: 0, type: "accessory" },
          { name: "二头弯举 - 辅助", sets: 3, reps: 12, rpe: 9, percentage: 0, type: "accessory" },
        ]
      },
      {
        name: "Legs (下肢)",
        exercises: [
          { name: "深蹲 (Squat)", sets: 3, reps: 5, rpe: 8.5, percentage: 80, type: "squat" },
          { name: "罗马尼亚硬拉 (RDL)", sets: 3, reps: 8, rpe: 8, percentage: 65, type: "deadlift" },
          { name: "腿举 (Leg Press) - 辅助", sets: 3, reps: 10, rpe: 8, percentage: 0, type: "accessory" },
          { name: "腿弯举 - 辅助", sets: 3, reps: 12, rpe: 9, percentage: 0, type: "accessory" },
          { name: "提踵 - 辅助", sets: 4, reps: 15, rpe: 9, percentage: 0, type: "accessory" },
        ]
      }
    ]
  }
];

export function estimate1RMByBW(bw: number) {
  // 根据体重(Body Weight)估算标准初中级训练者的 1RM 基准
  return {
    squat: bw * 1.2,
    bench: bw * 1.0,
    deadlift: bw * 1.5,
    ohp: bw * 0.7
  };
}
