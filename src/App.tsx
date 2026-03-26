import React, { useState, useMemo } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation, 
  Navigate 
} from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar as CalendarIcon, 
  DollarSign, 
  FileText, 
  LogOut, 
  TrendingUp,
  TrendingDown,
  Clock,
  Plus,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths, isToday, parseISO } from 'date-fns';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- TYPES MOCK ---
type UserProfile = {
  uid: string;
  email: string;
  displayName: string;
  role: string;
};

type Transaction = {
  id: string;
  description: string;
  amount: number;
  date: string;
  type: 'inflow' | 'outflow';
  status: 'paid' | 'pending';
};

type Appointment = {
  id: string;
  title: string;
  date: string;
  status: string;
  sellerId: string;
};

type Budget = {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: string;
  items: any[];
};

// --- COMPONENTS ---

const Sidebar = ({ user, activeTab }: { user: UserProfile, activeTab: string }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { id: 'agenda', label: 'Agenda', icon: CalendarIcon, path: '/agenda' },
    { id: 'financeiro', label: 'Financeiro', icon: DollarSign, path: '/financeiro' },
    { id: 'orcamentos', label: 'Orçamentos', icon: FileText, path: '/orcamentos' },
  ];

  return (
    <div className="w-64 bg-[#141414] text-[#E4E3E0] h-screen flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-serif italic">GestãoERP</h1>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-4 py-3 text-sm",
              activeTab === item.id 
                ? "bg-white text-black" 
                : "hover:bg-white/10"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs">{user.displayName}</span>
          <button onClick={() => alert('Logout desativado')}>
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

const Dashboard = ({ transactions }: { transactions: Transaction[] }) => {
  const stats = useMemo(() => {
    const inflow = transactions.filter(t => t.type === 'inflow').reduce((a, t) => a + t.amount, 0);
    const outflow = transactions.filter(t => t.type === 'outflow').reduce((a, t) => a + t.amount, 0);
    return {
      balance: inflow - outflow,
      inflow,
      outflow
    };
  }, [transactions]);

  return (
    <div>
      <h2 className="text-2xl mb-6">Dashboard</h2>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div>Saldo: R$ {stats.balance}</div>
        <div>Entradas: R$ {stats.inflow}</div>
        <div>Saídas: R$ {stats.outflow}</div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={[
          { name: 'Jan', receita: 4000, despesa: 2400 },
          { name: 'Fev', receita: 3000, despesa: 1398 },
        ]}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="receita" fill="#000" />
          <Bar dataKey="despesa" fill="#ccc" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

const Agenda = ({ appointments }: { appointments: Appointment[] }) => {
  const [date, setDate] = useState(new Date());

  const days = eachDayOfInterval({
    start: startOfMonth(date),
    end: endOfMonth(date)
  });

  return (
    <div>
      <h2 className="text-2xl mb-6">Agenda</h2>

      <div className="grid grid-cols-7 gap-2">
        {days.map((d, i) => (
          <div key={i} className="border p-2 text-xs">
            {format(d, 'd')}
          </div>
        ))}
      </div>
    </div>
  );
};

const Financeiro = ({ transactions }: { transactions: Transaction[] }) => (
  <div>
    <h2 className="text-2xl mb-6">Financeiro</h2>
    {transactions.map(t => (
      <div key={t.id}>
        {t.description} - R$ {t.amount}
      </div>
    ))}
  </div>
);

const Orcamentos = ({ budgets }: { budgets: Budget[] }) => (
  <div>
    <h2 className="text-2xl mb-6">Orçamentos</h2>
    {budgets.map(b => (
      <div key={b.id}>
        {b.customerName} - R$ {b.total}
      </div>
    ))}
  </div>
);

// --- APP ---

export default function App() {
  const user: UserProfile = {
    uid: '1',
    email: 'teste@email.com',
    displayName: 'User',
    role: 'admin'
  };

  const [transactions] = useState<Transaction[]>([
    { id: '1', description: 'Venda', amount: 5000, date: new Date().toISOString(), type: 'inflow', status: 'paid' },
    { id: '2', description: 'Aluguel', amount: 2000, date: new Date().toISOString(), type: 'outflow', status: 'paid' },
  ]);

  const [appointments] = useState<Appointment[]>([
    { id: '1', title: 'Reunião', date: new Date().toISOString(), status: 'scheduled', sellerId: '1' }
  ]);

  const [budgets] = useState<Budget[]>([
    { id: '1', customerName: 'Empresa X', date: new Date().toISOString(), total: 10000, status: 'pending', items: [] }
  ]);

  return (
    <Router>
      <div className="flex">
        <SidebarWrapper user={user} />
        <main className="flex-1 p-6">
          <AnimatePresence>
            <Routes>
              <Route path="/" element={<Dashboard transactions={transactions} />} />
              <Route path="/agenda" element={<Agenda appointments={appointments} />} />
              <Route path="/financeiro" element={<Financeiro transactions={transactions} />} />
              <Route path="/orcamentos" element={<Orcamentos budgets={budgets} />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </Router>
  );
}

const SidebarWrapper = ({ user }: { user: UserProfile }) => {
  const location = useLocation();
  const activeTab = location.pathname === '/' ? 'dashboard' : location.pathname.slice(1);
  return <Sidebar user={user} activeTab={activeTab} />;
};