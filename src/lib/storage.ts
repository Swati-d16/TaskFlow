export interface User {
  id: number;
  username: string;
  password: string;
  role: 'admin' | 'user';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assigneeId: number;
  status: 'Pending' | 'Completed';
}

const USERS_KEY = 'taskapp_users';
const TASKS_KEY = 'taskapp_tasks';

const defaultUsers: User[] = [
  { id: 0, username: 'admin', password: 'admin123', role: 'admin' },
  { id: 1, username: 'user1', password: 'user123', role: 'user' },
  { id: 2, username: 'user2', password: 'user123', role: 'user' },
];

export const initializeStorage = (): void => {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  }
  if (!localStorage.getItem(TASKS_KEY)) {
    localStorage.setItem(TASKS_KEY, JSON.stringify([]));
  }
};

export const getUsers = (): User[] => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : defaultUsers;
};

export const getNonAdminUsers = (): User[] => {
  return getUsers().filter(user => user.role !== 'admin');
};

export const getTasks = (): Task[] => {
  const tasks = localStorage.getItem(TASKS_KEY);
  return tasks ? JSON.parse(tasks) : [];
};

export const saveTasks = (tasks: Task[]): void => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

export const addTask = (task: Omit<Task, 'id'>): Task => {
  const tasks = getTasks();
  const newTask: Task = {
    ...task,
    id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  };
  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
};

export const updateTask = (taskId: string, updates: Partial<Task>): void => {
  const tasks = getTasks();
  const index = tasks.findIndex(t => t.id === taskId);
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...updates };
    saveTasks(tasks);
  }
};

export const deleteTask = (taskId: string): void => {
  const tasks = getTasks().filter(t => t.id !== taskId);
  saveTasks(tasks);
};

export const validateCredentials = (username: string, password: string): User | null => {
  const users = getUsers();
  return users.find(u => u.username === username && u.password === password) || null;
};
