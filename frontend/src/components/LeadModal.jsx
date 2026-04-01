import { useState, useEffect, useRef } from 'react';
import { X, User, Mail, Phone, Tag } from 'lucide-react';
import Spinner from './Spinner';

const STATUSES = ['New', 'Contacted', 'Closed'];

const validate = (form) => {
  const errs = {};
  if (!form.name.trim()) errs.name = 'Name is required';
  if (!form.email.trim()) errs.email = 'Email is required';
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
  if (!form.phone.trim()) errs.phone = 'Phone is required';
  else if (!/^[+]?[\d\s\-().]{7,20}$/.test(form.phone)) errs.phone = 'Enter a valid phone number';
  return errs;
};

const LeadModal = ({ lead, onClose, onSave }) => {
  const isEdit = Boolean(lead);
  const firstInputRef = useRef(null);

  const [name, setName] = useState(isEdit ? lead.name : '');
  const [email, setEmail] = useState(isEdit ? lead.email : '');
  const [phone, setPhone] = useState(isEdit ? lead.phone : '');
  const [status, setStatus] = useState(isEdit ? lead.status : 'New');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => firstInputRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const clearError = (field) => setErrors((e) => ({ ...e, [field]: '' }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = { name, email, phone, status };
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    const result = await onSave(form);
    setSaving(false);
    if (result?.success) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm animate-fade-in" />

      <div className="relative w-full max-w-md glass rounded-2xl shadow-2xl shadow-black/50 animate-scale-in">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-700/50">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-100">
              {isEdit ? 'Edit Lead' : 'Add New Lead'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {isEdit ? 'Update the lead information below' : 'Fill in the details to add a new lead'}
            </p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-slate-300 hover:bg-slate-700/50 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              <input
                ref={firstInputRef}
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); clearError('name'); }}
                placeholder="Jane Doe"
                autoComplete="off"
                className={`input-field pl-10 ${errors.name ? 'border-red-500' : ''}`}
              />
            </div>
            {errors.name && <p className="mt-1.5 text-xs text-red-400">⚠ {errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); clearError('email'); }}
                placeholder="jane@example.com"
                autoComplete="off"
                className={`input-field pl-10 ${errors.email ? 'border-red-500' : ''}`}
              />
            </div>
            {errors.email && <p className="mt-1.5 text-xs text-red-400">⚠ {errors.email}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              <input
                type="text"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); clearError('phone'); }}
                placeholder="+91 98765 43210"
                autoComplete="off"
                className={`input-field pl-10 ${errors.phone ? 'border-red-500' : ''}`}
              />
            </div>
            {errors.phone && <p className="mt-1.5 text-xs text-red-400">⚠ {errors.phone}</p>}
          </div>

          {/* Status */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Status</label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="input-field pl-10 appearance-none cursor-pointer"
              >
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center disabled:opacity-60 disabled:cursor-not-allowed">
              {saving ? <><Spinner size="sm" /> Saving…</> : isEdit ? 'Update Lead' : 'Add Lead'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default LeadModal;