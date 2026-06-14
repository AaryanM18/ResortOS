import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './layouts/Sidebar'
import Topbar from './layouts/Topbar'
import Dashboard from './pages/Dashboard'
import Staff from './pages/Staff'
import Guests from './pages/Guests'
import Assets from './pages/Assets'

const initialStaff = [
  { id: 1, name: 'Priya Rao',    role: 'Receptionist', phone: '9876543210', salary: 22000, status: 'Present',  leaves: 2, joinDate: '2023-01-15' },
  { id: 2, name: 'Ravi Kumar',   role: 'Cook',         phone: '9876543211', salary: 18000, status: 'Absent',   leaves: 1, joinDate: '2022-06-10' },
  { id: 3, name: 'Suresh Mane',  role: 'Caretaker',    phone: '9876543212', salary: 15000, status: 'Present',  leaves: 0, joinDate: '2023-03-20' },
  { id: 4, name: 'Anita Naik',   role: 'Cleaner',      phone: '9876543213', salary: 12000, status: 'On Leave', leaves: 3, joinDate: '2021-11-05' },
  { id: 5, name: 'Deepak Patil', role: 'Guard',        phone: '9876543214', salary: 14000, status: 'Present',  leaves: 0, joinDate: '2022-09-01' },
  { id: 6, name: 'Meena Sharma', role: 'Cleaner',      phone: '9876543215', salary: 12000, status: 'Present',  leaves: 1, joinDate: '2023-07-12' },
]

export default function App() {
  const [staff, setStaff] = useState(initialStaff)

  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-50 font-sans">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <Topbar />
          <main className="flex-1 overflow-y-auto p-6">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<Dashboard staff={staff} />} />
              <Route path="/staff" element={<Staff staff={staff} setStaff={setStaff} />} />
              <Route path="/guests" element={<Guests />} />
              <Route path="/assets" element={<Assets />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}
