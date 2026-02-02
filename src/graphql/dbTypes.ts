import type { Database } from '@/src/lib/supabase.types';

export type DbAccount = Database['public']['Tables']['accounts']['Row'];
export type DbCategory = Database['public']['Tables']['categories']['Row'];
export type DbRecord = Database['public']['Tables']['records']['Row'];

export type InsertAccount = Database['public']['Tables']['accounts']['Insert'];
export type UpdateAccount = Database['public']['Tables']['accounts']['Update'];

export type InsertCategory = Database['public']['Tables']['categories']['Insert'];

export type InsertRecord = Database['public']['Tables']['records']['Insert'];
export type UpdateRecord = Database['public']['Tables']['records']['Update'];
