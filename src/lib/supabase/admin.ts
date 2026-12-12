import { createClient } from '@supabase/supabase-js';

export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

export async function getAdminUser(userId: string) {
  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.getUserById(userId);
  if (error) throw error;
  return data.user;
}

export async function listAdminUsers(page = 1, perPage = 50) {
  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.listUsers({
    page,
    perPage,
  });
  if (error) throw error;
  return data;
}

export async function updateAdminUser(userId: string, attributes: { role?: string; user_metadata?: Record<string, unknown> }) {
  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.updateUserById(userId, attributes);
  if (error) throw error;
  return data.user;
}