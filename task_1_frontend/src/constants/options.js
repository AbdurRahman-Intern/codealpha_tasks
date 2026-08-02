// Shared enums that mirror the Django backend's choice fields.
// Keeping label + color together means every badge/select in the app
// renders identically without re-deriving color logic per component.

export const TASK_STATUS = [
  { value: "todo", label: "To Do", color: "status-todo" },
  { value: "progress", label: "In Progress", color: "status-progress" },
  { value: "review", label: "In Review", color: "status-review" },
  { value: "done", label: "Done", color: "status-done" },
];

export const TASK_PRIORITY = [
  { value: "low", label: "Low", color: "priority-low" },
  { value: "medium", label: "Medium", color: "priority-medium" },
  { value: "high", label: "High", color: "priority-high" },
  // { value: 'urgent', label: 'Urgent', color: 'priority-urgent' },
];
// manager', 'developer', 'tester', 'viewer'
export const PROJECT_MEMBER_ROLES = [
  { value: "manager", label: "Manager" },
  { value: "developer", label: "Developer" },
  { value: "tester", label: "Tester" },
  { value: "viewer", label: "Viewer" },
];

export const ORDERING_OPTIONS = [
  { value: "-created_at", label: "Newest first" },
  { value: "created_at", label: "Oldest first" },
  { value: "due_date", label: "Due date (soonest)" },
  { value: "-due_date", label: "Due date (latest)" },
  { value: "title", label: "Title (A-Z)" },
  { value: "-title", label: "Title (Z-A)" },
];

export const PAGE_SIZE = 10;
