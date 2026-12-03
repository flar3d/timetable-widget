const BELLS = {
  1: ["08:30", "09:15"],
  2: ["09:25", "10:10"],
  3: ["10:20", "11:05"],
  4: ["11:20", "12:05"],
  5: ["12:25", "13:10"],
  6: ["13:30", "14:15"],
  7: ["14:30", "15:15"]
};
const SCHEDULE = {
  1: [
    { num: 1, name: "ПРЕДМЕТ 1", room: "КАБИНЕТ 1" },
    { num: 2, name: "ПРЕДМЕТ 2", room: "КАБИНЕТ 2" },
    { num: 3, name: "ПРЕДМЕТ 3", room: "КАБИНЕТ 3" },
    { num: 4, name: "ПРЕДМЕТ 4", room: "КАБИНЕТ 4" },
    { num: 5, name: "ПРЕДМЕТ 5", room: "КАБИНЕТ 5" },
    { num: 6, name: "ПРЕДМЕТ 6", room: "КАБИНЕТ 6" },
    { num: 7, name: "ПРЕДМЕТ 7", room: "КАБИНЕТ 7" }
  ],
  2: [
    { num: 1, name: "ПРЕДМЕТ 1", room: "КАБИНЕТ 1" },
    { num: 2, name: "ПРЕДМЕТ 2", room: "КАБИНЕТ 2" },
    { num: 3, name: "ПРЕДМЕТ 3", room: "КАБИНЕТ 3" },
    { num: 4, name: "ПРЕДМЕТ 4", room: "КАБИНЕТ 4" },
    { num: 5, name: "ПРЕДМЕТ 5", room: "КАБИНЕТ 5" },
    { num: 6, name: "ПРЕДМЕТ 6", room: "КАБИНЕТ 6" },
    { num: 7, name: "ПРЕДМЕТ 7", room: "КАБИНЕТ 7" }
  ],
  3: [
    { num: 1, name: "ПРЕДМЕТ 1", room: "КАБИНЕТ 1" },
    { num: 2, name: "ПРЕДМЕТ 2", room: "КАБИНЕТ 2" },
    { num: 3, name: "ПРЕДМЕТ 3", room: "КАБИНЕТ 3" },
    { num: 4, name: "ПРЕДМЕТ 4", room: "КАБИНЕТ 4" },
    { num: 5, name: "ПРЕДМЕТ 5", room: "КАБИНЕТ 5" },
    { num: 6, name: "ПРЕДМЕТ 6", room: "КАБИНЕТ 6" },
    { num: 7, name: "ПРЕДМЕТ 7", room: "КАБИНЕТ 7" }
  ],
  4: [
    { num: 1, name: "ПРЕДМЕТ 1", room: "КАБИНЕТ 1" },
    { num: 2, name: "ПРЕДМЕТ 2", room: "КАБИНЕТ 2" },
    { num: 3, name: "ПРЕДМЕТ 3", room: "КАБИНЕТ 3" },
    { num: 4, name: "ПРЕДМЕТ 4", room: "КАБИНЕТ 4" },
    { num: 5, name: "ПРЕДМЕТ 5", room: "КАБИНЕТ 5" },
    { num: 6, name: "ПРЕДМЕТ 6", room: "КАБИНЕТ 6" }
  ],
  5: [
    { num: 1, name: "ПРЕДМЕТ 1", room: "КАБИНЕТ 1" },
    { num: 2, name: "ПРЕДМЕТ 2", room: "КАБИНЕТ 2" },
    { num: 3, name: "ПРЕДМЕТ 3", room: "КАБИНЕТ 3" },
    { num: 4, name: "ПРЕДМЕТ 4", room: "КАБИНЕТ 4" },
    { num: 5, name: "ПРЕДМЕТ 5", room: "КАБИНЕТ 5" },
    { num: 6, name: "ПРЕДМЕТ 6", room: "КАБИНЕТ 6" }
  ],
  6: [
    { num: 1, name: "ПРЕДМЕТ 1", room: "КАБИНЕТ 1" },
    { num: 2, name: "ПРЕДМЕТ 2", room: "КАБИНЕТ 2" },
    { num: 3, name: "ПРЕДМЕТ 3", room: "КАБИНЕТ 3" },
    { num: 4, name: "ПРЕДМЕТ 4", room: "КАБИНЕТ 4" }
  ]
};
const DAY_NAMES = [
  "Воскресенье",
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота"
];
function timeToMins(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
}
function getNextSchoolDay(currentDay) {
  let next = (currentDay + 1) % 7;
  while (!SCHEDULE[next] || SCHEDULE[next].length === 0) {
    next = (next + 1) % 7;
  }
  return next;
}
function getWidgetState() {
  const now = new Date();
  const day = now.getDay();
  const currentMins = now.getHours() * 60 + now.getMinutes();
  const todayLessons = SCHEDULE[day] || [];
  if (todayLessons.length === 0) {
    const nextDay = getNextSchoolDay(day);
    return {
      mode: "TOMORROW",
      targetDay: nextDay,
      lessons: SCHEDULE[nextDay],
      dayOff: day === 0
        ? "СЕГОДНЯ ВЫХОДНОЙ"
        : "ЗАВТРА ВЫХОДНОЙ"
    };
  }
  const lastLesson = todayLessons[todayLessons.length - 1];
  const endOfDayMins = timeToMins(BELLS[lastLesson.num][1]);
  if (currentMins >= endOfDayMins) {
    const nextDay = getNextSchoolDay(day);
    return {
      mode: "TOMORROW",
      targetDay: nextDay,
      lessons: SCHEDULE[nextDay],
      dayOff: day === 6
        ? "ЗАВТРА ВЫХОДНОЙ"
        : "КОНЕЦ УРОКОВ"
    };
  }
  let statusBadge = "УРОК";
  let badgeColor = "#3B82F6";
  let activeLesson = todayLessons[0];
  let upcoming = [];
  let minsLeftText = "";
  let progress = 0;
  for (let i = 0; i < todayLessons.length; i++) {
    const lesson = todayLessons[i];
    const [startStr, endStr] = BELLS[lesson.num];
    const startMins = timeToMins(startStr);
    const endMins = timeToMins(endStr);
    if (currentMins < startMins) {
      statusBadge = i === 0 ? "ДО УРОКОВ" : "ПЕРЕМЕНА";
      badgeColor = "#F59E0B";
      activeLesson = lesson;
      upcoming = todayLessons.slice(i + 1);
      const diff = startMins - currentMins;
      minsLeftText = `через ${diff} мин`;
      if (i > 0) {
        const prevEndMins = timeToMins(
          BELLS[todayLessons[i - 1].num][1]
        );
        const breakTotal = Math.max(1, startMins - prevEndMins);
        progress = Math.min(
          1,
          Math.max(0, (currentMins - prevEndMins) / breakTotal)
        );
      } else {
        progress = 0;
      }
      break;
    } else if (currentMins >= startMins && currentMins < endMins) {
      statusBadge = `${lesson.num} УРОК`;
      badgeColor = "#10B981";
      activeLesson = lesson;
      upcoming = todayLessons.slice(i + 1);
      const diff = endMins - currentMins;
      minsLeftText = `осталось ${diff} мин`;
      const lessonTotal = Math.max(1, endMins - startMins);
      progress = Math.min(
        1,
        Math.max(0, (currentMins - startMins) / lessonTotal)
      );
      break;
    }
  }
  return {
    mode: "TODAY",
    statusBadge,
    badgeColor,
    activeLesson,
    upcoming,
    minsLeftText,
    progress,
    homeTime: BELLS[lastLesson.num][1]
  };
}
function drawProgressBar(progress, hexColor, isDark) {
  const width = 144;
  const height = 6;
  const ctx = new DrawContext();
  ctx.size = new Size(width, height);
  ctx.opaque = false;
  ctx.respectScreenScale = true;
  const bgPath = new Path();
  bgPath.addRoundedRect(
    new Rect(0, 0, width, height),
    3,
    3
  );
  ctx.addPath(bgPath);
  ctx.setFillColor(new Color(hexColor, 0.22));
  ctx.fillPath();
  const fillWidth = Math.max(
    height,
    Math.round(width * progress)
  );
  if (progress > 0) {
    const fgPath = new Path();
    fgPath.addRoundedRect(
      new Rect(0, 0, fillWidth, height),
      3,
      3
    );
    ctx.addPath(fgPath);
    ctx.setFillColor(new Color(hexColor));
    ctx.fillPath();
  }
  return ctx.getImage();
}
const state = getWidgetState();
const widget = new ListWidget();
widget.setPadding(14, 16, 14, 16);
const bgGradient = new LinearGradient();
bgGradient.colors = [
  Color.dynamic(new Color("#F8FAFC"), new Color("#0F172A")),
  Color.dynamic(new Color("#EFF6FF"), new Color("#1E293B"))
];
bgGradient.locations = [0, 1];
widget.backgroundGradient = bgGradient;
const textPrimary = Color.dynamic(
  new Color("#0F172A"),
  new Color("#F8FAFC")
);
const textSecondary = Color.dynamic(
  new Color("#64748B"),
  new Color("#94A3B8")
);
const dividerColor = Color.dynamic(
  new Color("#CBD5E1"),
  new Color("#334155")
);
const mainStack = widget.addStack();
mainStack.layoutHorizontally();
mainStack.centerAlignContent();
const leftCol = mainStack.addStack();
leftCol.layoutVertically();
leftCol.size = new Size(162, 0);
if (state.mode === "TODAY") {
  const badgeRow = leftCol.addStack();
  badgeRow.layoutHorizontally();
  badgeRow.centerAlignContent();
  const badge = badgeRow.addStack();
  badge.backgroundColor = new Color(state.badgeColor, 0.18);
  badge.cornerRadius = 6;
  badge.setPadding(3, 8, 3, 8);
  const badgeText = badge.addText(state.statusBadge);
  badgeText.font = Font.boldSystemFont(11);
  badgeText.textColor = new Color(state.badgeColor);
  if (state.activeLesson.name !== "Физ-ра") {
    badgeRow.addSpacer(7);
    const roomText = badgeRow.addText(
      `каб. ${state.activeLesson.room}`
    );
    roomText.font = Font.semiboldSystemFont(12);
    roomText.textColor = textSecondary;
    roomText.lineLimit = 1;
  }
  leftCol.addSpacer(8);
  const subjectText = leftCol.addText(
    state.activeLesson.name.toUpperCase()
  );
  subjectText.font = Font.heavySystemFont(20);
  subjectText.textColor = textPrimary;
  subjectText.minimumScaleFactor = 0.65;
  subjectText.lineLimit = 1;
  leftCol.addSpacer(4);
  const [sTime, eTime] = BELLS[state.activeLesson.num];
  const timeText = leftCol.addText(
    `${sTime} – ${eTime}`
  );
  timeText.font = Font.semiboldSystemFont(14);
  timeText.textColor = textSecondary;
  leftCol.addSpacer(6);
  const minsText = leftCol.addText(state.minsLeftText);
  minsText.font = Font.boldSystemFont(12);
  minsText.textColor = new Color(state.badgeColor);
  leftCol.addSpacer(5);
  const barImg = leftCol.addImage(
    drawProgressBar(state.progress, state.badgeColor)
  );
  barImg.imageSize = new Size(144, 6);
  leftCol.addSpacer();
  const hLine = leftCol.addStack();
  hLine.size = new Size(144, 1);
  hLine.backgroundColor = dividerColor;
  leftCol.addSpacer(6);
  const homeStack = leftCol.addStack();
  homeStack.layoutHorizontally();
  homeStack.centerAlignContent();
  const homeLabel = homeStack.addText("Домой: ");
  homeLabel.font = Font.mediumSystemFont(12);
  homeLabel.textColor = textSecondary;
  const homeVal = homeStack.addText(state.homeTime);
  homeVal.font = Font.boldSystemFont(13);
  homeVal.textColor = textPrimary;
} else {
  const badge = leftCol.addStack();
  badge.backgroundColor = new Color("#8B5CF6", 0.2);
  badge.cornerRadius = 6;
  badge.setPadding(3, 8, 3, 8);
  const badgeText = badge.addText(
    state.dayOff || "КОНЕЦ УРОКОВ"
  );
  badgeText.font = Font.boldSystemFont(11);
  badgeText.textColor = new Color("#A78BFA");
  leftCol.addSpacer(10);
  const nextDayLabel = leftCol.addText(
    "СЛЕДУЮЩИЙ УЧЕБНЫЙ ДЕНЬ"
  );
  nextDayLabel.font = Font.mediumSystemFont(9);
  nextDayLabel.textColor = textSecondary;
  leftCol.addSpacer(4);
  const nextDayTitle = leftCol.addText(
    DAY_NAMES[state.targetDay].toUpperCase()
  );
  nextDayTitle.font = Font.heavySystemFont(19);
  nextDayTitle.textColor = textPrimary;
  nextDayTitle.minimumScaleFactor = 0.7;
  nextDayTitle.lineLimit = 1;
  leftCol.addSpacer(6);
  leftCol.addSpacer();
  const hLine = leftCol.addStack();
  hLine.size = new Size(144, 1);
  hLine.backgroundColor = dividerColor;
  leftCol.addSpacer(6);
  const lastTomorrow = state.lessons[state.lessons.length - 1];
  const endTomorrow = BELLS[lastTomorrow.num][1];
  const homeStack = leftCol.addStack();
  const homeLabel = homeStack.addText(
    `Домой завтра: ${endTomorrow}`
  );
  homeLabel.font = Font.semiboldSystemFont(12);
  homeLabel.textColor = textSecondary;
}
mainStack.addSpacer(10);
const vLine = mainStack.addStack();
vLine.size = new Size(1.5, 130);
vLine.backgroundColor = dividerColor;
mainStack.addSpacer(12);
const rightCol = mainStack.addStack();
rightCol.layoutVertically();
const listTitleText =
  state.mode === "TODAY"
    ? "Следующие:"
    : `Уроки (${state.lessons.length}):`;
const rightHeader = rightCol.addText(listTitleText);
rightHeader.font = Font.boldSystemFont(12);
rightHeader.textColor = textSecondary;
rightCol.addSpacer(7);
const listToDisplay =
  state.mode === "TODAY"
    ? state.upcoming
    : state.lessons;
if (listToDisplay.length === 0) {
  const emptyText = rightCol.addText(
    "Это последний урок 🎉"
  );
  emptyText.font = Font.semiboldSystemFont(13);
  emptyText.textColor = textPrimary;
} else {
  const maxItems = 7;
  const visibleItems = listToDisplay.slice(0, maxItems);
  for (let item of visibleItems) {
    const row = rightCol.addStack();
    row.layoutHorizontally();
    row.centerAlignContent();
    const numTxt = row.addText(`${item.num}. `);
    numTxt.font = Font.boldSystemFont(11);
    numTxt.textColor = textSecondary;
    const nameTxt = row.addText(item.name);
    nameTxt.font = Font.semiboldSystemFont(12);
    nameTxt.textColor = textPrimary;
    nameTxt.lineLimit = 1;
    rightCol.addSpacer(4);
  }
  if (listToDisplay.length > maxItems) {
    const moreTxt = rightCol.addText(
      `+ ещё ${listToDisplay.length - maxItems}...`
    );
    moreTxt.font = Font.mediumSystemFont(10);
    moreTxt.textColor = textSecondary;
  }
}
widget.refreshAfterDate = new Date(
  Date.now() + 60 * 1000
);
if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  widget.presentMedium();
}
Script.complete();
