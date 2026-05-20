import { api } from './api';
import { SERVICES, DOCTORS, TESTIMONIALS, POSTS, FAQ_GROUPS } from '@/data';

export const contentService = {
  getServices: async () => {
    // TODO: return api.get('/api/services');
    return SERVICES;
  },

  getDoctors: async () => {
    // TODO: return api.get('/api/doctors');
    return DOCTORS;
  },

  getTestimonials: async (filter = null) => {
    // TODO: return api.get(filter ? `/api/testimonials?treatment=${filter}` : '/api/testimonials');
    return filter ? TESTIMONIALS.filter(t => t.treatment === filter) : TESTIMONIALS;
  },

  getPosts: async (category = null) => {
    // TODO: return api.get(category ? `/api/posts?category=${category}` : '/api/posts');
    return category ? POSTS.filter(p => p.category === category) : POSTS;
  },

  getPost: async (id) => {
    // TODO: return api.get(`/api/posts/${id}`);
    return POSTS.find(p => p.id === id) ?? null;
  },

  getFAQGroups: async () => {
    // TODO: return api.get('/api/faq');
    return FAQ_GROUPS;
  },
};
