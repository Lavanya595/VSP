import axios from "axios";
import type { Proposal, ProposalFormData, User, WorkOrder } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("vsp_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: async (email: string, password: string) => {
    const { data } = await api.post<{ token: string; user: User }>("/auth/login", { email, password });
    return data;
  },
  me: async () => {
    const { data } = await api.get<User>("/auth/me");
    return data;
  },
};

export const proposalsApi = {
  list: async (params?: Record<string, string>) => {
    const { data } = await api.get<Proposal[]>("/proposals", { params });
    return data;
  },
  get: async (id: string) => {
    const { data } = await api.get<Proposal>(`/proposals/${id}`);
    return data;
  },
  create: async (form: ProposalFormData) => {
    const { data } = await api.post<Proposal>("/proposals", form);
    return data;
  },
  update: async (id: string, form: ProposalFormData) => {
    const { data } = await api.put<Proposal>(`/proposals/${id}`, form);
    return data;
  },
  submit: async (id: string) => {
    const { data } = await api.post<Proposal>(`/proposals/${id}/submit`);
    return data;
  },
  hodClearance: async (id: string, status: string, remarks?: string) => {
    const { data } = await api.post(`/proposals/${id}/hod-clearance`, { status, remarks });
    return data;
  },
  committeeApproval: async (id: string, status: string, recommendation: string) => {
    const { data } = await api.post(`/proposals/${id}/committee-approval`, { status, recommendation });
    return data;
  },
  stats: async () => {
    const { data } = await api.get<{
      total: number;
      submitted: number;
      hodCleared: number;
      committeeApproved: number;
      workOrders: number;
    }>("/proposals/stats/dashboard");
    return data;
  },
};

export const workOrdersApi = {
  list: async () => {
    const { data } = await api.get<WorkOrder[]>("/work-orders");
    return data;
  },
  get: async (id: string) => {
    const { data } = await api.get<WorkOrder>(`/work-orders/${id}`);
    return data;
  },
  create: async (proposalId: string) => {
    const { data } = await api.post<WorkOrder>("/work-orders", { proposalId });
    return data;
  },
};
