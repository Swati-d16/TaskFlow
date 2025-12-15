import React, { useState, useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { getTasks, getNonAdminUsers, updateTask, deleteTask, Task } from '@/lib/storage';
import { toast } from '@/hooks/use-toast';
import CreateTaskForm from './CreateTaskForm';
import UserDropZone from './UserDropZone';
import { Shield, Users, ListTodo } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const users = getNonAdminUsers();

  const loadTasks = () => {
    setTasks(getTasks());
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleDropTask = (taskId: string, newAssigneeId: number) => {
    updateTask(taskId, { assigneeId: newAssigneeId });
    const assignee = users.find(u => u.id === newAssigneeId);
    toast({
      title: 'Task Reassigned',
      description: `Task has been assigned to ${assignee?.username}.`,
    });
    loadTasks();
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTask(taskId);
    toast({
      title: 'Task Deleted',
      description: 'The task has been removed.',
    });
    loadTasks();
  };

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(t => t.status === 'Pending').length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="container py-8">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-admin/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-admin" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          </div>
          <p className="text-muted-foreground">Manage and assign tasks to your team members</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="p-4 rounded-xl bg-card border border-border/50 task-card-shadow">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <ListTodo className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalTasks}</p>
                <p className="text-sm text-muted-foreground">Total Tasks</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 rounded-xl bg-card border border-border/50 task-card-shadow">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <ListTodo className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{pendingTasks}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 rounded-xl bg-card border border-border/50 task-card-shadow">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <ListTodo className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{completedTasks}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Create Task Form */}
          <div className="lg:col-span-1 animate-slide-in" style={{ animationDelay: '0.2s' }}>
            <CreateTaskForm onTaskCreated={loadTasks} />
          </div>

          {/* User Drop Zones */}
          <div className="lg:col-span-2 animate-slide-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-muted-foreground" />
              <h2 className="text-xl font-semibold text-foreground">Team Members</h2>
              <span className="text-sm text-muted-foreground">(Drag tasks to reassign)</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {users.map(user => (
                <UserDropZone
                  key={user.id}
                  user={user}
                  tasks={tasks}
                  onDropTask={handleDropTask}
                  onDeleteTask={handleDeleteTask}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </DndProvider>
  );
};

export default AdminDashboard;
