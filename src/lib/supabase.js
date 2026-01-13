import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://stiddxatufxuszndkbjd.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_3RTa-YarmY250LaWUVmBSA_XV3wSa2K'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
)