import React, { useState } from 'react';
import { X, CheckCircle2, ClipboardList, Send, AlertTriangle, Shield, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function WorkOrderModal({ isOpen, onClose, metrics, faultDetails }) {
  const [technician, setTechnician] = useState('');
  const [notes, setNotes] = useState('Immediate robotic cleaning & PV module surface inspection requested based on P2 Diagnostics soiling notification.');
  const [address, setAddress] = useState('');
  const [isDispatched, setIsDispatched] = useState(false);
  const { raiseComplaint, isAdmin, techniciansList } = useAuth();

  if (!isOpen) return null;

  const workOrderId = `WO-SURYA-${Math.floor(100000 + Math.random() * 900000)}`;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (raiseComplaint) {
      raiseComplaint({
        user: `${metrics?.site_id || 'SURYA-P2-IND-001'} (Zone 4)`,
        address: address || 'Address not provided',
        faultType: faultDetails?.fault_type || metrics?.fault_type || 'Soiling Accumulation',
        assignedTo: isAdmin ? technician : 'Unassigned (Pending Admin Dispatch)',
        priority: 'CRITICAL',
        description: notes || 'Admin Dispatched Work Order'
      });
    }

    setIsDispatched(true);
    setTimeout(() => {
      setIsDispatched(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative overflow-hidden">
        
        {/* Top Header */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-amber-400">
              <ClipboardList className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">Generate Work Order</h3>
              <p className="text-xs text-slate-400 font-mono">Ticket: {workOrderId}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isDispatched ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>
            <h4 className="text-xl font-bold text-white">Work Order Dispatched!</h4>
            <p className="text-sm text-slate-400 max-w-xs mx-auto">
              Work Order <strong className="text-slate-200">{workOrderId}</strong> dispatched to {technician}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            
            {/* Fault Summary */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Detected Fault Type:</span>
                <strong className="text-amber-400 font-bold">{faultDetails?.fault_type || metrics?.fault_type || "Soiling Accumulation"}</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Target Site & Array:</span>
                <strong className="text-slate-200 font-bold">{metrics?.site_id || "SURYA-P2-IND-001"} (Zone 4)</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Current Power Loss:</span>
                <strong className="text-rose-400 font-bold">{metrics?.power_loss_w || 130} W</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Soiling Index:</span>
                <strong className="text-amber-400 font-bold">{metrics?.soiling_index_percent || 14.2}%</strong>
              </div>
            </div>

            {/* Field Engineer Assignment */}
            {isAdmin && (
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1.5">Assign Maintenance Technician</label>
                <select
                  value={technician}
                  onChange={(e) => setTechnician(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500/50"
                >
                  <option value="" disabled>Select a Technician</option>
                  {techniciansList?.map(t => (
                    <option key={t.id} value={t.name}>{t.name} ({t.role})</option>
                  ))}
                </select>
              </div>
            )}

            {/* Customer Address */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1.5">Customer Address</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter site location or customer address..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500/50"
              />
            </div>

            {/* Dispatch Instructions */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1.5">Dispatch Instructions</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-amber-500/50"
              />
            </div>

            {/* Submit Action */}
            <div className="pt-2 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center space-x-2 shadow-lg shadow-amber-500/20 transition"
              >
                <Send className="w-4 h-4 stroke-[2.5]" />
                <span>Dispatch Ticket</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
