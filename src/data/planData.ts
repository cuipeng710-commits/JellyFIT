export type SetContext = {
  weight: string;
  reps: string;
  rpe: string;
};

export type ExerciseTask = {
  id: string;
  name: string;
  type: "主" | "辅" | "孤" | "休";
  defaultWeight: string;
  sets: number;
  defaultReps: string;
  rest: string;
  rpe: string;
  note: string;
};

export type DailyPlan = {
  id: string; // e.g. W1-D1
  dayOfWeek: number; // 1 = Mon, 7 = Sun
  name: string; // "周一（推日）"
  dateRangeStr?: string;
  exercises: ExerciseTask[];
};

export type WeeklyPlan = {
  id: number;
  name: string;
  dateRange: string;
  days: DailyPlan[];
};

// Base Exercises Templates to reuse
const MonPushBase = [
  { id: "e1", name: "杠铃卧推", type: "主", rest: "90s" },
  { id: "e2", name: "史密斯上斜推胸", type: "辅", rest: "90s" },
  { id: "e3", name: "标准握哑铃推胸(平板)", type: "辅", rest: "60s" },
  { id: "e4", name: "绳索夹胸(中位)", type: "孤", rest: "45s" },
  { id: "e5", name: "仰卧哑铃臂屈伸", type: "孤", rest: "60s" },
  { id: "e6", name: "绳索下压", type: "孤", rest: "60s" },
];

const TuePullBase = [
  { id: "e7", name: "宽距高位下拉(正握)", type: "主", rest: "90s" },
  { id: "e8", name: "俯身杠铃划船", type: "主", rest: "90s" },
  { id: "e9", name: "绳索划船-宽握", type: "辅", rest: "60s" },
  { id: "e10", name: "单臂哑铃划船", type: "辅", rest: "60s" },
  { id: "e11", name: "面拉", type: "孤", rest: "60s" },
  { id: "e12", name: "上斜锤式弯举", type: "孤", rest: "60s" },
];

const WedLegsBase = [
  { id: "e13", name: "罗马尼亚硬拉", type: "主", rest: "90s" },
  { id: "e14", name: "史密斯深蹲", type: "主", rest: "90s" },
  { id: "e15", name: "保加利亚蹲", type: "辅", rest: "75s" },
  { id: "e16", name: "哑铃提踵", type: "孤", rest: "60s" },
  { id: "e17", name: "器械推肩(减负)", type: "辅", rest: "60s" },
  { id: "e18", name: "哑铃侧平举(减负)", type: "孤", rest: "45s" },
];

const ThuPushBase = MonPushBase; // Just diff IDs
const FriPullBase = TuePullBase;

const SatShouldersBase = [
  { id: "e19", name: "哑铃推肩", type: "主", rest: "90s" },
  { id: "e20", name: "哑铃侧平举", type: "主", rest: "60s" },
  { id: "e21", name: "哑铃俯身飞鸟", type: "辅", rest: "60s" },
  { id: "e22", name: "垂式弯举", type: "孤", rest: "60s" },
  { id: "e23", name: "仰卧臂屈伸", type: "孤", rest: "60s" },
  { id: "e24", name: "钻石俯卧撑", type: "孤", rest: "60s" },
];

export const RAW_PLAN_DATA: WeeklyPlan[] = [
  {
    id: 1, name: "第 1 周 (适应周)", dateRange: "6/8-6/14",
    days: [
      { id: "w1-d1", dayOfWeek: 1, name: "周一 (推日)", exercises: [
        { ...MonPushBase[0], id: "w1-e1", type: "主", defaultWeight: "45", sets: 4, defaultReps: "8", rpe: "8", note: "主项, 6-8RM" },
        { ...MonPushBase[1], id: "w1-e2", type: "辅", defaultWeight: "30", sets: 4, defaultReps: "10", rpe: "8", note: "固定轨迹上斜" },
        { ...MonPushBase[2], id: "w1-e3", type: "辅", defaultWeight: "22.5", sets: 3, defaultReps: "10", rpe: "8", note: "掌心朝前" },
        { ...MonPushBase[3], id: "w1-e4", type: "孤", defaultWeight: "12", sets: 3, defaultReps: "15", rpe: "9", note: "顶峰停" },
        { ...MonPushBase[4], id: "w1-e5", type: "孤", defaultWeight: "15", sets: 3, defaultReps: "12", rpe: "8", note: "三头长头" },
        { ...MonPushBase[5], id: "w1-e6", type: "孤", defaultWeight: "36", sets: 3, defaultReps: "12", rpe: "8", note: "外侧头" },
      ]},
      { id: "w1-d2", dayOfWeek: 2, name: "周二 (拉日)", exercises: [
        { ...TuePullBase[0], id: "w1-e7", type: "主", defaultWeight: "45", sets: 4, defaultReps: "10", rpe: "8", note: "背阔肌宽度" },
        { ...TuePullBase[1], id: "w1-e8", type: "主", defaultWeight: "35", sets: 4, defaultReps: "10", rpe: "8", note: "背阔肌厚度" },
        { ...TuePullBase[2], id: "w1-e9", type: "辅", defaultWeight: "35", sets: 3, defaultReps: "10", rpe: "8", note: "背中部" },
        { ...TuePullBase[3], id: "w1-e10", type: "辅", defaultWeight: "18", sets: 3, defaultReps: "10", rpe: "8", note: "单侧厚度" },
        { ...TuePullBase[4], id: "w1-e11", type: "孤", defaultWeight: "30", sets: 3, defaultReps: "12", rpe: "8", note: "肩袖+" },
        { ...TuePullBase[5], id: "w1-e12", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "12", rpe: "8", note: "二头" },
      ]},
      { id: "w1-d3", dayOfWeek: 3, name: "周三 (腿日)", exercises: [
        { ...WedLegsBase[0], id: "w1-e13", type: "主", defaultWeight: "55", sets: 4, defaultReps: "10", rpe: "8", note: "腘绳+臀" },
        { ...WedLegsBase[1], id: "w1-e14", type: "主", defaultWeight: "50", sets: 4, defaultReps: "8-10", rpe: "8", note: "股四头" },
        { ...WedLegsBase[2], id: "w1-e15", type: "辅", defaultWeight: "20", sets: 4, defaultReps: "10", rpe: "8", note: "单侧股四" },
        { ...WedLegsBase[3], id: "w1-e16", type: "孤", defaultWeight: "20", sets: 4, defaultReps: "15", rpe: "8", note: "小腿" },
        { ...WedLegsBase[4], id: "w1-e17", type: "辅", defaultWeight: "20", sets: 3, defaultReps: "12", rpe: "7", note: "不力竭" },
        { ...WedLegsBase[5], id: "w1-e18", type: "孤", defaultWeight: "7.5", sets: 3, defaultReps: "15", rpe: "7", note: "不力竭" },
      ]},
      { id: "w1-d4", dayOfWeek: 4, name: "周四 (推日)", exercises: [
        { ...ThuPushBase[0], id: "w1-e19", type: "主", defaultWeight: "45", sets: 4, defaultReps: "8", rpe: "8", note: "" },
        { ...ThuPushBase[1], id: "w1-e20", type: "辅", defaultWeight: "30", sets: 4, defaultReps: "10", rpe: "8", note: "" },
        { ...ThuPushBase[2], id: "w1-e21", type: "辅", defaultWeight: "22.5", sets: 3, defaultReps: "10", rpe: "8", note: "" },
        { ...ThuPushBase[3], id: "w1-e22", type: "孤", defaultWeight: "12", sets: 3, defaultReps: "15", rpe: "9", note: "" },
        { ...ThuPushBase[4], id: "w1-e23", type: "孤", defaultWeight: "15", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...ThuPushBase[5], id: "w1-e24", type: "孤", defaultWeight: "36", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w1-d5", dayOfWeek: 5, name: "周五 (拉日)", exercises: [
        { ...FriPullBase[0], id: "w1-e25", type: "主", defaultWeight: "45", sets: 4, defaultReps: "10", rpe: "8", note: "" },
        { ...FriPullBase[1], id: "w1-e26", type: "主", defaultWeight: "35", sets: 4, defaultReps: "10", rpe: "8", note: "" },
        { ...FriPullBase[2], id: "w1-e27", type: "辅", defaultWeight: "35", sets: 3, defaultReps: "10", rpe: "8", note: "" },
        { ...FriPullBase[3], id: "w1-e28", type: "辅", defaultWeight: "18", sets: 3, defaultReps: "10", rpe: "8", note: "" },
        { ...FriPullBase[4], id: "w1-e29", type: "孤", defaultWeight: "30", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...FriPullBase[5], id: "w1-e30", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w1-d6", dayOfWeek: 6, name: "周六 (肩专项)", exercises: [
        { ...SatShouldersBase[0], id: "w1-e31", type: "主", defaultWeight: "22.5", sets: 4, defaultReps: "8-10", rpe: "8", note: "前+中" },
        { ...SatShouldersBase[1], id: "w1-e32", type: "主", defaultWeight: "7.5", sets: 5, defaultReps: "12-15", rpe: "9", note: "中束重点" },
        { ...SatShouldersBase[2], id: "w1-e33", type: "辅", defaultWeight: "7.5", sets: 4, defaultReps: "12-15", rpe: "9", note: "后束" },
        { ...SatShouldersBase[3], id: "w1-e34", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "10-12", rpe: "8", note: "二头" },
        { ...SatShouldersBase[4], id: "w1-e35", type: "孤", defaultWeight: "15", sets: 3, defaultReps: "10-12", rpe: "8", note: "三头" },
        { ...SatShouldersBase[5], id: "w1-e36", type: "孤", defaultWeight: "0", sets: 3, defaultReps: "力竭", rpe: "9", note: "自重收尾" },
      ]},
    ]
  },
  {
    id: 2, name: "第 2 周 (渐进周)", dateRange: "6/15-6/21",
    days: [
      { id: "w2-d1", dayOfWeek: 1, name: "周一 (推日)", exercises: [
        { ...MonPushBase[0], id: "w2-e1", type: "主", defaultWeight: "47.5", sets: 4, defaultReps: "7-8", rpe: "8", note: "主项+2.5kg" },
        { ...MonPushBase[1], id: "w2-e2", type: "辅", defaultWeight: "32.5", sets: 4, defaultReps: "10", rpe: "8", note: "+2.5kg" },
        { ...MonPushBase[2], id: "w2-e3", type: "辅", defaultWeight: "22.5", sets: 3, defaultReps: "12", rpe: "8", note: "次数+2" },
        { ...MonPushBase[3], id: "w2-e4", type: "孤", defaultWeight: "12", sets: 3, defaultReps: "15", rpe: "9", note: "" },
        { ...MonPushBase[4], id: "w2-e5", type: "孤", defaultWeight: "15", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...MonPushBase[5], id: "w2-e6", type: "孤", defaultWeight: "36", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w2-d2", dayOfWeek: 2, name: "周二 (拉日)", exercises: [
        { ...TuePullBase[0], id: "w2-e7", type: "主", defaultWeight: "47.5", sets: 4, defaultReps: "9-10", rpe: "8", note: "主项+2.5kg" },
        { ...TuePullBase[1], id: "w2-e8", type: "主", defaultWeight: "37.5", sets: 4, defaultReps: "9-10", rpe: "8", note: "+2.5kg" },
        { ...TuePullBase[2], id: "w2-e9", type: "辅", defaultWeight: "35", sets: 3, defaultReps: "12", rpe: "8", note: "次数+2" },
        { ...TuePullBase[3], id: "w2-e10", type: "辅", defaultWeight: "18", sets: 3, defaultReps: "10", rpe: "8", note: "" },
        { ...TuePullBase[4], id: "w2-e11", type: "孤", defaultWeight: "30", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...TuePullBase[5], id: "w2-e12", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w2-d3", dayOfWeek: 3, name: "周三 (腿日)", exercises: [
        { ...WedLegsBase[0], id: "w2-e13", type: "主", defaultWeight: "57.5", sets: 4, defaultReps: "10", rpe: "8", note: "主项+2.5kg" },
        { ...WedLegsBase[1], id: "w2-e14", type: "主", defaultWeight: "52.5", sets: 4, defaultReps: "8-10", rpe: "8", note: "+2.5kg" },
        { ...WedLegsBase[2], id: "w2-e15", type: "辅", defaultWeight: "20", sets: 4, defaultReps: "12", rpe: "8", note: "次数+2" },
        { ...WedLegsBase[3], id: "w2-e16", type: "孤", defaultWeight: "20", sets: 4, defaultReps: "15", rpe: "8", note: "" },
        { ...WedLegsBase[4], id: "w2-e17", type: "辅", defaultWeight: "20", sets: 3, defaultReps: "12", rpe: "7", note: "" },
        { ...WedLegsBase[5], id: "w2-e18", type: "孤", defaultWeight: "7.5", sets: 3, defaultReps: "15", rpe: "7", note: "" },
      ]},
      { id: "w2-d4", dayOfWeek: 4, name: "周四 (推日)", exercises: [
        { ...ThuPushBase[0], id: "w2-e19", type: "主", defaultWeight: "47.5", sets: 4, defaultReps: "7-8", rpe: "8", note: "" },
        { ...ThuPushBase[1], id: "w2-e20", type: "辅", defaultWeight: "32.5", sets: 4, defaultReps: "10", rpe: "8", note: "" },
        { ...ThuPushBase[2], id: "w2-e21", type: "辅", defaultWeight: "22.5", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...ThuPushBase[3], id: "w2-e22", type: "孤", defaultWeight: "12", sets: 3, defaultReps: "15", rpe: "9", note: "" },
        { ...ThuPushBase[4], id: "w2-e23", type: "孤", defaultWeight: "15", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...ThuPushBase[5], id: "w2-e24", type: "孤", defaultWeight: "36", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w2-d5", dayOfWeek: 5, name: "周五 (拉日)", exercises: [
        { ...FriPullBase[0], id: "w2-e25", type: "主", defaultWeight: "47.5", sets: 4, defaultReps: "9-10", rpe: "8", note: "" },
        { ...FriPullBase[1], id: "w2-e26", type: "主", defaultWeight: "37.5", sets: 4, defaultReps: "9-10", rpe: "8", note: "" },
        { ...FriPullBase[2], id: "w2-e27", type: "辅", defaultWeight: "35", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...FriPullBase[3], id: "w2-e28", type: "辅", defaultWeight: "18", sets: 3, defaultReps: "10", rpe: "8", note: "" },
        { ...FriPullBase[4], id: "w2-e29", type: "孤", defaultWeight: "30", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...FriPullBase[5], id: "w2-e30", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w2-d6", dayOfWeek: 6, name: "周六 (肩专项)", exercises: [
        { ...SatShouldersBase[0], id: "w2-e31", type: "主", defaultWeight: "25", sets: 4, defaultReps: "8-10", rpe: "8", note: "主项+2.5kg" },
        { ...SatShouldersBase[1], id: "w2-e32", type: "主", defaultWeight: "7.5", sets: 5, defaultReps: "15", rpe: "9", note: "次数+" },
        { ...SatShouldersBase[2], id: "w2-e33", type: "辅", defaultWeight: "7.5", sets: 4, defaultReps: "12-15", rpe: "9", note: "" },
        { ...SatShouldersBase[3], id: "w2-e34", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "10-12", rpe: "8", note: "" },
        { ...SatShouldersBase[4], id: "w2-e35", type: "孤", defaultWeight: "15", sets: 3, defaultReps: "10-12", rpe: "8", note: "" },
        { ...SatShouldersBase[5], id: "w2-e36", type: "孤", defaultWeight: "0", sets: 3, defaultReps: "力竭", rpe: "9", note: "" },
      ]},
    ]
  },
  {
    id: 3, name: "第 3 周 (强化周)", dateRange: "6/22-6/28",
    days: [
      { id: "w3-d1", dayOfWeek: 1, name: "周一 (推日)", exercises: [
        { ...MonPushBase[0], id: "w3-e1", type: "主", defaultWeight: "50", sets: 4, defaultReps: "5-6", rpe: "9", rest: "120s", note: "力量周,突破" },
        { ...MonPushBase[1], id: "w3-e2", type: "辅", defaultWeight: "35", sets: 4, defaultReps: "8", rpe: "8", note: "+2.5kg" },
        { ...MonPushBase[2], id: "w3-e3", type: "辅", defaultWeight: "25", sets: 3, defaultReps: "8", rpe: "8", note: "+2.5kg" },
        { ...MonPushBase[3], id: "w3-e4", type: "孤", defaultWeight: "12", sets: 3, defaultReps: "15", rpe: "9", note: "" },
        { ...MonPushBase[4], id: "w3-e5", type: "孤", defaultWeight: "17.5", sets: 3, defaultReps: "10", rpe: "8", note: "+2.5kg" },
        { ...MonPushBase[5], id: "w3-e6", type: "孤", defaultWeight: "40", sets: 3, defaultReps: "10", rpe: "8", note: "+4kg" },
      ]},
      { id: "w3-d2", dayOfWeek: 2, name: "周二 (拉日)", exercises: [
        { ...TuePullBase[0], id: "w3-e7", type: "主", defaultWeight: "50", sets: 4, defaultReps: "7-8", rpe: "9", note: "主项+2.5kg" },
        { ...TuePullBase[1], id: "w3-e8", type: "主", defaultWeight: "40", sets: 4, defaultReps: "7-8", rpe: "9", note: "+2.5kg" },
        { ...TuePullBase[2], id: "w3-e9", type: "辅", defaultWeight: "37.5", sets: 3, defaultReps: "8-10", rpe: "8", note: "" },
        { ...TuePullBase[3], id: "w3-e10", type: "辅", defaultWeight: "18", sets: 3, defaultReps: "10", rpe: "8", note: "" },
        { ...TuePullBase[4], id: "w3-e11", type: "孤", defaultWeight: "30", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...TuePullBase[5], id: "w3-e12", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w3-d3", dayOfWeek: 3, name: "周三 (腿日)", exercises: [
        { ...WedLegsBase[0], id: "w3-e13", type: "主", defaultWeight: "60", sets: 4, defaultReps: "8", rpe: "9", note: "主项+2.5kg" },
        { ...WedLegsBase[1], id: "w3-e14", type: "主", defaultWeight: "55", sets: 4, defaultReps: "6-8", rpe: "9", note: "+2.5kg" },
        { ...WedLegsBase[2], id: "w3-e15", type: "辅", defaultWeight: "22.5", sets: 4, defaultReps: "8-10", rpe: "8", note: "+2.5kg" },
        { ...WedLegsBase[3], id: "w3-e16", type: "孤", defaultWeight: "20", sets: 4, defaultReps: "15", rpe: "8", note: "" },
        { ...WedLegsBase[4], id: "w3-e17", type: "辅", defaultWeight: "20", sets: 3, defaultReps: "12", rpe: "7", note: "" },
        { ...WedLegsBase[5], id: "w3-e18", type: "孤", defaultWeight: "7.5", sets: 3, defaultReps: "15", rpe: "7", note: "" },
      ]},
      { id: "w3-d4", dayOfWeek: 4, name: "周四 (推日)", exercises: [
        { ...ThuPushBase[0], id: "w3-e19", type: "主", defaultWeight: "50", sets: 4, defaultReps: "5-6", rpe: "9", rest: "120s", note: "" },
        { ...ThuPushBase[1], id: "w3-e20", type: "辅", defaultWeight: "35", sets: 4, defaultReps: "8", rpe: "8", note: "" },
        { ...ThuPushBase[2], id: "w3-e21", type: "辅", defaultWeight: "25", sets: 3, defaultReps: "8", rpe: "8", note: "" },
        { ...ThuPushBase[3], id: "w3-e22", type: "孤", defaultWeight: "12", sets: 3, defaultReps: "15", rpe: "9", note: "" },
        { ...ThuPushBase[4], id: "w3-e23", type: "孤", defaultWeight: "17.5", sets: 3, defaultReps: "10", rpe: "8", note: "" },
        { ...ThuPushBase[5], id: "w3-e24", type: "孤", defaultWeight: "40", sets: 3, defaultReps: "10", rpe: "8", note: "" },
      ]},
      { id: "w3-d5", dayOfWeek: 5, name: "周五 (拉日)", exercises: [
        { ...FriPullBase[0], id: "w3-e25", type: "主", defaultWeight: "50", sets: 4, defaultReps: "7-8", rpe: "9", note: "" },
        { ...FriPullBase[1], id: "w3-e26", type: "主", defaultWeight: "40", sets: 4, defaultReps: "7-8", rpe: "9", note: "" },
        { ...FriPullBase[2], id: "w3-e27", type: "辅", defaultWeight: "37.5", sets: 3, defaultReps: "8-10", rpe: "8", note: "" },
        { ...FriPullBase[3], id: "w3-e28", type: "辅", defaultWeight: "18", sets: 3, defaultReps: "10", rpe: "8", note: "" },
        { ...FriPullBase[4], id: "w3-e29", type: "孤", defaultWeight: "30", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...FriPullBase[5], id: "w3-e30", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w3-d6", dayOfWeek: 6, name: "周六 (肩专项)", exercises: [
        { ...SatShouldersBase[0], id: "w3-e31", type: "主", defaultWeight: "27.5", sets: 4, defaultReps: "6-8", rpe: "9", note: "+2.5kg" },
        { ...SatShouldersBase[1], id: "w3-e32", type: "主", defaultWeight: "8", sets: 5, defaultReps: "12", rpe: "9", note: "+0.5kg" },
        { ...SatShouldersBase[2], id: "w3-e33", type: "辅", defaultWeight: "8", sets: 4, defaultReps: "12-15", rpe: "9", note: "+0.5kg" },
        { ...SatShouldersBase[3], id: "w3-e34", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "10-12", rpe: "8", note: "" },
        { ...SatShouldersBase[4], id: "w3-e35", type: "孤", defaultWeight: "15", sets: 3, defaultReps: "10-12", rpe: "8", note: "" },
        { ...SatShouldersBase[5], id: "w3-e36", type: "孤", defaultWeight: "0", sets: 3, defaultReps: "力竭", rpe: "9", note: "" },
      ]},
    ]
  },
  {
    id: 4, name: "第 4 周 (实现周)", dateRange: "6/29-7/5",
    days: [
      { id: "w4-d1", dayOfWeek: 1, name: "周一 (推日)", exercises: [
        { ...MonPushBase[0], id: "w4-e1", type: "主", defaultWeight: "47.5", sets: 4, defaultReps: "7-8", rpe: "8", note: "巩固新基础" },
        { ...MonPushBase[1], id: "w4-e2", type: "辅", defaultWeight: "32.5", sets: 4, defaultReps: "10", rpe: "8", note: "回退" },
        { ...MonPushBase[2], id: "w4-e3", type: "辅", defaultWeight: "22.5", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...MonPushBase[3], id: "w4-e4", type: "孤", defaultWeight: "12", sets: 3, defaultReps: "15", rpe: "9", note: "" },
        { ...MonPushBase[4], id: "w4-e5", type: "孤", defaultWeight: "15", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...MonPushBase[5], id: "w4-e6", type: "孤", defaultWeight: "36", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w4-d2", dayOfWeek: 2, name: "周二 (拉日)", exercises: [
        { ...TuePullBase[0], id: "w4-e7", type: "主", defaultWeight: "47.5", sets: 4, defaultReps: "10", rpe: "8", note: "巩固" },
        { ...TuePullBase[1], id: "w4-e8", type: "主", defaultWeight: "37.5", sets: 4, defaultReps: "10", rpe: "8", note: "巩固" },
        { ...TuePullBase[2], id: "w4-e9", type: "辅", defaultWeight: "35", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...TuePullBase[3], id: "w4-e10", type: "辅", defaultWeight: "18", sets: 3, defaultReps: "10", rpe: "8", note: "" },
        { ...TuePullBase[4], id: "w4-e11", type: "孤", defaultWeight: "30", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...TuePullBase[5], id: "w4-e12", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w4-d3", dayOfWeek: 3, name: "周三 (腿日)", exercises: [
        { ...WedLegsBase[0], id: "w4-e13", type: "主", defaultWeight: "57.5", sets: 4, defaultReps: "10", rpe: "8", note: "巩固" },
        { ...WedLegsBase[1], id: "w4-e14", type: "主", defaultWeight: "50", sets: 4, defaultReps: "8-10", rpe: "8", note: "回退" },
        { ...WedLegsBase[2], id: "w4-e15", type: "辅", defaultWeight: "20", sets: 4, defaultReps: "12", rpe: "8", note: "" },
        { ...WedLegsBase[3], id: "w4-e16", type: "孤", defaultWeight: "20", sets: 4, defaultReps: "15", rpe: "8", note: "" },
        { ...WedLegsBase[4], id: "w4-e17", type: "辅", defaultWeight: "20", sets: 3, defaultReps: "12", rpe: "7", note: "" },
        { ...WedLegsBase[5], id: "w4-e18", type: "孤", defaultWeight: "7.5", sets: 3, defaultReps: "15", rpe: "7", note: "" },
      ]},
      { id: "w4-d4", dayOfWeek: 4, name: "周四 (推日)", exercises: [
        { ...ThuPushBase[0], id: "w4-e19", type: "主", defaultWeight: "47.5", sets: 4, defaultReps: "7-8", rpe: "8", note: "巩固新基础" },
        { ...ThuPushBase[1], id: "w4-e20", type: "辅", defaultWeight: "32.5", sets: 4, defaultReps: "10", rpe: "8", note: "回退" },
        { ...ThuPushBase[2], id: "w4-e21", type: "辅", defaultWeight: "22.5", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...ThuPushBase[3], id: "w4-e22", type: "孤", defaultWeight: "12", sets: 3, defaultReps: "15", rpe: "9", note: "" },
        { ...ThuPushBase[4], id: "w4-e23", type: "孤", defaultWeight: "15", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...ThuPushBase[5], id: "w4-e24", type: "孤", defaultWeight: "36", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w4-d5", dayOfWeek: 5, name: "周五 (拉日)", exercises: [
        { ...FriPullBase[0], id: "w4-e25", type: "主", defaultWeight: "47.5", sets: 4, defaultReps: "10", rpe: "8", note: "巩固" },
        { ...FriPullBase[1], id: "w4-e26", type: "主", defaultWeight: "37.5", sets: 4, defaultReps: "10", rpe: "8", note: "巩固" },
        { ...FriPullBase[2], id: "w4-e27", type: "辅", defaultWeight: "35", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...FriPullBase[3], id: "w4-e28", type: "辅", defaultWeight: "18", sets: 3, defaultReps: "10", rpe: "8", note: "" },
        { ...FriPullBase[4], id: "w4-e29", type: "孤", defaultWeight: "30", sets: 3, defaultReps: "12", rpe: "8", note: "" },
        { ...FriPullBase[5], id: "w4-e30", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "12", rpe: "8", note: "" },
      ]},
      { id: "w4-d6", dayOfWeek: 6, name: "周六 (肩专项)", exercises: [
        { ...SatShouldersBase[0], id: "w4-e31", type: "主", defaultWeight: "25", sets: 4, defaultReps: "8-10", rpe: "8", note: "" },
        { ...SatShouldersBase[1], id: "w4-e32", type: "主", defaultWeight: "7.5", sets: 5, defaultReps: "15", rpe: "9", note: "" },
        { ...SatShouldersBase[2], id: "w4-e33", type: "辅", defaultWeight: "7.5", sets: 4, defaultReps: "12-15", rpe: "9", note: "" },
        { ...SatShouldersBase[3], id: "w4-e34", type: "孤", defaultWeight: "12.5", sets: 3, defaultReps: "10-12", rpe: "8", note: "" },
        { ...SatShouldersBase[4], id: "w4-e35", type: "孤", defaultWeight: "15", sets: 3, defaultReps: "10-12", rpe: "8", note: "" },
        { ...SatShouldersBase[5], id: "w4-e36", type: "孤", defaultWeight: "0", sets: 3, defaultReps: "力竭", rpe: "9", note: "" },
      ]},
    ]
  },
  {
    id: 5, name: "DEXA 准备周 (减载周)", dateRange: "7/6-7/12",
    days: [
      { id: "w5-d1", dayOfWeek: 1, name: "周一 (推日)", exercises: [
        { ...MonPushBase[0], id: "w5-e1", type: "主", defaultWeight: "45", sets: 2, defaultReps: "8", rpe: "7", note: "组数减半" },
        { ...MonPushBase[1], id: "w5-e2", type: "辅", defaultWeight: "27.5", sets: 2, defaultReps: "10", rpe: "7", note: "" },
        { ...MonPushBase[2], id: "w5-e3", type: "辅", defaultWeight: "20", sets: 2, defaultReps: "10", rpe: "7", note: "" },
        { ...MonPushBase[3], id: "w5-e4", type: "孤", defaultWeight: "10", sets: 2, defaultReps: "15", rpe: "7", note: "" },
        { ...MonPushBase[4], id: "w5-e5", type: "孤", defaultWeight: "12.5", sets: 2, defaultReps: "12", rpe: "7", note: "" },
        { ...MonPushBase[5], id: "w5-e6", type: "孤", defaultWeight: "30", sets: 2, defaultReps: "12", rpe: "7", note: "" },
      ]},
      { id: "w5-d2", dayOfWeek: 2, name: "周二 (拉日)", exercises: [
        { ...TuePullBase[0], id: "w5-e7", type: "主", defaultWeight: "42.5", sets: 2, defaultReps: "10", rpe: "7", note: "减载" },
        { ...TuePullBase[1], id: "w5-e8", type: "主", defaultWeight: "32.5", sets: 2, defaultReps: "10", rpe: "7", note: "" },
        { ...TuePullBase[2], id: "w5-e9", type: "辅", defaultWeight: "30", sets: 2, defaultReps: "10", rpe: "7", note: "" },
        { ...TuePullBase[3], id: "w5-e10", type: "辅", defaultWeight: "15", sets: 2, defaultReps: "10", rpe: "7", note: "" },
        { ...TuePullBase[4], id: "w5-e11", type: "孤", defaultWeight: "25", sets: 2, defaultReps: "12", rpe: "7", note: "" },
        { ...TuePullBase[5], id: "w5-e12", type: "孤", defaultWeight: "10", sets: 2, defaultReps: "12", rpe: "7", note: "" },
      ]},
      { id: "w5-d3", dayOfWeek: 3, name: "周三 (腿日)", exercises: [
        { ...WedLegsBase[0], id: "w5-e13", type: "主", defaultWeight: "50", sets: 2, defaultReps: "10", rpe: "7", note: "减载" },
        { ...WedLegsBase[1], id: "w5-e14", type: "主", defaultWeight: "45", sets: 2, defaultReps: "8-10", rpe: "7", note: "" },
        { ...WedLegsBase[3], id: "w5-e16", type: "孤", defaultWeight: "15", sets: 2, defaultReps: "15", rpe: "7", note: "" },
        { ...WedLegsBase[4], id: "w5-e17", type: "辅", defaultWeight: "15", sets: 2, defaultReps: "12", rpe: "6", note: "非常轻" },
        { ...WedLegsBase[5], id: "w5-e18", type: "孤", defaultWeight: "5", sets: 2, defaultReps: "15", rpe: "6", note: "非常轻" },
      ]},
      { id: "w5-d4", dayOfWeek: 4, name: "周四 (推日)", exercises: [
        { ...ThuPushBase[0], id: "w5-e19", type: "主", defaultWeight: "42.5", sets: 2, defaultReps: "8", rpe: "6", note: "DEXA前最后" },
        { ...ThuPushBase[1], id: "w5-e20", type: "辅", defaultWeight: "27.5", sets: 2, defaultReps: "10", rpe: "6", note: "" },
        { ...ThuPushBase[2], id: "w5-e21", type: "辅", defaultWeight: "20", sets: 2, defaultReps: "10", rpe: "6", note: "" },
        { ...ThuPushBase[3], id: "w5-e22", type: "孤", defaultWeight: "10", sets: 2, defaultReps: "15", rpe: "6", note: "" },
        { ...ThuPushBase[4], id: "w5-e23", type: "孤", defaultWeight: "12.5", sets: 2, defaultReps: "12", rpe: "6", note: "" },
        { ...ThuPushBase[5], id: "w5-e24", type: "孤", defaultWeight: "30", sets: 2, defaultReps: "12", rpe: "6", note: "" },
      ]},
      { id: "w5-d5", dayOfWeek: 5, name: "周五 (拉日)", exercises: [
        { ...FriPullBase[0], id: "w5-e25", type: "主", defaultWeight: "42.5", sets: 2, defaultReps: "10", rpe: "6", note: "DEXA前最后" },
        { ...FriPullBase[1], id: "w5-e26", type: "主", defaultWeight: "32.5", sets: 2, defaultReps: "10", rpe: "6", note: "" },
        { ...FriPullBase[2], id: "w5-e27", type: "辅", defaultWeight: "30", sets: 2, defaultReps: "10", rpe: "6", note: "" },
        { ...FriPullBase[3], id: "w5-e28", type: "辅", defaultWeight: "15", sets: 2, defaultReps: "10", rpe: "6", note: "" },
        { ...FriPullBase[4], id: "w5-e29", type: "孤", defaultWeight: "25", sets: 2, defaultReps: "12", rpe: "6", note: "" },
        { ...FriPullBase[5], id: "w5-e30", type: "孤", defaultWeight: "10", sets: 2, defaultReps: "12", rpe: "6", note: "" },
      ]}
    ]
  }
];
