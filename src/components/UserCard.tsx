import React from 'react';
import { User } from '@/types/user';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Building, MapPin, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <Card className="group hover:shadow-hover transition-all duration-200 hover:scale-[1.02] bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
              {user.name}
            </h3>
            <p className="text-sm text-muted-foreground">{user.company}</p>
          </div>
          <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
            <span className="text-accent-foreground font-semibold text-lg">
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <Mail className="h-4 w-4 text-muted-foreground" />
          <span className="text-foreground truncate">{user.email}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm">
          <Phone className="h-4 w-4 text-muted-foreground" />
          <span className="text-foreground">{user.phone}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm">
          <Building className="h-4 w-4 text-muted-foreground" />
          <span className="text-foreground">{user.company}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span className="text-foreground truncate">{user.address.city}</span>
        </div>
        
        <div className="pt-3 border-t border-border">
          <Link to={`/user/${user.id}`}>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200"
            >
              <Eye className="h-4 w-4 mr-2" />
              View Details
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}