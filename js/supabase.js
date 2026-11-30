
// ======================================
// JAHITIN - SUPABASE CONNECTION
// ======================================

// GANTI DENGAN DATA PROJECT MILIKMU
const SUPABASE_URL = "https://mqwnpzrjjiolrneevxvt.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_4QrY92KrOugbBwtgTT4UOQ_oqh7GY7A";

// MEMBUAT KONEKSI
const { createClient } = window.supabase;

const jahitinDB = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

// MEMERIKSA KONEKSI
console.log("JAHITIN berhasil terhubung!");