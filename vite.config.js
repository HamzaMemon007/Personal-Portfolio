import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({plugins:[react(),tailwindcss()],base:'./',build:{rollupOptions:{output:{manualChunks(id){if(id.includes('node_modules')){if(id.includes('/firebase/')||id.includes('/@firebase/'))return 'firebase';if(id.includes('/swiper/'))return 'carousel';if(id.includes('/react/')||id.includes('/react-dom/')||id.includes('/scheduler/'))return 'react'}}}}}})
