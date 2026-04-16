import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  LayoutDashboard, 
  Code2, 
  ClipboardList, 
  Users, 
  AlertTriangle, 
  FileText, 
  Settings,
  ShieldCheck,
  Zap,
  BookOpen,
  LogOut,
  Brain
} from 'lucide-react';
import { logout } from '../store/authSlice';

const candidateLinks = [
  { to: '/candidate', label: 'Overview', icon: LayoutDashboard },
  { to: '/candidate/assessment', label: 'Challenge Lab', icon: Zap },
  { to: '/candidate/history', label: 'Evaluation History', icon: BookOpen },
];

const recruiterLinks = [
  { to: '/recruiter', label: 'Intelligence', icon: Brain },
  { to: '/recruiter/sessions', label: 'Active Sessions', icon: ClipboardList },
  { to: '/recruiter/candidates', label: 'Talent Pool', icon: Users },
  { to: '/recruiter/alerts', label: 'Risk Monitor', icon: AlertTriangle },
  { to: '/recruiter/questions', label: 'Question Bank', icon: FileText },
];

export default function Sidebar() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const links = user?.role === 'recruiter' || user?.role === 'admin' ? recruiterLinks : candidateLinks;

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-[#080B14] border-r border-white/5 flex flex-col z-40 py-8 hidden md:flex">
      <div className="px-8 mb-12">
        <div className="flex items-center gap-3 mb-2">
           <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Code2 size={18} className="text-white" />
           </div>
           <span className="text-lg font-black tracking-tighter text-white uppercase">CodeAnalyser</span>
        </div>
        <div className="px-1 text-[9px] font-black uppercase tracking-[0.2em] text-gray-600">
           {user?.role} PRO EDITION
        </div>
      </div>

      <nav className="flex-1 space-y-1.5 px-4">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/recruiter' || to === '/candidate'}
            className={({ isActive }) => `
              flex items-center gap-3 px-5 py-3 rounded-2xl text-[13px] font-bold transition-all duration-200 group
              ${isActive 
                ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/5' 
                : 'text-gray-500 hover:text-white hover:bg-white/5 border border-transparent'}
            `}
          >
            <Icon size={18} className="group-hover:scale-110 transition-transform" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-4 mt-auto">
         <div className="p-4 rounded-3xl bg-white/[0.02] border border-white/5 mb-6">
            <div className="flex items-center gap-3 mb-4 px-1">
               <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center font-black text-xs">
                  {user?.name?.[0].toUpperCase()}
               </div>
               <div className="overflow-hidden">
                  <div className="text-xs font-black text-white truncate">{user?.name}</div>
                  <div className="text-[10px] font-bold text-emerald-500 uppercase flex items-center gap-1.5">
                     <ShieldCheck size={10} /> Verified Account
                  </div>
               </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 text-gray-500 hover:text-red-400 hover:bg-red-500/5 transition-all text-xs font-black uppercase tracking-widest border border-white/5"
            >
              <LogOut size={14} /> Kill Session
            </button>
         </div>
      </div>
    </aside>
  );
}
