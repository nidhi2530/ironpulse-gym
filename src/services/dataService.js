import { API_ENDPOINTS, ENABLE_SEED_DATA } from '../config/api.js';
import { api } from './apiClient.js';
import { userService } from './userService.js';

export { ENABLE_SEED_DATA };

function readLocal(key) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : null; } catch { return null; }
}

function writeLocal(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* local demo storage is optional */ }
}

export async function loadInitialData() {
  if (ENABLE_SEED_DATA) {
    const seed = await import('../data/seedData.js');
    const catalog = structuredClone(seed.seedCatalog);
    catalog.eq = readLocal('ip-equipment') || catalog.eq;
    return {
      catalog,
      members: structuredClone(seed.seedMembers),
      demoUsers: structuredClone(seed.seedUsers),
      recipes: structuredClone(seed.seedRecipes),
      coachAnswers: structuredClone(seed.seedCoachAnswers),
      coachChat: structuredClone(seed.seedCoachChat),
      calculator: structuredClone(seed.seedCalculator),
      attendance: seed.createSeedAttendance(),
      macros: { calories: 2200, protein: 130, fat: 25 },
    };
  }
  const bootstrap = await api.get(API_ENDPOINTS.bootstrap);
  const catalog = bootstrap?.catalog || bootstrap;
  const requiredLists = ['pl', 'tr', 'wk', 'dt', 'dc', 'cl', 'ev', 'eq', 'rev', 'qz'];
  const missing = requiredLists.filter((key) => !Array.isArray(catalog?.[key]));
  if (missing.length) {
    throw new Error(`The backend bootstrap response is missing required catalog lists: ${missing.join(', ')}.`);
  }
  return {
    ...bootstrap,
    catalog,
    members: Array.isArray(bootstrap.members) ? bootstrap.members : [],
    recipes: bootstrap.recipes && typeof bootstrap.recipes === 'object' ? bootstrap.recipes : {},
    attendance: bootstrap.attendance || { members: [], trainers: [] },
    macros: bootstrap.macros || {},
    calculator: bootstrap.calculator || {},
    coachAnswers: bootstrap.coachAnswers || {},
    coachChat: Array.isArray(bootstrap.coachChat) ? bootstrap.coachChat : [],
  };
}

export const dataService = Object.freeze({
  async createBooking(booking) {
    if (ENABLE_SEED_DATA) {
      const key = `ip-bk-${booking.email}`;
      const records = readLocal(key) || [];
      if (records.includes(booking.activity)) throw new Error('You have already booked this.');
      writeLocal(key, records.concat(booking.activity));
      return { activity: booking.activity, local: true };
    }
    return api.post(API_ENDPOINTS.bookings, { activity: booking.activity });
  },
  async createMember(member) {
    if (ENABLE_SEED_DATA) return { member: { name: member.name, planIndex: member.planIndex, status: member.status }, local: true };
    return userService.createMember(member);
  },
  async deleteMember(id) {
    if (ENABLE_SEED_DATA) return { id, local: true };
    return userService.deleteMember(id);
  },
  async saveMembers(members) {
    if (ENABLE_SEED_DATA) writeLocal('ip-mem', members);
  },
  async updateEquipment(id, status, equipment) {
    if (ENABLE_SEED_DATA) {
      const record = Array.isArray(equipment) && equipment.find((item) => item.id === id || item[0] === id);
      if (record) record[2] = status;
      if (equipment) writeLocal('ip-equipment', equipment);
      return { id, status, local: true };
    }
    return api.patch(`${API_ENDPOINTS.equipment}/${encodeURIComponent(id)}`, { status });
  },
  async checkout(id, time, attendance) {
    if (ENABLE_SEED_DATA) {
      const record = [...(attendance?.members || []), ...(attendance?.trainers || [])].find((item) => item.id === id);
      if (record) record.checkout = time;
      if (attendance) writeLocal('ip-attendance', attendance);
      return { id, checkout: time, local: true };
    }
    return api.post(`${API_ENDPOINTS.attendance}/${encodeURIComponent(id)}/checkout`, { time });
  },
  async updateMacros(macros) {
    if (ENABLE_SEED_DATA) {
      writeLocal('ip-macros', macros);
      return { ...macros, local: true };
    }
    return api.put(API_ENDPOINTS.macros, macros);
  },
  async saveCalculator(calculator) {
    if (ENABLE_SEED_DATA) writeLocal('ip-calculator', calculator);
  },
  async saveCoachChat(messages) {
    if (ENABLE_SEED_DATA) writeLocal('ip-coach-chat', messages);
  },
});
