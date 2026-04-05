import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { json } from 'react-router-dom'
import dotenv from "dotenv"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define:{
    'process.env.VITE_PORT':JSON.stringify(process.env.VITE_PORT)
  },
  
})
