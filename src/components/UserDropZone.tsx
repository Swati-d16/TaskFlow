import React from 'react';
import { useDrop } from 'react-dnd';
import { User, Task } from '@/lib/storage';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User as UserIcon, CheckCircle2, Clock } from 'lucide-react';
import TaskCard from './TaskCard';

interface UserDropZoneProps {
  user: User;
  tasks: Task[];
  onDropTask: (taskId: string, newAssigneeId: number) => void;
  onDeleteTask: (taskId: string) => void;
}

const UserDropZone: React.FC<UserDropZoneProps> = ({ user, tasks, onDropTask, onDeleteTask }) => {
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: (item: { id: string; assigneeId: number }) => {
      if (item.assigneeId !== user.id) {
        onDropTask(item.id, user.id);
      }
    },
    canDrop: (item: { id: string; assigneeId: number }) => item.assigneeId !== user.id,
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }), [user.id, onDropTask]);

  const userTasks = tasks.filter(t => t.assigneeId === user.id);
  const pendingCount = userTasks.filter(t => t.status === 'Pending').length;
  const completedCount = userTasks.filter(t => t.status === 'Completed').length;

  return (
    <div
      ref={drop}
      className={`
        transition-all duration-200 rounded-xl
        ${isOver && canDrop ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''}
        ${canDrop && !isOver ? 'ring-1 ring-primary/30' : ''}
      `}
    >
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-user/20 flex items-center justify-center">
                <UserIcon className="w-5 h-5 text-user" />
              </div>
              <div>
                <CardTitle className="text-lg">{user.username}</CardTitle>
                <p className="text-xs text-muted-foreground">Drop tasks here to assign</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                <Clock className="w-3 h-3 mr-1" />
                {pendingCount}
              </Badge>
              <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                {completedCount}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {userTasks.length === 0 ? (
            <div className={`
              p-6 rounded-lg border-2 border-dashed text-center transition-all
              ${isOver && canDrop 
                ? 'border-primary bg-primary/5' 
                : 'border-border text-muted-foreground'
              }
            `}>
              <p className="text-sm">
                {isOver && canDrop ? 'Drop task here!' : 'No tasks assigned'}
              </p>
            </div>
          ) : (
            userTasks.map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                isDraggable 
                onDelete={() => onDeleteTask(task.id)}
              />
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UserDropZone;
