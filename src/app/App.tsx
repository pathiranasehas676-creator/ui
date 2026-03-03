import splashImage from 'figma:asset/ba0f92ea388c9c638034eda5e195a9e4df194c9f.png';

export default function App() {
  return (
    <div className="w-screen h-screen bg-gradient-to-b from-sky-400 to-blue-600 flex items-center justify-center overflow-hidden">
      {/* 9:16 vertical container for mobile splash screen */}
      <div className="w-full h-full max-w-[56.25vh] bg-gradient-to-b from-sky-300 to-blue-700 relative overflow-hidden">
        
        {/* Animated background with shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-sky-200/20 via-transparent to-blue-900/20 animate-pulse" />
        
        {/* Floating clouds with realistic movement */}
        <div className="absolute top-[5%] left-[-10%] w-72 h-36 bg-white/40 rounded-full blur-3xl animate-cloud-drift" 
             style={{ animationDelay: '0s', animationDuration: '20s' }} />
        <div className="absolute top-[15%] right-[-15%] w-64 h-32 bg-white/35 rounded-full blur-3xl animate-cloud-drift"
             style={{ animationDelay: '3s', animationDuration: '25s' }} />
        <div className="absolute top-[30%] left-[10%] w-56 h-28 bg-white/30 rounded-full blur-3xl animate-cloud-drift"
             style={{ animationDelay: '6s', animationDuration: '22s' }} />
        <div className="absolute top-[50%] right-[5%] w-48 h-24 bg-white/25 rounded-full blur-3xl animate-cloud-drift"
             style={{ animationDelay: '9s', animationDuration: '28s' }} />

        {/* Main island image with cinematic zoom and pan */}
        <div className="absolute inset-0 flex items-center justify-center animate-cinematic-zoom">
          <img 
            src={splashImage} 
            alt="TripMe.ai Island"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Ocean water reflection shimmer layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-300/10 via-transparent to-transparent animate-water-shimmer" />

        {/* Animated ocean waves - multiple layers for depth */}
        <div className="absolute bottom-0 left-0 right-0 h-40 overflow-hidden">
          <div className="absolute bottom-0 w-[200%] h-24 bg-gradient-to-t from-blue-400/30 to-transparent animate-wave-1" />
          <div className="absolute bottom-0 w-[200%] h-20 bg-gradient-to-t from-cyan-300/20 to-transparent animate-wave-2" />
          <div className="absolute bottom-0 w-[200%] h-16 bg-gradient-to-t from-blue-300/15 to-transparent animate-wave-3" />
        </div>

        {/* Sea turtles swimming */}
        <div className="absolute bottom-[35%] left-[15%] animate-turtle-swim-1">
          <svg width="24" height="24" viewBox="0 0 24 24" className="opacity-60">
            <ellipse cx="12" cy="12" rx="8" ry="6" fill="#2d5a3d" opacity="0.8" />
            <ellipse cx="12" cy="12" rx="5" ry="3.5" fill="#3d7a4d" />
            <circle cx="8" cy="10" r="2" fill="#2d5a3d" opacity="0.7" />
            <circle cx="16" cy="10" r="2" fill="#2d5a3d" opacity="0.7" />
            <circle cx="8" cy="14" r="2" fill="#2d5a3d" opacity="0.7" />
            <circle cx="16" cy="14" r="2" fill="#2d5a3d" opacity="0.7" />
            <circle cx="10" cy="9" r="1" fill="#1a3d2a" />
          </svg>
        </div>

        <div className="absolute bottom-[42%] right-[25%] animate-turtle-swim-2">
          <svg width="20" height="20" viewBox="0 0 24 24" className="opacity-50">
            <ellipse cx="12" cy="12" rx="8" ry="6" fill="#2d5a3d" opacity="0.8" />
            <ellipse cx="12" cy="12" rx="5" ry="3.5" fill="#3d7a4d" />
            <circle cx="8" cy="10" r="2" fill="#2d5a3d" opacity="0.7" />
            <circle cx="16" cy="10" r="2" fill="#2d5a3d" opacity="0.7" />
            <circle cx="8" cy="14" r="2" fill="#2d5a3d" opacity="0.7" />
            <circle cx="16" cy="14" r="2" fill="#2d5a3d" opacity="0.7" />
          </svg>
        </div>

        <div className="absolute bottom-[28%] left-[60%] animate-turtle-swim-3">
          <svg width="18" height="18" viewBox="0 0 24 24" className="opacity-45">
            <ellipse cx="12" cy="12" rx="8" ry="6" fill="#2d5a3d" opacity="0.8" />
            <ellipse cx="12" cy="12" rx="5" ry="3.5" fill="#3d7a4d" />
            <circle cx="8" cy="10" r="2" fill="#2d5a3d" opacity="0.7" />
            <circle cx="16" cy="10" r="2" fill="#2d5a3d" opacity="0.7" />
          </svg>
        </div>

        {/* Small boats */}
        <div className="absolute top-[55%] left-[20%] animate-boat-drift-1">
          <svg width="28" height="28" viewBox="0 0 40 40" className="opacity-70">
            <path d="M8 20 L32 20 L30 28 L10 28 Z" fill="#8B4513" />
            <path d="M20 8 L20 20 L28 20 Z" fill="#fff" opacity="0.9" />
            <line x1="20" y1="8" x2="20" y2="20" stroke="#654321" strokeWidth="1" />
          </svg>
        </div>

        <div className="absolute top-[48%] right-[15%] animate-boat-drift-2">
          <svg width="24" height="24" viewBox="0 0 40 40" className="opacity-60">
            <path d="M8 20 L32 20 L30 28 L10 28 Z" fill="#8B4513" />
            <path d="M20 8 L20 20 L28 20 Z" fill="#fff" opacity="0.9" />
            <line x1="20" y1="8" x2="20" y2="20" stroke="#654321" strokeWidth="1" />
          </svg>
        </div>

        <div className="absolute top-[62%] left-[70%] animate-boat-drift-3">
          <svg width="20" height="20" viewBox="0 0 40 40" className="opacity-50">
            <path d="M8 20 L32 20 L30 28 L10 28 Z" fill="#8B4513" />
            <path d="M20 8 L20 20 L28 20 Z" fill="#fff" opacity="0.9" />
          </svg>
        </div>

        {/* Radial gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-blue-900/30" />

        {/* Dynamic sunlight rays */}
        <div className="absolute top-[10%] left-[15%] w-40 h-40 bg-yellow-200/25 rounded-full blur-3xl animate-sunlight"
             style={{ animationDuration: '4s' }} />
        <div className="absolute top-[8%] left-[13%] w-24 h-24 bg-yellow-100/35 rounded-full blur-2xl animate-sunlight"
             style={{ animationDuration: '3s', animationDelay: '0.5s' }} />
        
        {/* Lens flare effects */}
        <div className="absolute top-[15%] left-[20%] w-32 h-32 bg-yellow-200/20 rounded-full blur-2xl animate-lens-flare" />
        <div className="absolute top-[12%] left-[25%] w-16 h-16 bg-orange-200/30 rounded-full blur-xl animate-lens-flare"
             style={{ animationDelay: '0.3s' }} />
        <div className="absolute top-[18%] left-[17%] w-12 h-12 bg-yellow-100/25 rounded-full blur-lg animate-lens-flare"
             style={{ animationDelay: '0.6s' }} />

        {/* Water sparkles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-sparkle-water"
            style={{
              top: `${45 + Math.random() * 30}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Custom animations */}
      <style>{`
        @keyframes cloud-drift {
          0% { transform: translate(0, 0); }
          50% { transform: translate(30px, -15px); }
          100% { transform: translate(60px, 0); }
        }
        
        @keyframes cinematic-zoom {
          0% { 
            transform: scale(1.3) translateX(-2%);
          }
          50% {
            transform: scale(1.15) translateX(1%);
          }
          100% { 
            transform: scale(1) translateX(0);
          }
        }
        
        @keyframes wave-1 {
          0% { transform: translateX(0) translateY(0); }
          100% { transform: translateX(-50%) translateY(-5px); }
        }
        
        @keyframes wave-2 {
          0% { transform: translateX(0) translateY(0); }
          100% { transform: translateX(-50%) translateY(3px); }
        }
        
        @keyframes wave-3 {
          0% { transform: translateX(0) translateY(0); }
          100% { transform: translateX(-50%) translateY(-2px); }
        }
        
        @keyframes water-shimmer {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        
        @keyframes turtle-swim-1 {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(30px, -10px) rotate(5deg); }
          50% { transform: translate(50px, 5px) rotate(-3deg); }
          75% { transform: translate(70px, -5px) rotate(4deg); }
          100% { transform: translate(100px, 0) rotate(0deg); }
        }
        
        @keyframes turtle-swim-2 {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(-25px, 8px) rotate(-4deg); }
          50% { transform: translate(-45px, -6px) rotate(3deg); }
          75% { transform: translate(-65px, 4px) rotate(-3deg); }
          100% { transform: translate(-85px, 0) rotate(0deg); }
        }
        
        @keyframes turtle-swim-3 {
          0% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(20px, 12px) rotate(6deg); }
          66% { transform: translate(35px, -8px) rotate(-5deg); }
          100% { transform: translate(55px, 5px) rotate(2deg); }
        }
        
        @keyframes boat-drift-1 {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(25px, -8px) rotate(3deg); }
          100% { transform: translate(50px, 0) rotate(0deg); }
        }
        
        @keyframes boat-drift-2 {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-30px, 10px) rotate(-4deg); }
          100% { transform: translate(-60px, 0) rotate(0deg); }
        }
        
        @keyframes boat-drift-3 {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(20px, 6px) rotate(2deg); }
          100% { transform: translate(40px, 0) rotate(0deg); }
        }
        
        @keyframes sunlight {
          0%, 100% { 
            opacity: 0.5;
            transform: scale(1);
          }
          50% { 
            opacity: 0.8;
            transform: scale(1.1);
          }
        }
        
        @keyframes lens-flare {
          0%, 100% { 
            opacity: 0.3;
            transform: scale(1);
          }
          50% { 
            opacity: 0.7;
            transform: scale(1.2);
          }
        }
        
        @keyframes sparkle-water {
          0%, 100% { 
            opacity: 0;
            transform: scale(0);
          }
          50% { 
            opacity: 1;
            transform: scale(2);
          }
        }
        
        .animate-cloud-drift {
          animation: cloud-drift infinite ease-in-out;
        }
        
        .animate-cinematic-zoom {
          animation: cinematic-zoom 8s ease-in-out forwards;
        }
        
        .animate-wave-1 {
          animation: wave-1 8s linear infinite;
        }
        
        .animate-wave-2 {
          animation: wave-2 6s linear infinite;
        }
        
        .animate-wave-3 {
          animation: wave-3 10s linear infinite;
        }
        
        .animate-water-shimmer {
          animation: water-shimmer 3s ease-in-out infinite;
        }
        
        .animate-turtle-swim-1 {
          animation: turtle-swim-1 25s ease-in-out infinite;
        }
        
        .animate-turtle-swim-2 {
          animation: turtle-swim-2 30s ease-in-out infinite;
        }
        
        .animate-turtle-swim-3 {
          animation: turtle-swim-3 20s ease-in-out infinite;
        }
        
        .animate-boat-drift-1 {
          animation: boat-drift-1 18s ease-in-out infinite;
        }
        
        .animate-boat-drift-2 {
          animation: boat-drift-2 22s ease-in-out infinite;
        }
        
        .animate-boat-drift-3 {
          animation: boat-drift-3 16s ease-in-out infinite;
        }
        
        .animate-sunlight {
          animation: sunlight infinite ease-in-out;
        }
        
        .animate-lens-flare {
          animation: lens-flare 5s ease-in-out infinite;
        }
        
        .animate-sparkle-water {
          animation: sparkle-water infinite ease-in-out;
        }
        
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  );
}