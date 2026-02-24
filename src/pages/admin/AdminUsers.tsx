import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AdminLayout } from '@/components/AdminLayout';
import { MapPin, User } from 'lucide-react';

interface AppUser { id: string; name: string; email: string; phone: string; location: string; }

const AdminUsers = () => {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('restaurant_users') || '[]');
    setUsers(saved);
  }, []);

  const locations = [...new Set(users.map(u => u.location).filter(Boolean))];
  const filtered = filter ? users.filter(u => u.location === filter) : users;

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-display text-3xl font-bold mb-8">Users by Location</h1>

        {locations.length > 0 && (
          <div className="flex flex-wrap gap-3 mb-8">
            <button onClick={() => setFilter('')} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${!filter ? 'bg-primary text-primary-foreground' : 'glass-card text-muted-foreground hover:text-foreground'}`}>All</button>
            {locations.map(loc => (
              <button key={loc} onClick={() => setFilter(loc)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === loc ? 'bg-primary text-primary-foreground' : 'glass-card text-muted-foreground hover:text-foreground'}`}>
                <MapPin className="w-3 h-3 inline mr-1" />{loc}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="glass-card p-12 text-center"><p className="text-muted-foreground">No users registered yet. Users appear here after signing up.</p></div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(user => (
              <div key={user.id} className="glass-card p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"><User className="w-5 h-5 text-primary" /></div>
                  <div>
                    <h3 className="font-semibold">{user.name}</h3>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>📱 {user.phone || 'N/A'}</p>
                  <p>📍 {user.location || 'N/A'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </AdminLayout>
  );
};

export default AdminUsers;
