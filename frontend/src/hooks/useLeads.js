import { useState, useCallback } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

export const useLeads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });

  const fetchLeads = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await api.get('/leads', { params });
      setLeads(data.data);
      setPagination(data.pagination);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, []);

  const createLead = useCallback(async (leadData) => {
    try {
      const { data } = await api.post('/leads', leadData);
      toast.success('Lead created successfully!');
      return { success: true, data: data.data };
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Failed to create lead';
      toast.error(msg);
      return { success: false };
    }
  }, []);

  const updateLead = useCallback(async (id, leadData) => {
    try {
      const { data } = await api.put(`/leads/${id}`, leadData);
      toast.success('Lead updated successfully!');
      return { success: true, data: data.data };
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Failed to update lead';
      toast.error(msg);
      return { success: false };
    }
  }, []);

  const deleteLead = useCallback(async (id) => {
    try {
      await api.delete(`/leads/${id}`);
      toast.success('Lead deleted.');
      return { success: true };
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete lead');
      return { success: false };
    }
  }, []);

  return { leads, loading, pagination, fetchLeads, createLead, updateLead, deleteLead };
};
