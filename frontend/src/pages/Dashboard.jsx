import { useState } from 'react'
import { BedDouble, Users, UserCheck, TrendingUp, AlertTriangle, CheckCircle, Clock } from 'lucide-react'

const villas = [
  { name: 'Lake View Room', guests: '2 adults · 1 child',  status: 'Occupied',    color: 'bg-green-100 text-green-700' },
  { name: 'Fort View Room', guests: 'Checkout today 11am', status: 'Checkout',    color: 'bg-yellow-100 text-yellow-700' },
  { name: 'Cottage Room',   guests: 'Check-in today 2pm',  status: 'Arriving',    color: 'bg-blue-100 text-blue-700' },
]

const alerts = [
  { text: 'Fort View Room AC not repaired — guest arriving in 6 hrs', time: 'Urgent · 8:14am', icon: AlertTriangle, color: 'text-red-500' },
  { text: 'Ravi (cook) marked absent. Backup not assigned',           time: '7:50am',           icon: AlertTriangle, color: 'text-yellow-500' },
  { text: 'Geyser in Lake View Room — service overdue 30 days',       time: 'Yesterday',         icon: Clock,         color: 'text-yellow-500' },
  { text: 'Mehta wedding confirmed — 14 Jun, 120 guests',             time: '9:02am',            icon: CheckCircle,   color: 'text-green-500' },
]

export default function Dashboard({ staff = [] }) {
  const [aiInput, setAiInput]       = useState('')
  const [aiResponse, setAiResponse] = useState('')
  const [aiLoading, setAiLoading]   = useState(false)

  const presentCount = staff.filter(s => s.status === 'Present').length
  const totalCount   = staff.length

  const stats = [
    { label: 'Rooms Occupied', value: '3/3',                           sub: '1 checking out today',             icon: BedDouble,  color: 'text-blue-600',   bg: 'bg-blue-50'   },
    { label: 'Guests On-site', value: '24',                            sub: '+6 arriving today',                icon: Users,      color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Staff Present',  value: `${presentCount}/${totalCount}`, sub: `${totalCount - presentCount} absent/on leave`, icon: UserCheck, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Revenue Today',  value: '₹1.4L',                         sub: '+12% vs last week',                icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50' },
  ]

  async function askAI() {
    if (!aiInput.trim() || aiLoading) return
    setAiLoading(true)
    setAiResponse('')

    const context = `
You are the AI assistant for Dosti Lakeview Malshej resort. Here is the current resort data:

ROOMS:
${villas.map(v => `- ${v.name}: ${v.status} (${v.guests})`).join('\n')}

STAFF (${totalCount} total, ${presentCount} present today):
${staff.map(s => `- ${s.name} (${s.role}): ${s.status}, Salary ₹${s.salary}`).join('\n')}

ALERTS:
${alerts.map(a => `- ${a.text}`).join('\n')}

Answer the owner's question helpfully and concisely in 2-3 sentences max.
    `

    try {
      const res = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'llama3.2',
          prompt: context + '\n\nOwner question: ' + aiInput,
          stream: false
        })
      })
      const data = await res.json()
      setAiResponse(data.response || 'Sorry, could not get a response.')
    } catch (err) {
      setAiResponse(`Error: ${err.message}`)
    }

    setAiLoading(false)
    setAiInput('')
  }

  return (
    <div className="space-y-6">

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-100 p-4 flex items-start gap-3">
            <div className={`${bg} ${color} p-2 rounded-lg`}>
              <Icon size={18} />
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-0.5">{label}</div>
              <div className="text-xl font-semibold text-gray-800">{value}</div>
              <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Room Status + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
            <BedDouble size={15} /> Room Status
          </div>
          <div className="space-y-3">
            {villas.map(({ name, guests, status, color }) => (
              <div key={name + status} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-700">{name}</div>
                  <div className="text-xs text-gray-400">{guests}</div>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${color}`}>{status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
            <AlertTriangle size={15} /> AI Alerts
          </div>
          <div className="space-y-3">
            {alerts.map(({ text, time, icon: Icon, color }) => (
              <div key={text} className="flex items-start gap-3">
                <Icon size={15} className={`${color} mt-0.5 shrink-0`} />
                <div>
                  <div className="text-sm text-gray-700 leading-snug">{text}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Staff Today + AI Chat */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
            <Users size={15} /> Staff Today
          </div>
          <div className="space-y-3">
            {staff.slice(0, 4).map(s => (
              <div key={s.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
                    {s.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700">{s.name}</div>
                    <div className="text-xs text-gray-400">{s.role}</div>
                  </div>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  s.status === 'Present'  ? 'bg-green-100 text-green-700'  :
                  s.status === 'Absent'   ? 'bg-red-100 text-red-700'      :
                                            'bg-yellow-100 text-yellow-700'
                }`}>{s.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5 flex flex-col">
          <div className="text-sm font-medium text-gray-700 mb-4">🤖 Ask AI</div>
          <div className="flex-1 bg-gray-50 rounded-lg p-3 text-sm text-gray-600 mb-3 min-h-24 max-h-48 overflow-y-auto whitespace-pre-wrap">
            {aiResponse || <span className="text-xs text-gray-400">Ask me anything — room availability, salary totals, guest count, repair status...</span>}
          </div>
          <div className="flex gap-2">
            <input
              className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-400"
              placeholder="Which rooms are free this weekend?"
              value={aiInput}
              onChange={e => setAiInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && askAI()}
              disabled={aiLoading}
            />
            <button
              onClick={askAI}
              disabled={aiLoading}
              className="bg-gray-900 text-white text-sm px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              {aiLoading ? '...' : 'Ask'}
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}