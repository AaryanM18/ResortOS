import { useState } from 'react'
import { BedDouble, Users, CalendarCheck, Plus, Search, X } from 'lucide-react'

const initialGuests = [
  { id: 1, name: 'Arjun Mehta',   villa: 'Cottage Room', checkIn: '2026-05-30', checkOut: '2026-06-03', adults: 2, children: 1, pets: false, status: 'Checked In',  amount: 24000, meals: 'Both' },
  { id: 2, name: 'Sneha Kulkarni',villa: 'Lake View Room', checkIn: '2026-05-28', checkOut: '2026-06-01', adults: 2, children: 0, pets: false, status: 'Checking Out', amount: 18000, meals: 'Breakfast' },
  { id: 3, name: 'Rohit Desai',   villa: 'Fort View Room',  checkIn: '2026-06-01', checkOut: '2026-06-05', adults: 3, children: 2, pets: true,  status: 'Arriving',    amount: 32000, meals: 'Both' },
  { id: 4, name: 'Priya Singh',   villa: 'Cottage Room',  checkIn: '2026-06-03', checkOut: '2026-06-06', adults: 2, children: 0, pets: false, status: 'Upcoming',    amount: 15000, meals: 'None' },
]

const statusStyles = {
  'Checked In':   'bg-green-100 text-green-700',
  'Checking Out': 'bg-yellow-100 text-yellow-700',
  'Arriving':     'bg-blue-100 text-blue-700',
  'Upcoming':     'bg-gray-100 text-gray-500',
}

export default function Guests() {
  const [guests, setGuests] = useState(initialGuests)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [newGuest, setNewGuest] = useState({
    name: '', villa: '', checkIn: '', checkOut: '',
    adults: 1, children: 0, pets: false, amount: '', meals: 'None'
  })

  const filtered = guests.filter(g =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.villa.toLowerCase().includes(search.toLowerCase())
  )

  const checkedIn    = guests.filter(g => g.status === 'Checked In').length
  const arriving     = guests.filter(g => g.status === 'Arriving').length
  const checkingOut  = guests.filter(g => g.status === 'Checking Out').length
  const totalRevenue = guests.reduce((a, g) => a + g.amount, 0)

  function addGuest() {
    if (!newGuest.name || !newGuest.villa || !newGuest.checkIn) return
    setGuests(prev => [...prev, {
      id: Date.now(),
      ...newGuest,
      adults: Number(newGuest.adults),
      children: Number(newGuest.children),
      amount: Number(newGuest.amount) || 0,
      status: 'Upcoming'
    }])
    setNewGuest({ name: '', villa: '', checkIn: '', checkOut: '', adults: 1, children: 0, pets: false, amount: '', meals: 'None' })
    setShowModal(false)
  }

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-gray-800">Guest Management</h1>
          <p className="text-xs text-gray-400 mt-0.5">Bookings, check-ins, check-outs and feedback</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-gray-900 text-white text-sm px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Plus size={14} /> New Booking
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Currently Checked In', value: checkedIn,                            color: 'text-green-600' },
          { label: 'Arriving Today',        value: arriving,                             color: 'text-blue-600' },
          { label: 'Checking Out Today',    value: checkingOut,                          color: 'text-yellow-600' },
          { label: 'Total Revenue',         value: `₹${(totalRevenue/1000).toFixed(0)}k`,color: 'text-purple-600' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-100 p-4">
            <div className="text-xs text-gray-400 mb-1">{label}</div>
            <div className={`text-2xl font-semibold ${color}`}>{value}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 w-72">
        <Search size={13} className="text-gray-400" />
        <input
          className="bg-transparent text-sm outline-none flex-1 placeholder:text-gray-400"
          placeholder="Search guest or villa..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Guest</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Villa</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Check In</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Check Out</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Guests</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Meals</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Amount</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(g => (
              <tr key={g.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
                      {g.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="font-medium text-gray-700">{g.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-gray-500">{g.villa}</td>
                <td className="px-5 py-3.5 text-gray-500">{g.checkIn}</td>
                <td className="px-5 py-3.5 text-gray-500">{g.checkOut}</td>
                <td className="px-5 py-3.5 text-gray-500">
                  <div className="flex items-center gap-1">
                    <Users size={12} className="text-gray-400" />
                    {g.adults} adults{g.children > 0 ? `, ${g.children} child` : ''}
                    {g.pets ? ' 🐾' : ''}
                  </div>
                </td>
                <td className="px-5 py-3.5 text-gray-500">{g.meals}</td>
                <td className="px-5 py-3.5 text-gray-700 font-medium">₹{g.amount.toLocaleString()}</td>
                <td className="px-5 py-3.5">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[g.status]}`}>
                    {g.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Booking Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[480px] shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-800">New Booking</h2>
              <button onClick={() => setShowModal(false)}><X size={16} className="text-gray-400" /></button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { key: 'name',     label: 'Guest Name',    type: 'text',   placeholder: 'e.g. Raj Sharma',   col: 2 },
                { key: 'villa',    label: 'Villa',         type: 'text',   placeholder: 'e.g. Villa Aranya',  col: 2 },
                { key: 'checkIn',  label: 'Check In',      type: 'date',   placeholder: '',                   col: 1 },
                { key: 'checkOut', label: 'Check Out',     type: 'date',   placeholder: '',                   col: 1 },
                { key: 'adults',   label: 'Adults',        type: 'number', placeholder: '1',                  col: 1 },
                { key: 'children', label: 'Children',      type: 'number', placeholder: '0',                  col: 1 },
                { key: 'amount',   label: 'Total Amount ₹',type: 'number', placeholder: 'e.g. 20000',         col: 2 },
              ].map(({ key, label, type, placeholder, col }) => (
                <div key={key} className={col === 2 ? 'col-span-2' : ''}>
                  <label className="text-xs text-gray-500 mb-1 block">{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={newGuest[key]}
                    onChange={e => setNewGuest(prev => ({ ...prev, [key]: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-400"
                  />
                </div>
              ))}
              <div className="col-span-2">
                <label className="text-xs text-gray-500 mb-1 block">Meals</label>
                <select
                  value={newGuest.meals}
                  onChange={e => setNewGuest(prev => ({ ...prev, meals: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-400"
                >
                  {['None', 'Breakfast', 'Both'].map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div className="col-span-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="pets"
                  checked={newGuest.pets}
                  onChange={e => setNewGuest(prev => ({ ...prev, pets: e.target.checked }))}
                  className="rounded"
                />
                <label htmlFor="pets" className="text-sm text-gray-600">Pet friendly room needed 🐾</label>
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 border border-gray-200 text-gray-600 text-sm py-2 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={addGuest}
                className="flex-1 bg-gray-900 text-white text-sm py-2 rounded-lg hover:bg-gray-700"
              >
                Add Booking
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
