import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LogOut, CheckSquare, Shield, User } from 'lucide-react';

const Header: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-card/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary">
            <CheckSquare className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">TaskFlow</h1>
            <p className="text-xs text-muted-foreground">Task Management</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary">
              {isAdmin ? (
                <Shield className="w-4 h-4 text-admin" />
              ) : (
                <User className="w-4 h-4 text-user" />
              )}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-foreground">{user?.username}</p>
              <Badge 
                variant="secondary" 
                className={isAdmin ? 'bg-admin/10 text-admin border-admin/20' : 'bg-user/10 text-user border-user/20'}
              >
                {isAdmin ? 'Admin' : 'User'}
              </Badge>
            </div>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={logout}
            className="text-muted-foreground hover:text-foreground"
          >
            <LogOut className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
