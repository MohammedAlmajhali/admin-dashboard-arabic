import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Redirect, Route, RouteProps } from 'wouter';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps extends RouteProps {
  component: React.ComponentType<any>;
  permission?: string;
}

export function ProtectedRoute({ component: Component, permission, ...rest }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, hasPermission } = useAuth();

  return (
    <Route
      {...rest}
      component={(props) => {
        if (isLoading) {
          return (
            <div className="flex items-center justify-center min-h-screen bg-background">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          );
        }

        if (!isAuthenticated) {
          return <Redirect to="/login" />;
        }

        if (permission && !hasPermission(permission)) {
          return <Redirect to="/unauthorized" />;
        }

        return <Component {...props} />;
      }}
    />
  );
}
