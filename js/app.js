// Main logic: builds the course cards, tracks progress, and handles clicks.

import { COURSES } from "./data.js";
import { loadProgress, saveProgress } from "./storage.js";

// Progress for every course, e.g. { website: ["w1"], app: [], agent: [] }
let progress = loadProgress(COURSES);

const TOTAL_LESSONS = COURSES.reduce(
  (sum, course) => sum + course.lessons.length,
  0
);

// Percentage helper (avoids dividing by zero)
function percentOf(done, total) {
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

// Creates the HTML for one course card
function courseCardHTML(course) {
  const total = course.lessons.length;
  const done = progress[course.id].length;
  const percent = percentOf(done, total);

  const lessonRows = course.lessons.map(lesson => {
    const isDone = progress[course.id].includes(lesson.id);

    return `
      <li class="lesson-row">
        <span>${lesson.title}</span>
        <button
          class="lesson-button"
          data-course="${course.id}"
          data-lesson="${lesson.id}"
          ${isDone ? "disabled" : ""}
        >
          ${isDone ? "✓ Done" : "Complete"}
        </button>
      </li>`;
  }).join("");

  return `
    <div class="card-icon">${course.icon}</div>
    <h3>${course.name}</h3>
    <p>${course.description}</p>

    <div class="course-progress">
      <div class="progress-track" role="progressbar"
           aria-label="${course.name} progress"
           aria-valuemin="0" aria-valuemax="100"
           aria-valuenow="${percent}">
        <div class="progress-fill" style="width: ${percent}%"></div>
      </div>
      <div class="progress-info">
        <span>${done} of ${total} lessons done</span>
        <span>${percent}%</span>
      </div>
    </div>

    <ul class="lesson-list">${lessonRows}
    </ul>`;
}

// Builds all course cards
function renderCourses() {
  const grid = document.getElementById("courseGrid");

  grid.innerHTML = COURSES.map(course =>
    `<article class="card course-card" id="course-${course.id}">
       ${courseCardHTML(course)}
     </article>`
  ).join("");
}

// Updates the overall progress section at the top
function renderOverall(message) {
  const done = COURSES.reduce(
    (sum, course) => sum + progress[course.id].length,
    0
  );
  const percentage = percentOf(done, TOTAL_LESSONS);
  const remaining = TOTAL_LESSONS - done;

  document.getElementById("percentage").innerText = percentage + "%";

  document.getElementById("progressFill").style.width = percentage + "%";

  document.getElementById("progressBar").setAttribute(
    "aria-valuenow",
    percentage
  );

  document.getElementById("progress").innerText =
    done + " lessons completed";

  document.getElementById("remaining").innerText =
    remaining + (remaining === 1
      ? " lesson remaining"
      : " lessons remaining");

  let status = message;

  if (!status) {
    status = done === TOTAL_LESSONS
      ? "🎉 Congratulations! You completed every lesson!"
      : "Your learning journey starts here!";
  }

  document.getElementById("status").innerText = status;
}

// Redraws the whole page from the current progress
function renderAll(message) {
  renderCourses();
  renderOverall(message);
}

// Marks one lesson as complete and saves it immediately
function completeLesson(courseId, lessonId) {
  const course = COURSES.find(c => c.id === courseId);
  const lesson = course.lessons.find(l => l.id === lessonId);

  if (progress[courseId].includes(lessonId)) {
    return;
  }

  progress[courseId].push(lessonId);
  saveProgress(progress);

  renderAll("✓ Completed: " + lesson.title + ". Keep going!");
}

// Clears progress for all courses
function resetAll() {
  const confirmReset = confirm(
    "Are you sure you want to reset ALL progress in every course?"
  );

  if (!confirmReset) {
    return;
  }

  COURSES.forEach(course => {
    progress[course.id] = [];
  });

  saveProgress(progress);

  renderAll("Progress reset successfully. Start again!");
}

// One listener on the course grid handles every lesson button
document.getElementById("courseGrid").addEventListener("click", event => {
  const button = event.target.closest("button[data-lesson]");

  if (!button || button.disabled) {
    return;
  }

  completeLesson(button.dataset.course, button.dataset.lesson);
});

document.getElementById("resetButton").addEventListener("click", resetAll);

// Start: draw the page
renderAll();
