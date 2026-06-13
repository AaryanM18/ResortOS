import { useState } from 'react'
import { UserCheck, UserX, Clock, Plus, Search } from 'lucide-react'

const initialStaff = [
  { id: 1, name: 'Priya Rao',    role: 'Receptionist', phone: '9876543210', salary: 22000, status: 'Present',  leaves: 2, joinDate: '2023-01-15' },
  { id: 2, name: 'Ravi Kumar',   role: 'Cook',         phone: '9876543211', salary: 18000, status: 'Absent',   leaves: 1, joinDate: '2022-06-10' },
  { id: 3, name: 'Suresh Mane',  role: 'Caretaker',    phone: '9876543212', salary: 15000, status: 'Present',  leaves: 0, joinDate: '2023-03-20' },
  { id: 4, name: 'Anita Naik',   role: 'Cleaner',      phone: '9876543213', salary: 12000, status: 'On Leave', leaves: 3, joinDate: '2021-11-05' },
  { id: 5, name: 'Deepak Patil', role: 'Guard',        phone: '9876543214', salary: 14000, status: 'Present',  leaves: 0, joinDate: '2022-09-01' },
  { id: 6, name: 'Meena Sharma', role: 'Cleaner',      phone: '9876543215', salary: 12000, status: 'Present',  leaves: 1, joinDate: '2023-07-12' },
]

const statusStyles = {
  'Present':  'bg-green-100 text-green-700',
  'Absent':   'bg-red-100 text-red-700',
  'On Leave': 'bg-yellow-100 text-yellow-700',
}

const statusIcons = {
  'Present':  UserCheck,
  'Absent':   UserX,
  'On Leave': Clock,
}

export default function Staff() {
  const [staff, setStaff] = useState(initialStaff)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [newStaff, setNewStaff] = useState({ name: '', role: '', phone: '', salary: '' })

  const filtered = staff.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.role.toLowerCase().includes(search.toLowerCase())
  )

  const present   = staff.filter(s => s.status === 'Present').length
  const absent    = staff.filter(s => s.status === 'Absent').length
  const onLeave   = staff.filter(s => s.status === 'On Leave').length
  const salaryTotal = staff.reduce((a, s) => a + s.salary, 0)

  function cycleStatus(id) {
    const cycle = ['Present', 'Absent', 'On Leave']
    setStaff(prev => prev.map(s =>
      s.id === id ? { ...s, status: cycle[(cycle.indexOf(s.status) + 1) % cycle.length] } : s
    ))
  }

  function addStaff() {
    if (!newStaff.name || !newStaff.role) return
    setStaff(prev => [...prev, {
      id: Date.now(),
      ...newStaff,
      salary: Number(newStaff.salary) || 0,
      status: 'Present',
      leaves: 0,
      joinDate: new Date().toISOString().split('T')[0]
    }])
    setNewStaff({ name: '', role: '', phone: '', salary: '' })
    setShowModal(false)
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-gray-800">Staff Management</h1>
          <p className="text-xs text-gray-400 mt-0.5">Manage attendance, roles and payroll</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-gray-900 text-white text-sm px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Plus size={14} /> Add Staff
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Staff',     value: staff.length,                         color: 'text-gray-800' },
          { label: 'Present Today',   value: present,                              color: 'text-green-600' },
          { label: 'Absent / Leave',  value: `${absent} / ${onLeave}`,             color: 'text-red-500' },
          { label: 'Monthly Payroll', value: `₹${(salaryTotal/1000).toFixed(0)}k`, color: 'text-purple-600' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-100 p-4">
            <div className="text-xs text-gray-400 mb-1">{label}</div>
            <div className={`text-2xl font-semibold ${color}`}>{value}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 w-72">
        <Search size={13} className="text-gray-400" />
        <input
          className="bg-transparent text-sm outline-none flex-1 placeholder:text-gray-400"
          placeholder="Search staff..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Name</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Role</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Phone</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Salary</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Leaves Used</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(s => {
              const Icon = statusIcons[s.status]
              return (
                <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
                        {s.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-medium text-gray-700">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500">{s.role}</td>
                  <td className="px-5 py-3.5 text-gray-500">{s.phone}</td>
                  <td className="px-5 py-3.5 text-gray-700 font-medium">₹{s.salary.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-gray-500">{s.leaves} days</td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => cycleStatus(s.id)}
                      className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full transition-all ${statusStyles[s.status]}`}
                    >
                      <Icon size={11} /> {s.status}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-96 shadow-xl">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Add New Staff</h2>
            <div className="space-y-3">
              {[
                { key: 'name',   label: 'Full Name',         type: 'text',   placeholder: 'e.g. Ramesh Patil' },
                { key: 'role',   label: 'Role',              type: 'text',   placeholder: 'e.g. Cook, Cleaner' },
                { key: 'phone',  label: 'Phone',             type: 'tel',    placeholder: '10 digit number' },
                { key: 'salary', label: 'Monthly Salary (₹)',type: 'number', placeholder: 'e.g. 15000' },
              ].map(({ key, label, type, placeholder }) => (
                <div key={key}>
                  <label className="text-xs text-gray-500 mb-1 block">{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={newStaff[key]}
                    onChange={e => setNewStaff(prev => ({ ...prev, [key]: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-400"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-5">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 border border-gray-200 text-gray-600 text-sm py-2 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={addStaff}
                className="flex-1 bg-gray-900 text-white text-sm py-2 rounded-lg hover:bg-gray-700"
              >
                Add Staff
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
