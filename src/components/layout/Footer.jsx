export default function Footer() {
  return (
    <footer className="backdrop-blur-md bg-white/10 border-t border-white/20 mt-auto">
      <div className="container mx-auto px-4 py-4 text-center">
        <p className="text-white/80 text-sm">
          © {new Date().getFullYear()} Just Weather • Built with React & Tailwind by{' '}
          <a 
            href="https://www.linkedin.com/in/ashish-giri-967561193/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white font-medium hover:text-white/90 underline decoration-white/30 hover:decoration-white/60 transition-all duration-200"
          >
            Ashish Giri
          </a>
          {' '}for{' '}
          <a 
            href="https://www.aganitha.ai/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white font-medium hover:text-white/90 underline decoration-white/30 hover:decoration-white/60 transition-all duration-200"
          >
            Aganitha Cognitive Solutions
          </a>
        </p>
      </div>
    </footer>
  );
}