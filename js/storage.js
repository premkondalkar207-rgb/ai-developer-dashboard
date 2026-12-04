// Saving and loading progress in the browser's localStorage.
//
// Saved format (one list per course):
//   { "website": ["w1"], "app": [], "agent": [] }

const STORAGE_KEY = "aiDashboard_v2";

// Copy of corrupted data, saved before it is replaced. Never deleted.
const BACKUP_KEY = "aiDashboard_v2_backup";

// Original key from the first dashboard. Kept (never deleted) for safety.
const OLD_KEY = "aiDashboardCompleted";

// The only lesson the original dashboard tracked.
const LEGACY_LESSON_ID = "w1";

// Reads a value. Returns null if nothing is saved OR if storage is blocked.
function readItem(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

// Writes a value. Returns false if storage is blocked or full.
function writeItem(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    return false;
  }
}

// Returns true if the lesson ID exists in this course.
function isValidLesson(course, lessonId) {
  return course.lessons.some(lesson => lesson.id === lessonId);
}

// Adds an ID to a list only if it is not already there.
function addUnique(list, id) {
  if (!list.includes(id)) {
    list.push(id);
  }
}

// Returns an object with an empty list for each course.
function emptyProgress(courses) {
  const progress = {};
  courses.forEach(course => {
    progress[course.id] = [];
  });
  return progress;
}

// Parses saved text. Returns a plain object, or null if the text is
// corrupted or is not an object (for example a number or a list).
function parseObject(text) {
  try {
    const data = JSON.parse(text);
    if (data && typeof data === "object" && !Array.isArray(data)) {
      return data;
    }
    return null;
  } catch (error) {
    return null;
  }
}

// Saves a copy of corrupted text. An existing backup is never overwritten,
// so the first copy of the problem data is always kept.
function backupCorrupted(text) {
  if (readItem(BACKUP_KEY) === null) {
    writeItem(BACKUP_KEY, text);
  }
}

// Migrates the original single-number progress into lesson "w1".
// Returns true if progress was added.
function migrateFromOldKey(courses, progress) {
  const oldValue = Number(readItem(OLD_KEY)) || 0;

  if (oldValue <= 0) {
    return false;
  }

  const course = courses.find(c => isValidLesson(c, LEGACY_LESSON_ID));

  if (!course) {
    return false;
  }

  addUnique(progress[course.id], LEGACY_LESSON_ID);
  return true;
}

// Loads progress for every course. Always returns a complete object,
// with an empty list for each course. Never throws.
export function loadProgress(courses) {
  const progress = emptyProgress(courses);
  const text = readItem(STORAGE_KEY);

  // Case 1: nothing saved in the new format yet.
  // Migrate from the original key if it exists.
  if (text === null) {
    if (migrateFromOldKey(courses, progress)) {
      saveProgress(progress);
    }
    return progress;
  }

  const saved = parseObject(text);

  // Case 2: new-format data is corrupted.
  // Back it up, then try the original key.
  if (saved === null) {
    backupCorrupted(text);
    if (migrateFromOldKey(courses, progress)) {
      saveProgress(progress);
    }
    return progress;
  }

  // Case 3: Step 3 format { completed: [...] }.
  // Move each lesson into the course that contains it.
  if (Array.isArray(saved.completed)) {
    saved.completed.forEach(lessonId => {
      const course = courses.find(c => isValidLesson(c, lessonId));
      if (course) {
        addUnique(progress[course.id], lessonId);
      }
    });
    saveProgress(progress);
    return progress;
  }

  // Case 4: current per-course format. Ignore unknown IDs.
  courses.forEach(course => {
    const ids = saved[course.id];
    if (Array.isArray(ids)) {
      ids.forEach(lessonId => {
        if (isValidLesson(course, lessonId)) {
          addUnique(progress[course.id], lessonId);
        }
      });
    }
  });

  return progress;
}

// Saves progress for all courses. Returns false if saving failed.
export function saveProgress(progress) {
  return writeItem(STORAGE_KEY, JSON.stringify(progress));
}
