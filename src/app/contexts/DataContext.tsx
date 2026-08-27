import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { api } from '../lib/api';
import {
  Event,
  SlotBooking,
  Participant,
  Resource,
  Student,
  Faculty,
  ClubLead,
} from '../data/mockData';

interface DataContextType {
  // Data
  events: Event[];
  slotBookings: SlotBooking[];
  participants: Participant[];
  resources: Resource[];
  students: Student[];
  faculty: Faculty[];
  clubLeads: ClubLead[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;

  // Event Management
  createEvent: (event: Omit<Event, 'id'>) => Promise<string>;
  updateEvent: (id: string, updates: Partial<Event>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  approveEvent: (id: string, approvedBy: string) => Promise<void>;
  rejectEvent: (id: string) => Promise<void>;

  // Slot Booking Management
  createSlotBooking: (booking: Omit<SlotBooking, 'id'>) => Promise<string>;
  updateSlotBooking: (id: string, updates: Partial<SlotBooking>) => Promise<void>;
  deleteSlotBooking: (id: string) => Promise<void>;
  approveSlotBooking: (id: string) => Promise<void>;
  rejectSlotBooking: (id: string) => Promise<void>;

  // Participant Management
  registerForEvent: (participant: Omit<Participant, 'id'>) => Promise<string>;
  updateParticipant: (id: string, updates: Partial<Participant>) => Promise<void>;
  markAttendance: (id: string, attended: boolean) => Promise<void>;
  issueCertificate: (id: string) => Promise<void>;

  // Resource Management
  createResource: (resource: Omit<Resource, 'id'>) => Promise<string>;
  updateResource: (id: string, updates: Partial<Resource>) => Promise<void>;
  deleteResource: (id: string) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<Event[]>([]);
  const [slotBookings, setSlotBookings] = useState<SlotBooking[]>([]);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [clubLeads, setClubLeads] = useState<ClubLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [ev, sb, pt, rs, st, fc, cl] = await Promise.all([
        api.get('/events'),
        api.get('/slot-bookings'),
        api.get('/participants'),
        api.get('/resources'),
        api.get('/students'),
        api.get('/faculty'),
        api.get('/club-leads'),
      ]);
      setEvents(ev);
      setSlotBookings(sb);
      setParticipants(pt);
      setResources(rs);
      setStudents(st);
      setFaculty(fc);
      setClubLeads(cl);
    } catch (err) {
      setError(
        err instanceof Error
          ? `Could not reach backend: ${err.message}`
          : 'Could not reach backend'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Event Management
  const createEvent = async (event: Omit<Event, 'id'>): Promise<string> => {
    const { id } = await api.post('/events', event);
    await refresh();
    return id;
  };

  const updateEvent = async (id: string, updates: Partial<Event>) => {
    await api.put(`/events/${id}`, updates);
    await refresh();
  };

  const deleteEvent = async (id: string) => {
    await api.delete(`/events/${id}`);
    await refresh();
  };

  const approveEvent = async (id: string, approvedBy: string) => {
    await api.post(`/events/${id}/approve`, { approvedBy });
    await refresh();
  };

  const rejectEvent = async (id: string) => {
    await api.post(`/events/${id}/reject`);
    await refresh();
  };

  // Slot Booking Management
  const createSlotBooking = async (booking: Omit<SlotBooking, 'id'>): Promise<string> => {
    const { id } = await api.post('/slot-bookings', booking);
    await refresh();
    return id;
  };

  const updateSlotBooking = async (id: string, updates: Partial<SlotBooking>) => {
    await api.put(`/slot-bookings/${id}`, updates);
    await refresh();
  };

  const deleteSlotBooking = async (id: string) => {
    await api.delete(`/slot-bookings/${id}`);
    await refresh();
  };

  const approveSlotBooking = async (id: string) => {
    await api.post(`/slot-bookings/${id}/approve`);
    await refresh();
  };

  const rejectSlotBooking = async (id: string) => {
    await api.post(`/slot-bookings/${id}/reject`);
    await refresh();
  };

  // Participant Management
  const registerForEvent = async (participant: Omit<Participant, 'id'>): Promise<string> => {
    const { id } = await api.post('/participants', participant);
    await refresh();
    return id;
  };

  const updateParticipant = async (id: string, updates: Partial<Participant>) => {
    await api.put(`/participants/${id}`, updates);
    await refresh();
  };

  const markAttendance = async (id: string, attended: boolean) => {
    await api.post(`/participants/${id}/attendance`, { attended });
    await refresh();
  };

  const issueCertificate = async (id: string) => {
    await api.post(`/participants/${id}/certificate`);
    await refresh();
  };

  // Resource Management
  const createResource = async (resource: Omit<Resource, 'id'>): Promise<string> => {
    const { id } = await api.post('/resources', resource);
    await refresh();
    return id;
  };

  const updateResource = async (id: string, updates: Partial<Resource>) => {
    await api.put(`/resources/${id}`, updates);
    await refresh();
  };

  const deleteResource = async (id: string) => {
    await api.delete(`/resources/${id}`);
    await refresh();
  };

  const value: DataContextType = {
    events,
    slotBookings,
    participants,
    resources,
    students,
    faculty,
    clubLeads,
    loading,
    error,
    refresh,
    createEvent,
    updateEvent,
    deleteEvent,
    approveEvent,
    rejectEvent,
    createSlotBooking,
    updateSlotBooking,
    deleteSlotBooking,
    approveSlotBooking,
    rejectSlotBooking,
    registerForEvent,
    updateParticipant,
    markAttendance,
    issueCertificate,
    createResource,
    updateResource,
    deleteResource,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
