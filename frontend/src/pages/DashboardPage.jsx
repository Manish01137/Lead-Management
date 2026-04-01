import { useState, useEffect, useCallback } from 'react';
import {
  Plus, Search, LogOut, Users, TrendingUp,
  UserCheck, Edit2, Trash2, Filter, RefreshCw,
  ChevronUp, ChevronDown,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLeads } from '../hooks/useLeads';
import LeadModal from '../components/LeadModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import StatusBadge from '../components/StatusBadge';
import Spinner from '../components/Spinner';

const STATUSES = ['All', 'New', 'Contacted', 'Closed'];

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="glass-light rounded-xl p-5 flex items-center gap-4 animate-slide-up">
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <p className="text-2xl font-display font-bold text-slate-100">{value}</p>
      <p className="text-xs text-slate-500 font-medium">{label}</p>
    </div>
  </div>
);

const EmptyState = ({ hasSearch }) => (
  <tr>
    <td colSpan={5}>
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-4">
          <Users className="w-8 h-8 text-slate-600" />
        </div>
        <p className="font-display font-bold text-slate-400 text-lg">
          {hasSearch ? 'No matching leads' : 'No leads yet'}
        </p>
        <p className="text-slate-600 text-sm mt-1">
          {hasSearch ? 'Try a different search or filter' : 'Click "Add Lead" to get started'}
        </p>
      </div>
    </td>
  </tr>
);

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const { leads, loading, pagination, fetchLeads, createLead, updateLead, deleteLead } = useLeads();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState('createdAt');
  const [sortDir, setSortDir] = useState('desc');
  const [modal, setModal] = useState(null); // null | 'add' | 'edit' | 'delete'
  const [selectedLead, setSelectedLead] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadLeads = useCallback(async () => {
    const params = {};
    if (statusFilter !== 'All') params.status = statusFilter;
    if (search.trim()) params.search = search.trim();
    await fetchLeads(params);
  }, [fetchLeads, statusFilter, search]);

  useEffect(() => {
    const t = setTimeout(loadLeads, 300);
    return () => clearTimeout(t);
  }, [loadLeads]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadLeads();
    setRefreshing(false);
  };

  const openAdd = () => { setSelectedLead(null); setModal('add'); };
  const openEdit = (lead) => { setSelectedLead(lead); setModal('edit'); };
  const openDelete = (lead) => { setSelectedLead(lead); setModal('delete'); };
  const closeModal = () => { setModal(null); setSelectedLead(null); };

  const handleSave = async (formData) => {
    let result;
    if (modal === 'edit') {
      result = await updateLead(selectedLead._id, formData);
    } else {
      result = await createLead(formData);
    }
    if (result.success) loadLeads();
    return result;
  };

  const handleDelete = async () => {
    const result = await deleteLead(selectedLead._id);
    if (result.success) { loadLeads(); closeModal(); }
  };

  const toggleSort = (field) => {
    if (sortField === field) setSortDir((d) => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const sortedLeads = [...leads].sort((a, b) => {
    let va = a[sortField] || '', vb = b[sortField] || '';
    if (sortField === 'createdAt') { va = new Date(va); vb = new Date(vb); }
    if (va < vb) return sortDir === 'asc' ? -1 : 1;
    if (va > vb) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const counts = {
    total: pagination.total,
    new: leads.filter((l) => l.status === 'New').length,
    contacted: leads.filter((l) => l.status === 'Contacted').length,
    closed: leads.filter((l) => l.status === 'Closed').length,
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <ChevronUp className="w-3 h-3 text-slate-600" />;
    return sortDir === 'asc'
      ? <ChevronUp className="w-3 h-3 text-brand-400" />
      : <ChevronDown className="w-3 h-3 text-brand-400" />;
  };

  const ThSortable = ({ field, children }) => (
    <th
      onClick={() => toggleSort(field)}
      className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300 transition-colors select-none"
    >
      <span className="inline-flex items-center gap-1">{children} <SortIcon field={field} /></span>
    </th>
  );

  return (
    <div className="min-h-screen">
      {/* Top nav */}
      <header className="glass border-b border-slate-700/50 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center shadow-md shadow-brand-500/30">
              <span className="font-display font-bold text-slate-950">L</span>
            </div>
            <span className="font-display text-xl text-slate-100 tracking-wide">LeadFlow</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-800/60 rounded-lg border border-slate-700/50">
              <div className="w-2 h-2 bg-brand-400 rounded-full" />
              <span className="text-xs text-slate-400 font-mono">{user?.email}</span>
            </div>
            <button onClick={logout} className="btn-secondary px-3 py-2 text-xs gap-1.5">
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Page title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-slide-up">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-100">Lead Management</h1>
            <p className="text-slate-500 text-sm mt-1">Track, manage, and convert your leads</p>
          </div>
          <button onClick={openAdd} className="btn-primary self-start sm:self-auto">
            <Plus className="w-4 h-4" /> Add Lead
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard icon={Users} label="Total Leads" value={counts.total} color="bg-slate-700 text-slate-300" />
          <StatCard icon={TrendingUp} label="New" value={counts.new} color="bg-sky-500/10 text-sky-400" />
          <StatCard icon={UserCheck} label="Contacted" value={counts.contacted} color="bg-amber-500/10 text-amber-400" />
          <StatCard icon={UserCheck} label="Closed" value={counts.closed} color="bg-brand-500/10 text-brand-400" />
        </div>

        {/* Filters */}
        <div className="glass-light rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, or phone…"
              className="input-field pl-10 py-2.5"
            />
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500 flex-shrink-0" />
            <div className="flex gap-1 flex-wrap">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                    statusFilter === s
                      ? 'bg-brand-500 text-slate-950'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Refresh */}
          <button onClick={handleRefresh} disabled={refreshing} className="btn-secondary py-2.5 px-3 self-stretch sm:self-auto justify-center">
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Table */}
        <div className="glass rounded-2xl overflow-hidden animate-fade-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-slate-700/50">
                <tr className="bg-slate-800/30">
                  <ThSortable field="name">Name</ThSortable>
                  <ThSortable field="email">Email</ThSortable>
                  <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Phone</th>
                  <ThSortable field="status">Status</ThSortable>
                  <ThSortable field="createdAt">Created</ThSortable>
                  <th className="px-4 py-3.5 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {loading ? (
                  <tr>
                    <td colSpan={6}>
                      <div className="flex items-center justify-center py-16 gap-3 text-slate-500">
                        <Spinner size="md" /> <span className="text-sm">Loading leads…</span>
                      </div>
                    </td>
                  </tr>
                ) : sortedLeads.length === 0 ? (
                  <EmptyState hasSearch={!!(search || statusFilter !== 'All')} />
                ) : (
                  sortedLeads.map((lead, i) => (
                    <tr
                      key={lead._id}
                      className="table-row-hover animate-fade-in"
                      style={{ animationDelay: `${i * 30}ms` }}
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 flex-shrink-0">
                            {lead.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-slate-200 text-sm">{lead.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-400 font-mono">{lead.email}</td>
                      <td className="px-4 py-4 text-sm text-slate-400 font-mono">{lead.phone}</td>
                      <td className="px-4 py-4"><StatusBadge status={lead.status} /></td>
                      <td className="px-4 py-4 text-xs text-slate-500">
                        {new Date(lead.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2 justify-end">
                          <button
                            onClick={() => openEdit(lead)}
                            className="p-1.5 text-slate-500 hover:text-brand-400 hover:bg-brand-500/10 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => openDelete(lead)}
                            className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table footer */}
          {!loading && sortedLeads.length > 0 && (
            <div className="px-4 py-3 border-t border-slate-800/60 flex items-center justify-between">
              <p className="text-xs text-slate-600 font-mono">
                Showing {sortedLeads.length} of {pagination.total} leads
              </p>
              <div className="flex gap-1">
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                  <button key={p} className={`w-7 h-7 rounded-lg text-xs font-semibold transition-colors ${p === pagination.page ? 'bg-brand-500 text-slate-950' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      {(modal === 'add' || modal === 'edit') && (
        <LeadModal lead={modal === 'edit' ? selectedLead : null} onClose={closeModal} onSave={handleSave} />
      )}
      {modal === 'delete' && (
        <DeleteConfirmModal lead={selectedLead} onClose={closeModal} onConfirm={handleDelete} />
      )}
    </div>
  );
};

export default DashboardPage;
