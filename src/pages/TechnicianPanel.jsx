import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Wrench, User, ShieldAlert, CheckCircle2, Clock, Mail, Phone, MapPin, Filter, Plus, Shield, Check } from 'lucide-react';

export default function TechnicianPanel() {
  const { currentUser, techniciansList, addTechnician, complaintsList, raiseComplaint, updateTicketStatus } = useAuth();

  const isAdmin = currentUser?.email === 'admin@surya-p2.io' || currentUser?.role?.includes('Admin') || currentUser?.role?.includes('Manager');

  // Modal State for Admin Add Technician
  const [isAddTechOpen, setIsAddTechOpen] = useState(false);
  const [techName, setTechName] = useState('');
  const [techEmail, setTechEmail] = useState('');
  const [techRole, setTechRole] = useState('Inverter Diagnostic Specialist');
  const [techPhone, setTechPhone] = useState('');
  const [techPassword, setTechPassword] = useState('tech123');
  const [addSuccess, setAddSuccess] = useState('');

  // Modal State for Raising Complaint
  const [isRaiseOpen, setIsRaiseOpen] = useState(false);
  const [complaintUser, setComplaintUser] = useState(currentUser?.displayName || 'Solar Customer');
  const [complaintAddress, setComplaintAddress] = useState('');
  const [faultType, setFaultType] = useState('Soiling & Dust Accumulation');
  const [assignedTo, setAssignedTo] = useState('Sunil Verma');
  const [priority, setPriority] = useState('HIGH');
  const [description, setDescription] = useState('');
  const [raiseSuccess, setRaiseSuccess] = useState('');

  // Mock User Information List for Technician & Admin View
  const [usersList] = useState([
    {
      id: 'USR-8901',
      name: 'Dr. Vikram Sarabhai',
      email: 'vikram.solar@space-tech.in',
      phone: '+91 98765 43210',
      location: 'Ahmedabad Solar Array Zone 4',
      capacityKw: 150,
      plantId: 'SURYA-P2-IND-001',
      status: 'Active Monitoring'
    },
    {
      id: 'USR-8902',
      name: 'Ramesh Patel',
      email: 'ramesh.p@surya-grid.org',
      phone: '+91 98234 56789',
      location: 'Vadodara Substation Array B',
      capacityKw: 85,
      plantId: 'SURYA-P2-IND-002',
      status: 'Attention Needed (Soiling)'
    },
    {
      id: 'USR-8903',
      name: 'Priya Sundaram',
      email: 'priya.s@clean-energy.co.in',
      phone: '+91 97112 34567',
      location: 'Surat Industrial Rooftop #12',
      capacityKw: 220,
      plantId: 'SURYA-P2-IND-003',
      status: 'Active Monitoring'
    }
  ]);

  const [filterTech, setFilterTech] = useState('ALL');
  const [noteInput, setNoteInput] = useState({});

  const handleStatusChange = (ticketId, newStatus) => {
    updateTicketStatus(ticketId, newStatus, noteInput[ticketId] || null);
  };

  const handleRaiseComplaintSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    raiseComplaint({
      user: complaintUser,
      address: complaintAddress,
      faultType: faultType,
      assignedTo: isAdmin ? assignedTo : 'Unassigned (Pending Admin Dispatch)',
      priority: priority,
      description: description
    });

    setRaiseSuccess('Service complaint ticket submitted successfully!');
    setComplaintAddress('');
    setDescription('');
    setTimeout(() => {
      setRaiseSuccess('');
      setIsRaiseOpen(false);
    }, 2000);
  };

  const handleAddTechnicianSubmit = (e) => {
    e.preventDefault();
    if (!techName || !techEmail) return;

    addTechnician({
      name: techName,
      email: techEmail,
      role: techRole,
      phone: techPhone,
      password: techPassword
    });

    setAddSuccess(`Technician ${techName} registered successfully!`);
    setTechName('');
    setTechEmail('');
    setTechPhone('');
    setTimeout(() => {
      setAddSuccess('');
      setIsAddTechOpen(false);
    }, 2000);
  };

  const filteredComplaints = (complaintsList || []).filter(c => {
    if (!isAdmin) {
      // Technicians only see their own assigned complaints
      const techName = (currentUser?.displayName || 'Unknown').toLowerCase();
      return c.assignedTo && c.assignedTo.toLowerCase().includes(techName);
    }
    if (filterTech === 'ALL') return true;
    return (c.assignedTo || '').toLowerCase().includes(filterTech.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 space-y-8 max-w-7xl mx-auto font-sans">

      {/* Panel Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6 gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <span className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Wrench className="w-7 h-7 stroke-[2.5]" />
            </span>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">Technician Operations & Complaint Portal</h1>
              <p className="text-slate-400 text-xs mt-0.5">
                Logged in as: <strong className="text-amber-400">{currentUser?.displayName || "Technician User"}</strong> ({currentUser?.role || "Technician"})
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsRaiseOpen(true)}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-xs rounded-2xl border border-amber-500/30 flex items-center space-x-1.5 transition"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Raise User Complaint</span>
          </button>

          {isAdmin && (
            <button
              onClick={() => setIsAddTechOpen(true)}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs rounded-2xl shadow-lg shadow-amber-500/20 flex items-center space-x-1.5 transition"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Technician (Admin Authority)</span>
            </button>
          )}

          <div className="bg-slate-900 px-4 py-2 rounded-2xl border border-slate-800 text-xs flex items-center space-x-2">
            <span className="text-slate-400">Status:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Active Field Duty
            </span>
          </div>
        </div>
      </div>

      {/* ADMIN ONLY: Registered Technicians List */}
      {isAdmin && (
        <div className="bg-slate-900/90 border border-amber-500/30 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-bold text-white tracking-tight">Registered Technicians (Admin Managed)</h2>
            </div>
            <span className="text-xs text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/20">
              {techniciansList?.length || 0} Technicians Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {techniciansList?.map((tech) => (
              <div key={tech.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white">{tech.name}</h3>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-md font-bold">Technician</span>
                </div>
                <p className="text-xs text-slate-400">{tech.role}</p>
                <p className="text-xs text-slate-500 font-mono pt-1">{tech.email}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 1: Registered User Info Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
          <User className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-bold text-white tracking-tight">Solar Customer & Site Information</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider bg-slate-950/60">
                <th className="p-3 rounded-l-xl">User ID</th>
                <th className="p-3">Customer Name</th>
                <th className="p-3">Contact Email & Phone</th>
                <th className="p-3">Plant ID & Capacity</th>
                <th className="p-3">Array Location</th>
                <th className="p-3 rounded-r-xl">System Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {usersList.map(u => (
                <tr key={u.id} className="hover:bg-slate-800/40 transition">
                  <td className="p-3 font-mono font-bold text-amber-400">{u.id}</td>
                  <td className="p-3 font-bold text-slate-200">{u.name}</td>
                  <td className="p-3 text-slate-300">
                    <div className="flex items-center space-x-1"><Mail className="w-3 h-3 text-slate-500" /> <span>{u.email}</span></div>
                    <div className="flex items-center space-x-1 text-slate-400 mt-0.5"><Phone className="w-3 h-3 text-slate-500" /> <span>{u.phone}</span></div>
                  </td>
                  <td className="p-3 text-slate-300">
                    <span className="font-mono text-slate-200">{u.plantId}</span>
                    <div className="text-[10px] text-amber-400 font-bold">{u.capacityKw} kW Array</div>
                  </td>
                  <td className="p-3 text-slate-300">
                    <div className="flex items-center space-x-1"><MapPin className="w-3 h-3 text-slate-500" /> <span>{u.location}</span></div>
                  </td>
                  <td className="p-3">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold ${u.status.includes('Attention') ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'}`}>
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 2: User Complaints & Assigned Tickets */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-4 gap-4">
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">Assigned User Complaints & Maintenance Tickets</h2>
          </div>

          <div className="flex items-center space-x-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-500 ml-1" />
            <span className="text-slate-400">Filter Assigned:</span>
            <select
              value={filterTech}
              onChange={(e) => setFilterTech(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg px-2 py-1 outline-none"
            >
              <option value="ALL">All Technicians</option>
              {techniciansList?.map(t => (
                <option key={t.id} value={t.name}>{t.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Complaints Grid */}
        <div className="grid grid-cols-1 gap-4">
          {filteredComplaints.map(item => {
            const isResolved = item.status === 'Resolved';
            const isInProgress = item.status === 'In Progress';

            return (
              <div key={item.id} className={`p-5 rounded-2xl border transition shadow-lg ${isResolved ? 'bg-slate-950/60 border-emerald-500/30' : isInProgress ? 'bg-slate-900 border-amber-500/40' : 'bg-slate-900 border-rose-500/40'}`}>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold text-amber-400">{item.id}</span>
                      <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-md uppercase ${item.priority === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'}`}>
                        {item.priority} Priority
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-white mt-1">{item.faultType}</h3>
                    <p className="text-xs text-slate-400">Customer: <strong className="text-slate-200">{item.user}</strong></p>
                    {item.address && <p className="text-xs text-slate-400">Address: <strong className="text-slate-200">{item.address}</strong></p>}
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-xl text-xs font-bold ${isResolved ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : isInProgress ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'}`}>
                      Status: {item.status}
                    </span>
                  </div>
                </div>

                <div className="mt-3 space-y-2 text-xs">
                  <p className="text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                    <strong className="text-slate-400 uppercase text-[10px] block mb-1">Issue Description:</strong>
                    {item.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between text-slate-400 pt-1">
                    <span>Assigned Technician: <strong className="text-amber-400">{item.assignedTo}</strong></span>
                    <span>Date Issued: {item.date}</span>
                  </div>

                  {item.notes && (
                    <p className="text-xs text-emerald-400 bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
                      <strong>Technician Notes:</strong> {item.notes}
                    </p>
                  )}

                  {/* Technician Action Buttons */}
                  <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <input
                      type="text"
                      placeholder="Add field inspection notes..."
                      value={noteInput[item.id] || ''}
                      onChange={(e) => setNoteInput({ ...noteInput, [item.id]: e.target.value })}
                      className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500/50 flex-1"
                    />

                    <div className="flex space-x-2">
                      {!isInProgress && !isResolved && (
                        <button
                          onClick={() => handleStatusChange(item.id, 'In Progress')}
                          className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold border border-amber-500/40 transition flex items-center space-x-1"
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>Mark In Progress</span>
                        </button>
                      )}

                      {!isResolved && (
                        <button
                          onClick={() => handleStatusChange(item.id, 'Resolved')}
                          className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition flex items-center space-x-1 shadow-lg shadow-emerald-500/20"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Resolve Ticket</span>
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* ADMIN ONLY MODAL: Add Technician */}
      {isAddTechOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">Add New Technician (Admin)</h3>
              <button onClick={() => setIsAddTechOpen(false)} className="text-slate-400 hover:text-white text-sm">✕</button>
            </div>

            {addSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs p-3 rounded-xl flex items-center space-x-2 font-bold">
                <Check className="w-4 h-4" />
                <span>{addSuccess}</span>
              </div>
            )}

            <form onSubmit={handleAddTechnicianSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">Technician Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Sharma"
                  value={techName}
                  onChange={(e) => setTechName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">Technician Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. vikram.t@surya-p2.io"
                  value={techEmail}
                  onChange={(e) => setTechEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">Role / Specialization</label>
                <select
                  value={techRole}
                  onChange={(e) => setTechRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 outline-none focus:border-amber-500"
                >
                  <option value="Inverter Diagnostic Specialist">Inverter Diagnostic Specialist</option>
                  <option value="Field Crew #4 (Robotic Cleaning)">Field Crew (Robotic Cleaning)</option>
                  <option value="Array Zone Supervisor">Array Zone Supervisor</option>
                  <option value="Solar Maintenance Specialist">Solar Maintenance Specialist</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">Default Password</label>
                <input
                  type="text"
                  required
                  value={techPassword}
                  onChange={(e) => setTechPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsAddTechOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold shadow-lg shadow-amber-500/20"
                >
                  Save Technician
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* USER COMPLAINT MODAL: Raise New Support Complaint */}
      {isRaiseOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">Raise Service Complaint Ticket</h3>
              <button onClick={() => setIsRaiseOpen(false)} className="text-slate-400 hover:text-white text-sm">✕</button>
            </div>

            {raiseSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs p-3 rounded-xl flex items-center space-x-2 font-bold">
                <Check className="w-4 h-4" />
                <span>{raiseSuccess}</span>
              </div>
            )}

            <form onSubmit={handleRaiseComplaintSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">Customer / Plant Name</label>
                <input
                  type="text"
                  required
                  value={complaintUser}
                  onChange={(e) => setComplaintUser(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">Customer Address</label>
                <input
                  type="text"
                  required
                  value={complaintAddress}
                  onChange={(e) => setComplaintAddress(e.target.value)}
                  placeholder="Enter address..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">Select Issue / Fault Type</label>
                <select
                  value={faultType}
                  onChange={(e) => setFaultType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 outline-none focus:border-amber-500"
                >
                  <option value="Soiling & Dust Accumulation">Soiling & Dust Accumulation</option>
                  <option value="Inverter Voltage Drop Alert">Inverter Voltage Drop Alert</option>
                  <option value="String Line Disconnect">String Line Disconnect</option>
                  <option value="Grid Export Tariff Discrepancy">Grid Export Tariff Discrepancy</option>
                </select>
              </div>

              {isAdmin && (
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">Assign To Technician</label>
                  <select
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 outline-none focus:border-amber-500"
                  >
                    {techniciansList?.map(t => (
                      <option key={t.id} value={t.name}>{t.name} ({t.role})</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">Priority Level</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 outline-none focus:border-amber-500"
                >
                  <option value="CRITICAL">CRITICAL</option>
                  <option value="HIGH">HIGH</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="LOW">LOW</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">Complaint Description</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe the issue observed in the solar array or inverter..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsRaiseOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold shadow-lg shadow-amber-500/20"
                >
                  Submit Complaint
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
