import { Terminal, Briefcase, BookOpen, FileText } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-[#f5f4f2] bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:20px_20px] text-black flex flex-col items-center py-16 px-4 font-sans">

      <div className="w-full max-w-[600px] flex flex-col items-center text-center mt-8">

        {/* Foto de Perfil */}
        <img 
          src="https://github.com/Leukard.png" 
          alt="Hugo Silva Oliveira" 
          className="w-32 h-32 rounded-full object-cover border-4 border-black mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:scale-105 transition-transform duration-300 cursor-pointer"
        />

        {/* Nome e Bio */}
        <h1 className="text-4xl font-black uppercase tracking-widest mb-2">Hugo Silva</h1>
        <p className="text-xs text-gray-800 font-bold uppercase tracking-widest mb-10 bg-black/5 px-4 py-2 rounded-full border border-black/10">
          Desenvolvedor Full Stack 👨‍💻
        </p>

        {/* Links */}
        <div className="w-full flex flex-col gap-5">

          {/* DistroSea */}
          <a href="https://distrosea.com/pt/" target="_blank" rel="noopener noreferrer" 
             className="relative w-full flex items-center justify-center bg-white border-2 border-black py-4 px-6 font-bold uppercase tracking-wide hover:bg-[#a5f3fc] hover:text-black transition-all duration-200 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] group">
            <Terminal className="absolute left-6 w-6 h-6" />
            Testar Linux Online (DistroSea)
          </a>

          {/* Currículo */}
          <a href="/curriculo.pdf" target="_blank" rel="noopener noreferrer" 
             className="relative w-full flex items-center justify-center bg-white border-2 border-black py-4 px-6 font-bold uppercase tracking-wide hover:bg-[#fef08a] hover:text-black transition-all duration-200 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] group">
            <FileText className="absolute left-6 w-6 h-6" />
            Meu Currículo
          </a>

          {/* Portfólio */}
          <a href="https://portfolio-hugo-drab.vercel.app/#home" target="_blank" rel="noopener noreferrer" 
             className="relative w-full flex items-center justify-center bg-white border-2 border-black py-4 px-6 font-bold uppercase tracking-wide hover:bg-[#bbf7d0] hover:text-black transition-all duration-200 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] group">
            <Briefcase className="absolute left-6 w-6 h-6" />
            Meu Portfólio
          </a>

          {/* Study Track */}
          <a href="https://studytrack-sepia.vercel.app/" target="_blank" rel="noopener noreferrer" 
             className="relative w-full flex items-center justify-center bg-white border-2 border-black py-4 px-6 font-bold uppercase tracking-wide hover:bg-[#bfdbfe] hover:text-black transition-all duration-200 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] group">
            <BookOpen className="absolute left-6 w-6 h-6" />
            Projeto Study Track
          </a>

          {/* WhatsApp */}
          <a href="https://wa.me/5571988393217" target="_blank" rel="noopener noreferrer" 
             className="relative w-full flex items-center justify-center bg-white border-2 border-black py-4 px-6 font-bold uppercase tracking-wide hover:bg-[#86efac] hover:text-black transition-all duration-200 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] group">
            <svg width="24" height="24" className="absolute left-6 w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M11.42 21.815a10.99 10.99 0 0 1-5.633-1.545l-5.69 1.492 1.517-5.545a10.991 10.991 0 1 1 9.806 5.598zm0-19.988a8.995 8.995 0 1 0 8.994 8.994 8.986 8.986 0 0 0-8.994-8.994zm5.244 12.983c-.287-.144-1.7-.84-1.964-.936-.263-.096-.455-.144-.647.144-.191.288-.742.936-.91 1.127-.167.192-.335.216-.622.072-.288-.144-1.214-.447-2.312-1.426-.856-.762-1.433-1.703-1.6-1.992-.167-.288-.018-.444.126-.588.13-.13.288-.336.431-.504.144-.168.192-.288.288-.48.096-.192.048-.36-.024-.504-.072-.144-.647-1.56-.887-2.136-.234-.56-.473-.484-.647-.493-.167-.01-.36-.01-.552-.01-.191 0-.503.072-.767.36-.264.288-1.006.984-1.006 2.4s1.03 2.784 1.174 2.976c.144.192 2.03 3.1 4.919 4.348.689.298 1.226.476 1.646.61.691.22 1.32.189 1.814.114.553-.084 1.7-.695 1.94-1.368.239-.672.239-1.248.167-1.368-.072-.12-.264-.192-.552-.336z"/>
            </svg>
            Fale no WhatsApp
          </a>

          {/* Instagram */}
          <a href="https://www.instagram.com/soudev.hugo/" target="_blank" rel="noopener noreferrer" 
             className="relative w-full flex items-center justify-center bg-white border-2 border-black py-4 px-6 font-bold uppercase tracking-wide hover:bg-[#fbcfe8] hover:text-black transition-all duration-200 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] group">
            <svg width="24" height="24" className="absolute left-6 w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            Instagram
          </a>

          {/* LinkedIn */}
          <a href="https://www.linkedin.com/in/hugo-silva-oliveira-747b57334/" target="_blank" rel="noopener noreferrer" 
             className="relative w-full flex items-center justify-center bg-white border-2 border-black py-4 px-6 font-bold uppercase tracking-wide hover:bg-[#93c5fd] hover:text-black transition-all duration-200 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] group">
            <svg width="24" height="24" className="absolute left-6 w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            LinkedIn
          </a>

          {/* GitHub */}
          <a href="https://github.com/Leukard" target="_blank" rel="noopener noreferrer" 
             className="relative w-full flex items-center justify-center bg-white border-2 border-black py-4 px-6 font-bold uppercase tracking-wide hover:bg-[#e5e7eb] hover:text-black transition-all duration-200 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] group">
            <svg width="24" height="24" className="absolute left-6 w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>

        </div>

        <footer className="mt-16 text-xs text-gray-500 font-bold tracking-wide">
          © 2026 Hugo Silva. Todos os direitos reservados.
        </footer>

      </div>
    </div>
  )
}

export default App