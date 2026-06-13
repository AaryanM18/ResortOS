import { Bell, Search } from 'lucide-react'

export default function Topbar() {
  const now = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between shrink-0">
      <div>
        <div className="text-sm font-medium text-gray-800">Good morning 👋</div>
        <div className="text-xs text-gray-400">{now}</div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
          <Search size={13} className="text-gray-400" />
          <input className="bg-transparent text-sm outline-none w-40 placeholder:text-gray-400" placeholder="Search anything..." />
        </div>
        <div className="relative cursor-pointer">
          <Bell size={18} className="text-gray-500" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </div>
      </div>
    </header>
  )
}