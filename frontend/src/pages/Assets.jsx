import { useState } from 'react'
import { Wrench, AlertTriangle, CheckCircle, Plus, Search, X } from 'lucide-react'

const initialAssets = [
  { id: 1,  name: 'AC Unit',       villa: 'Fort View Room', brand: 'Daikin',  status: 'Working',     lastService: '2026-03-10', nextService: '2026-09-10' },
  { id: 2,  name: 'AC Unit',       villa: 'Cottage Room',  brand: 'Voltas',  status: 'Under Repair', lastService: '2025-11-05', nextService: '2026-05-05' },
  { id: 3,  name: 'Geyser',        villa: 'Lake View Room', brand: 'Racold',  status: 'Overdue',      lastService: '2025-08-01', nextService: '2026-02-01' },
  { id: 4,  name: 'Geyser',        villa: 'Fort View Room',  brand: 'Havells', status: 'Working',      lastService: '2026-04-15', nextService: '2026-10-15' },
  { id: 5,  name: 'WiFi Router',   villa: 'Cottage Room',  brand: 'TP-Link', status: 'Working',      lastService: '2026-01-20', nextService: '2026-07-20' },
  { id: 6,  name: 'Refrigerator',  villa: 'Lake View Room', brand: 'LG',      status: 'Working',      lastService: '2026-02-28', nextService: '2026-08-28' },
  { id: 7,  name: 'TV',            villa: 'Fort View Room',  brand: 'Sony',    status: 'Working',      lastService: '2026-01-10', nextService: '2026-07-10' },
  { id: 8,  name: 'Water Pump',    villa: 'Common Area',  brand: 'Kirloskar',status: 'Working',     lastService: '2026-03-25', nextService: '2026-09-25' },
]

const statusStyles = {
  'Working':      'bg-green-100 text-green-700',
  'Under Repair': 'bg-red-100 text-red-700',
  'Overdue':      'bg-yellow-100 text-yellow-700',
}

const statusIcons = {
  'Working':      CheckCircle,
  'Under Repair': Wrench,
  'Overdue':      AlertTriangle,
}

export default function Assets() {
  const [assets, setAssets] = useState(initialAssets)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [newAsset, setNewAsset] = useState({ name: '', villa: '', brand: '', lastService: '', nextService: '' })

  const filtered = assets.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.villa.toLowerCase().includes(search.toLowerCase()) ||
    a.brand.toLowerCase().includes(search.toLowerCase())
  )

  const working     = assets.filter(a => a.status === 'Working').length
  const underRepair = assets.filter(a => a.status === 'Under Repair').length
  const overdue     = assets.filter(a => a.status === 'Overdue').length

  function cycleStatus(id) {
    const cycle = ['Working', 'Under Repair', 'Overdue']
    setAssets(prev => prev.map(a =>
      a.id === id ? { ...a, status: cycle[(cycle.indexOf(a.status) + 1) % cycle.length] } : a
    ))
  }

  function addAsset() {
    if (!newAsset.name || !newAsset.villa) return
    setAssets(prev => [...prev, { id: Date.now(), ...newAsset, status: 'Working' }])
    setNewAsset({ name: '', villa: '', brand: '', lastService: '', nextService: '' })
    setShowModal(false)
  }

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-gray-800">Asset Tracking</h1>
          <p className="text-xs text-gray-400 mt-0.5">Equipment, maintenance schedules and repairs</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-gray-900 text-white text-sm px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Plus size={14} /> Add Asset
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Assets',  value: assets.length, color: 'text-gray-800'   },
          { label: 'Working',       value: working,        color: 'text-green-600'  },
          { label: 'Needs Attention', value: underRepair + overdue, color: 'text-red-500' },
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
          placeholder="Search assets..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Asset</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Villa</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Brand</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Last Service</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Next Service</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => {
              const Icon = statusIcons[a.status]
              return (
                <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                        <Wrench size={13} className="text-gray-500" />
                      </div>
                      <span className="font-medium text-gray-700">{a.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500">{a.villa}</td>
                  <td className="px-5 py-3.5 text-gray-500">{a.brand}</td>
                  <td className="px-5 py-3.5 text-gray-500">{a.lastService}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs ${new Date(a.nextService) < new Date() ? 'text-red-500 font-medium' : 'text-gray-500'}`}>
                      {a.nextService}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => cycleStatus(a.id)}
                      className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full transition-all ${statusStyles[a.status]}`}
                    >
                      <Icon size={11} /> {a.status}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Add Asset Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-96 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-800">Add New Asset</h2>
              <button onClick={() => setShowModal(false)}><X size={16} className="text-gray-400" /></button>
            </div>
            <div className="space-y-3">
              {[
                { key: 'name',        label: 'Asset Name',   type: 'text', placeholder: 'e.g. AC Unit, Geyser' },
                { key: 'villa',       label: 'Villa / Area', type: 'text', placeholder: 'e.g. Villa Aranya' },
                { key: 'brand',       label: 'Brand',        type: 'text', placeholder: 'e.g. Daikin, LG' },
                { key: 'lastService', label: 'Last Serviced',type: 'date', placeholder: '' },
                { key: 'nextService', label: 'Next Service', type: 'date', placeholder: '' },
              ].map(({ key, label, type, placeholder }) => (
                <div key={key}>
                  <label className="text-xs text-gray-500 mb-1 block">{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={newAsset[key]}
                    onChange={e => setNewAsset(prev => ({ ...prev, [key]: e.target.value }))}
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
                onClick={addAsset}
                className="flex-1 bg-gray-900 text-white text-sm py-2 rounded-lg hover:bg-gray-700"
              >
                Add Asset
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}