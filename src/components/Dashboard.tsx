import React, { useEffect, useState } from 'react';
import { useUsers } from '@/context/UserContext';
import { UserCard } from './UserCard';
import { SearchBar } from './SearchBar';
import { Button } from '@/components/ui/button';
import { Plus, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { User } from '@/types/user';

export function Dashboard() {
  const { state, fetchUsers } = useUsers();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);

  useEffect(() => {
    // No need to fetch users since we're managing them client-side
    setFilteredUsers(state.users);
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredUsers(state.users);
    } else {
      const filtered = state.users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.company.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  }, [state.users, searchTerm]);

  if (state.loading) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading users...</p>
        </div>
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <div className="text-center">
          <div className="text-destructive text-xl mb-4">⚠️ Error</div>
          <p className="text-muted-foreground">{state.error}</p>
          <Button onClick={fetchUsers} className="mt-4">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <header className="bg-card border-b shadow-card">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold text-foreground">User Dashboard</h1>
            </div>
            <Link to="/create-user">
              <Button className="bg-gradient-primary hover:bg-primary-hover transition-all duration-200 shadow-card">
                <Plus className="h-4 w-4 mr-2" />
                Create User
              </Button>
            </Link>
          </div>
          
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            placeholder="Search users by name, email, or company..."
          />
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredUsers.length} of {state.users.length} users
          </p>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {searchTerm ? 'No users found' : 'No users available'}
            </h3>
            <p className="text-muted-foreground mb-6">
              {searchTerm 
                ? 'Try adjusting your search criteria' 
                : 'Get started by creating your first user'
              }
            </p>
            {!searchTerm && (
              <Link to="/create-user">
                <Button className="bg-gradient-primary hover:bg-primary-hover">
                  <Plus className="h-4 w-4 mr-2" />
                  Create First User
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}