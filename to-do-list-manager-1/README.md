# To-Do List Manager

A console-based JavaScript application designed to manage a list of tasks, demonstrating core JavaScript fundamentals including arrays, objects, loops, functions, validation, and JSON serialization.

## Application Purpose

The goal of this project is to build a reliable task management system in JavaScript without external libraries. It allows users to create, view, update, search, sort, delete, and back up tasks via JSON while safely handling invalid inputs and edge cases.

## Implemented Features

### Core Functionality

- **Add Tasks (`addTask`)**: Creates task objects with auto-incremented unique IDs, trimmed titles, default completion status (`false`), optional priority, and due dates.
- **Display Tasks (`showTasks`)**: Iterates through the task list using a `for` loop to display task statuses (`[x]` or `[ ]`), IDs, titles, priorities, and deadlines.
- **Complete Tasks (`markCompleted`)**: Finds a task by its unique ID and updates its `completed` property to `true`.
- **Remove Tasks (`removeTask`)**: Locates a task by ID using `findIndex()` and removes it from the array via `splice()`.
- **Search Tasks (`findTask`)**: Performs a case-insensitive keyword search across task titles using `filter()`.
- **Task Counters (`countTasks`, `countCompletedTasks`)**: Calculates and logs the total number of tasks and the count of completed tasks.
- **JSON Export & Import (`exportTasks`, `importTasks`)**: Serializes the task array into a formatted JSON string and safely parses imported JSON strings back into the application state.

### Bonus Features (Levels 1–4)

- **Task Priorities & Due Dates**: Supports `high`, `medium`, and `low` priority levels alongside optional due dates (`YYYY-MM-DD`).
- **Sorting (`sortByName`, `sortByPriority`)**: Sorts tasks alphabetically using `localeCompare()` or by priority weight (`high` -> `medium` -> `low`).
- **Detailed Statistics (`showStatistics`)**: Displays total tasks, completed count, open count, and completion percentage.

### Input Validation

- Prevents adding tasks or searching with empty or whitespace-only strings.
- Handles non-existent task IDs gracefully when marking tasks complete or deleting them.
- Protects JSON import against malformed syntax and non-array data structures using `try...catch`.

## Program Execution Screenshots

### 0. Empty State Check

Verifies how the application handles an empty task list before any items are added, preventing division-by-zero errors in statistics.

<img src="screenshots/1.png" alt="Empty State Check" width="550" />

### 1. Adding Tasks & Validation

Demonstrates input validation rejecting empty and whitespace-only titles, followed by adding 5 valid tasks with different priorities and due dates.

<img src="screenshots/2.png" alt="Adding Tasks and Validation" width="550" />

### 2. Completing Tasks & ID Validation

Shows how attempting to complete a non-existent task (`ID 999`) triggers a warning, while valid tasks (`ID 1` and `ID 3`) are marked as `[x]`.

<img src="screenshots/3.png" alt="Completing Tasks" width="550" />

### 3. Searching Tasks

Tests case-insensitive keyword search (`'loop'`) returning the matching task object, as well as handling unmatched keywords (`'python'`) and empty queries.

<img src="screenshots/4.png" alt="Searching Tasks" width="550" />

### 4. Counting & Statistics

Displays total task counts alongside detailed completion statistics (total, completed, open tasks, and overall completion percentage).

<img src="screenshots/5.png" alt="Counting and Statistics" width="550" />

### 5. Removing Tasks & Unique ID Check

Demonstrates deleting `ID 2`, handling an invalid `ID 999`, and verifying that a newly added task receives `ID 6` instead of reusing deleted IDs.

<img src="screenshots/6.png" alt="Removing Tasks" width="550" />

### 6. Sorting by Name & Priority

Shows the task list reordered alphabetically by title (`sortByName`) and then ranked by urgency (`high` -> `medium` -> `low`) via `sortByPriority`.

<img src="screenshots/7.png" alt="Sorting Tasks" width="550" />

### 7. JSON Export & Import

Illustrates exporting tasks into formatted JSON, clearing the list, safely catching malformed JSON syntax, and restoring all tasks via `importTasks`.

<img src="screenshots/8.png" alt="JSON Export and Import" width="550" />

## Challenges Encountered

- **Running JavaScript in the Editor Console**: At first, it was challenging to figure out how to execute the `.js` file directly in the code editor's built-in terminal/console rather than relying on a browser environment. Setting up and running the script via Node.js in the terminal resolved this.
- **Generating Unique IDs After Deletion**: Simply using `tasks.length + 1` caused duplicate IDs after removing earlier tasks. This was solved by extracting existing IDs with `.map()` and calculating `Math.max(...ids) + 1`.
- **Safe JSON Importing**: Parsing invalid JSON strings or valid JSON that wasn't an array could crash the program or corrupt the `tasks` list. Wrapping `JSON.parse()` in a `try...catch` block and verifying `Array.isArray()` resolved this issue.
- **In-Place Array Updates**: Since `tasks` is declared with `const`, replacing the array directly during `importTasks()` was not possible. Clearing it with `tasks.length = 0` and pushing imported items preserved the original array reference.

## Lessons Learned

- Learned how to run and debug standalone JavaScript files directly inside the editor's console using Node.js.
- Practiced selecting the right array methods (`find`, `findIndex`, `filter`, `map`, `splice`, `sort`) for specific data operations, and understood the difference between mutating methods (`push`, `splice`, `sort`) and non-mutating ones (`filter`, `map`).
- Learned how to structure code into small, single-responsibility functions to keep the application clean, readable, and easy to maintain.
- Realized how critical checking data types and input formats is in dynamically typed JavaScript to prevent runtime errors and keep the script running smoothly.
- Learned how to write a structured demonstration flow to systematically test edge cases (such as empty states, non-existent IDs, and malformed JSON) rather than only testing happy-path scenarios.
- Learned how to create and format `README.md` documentation in Markdown, including embedding and sizing project screenshots to clearly showcase program execution.
