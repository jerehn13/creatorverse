import { createClient } from '@supabase/supabase-js';

const URL = 'PASTE_YOUR_PROJECT_URL_HERE';
const API_KEY = 'PASTE_YOUR_ANON_PUBLIC_KEY_HERE';

export const supabase = createClient(URL, API_KEY);
