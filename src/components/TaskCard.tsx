import React from 'react';
import { useDrag } from 'react-dnd';
import { Task, User, getNonAdminUsers } from '@/lib/storage';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Clock, GripVertical, Trash2 } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onComplete?: () => void;
  onDelete?: () => void;
  isDraggable?: boolean;
  showAssignee?: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onComplete, 
  onDelete, 
  isDraggable = false,
  showAssignee = false 
}) => {
  const [{ isDragging }, drag, preview] = useDrag(() => ({
    type: 'TASK',
    item: { id: task.id, assigneeId: task.assigneeId },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }), [task.id, task.assigneeId]);

  const users = getNonAdminUsers();
  const assignee = users.find(u => u.id === task.assigneeId);

  const isCompleted = task.status === 'Completed';

  return (
    <div
      ref={isDraggable ? preview : undefined}
      className={`transition-all duration-200 ${isDragging ? 'opacity-50 scale-95' : ''}`}
    >
      <Card className={`
        task-card-shadow hover:task-card-shadow-hover transition-all duration-200 
        border-border/50 
        ${isCompleted ? 'bg-success/5 border-success/20' : 'bg-card'}
        ${isDragging ? 'drag-overlay' : ''}
      `}>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            {isDraggable && (
              <div
                ref={drag}
                className="cursor-grab active:cursor-grabbing mt-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <GripVertical className="w-4 h-4" />
              </div>
            )}
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className={`font-semibold text-foreground ${isCompleted ? 'line-through opacity-60' : ''}`}>
                  {task.title}
                </h3>
                <Badge 
                  variant="secondary"
                  className={isCompleted 
                    ? 'bg-success/10 text-success border-success/20' 
                    : 'bg-accent/10 text-accent border-accent/20'
                  }
                >
                  {isCompleted ? (
                    <><CheckCircle2 className="w-3 h-3 mr-1" /> Done</>
                  ) : (
                    <><Clock className="w-3 h-3 mr-1" /> Pending</>
                  )}
                </Badge>
              </div>
              
              <p className={`text-sm text-muted-foreground mb-3 ${isCompleted ? 'line-through opacity-60' : ''}`}>
                {task.description}
              </p>
              
              {showAssignee && assignee && (
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-user/20 flex items-center justify-center">
                    <span className="text-xs font-medium text-user">
                      {assignee.username[0].toUpperCase()}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Assigned to <span className="font-medium text-foreground">{assignee.username}</span>
                  </span>
                </div>
              )}
              
              <div className="flex items-center gap-2">
                {onComplete && !isCompleted && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={onComplete}
                    className="bg-success/10 text-success hover:bg-success/20 border-success/20"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-1" />
                    Complete
                  </Button>
                )}
                
                {onDelete && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={onDelete}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TaskCard;
