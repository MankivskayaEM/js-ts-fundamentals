const tasks = [];

function addTask(title, priority = "medium", dueDate = null) {
  if (!title || title.trim() === "") {
    console.log("Error: Title cannot be empty.");
    return null;
  }

  const ids = tasks.map((t) => t.id);
  const nextId = ids.length > 0 ? Math.max(...ids) + 1 : 1;

  const newTask = {
    id: nextId,
    title: title.trim(),
    completed: false,
    priority,
    dueDate,
  };

  tasks.push(newTask);
  return newTask;
}

function showTasks() {
  if (tasks.length === 0) {
    console.log("Task list is empty.");
    return;
  }

  for (let i = 0; i < tasks.length; i++) {
    const status = tasks[i].completed ? "[x]" : "[ ]";
    console.log(
      `${status} ${tasks[i].id} - ${tasks[i].title} (${tasks[i].priority}, due: ${tasks[i].dueDate || "none"})`,
    );
  }
}

function markCompleted(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    console.log(`Task with ID ${id} not found.`);
    return null;
  }
  task.completed = true;
  return task;
}

function removeTask(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    console.log(`Task with ID ${id} not found.`);
    return false;
  }
  tasks.splice(index, 1);
  console.log(`Task ${id} removed.`);
  return true;
}

function findTask(keyword) {
  if (!keyword || keyword.trim() === "") {
    console.log("Error: Search keyword cannot be empty.");
    return [];
  }

  const results = tasks.filter((t) =>
    t.title.toLowerCase().includes(keyword.toLowerCase()),
  );

  if (results.length === 0) {
    console.log(`No tasks found matching "${keyword}".`);
  }

  return results;
}

function countTasks() {
  console.log(`Total tasks: ${tasks.length}`);
  return tasks.length;
}

function countCompletedTasks() {
  const completed = tasks.filter((t) => t.completed).length;
  console.log(`Completed tasks: ${completed}`);
  return completed;
}

function exportTasks() {
  return JSON.stringify(tasks, null, 2);
}

function importTasks(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    if (!Array.isArray(parsed)) {
      console.log("Error: Imported data must be an array.");
      return;
    }
    tasks.length = 0;
    tasks.push(...parsed);
    console.log("Tasks imported successfully.");
  } catch (error) {
    console.log("Error: Invalid JSON format.");
  }
}

function sortByName() {
  tasks.sort((a, b) => a.title.localeCompare(b.title));
}

function sortByPriority() {
  const weights = { high: 1, medium: 2, low: 3 };
  tasks.sort((a, b) => weights[a.priority] - weights[b.priority]);
}

function showStatistics() {
  const total = tasks.length;
  if (total === 0) {
    console.log("No tasks available to calculate statistics.");
    return;
  }

  const completed = tasks.filter((t) => t.completed).length;
  const open = total - completed;
  const rate = Math.round((completed / total) * 100);
  console.log(
    `Total Tasks: ${total}\nCompleted: ${completed}\nOpen: ${open}\nCompletion Rate: ${rate}%`,
  );
}

// ================= DEMONSTRATION =================

console.log("--- 0. Empty State Check ---");
showTasks();
showStatistics();

console.log("\n--- 1. Adding Tasks & Validation ---");
addTask(""); // Invalid empty string
addTask("   "); // Invalid whitespace
addTask("Learn Closures", "high", "2026-12-10");
addTask("Practice Loops", "medium", "2026-12-12");
addTask("Build To-Do App", "high", "2026-12-15");
addTask("Read JS Documentation", "low");
addTask("Review Array Methods", "medium", "2026-12-18");
showTasks();

console.log("\n--- 2. Completing Tasks ---");
markCompleted(1);
markCompleted(3);
markCompleted(999); // Non-existent ID
showTasks();

console.log("\n--- 3. Searching Tasks ---");
console.log("Search 'loop':", findTask("loop"));
findTask("python"); // Non-existent keyword
findTask("   "); // Empty search query

console.log("\n--- 4. Counting & Statistics ---");
countTasks();
countCompletedTasks();
showStatistics();

console.log("\n--- 5. Removing Task & Unique ID Check ---");
removeTask(2);
removeTask(999); // Removing non-existent ID
addTask("Deploy Project", "high", "2026-12-20"); // Will receive unique ID 6
showTasks();

console.log("\n--- 6. Sorting ---");
console.log("Sorted by Name:");
sortByName();
showTasks();

console.log("\nSorted by Priority:");
sortByPriority();
showTasks();

console.log("\n--- 7. JSON Export & Import ---");
const exportedData = exportTasks();
console.log("Exported JSON:\n", exportedData);

tasks.length = 0; // Clear array to test import
showTasks(); // Check empty list

importTasks("{ invalid json }"); // Test invalid JSON format
importTasks(exportedData); // Successful import
showTasks();
