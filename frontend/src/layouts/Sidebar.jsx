import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Users, BedDouble,
  Wrench, CalendarHeart, BarChart2
} from 'lucide-react'

const links = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Overview' },
  { to: '/staff',     icon: Users,           label: 'Staff' },
  { to: '/guests',    icon: BedDouble,        label: 'Guests' },
  { to: '/assets',    icon: Wrench,           label: 'Assets' },
  { to: '/events',    icon: CalendarHeart,    label: 'Events' },
  { to: '/reports',   icon: BarChart2,        label: 'Reports' },
]

export default function Sidebar() {
  return (
    <aside className="w-56 bg-white border-r border-gray-100 flex flex-col py-6 px-3 shrink-0">
      <div className="px-3 mb-8">
        <div className="text-base font-semibold text-gray-800">🏔 ResortOS</div>
        <div className="text-xs text-gray-400 mt-0.5">Dosti Lakewood Hill Station</div>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors
              ${isActive
                ? 'bg-gray-900 text-white font-medium'
                : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'}`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto px-3">
        <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
          <div className="w-7 h-7 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-medium">RK</div>
          <div>
            <div className="text-xs font-medium text-gray-700">Resort Owner</div>
            <div className="text-xs text-gray-400">Admin</div>
          </div>
        </div>
      </div>
    </aside>
  )
}