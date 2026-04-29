import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  ClipboardList,
  CalendarDays,
  Settings,
  LogOut,
  Hospital
} from 'lucide-react'

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Patients', path: '/patients', icon: Users },
  { name: 'Médecins', path: '/doctors', icon: Stethoscope },
  { name: 'Consultations', path: '/consultations', icon: ClipboardList },
  { name: 'Planification', path: '/planification', icon: CalendarDays },
]

export const Sidebar = () => {
  const location = useLocation()

  return (
    <aside className="sidebar">
      {/* Logo Area */}
      <div className="flex items-center gap-3 px-6 h-16 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white shadow-lg">
          <Hospital size={24} />
        </div>
        <span className="text-xl font-bold text-white tracking-wide">ERP Santé</span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto w-full">
        <div className="px-3 mb-2 text-xs font-semibold text-sidebar-text/50 uppercase tracking-wider">
          Menu Principal
        </div>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path || 
                             (item.path !== '/' && location.pathname.startsWith(item.path))
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={20} className={isActive ? 'text-white' : 'text-sidebar-text'} />
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom Area (Settings / Logout) */}
      <div className="mt-auto mb-6 px-2 w-full">
        <ul className="space-y-1">
          <li>
            <Link to="/settings" className="sidebar-link">
              <Settings size={20} />
              Paramètres
            </Link>
          </li>
          <li>
            <button className="sidebar-link w-full text-left text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors">
              <LogOut size={20} />
              Déconnexion
            </button>
          </li>
        </ul>
      </div>
    </aside>
  )
}
