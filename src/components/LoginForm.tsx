import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { Lock, User, Shield, Users } from 'lucide-react';

const LoginForm: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('admin');
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(username, password);
    if (success) {
      toast({
        title: 'Welcome back!',
        description: 'You have successfully logged in.',
      });
    } else {
      toast({
        title: 'Login failed',
        description: 'Invalid username or password.',
        variant: 'destructive',
      });
    }
  };

  const fillCredentials = (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-4">
            <Lock className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">TaskFlow</h1>
          <p className="text-muted-foreground mt-2">Manage your tasks with ease</p>
        </div>
        
        <Card className="border-border/50 shadow-lg">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl text-center">Sign in</CardTitle>
            <CardDescription className="text-center">
              Choose your role and enter credentials
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="admin" className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Admin
                </TabsTrigger>
                <TabsTrigger value="user" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  User
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="admin" className="space-y-4">
                <div className="p-4 rounded-lg bg-admin/10 border border-admin/20">
                  <p className="text-sm font-medium text-admin mb-2">Admin Credentials:</p>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>Username: <span className="font-mono text-foreground">admin</span></p>
                    <p>Password: <span className="font-mono text-foreground">admin123</span></p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-3 border-admin/30 text-admin hover:bg-admin/10"
                    onClick={() => fillCredentials('admin', 'admin123')}
                  >
                    Use Admin Credentials
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="user" className="space-y-4">
                <div className="p-4 rounded-lg bg-user/10 border border-user/20">
                  <p className="text-sm font-medium text-user mb-3">User Credentials:</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1 text-sm text-muted-foreground p-2 rounded bg-background/50">
                      <p className="font-medium text-foreground">User 1</p>
                      <p>Username: <span className="font-mono">user1</span></p>
                      <p>Password: <span className="font-mono">user123</span></p>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="mt-2 w-full border-user/30 text-user hover:bg-user/10"
                        onClick={() => fillCredentials('user1', 'user123')}
                      >
                        Use
                      </Button>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground p-2 rounded bg-background/50">
                      <p className="font-medium text-foreground">User 2</p>
                      <p>Username: <span className="font-mono">user2</span></p>
                      <p>Password: <span className="font-mono">user123</span></p>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="mt-2 w-full border-user/30 text-user hover:bg-user/10"
                        onClick={() => fillCredentials('user2', 'user123')}
                      >
                        Use
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <form onSubmit={handleSubmit} className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <Button type="submit" className="w-full">
                Sign in
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginForm;
