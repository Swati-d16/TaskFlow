import React, { useState, useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useAuth } from '@/contexts/AuthContext';
import { getTasks, updateTask, Task } from '@/lib/storage';
import { toast } from '@/hooks/use-toast';
import TaskCard from './TaskCard';
import { Card, CardContent } from '@/components/ui/card';
import { User, CheckCircle2, Clock, ListTodo, Inbox } from 'lucide-react';

const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = () => {
    if (user) {
      const allTasks = getTasks();
      const userTasks = allTasks.filter(t => t.assigneeId === user.id);
      setTasks(userTasks);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [user]);

  const handleComplete = (taskId: string) => {
    updateTask(taskId, { status: 'Completed' });
    toast({
      title: 'Task Completed',
      description: 'Great job! The task has been marked as completed.',
    });
    loadTasks();
  };

  const pendingTasks = tasks.filter(t => t.status === 'Pending');
  const completedTasks = tasks.filter(t => t.status === 'Completed');

  return (
    <DndProvider backend={HTML5Backend}>
    <div className="container py-8">
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-user/20 flex items-center justify-center">
            <User className="w-5 h-5 text-user" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">My Tasks</h1>
        </div>
        <p className="text-muted-foreground">View and manage your assigned tasks</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="p-4 rounded-xl bg-card border border-border/50 task-card-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <ListTodo className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{tasks.length}</p>
              <p className="text-sm text-muted-foreground">Total Tasks</p>
            </div>
          </div>
        </div>
        
        <div className="p-4 rounded-xl bg-card border border-border/50 task-card-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{pendingTasks.length}</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </div>
          </div>
        </div>
        
        <div className="p-4 rounded-xl bg-card border border-border/50 task-card-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{completedTasks.length}</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
          </div>
        </div>
      </div>

      {tasks.length === 0 ? (
        <Card className="border-border/50 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <CardContent className="py-12">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4">
                <Inbox className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No Tasks Assigned</h3>
              <p className="text-muted-foreground">You don't have any tasks assigned yet. Check back later!</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Pending Tasks */}
          <div className="animate-slide-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-accent" />
              <h2 className="text-xl font-semibold text-foreground">Pending</h2>
              <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent text-sm font-medium">
                {pendingTasks.length}
              </span>
            </div>
            <div className="space-y-3">
              {pendingTasks.length === 0 ? (
                <Card className="border-border/50 border-dashed">
                  <CardContent className="py-8">
                    <p className="text-center text-muted-foreground text-sm">
                      All caught up! No pending tasks.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                pendingTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onComplete={() => handleComplete(task.id)}
                  />
                ))
              )}
            </div>
          </div>

          {/* Completed Tasks */}
          <div className="animate-slide-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-success" />
              <h2 className="text-xl font-semibold text-foreground">Completed</h2>
              <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-sm font-medium">
                {completedTasks.length}
              </span>
            </div>
            <div className="space-y-3">
              {completedTasks.length === 0 ? (
                <Card className="border-border/50 border-dashed">
                  <CardContent className="py-8">
                    <p className="text-center text-muted-foreground text-sm">
                      No completed tasks yet.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                completedTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
    </DndProvider>
  );
};

export default UserDashboard;
