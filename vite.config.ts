
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, '.', '');

  return {
    plugins: [react()],
    define: {
      // Vital for exposing env vars to the browser
      'process.env.API_KEY': JSON.stringify(env.API_KEY),
      // Injected Credentials for Multiplayer
      'process.env.SUPABASE_URL': JSON.stringify(env.SUPABASE_URL || 'https://yhfmlsqicyesukfkwgdc.supabase.co'),
      'process.env.SUPABASE_ANON_KEY': JSON.stringify(env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InloZm1sc3FpY3llc3VrZmt3Z2RjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU1MTkyMDAsImV4cCI6MjA4MTA5NTIwMH0.JIrndXmMecyAm-zqrR6qHtnAb76bsNPC1aQZpYwfMA0'),
    },
  };
});
