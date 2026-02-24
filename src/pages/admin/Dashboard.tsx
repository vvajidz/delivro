import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AdminLayout } from '@/components/AdminLayout';
import { getOrders, Order } from '@/data/menuData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, ShoppingBag, Users, TrendingUp } from 'lucide-react';

const COLORS = ['hsl(36, 85%, 52%)', 'hsl(0, 55%, 40%)', 'hsl(120, 40%, 40%)', 'hsl(200, 60%, 50%)'];

const Dashboard = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => setOrders(getOrders()), []);

  const totalSales = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0);
  const activeOrders = orders.filter(o => !['cancelled', 'delivered'].includes(o.status)).length;
  const users = JSON.parse(localStorage.getItem('restaurant_users') || '[]');

  // Weekly sales mock
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weeklySales = weekDays.map(day => ({ day, sales: Math.floor(Math.random() * 500 + 200) }));

  // Status breakdown
  const statusData = ['pending', 'preparing', 'ready', 'delivered'].map(status => ({
    name: status,
    value: orders.filter(o => o.status === status).length || 1,
  }));

  const stats = [
    { label: 'Total Sales', value: `$${totalSales.toFixed(0)}`, icon: DollarSign },
    { label: 'Active Orders', value: activeOrders, icon: ShoppingBag },
    { label: 'Total Users', value: users.length, icon: Users },
    { label: 'Avg Order', value: orders.length ? `$${(totalSales / Math.max(orders.filter(o => o.status !== 'cancelled').length, 1)).toFixed(0)}` : '$0', icon: TrendingUp },
  ];

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-display text-3xl font-bold mb-8">Dashboard</h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"><s.icon className="w-5 h-5 text-primary" /></div>
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-card p-6">
            <h2 className="font-display text-lg font-semibold mb-4">This Week's Sales</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklySales}>
                <XAxis dataKey="day" stroke="hsl(30, 10%, 50%)" fontSize={12} />
                <YAxis stroke="hsl(30, 10%, 50%)" fontSize={12} />
                <Tooltip contentStyle={{ background: 'hsl(20, 8%, 12%)', border: '1px solid hsl(20, 8%, 20%)', borderRadius: '8px', color: 'hsl(38, 25%, 90%)' }} />
                <Bar dataKey="sales" fill="hsl(36, 85%, 52%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-6">
            <h2 className="font-display text-lg font-semibold mb-4">Order Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                  {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: 'hsl(20, 8%, 12%)', border: '1px solid hsl(20, 8%, 20%)', borderRadius: '8px', color: 'hsl(38, 25%, 90%)' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-3 mt-4">
              {statusData.map((s, i) => (
                <div key={s.name} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                  <span className="text-muted-foreground capitalize">{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default Dashboard;
