import { api } from './api';
import { SERVICES, TIME_SLOTS } from '@/data';

export const appointmentsService = {
  getServices: async () => {
    // TODO: return api.get('/api/services');
    return SERVICES;
  },

  getAvailableSlots: async (_date, _serviceId) => {
    // TODO: return api.get(`/api/slots?date=${_date}&service=${_serviceId}`);
    return TIME_SLOTS;
  },

  createAppointment: async (data) => {
    // TODO: return api.post('/api/appointments', data);
    console.info('[appointments] booking request (mock):', data);
    return { success: true, id: `mock-${Date.now()}` };
  },

  cancelAppointment: async (id) => {
    // TODO: return api.delete(`/api/appointments/${id}`);
    console.info('[appointments] cancel request (mock):', id);
    return { success: true };
  },
};
