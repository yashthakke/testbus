import React, { useState, useEffect } from 'react';
import { Bus, MapPin, Clock, Shield, Users, Star, Award, Zap, ChevronRight } from 'lucide-react';

export default function BusLoadingPage() {
  const [progress, setProgress] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 0 : prev + 1));
    }, 30);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const particleArray = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5
    }));
    setParticles(particleArray);
  }, []);

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    setMousePosition({ x, y });
  };

  const handleSignIn = () => {
    window.location.href = '/usersign';
  };

  const handleLogin = () => {
    window.location.href = '/userlogin';
  };

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
      </div>

      {/* Floating Particles */}
      <div className="particles-container">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid-pattern"></div>
      </div>

      {/* Glow Effects */}
      <div 
        className="glow-orb glow-orb-1"
        style={{
          transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`
        }}
      ></div>
      <div 
        className="glow-orb glow-orb-2"
        style={{
          transform: `translate(${-mousePosition.x * 0.3}px, ${-mousePosition.y * 0.3}px)`
        }}
      ></div>
      <div 
        className="glow-orb glow-orb-3"
        style={{
          transform: `translate(${mousePosition.x * 0.4}px, ${-mousePosition.y * 0.4}px)`
        }}
      ></div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        
        {/* Logo & Title */}
        <div className="text-center mb-12 perspective-container">
          <div className="logo-3d">
            <Bus className="w-20 h-20 mb-6 mx-auto text-cyan-400 drop-shadow-2xl" strokeWidth={1.5} />
          </div>
          <h1 className="text-7xl md:text-9xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-gradient leading-tight tracking-tight drop-shadow-2xl">
            SwiftRide
          </h1>
          <div className="relative inline-block">
            <p className="text-2xl md:text-3xl text-slate-300 font-light tracking-wider mb-2">
              Experience Premium Travel
            </p>
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse"></div>
          </div>
        </div>

        {/* 3D Animated Bus Scene */}
        <div className="bus-scene-container mb-16">
          <div className="perspective-box">
            <div className="bus-3d">
              <div className="bus-main">
                <div className="bus-front">
                  <div className="bus-windshield"></div>
                  <div className="bus-headlight bus-headlight-left"></div>
                  <div className="bus-headlight bus-headlight-right"></div>
                  <div className="bus-grill"></div>
                </div>
                <div className="bus-side">
                  <div className="bus-window-row">
                    <div className="bus-window-3d"></div>
                    <div className="bus-window-3d"></div>
                    <div className="bus-window-3d"></div>
                    <div className="bus-window-3d"></div>
                  </div>
                  <div className="bus-stripe"></div>
                  <div className="bus-door"></div>
                </div>
                <div className="bus-top"></div>
                <div className="bus-back"></div>
              </div>
              <div className="bus-wheel-container">
                <div className="bus-wheel-3d bus-wheel-front">
                  <div className="wheel-rim"></div>
                  <div className="wheel-spoke"></div>
                  <div className="wheel-spoke wheel-spoke-2"></div>
                  <div className="wheel-spoke wheel-spoke-3"></div>
                  <div className="wheel-spoke wheel-spoke-4"></div>
                </div>
                <div className="bus-wheel-3d bus-wheel-back">
                  <div className="wheel-rim"></div>
                  <div className="wheel-spoke"></div>
                  <div className="wheel-spoke wheel-spoke-2"></div>
                  <div className="wheel-spoke wheel-spoke-3"></div>
                  <div className="wheel-spoke wheel-spoke-4"></div>
                </div>
              </div>
              <div className="bus-shadow"></div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-96 max-w-full mt-16">
            <div className="relative h-4 bg-slate-800/60 rounded-full overflow-hidden backdrop-blur-lg border-2 border-slate-700/50 shadow-2xl">
              <div 
                className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-white/0 animate-shimmer"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/20"></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent"></div>
            </div>
            <div className="flex justify-between mt-4 text-base">
              <span className="text-slate-400 font-medium">Loading Experience</span>
              <span className="text-cyan-400 font-mono font-bold text-lg">{progress}%</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 max-w-6xl w-full px-4">
          {[
            { icon: MapPin, title: '500+', subtitle: 'Routes', color: 'cyan', gradient: 'from-cyan-500 to-blue-600' },
            { icon: Clock, title: '24/7', subtitle: 'Service', color: 'blue', gradient: 'from-blue-500 to-purple-600' },
            { icon: Shield, title: '100%', subtitle: 'Safe', color: 'purple', gradient: 'from-purple-500 to-pink-600' },
            { icon: Award, title: '5M+', subtitle: 'Users', color: 'pink', gradient: 'from-pink-500 to-rose-600' }
          ].map((stat, index) => (
            <div key={index} className="stat-card group" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="stat-card-inner">
                <div className={`stat-icon-wrapper bg-gradient-to-br ${stat.gradient}`}>
                  <stat.icon className="w-7 h-7 text-white drop-shadow-lg" strokeWidth={2.5} />
                </div>
                <div className="mt-5">
                  <div className="text-4xl font-bold text-white mb-2 drop-shadow-lg">{stat.title}</div>
                  <div className="text-sm text-slate-400 uppercase tracking-widest font-semibold">{stat.subtitle}</div>
                </div>
                <div className={`stat-glow bg-gradient-to-br ${stat.gradient}`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-5xl w-full px-4">
          {[
            { icon: Star, text: 'Premium Comfort Seats' },
            { icon: Zap, text: 'Instant Booking' },
            { icon: Shield, text: 'Verified Drivers' }
          ].map((feature, index) => (
            <div key={index} className="feature-pill">
              <div className="feature-icon-wrapper">
                <feature.icon className="w-6 h-6 text-cyan-400" strokeWidth={2.5} />
              </div>
              <span className="text-slate-200 font-medium text-lg">{feature.text}</span>
            </div>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 mb-12">
          <button onClick={handleLogin} className="auth-button-advanced auth-button-primary group">
            <span className="relative z-10 flex items-center gap-3 font-bold text-lg">
              Login
              <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" strokeWidth={2.5} />
            </span>
            <div className="button-glow"></div>
            <div className="button-shine"></div>
          </button>
          <button onClick={handleSignIn} className="auth-button-advanced auth-button-secondary group">
            <span className="relative z-10 flex items-center gap-3 font-bold text-lg">
              Sign Up
              <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" strokeWidth={2.5} />
            </span>
            <div className="button-glow"></div>
            <div className="button-shine"></div>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center text-slate-400 text-base">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-lg shadow-green-500/50"></div>
            <span className="font-medium">All Systems Operational</span>
          </div>
          <p className="text-slate-500">Trusted by millions • ISO 9001 Certified • Award-Winning Service</p>
        </div>
      </div>

      <style jsx>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 4s ease infinite;
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .animate-shimmer {
          animation: shimmer 2.5s infinite;
        }

        .particles-container {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .particle {
          position: absolute;
          background: radial-gradient(circle, rgba(96, 165, 250, 0.9) 0%, transparent 70%);
          border-radius: 50%;
          animation: float infinite ease-in-out;
          filter: blur(1px);
        }

        @keyframes float {
          0%, 100% { 
            transform: translateY(0) scale(1); 
            opacity: 0.4; 
          }
          50% { 
            transform: translateY(-40px) scale(1.3); 
            opacity: 1; 
          }
        }

        .grid-pattern {
          width: 100%;
          height: 100%;
          background-image: 
            linear-gradient(rgba(148, 163, 184, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.15) 1px, transparent 1px);
          background-size: 60px 60px;
          animation: grid-move 25s linear infinite;
        }

        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }

        .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.35;
          pointer-events: none;
          transition: transform 0.5s ease-out;
        }

        .glow-orb-1 {
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, #06b6d4, transparent);
          top: -300px;
          right: -300px;
          animation: pulse-glow 10s ease-in-out infinite;
        }

        .glow-orb-2 {
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, #8b5cf6, transparent);
          bottom: -250px;
          left: -250px;
          animation: pulse-glow 8s ease-in-out infinite 1s;
        }

        .glow-orb-3 {
          width: 550px;
          height: 550px;
          background: radial-gradient(circle, #3b82f6, transparent);
          top: 50%;
          left: 50%;
          animation: pulse-glow 9s ease-in-out infinite 0.5s;
        }

        @keyframes pulse-glow {
          0%, 100% { 
            opacity: 0.25; 
            transform: scale(1); 
          }
          50% { 
            opacity: 0.45; 
            transform: scale(1.15); 
          }
        }

        .perspective-container {
          perspective: 1200px;
        }

        .logo-3d {
          animation: float-rotate 8s ease-in-out infinite;
          transform-style: preserve-3d;
          filter: drop-shadow(0 10px 30px rgba(6, 182, 212, 0.5));
        }

        @keyframes float-rotate {
          0%, 100% { 
            transform: translateY(0) rotateY(0deg) scale(1); 
          }
          50% { 
            transform: translateY(-25px) rotateY(360deg) scale(1.05); 
          }
        }

        .bus-scene-container {
          perspective: 2500px;
          perspective-origin: center center;
        }

        .perspective-box {
          transform-style: preserve-3d;
          animation: scene-rotate 25s ease-in-out infinite;
        }

        @keyframes scene-rotate {
          0%, 100% { 
            transform: rotateY(-20deg) rotateX(8deg); 
          }
          50% { 
            transform: rotateY(20deg) rotateX(-8deg); 
          }
        }

        .bus-3d {
          width: 350px;
          height: 220px;
          position: relative;
          transform-style: preserve-3d;
          animation: bus-hover 4s ease-in-out infinite;
          filter: drop-shadow(0 30px 60px rgba(0, 0, 0, 0.6));
        }

        @keyframes bus-hover {
          0%, 100% { 
            transform: translateY(0) translateZ(0); 
          }
          50% { 
            transform: translateY(-20px) translateZ(30px); 
          }
        }

        .bus-main {
          position: absolute;
          width: 260px;
          height: 120px;
          transform-style: preserve-3d;
          transform: translateX(45px) translateY(30px);
        }

        .bus-front {
          position: absolute;
          width: 90px;
          height: 120px;
          background: linear-gradient(135deg, #06b6d4 0%, #0891b2 50%, #3b82f6 100%);
          transform: translateZ(70px) translateX(-45px);
          border-radius: 12px 0 0 12px;
          box-shadow: 
            inset 0 0 40px rgba(255, 255, 255, 0.25),
            0 10px 40px rgba(0, 0, 0, 0.4);
        }

        .bus-windshield {
          position: absolute;
          top: 12px;
          left: 12px;
          right: 12px;
          height: 42px;
          background: linear-gradient(135deg, 
            rgba(255, 255, 255, 0.95) 0%, 
            rgba(200, 230, 255, 0.85) 50%,
            rgba(255, 255, 255, 0.9) 100%);
          border-radius: 10px;
          box-shadow: 
            0 5px 15px rgba(0, 0, 0, 0.3),
            inset 0 2px 4px rgba(255, 255, 255, 0.5);
          animation: windshield-shine 4s ease-in-out infinite;
        }

        @keyframes windshield-shine {
          0%, 100% { 
            opacity: 0.95; 
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3); 
          }
          50% { 
            opacity: 1; 
            box-shadow: 0 5px 25px rgba(96, 165, 250, 0.9); 
          }
        }

        .bus-headlight {
          position: absolute;
          bottom: 22px;
          width: 18px;
          height: 18px;
          background: radial-gradient(circle, #fef08a 0%, #fbbf24 70%);
          border-radius: 50%;
          box-shadow: 
            0 0 25px #fbbf24, 
            0 0 50px #fbbf24,
            inset 0 0 10px rgba(255, 255, 255, 0.5);
          animation: headlight-pulse 2.5s ease-in-out infinite;
        }

        .bus-headlight-left { left: 12px; }
        .bus-headlight-right { right: 12px; }

        @keyframes headlight-pulse {
          0%, 100% { 
            box-shadow: 0 0 25px #fbbf24, 0 0 50px #fbbf24; 
          }
          50% { 
            box-shadow: 0 0 40px #fbbf24, 0 0 80px #fbbf24, 0 0 100px #fbbf24; 
          }
        }

        .bus-grill {
          position: absolute;
          bottom: 10px;
          left: 18px;
          right: 18px;
          height: 10px;
          background: linear-gradient(90deg, 
            #1e293b 0%, 
            #334155 25%, 
            #475569 50%, 
            #334155 75%, 
            #1e293b 100%);
          border-radius: 3px;
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .bus-side {
          position: absolute;
          width: 260px;
          height: 120px;
          background: linear-gradient(135deg, #0891b2 0%, #0e7490 50%, #2563eb 100%);
          transform: rotateY(90deg) translateZ(25px) translateX(130px);
          box-shadow: 
            inset 0 0 40px rgba(255, 255, 255, 0.15),
            0 10px 40px rgba(0, 0, 0, 0.4);
        }

        .bus-window-row {
          display: flex;
          gap: 14px;
          padding: 18px;
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
        }

        .bus-window-3d {
          flex: 1;
          height: 48px;
          background: linear-gradient(135deg, 
            rgba(255, 255, 255, 0.98) 0%, 
            rgba(220, 240, 255, 0.85) 50%,
            rgba(255, 255, 255, 0.95) 100%);
          border-radius: 8px;
          box-shadow: 
            inset 0 2px 6px rgba(0, 0, 0, 0.15),
            0 4px 10px rgba(0, 0, 0, 0.2);
          animation: window-glint 5s ease-in-out infinite;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        @keyframes window-glint {
          0%, 100% { 
            opacity: 0.95; 
          }
          50% { 
            opacity: 1; 
            background: linear-gradient(135deg, 
              rgba(255, 255, 255, 1) 0%, 
              rgba(230, 245, 255, 0.9) 50%,
              rgba(255, 255, 255, 1) 100%); 
          }
        }

        .bus-stripe {
          position: absolute;
          bottom: 28px;
          left: 0;
          right: 0;
          height: 10px;
          background: linear-gradient(90deg, 
            #fbbf24 0%, 
            #f59e0b 25%, 
            #fbbf24 50%, 
            #f59e0b 75%, 
            #fbbf24 100%);
          box-shadow: 
            0 0 20px rgba(251, 191, 36, 0.8),
            inset 0 2px 4px rgba(255, 255, 255, 0.3);
        }

        .bus-door {
          position: absolute;
          left: 18px;
          bottom: 0;
          width: 35px;
          height: 70px;
          background: linear-gradient(135deg, #334155 0%, #1e293b 100%);
          border-radius: 4px 4px 0 0;
          box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.5);
        }

        .bus-top {
          position: absolute;
          width: 260px;
          height: 90px;
          background: linear-gradient(135deg, #0e7490 0%, #0c4a6e 50%, #1d4ed8 100%);
          transform: rotateX(90deg) translateY(-60px) translateZ(60px);
          box-shadow: 0 -15px 40px rgba(0, 0, 0, 0.4);
          border-radius: 8px;
        }

        .bus-back {
          position: absolute;
          width: 50px;
          height: 120px;
          background: linear-gradient(135deg, #0e7490 0%, #1e40af 100%);
          transform: translateZ(-70px) translateX(205px);
          border-radius: 0 12px 12px 0;
          box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.3);
        }

        .bus-wheel-container {
          position: absolute;
          bottom: -25px;
          left: 50%;
          transform: translateX(-50%);
          width: 280px;
          display: flex;
          justify-content: space-between;
          padding: 0 20px;
        }

        .bus-wheel-3d {
          width: 52px;
          height: 52px;
          position: relative;
          transform-style: preserve-3d;
          animation: wheel-rotation 2s linear infinite;
        }

        @keyframes wheel-rotation {
          from { transform: rotateY(0deg); }
          to { transform: rotateY(360deg); }
        }

        .wheel-rim {
          position: absolute;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, 
            #1f2937 0%, 
            #374151 40%, 
            #4b5563 60%,
            #1f2937 100%);
          border-radius: 50%;
          border: 3px solid #6b7280;
          box-shadow: 
            inset 0 0 20px rgba(0, 0, 0, 0.9),
            0 0 25px rgba(0, 0, 0, 0.6),
            0 5px 15px rgba(0, 0, 0, 0.8);
        }

        .wheel-rim::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 18px;
          height: 18px;
          background: radial-gradient(circle, #9ca3af 0%, #6b7280 100%);
          border-radius: 50%;
          box-shadow: 
            0 0 15px rgba(255, 255, 255, 0.4),
            inset 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .wheel-spoke {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 3px;
          height: 85%;
          background: linear-gradient(to bottom, #d1d5db 0%, #9ca3af 50%, #d1d5db 100%);
          transform: translate(-50%, -50%);
          box-shadow: 0 0 5px rgba(255, 255, 255, 0.3);
        }

        .wheel-spoke-2 {
          transform: translate(-50%, -50%) rotate(45deg);
        }

        .wheel-spoke-3 {
          transform: translate(-50%, -50%) rotate(90deg);
        }

        .wheel-spoke-4 {
          transform: translate(-50%, -50%) rotate(135deg);
        }

        .bus-shadow {
          position: absolute;
          bottom: -30px;
          left: 50%;
          transform: translateX(-50%);
          width: 280px;
          height: 35px;
          background: radial-gradient(ellipse, rgba(0, 0, 0, 0.7) 0%, transparent 70%);
          filter: blur(15px);
          animation: shadow-pulse 4s ease-in-out infinite;
        }

        @keyframes shadow-pulse {
          0%, 100% { 
            opacity: 0.6; 
            transform: translateX(-50%) scale(1); 
          }
          50% { 
            opacity: 0.8; 
            transform: translateX(-50%) scale(1.15); 
          }
        }

        .stat-card {
          animation: slide-up 0.8s ease-out backwards;
        }

        @keyframes slide-up {
          from { 
            opacity: 0; 
            transform: translateY(40px) scale(0.9); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }

        .stat-card-inner {
          position: relative;
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(25px);
          border: 2px solid rgba(148, 163, 184, 0.15);
          border-radius: 24px;
          padding: 32px 24px;
          text-align: center;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
        }

        .stat-card:hover .stat-card-inner {
          transform: translateY(-10px) scale(1.02);
          border-color: rgba(148, 163, 184, 0.4);
          background: rgba(15, 23, 42, 0.9);
          box-shadow: 
            0 25px 70px rgba(0, 0, 0, 0.6),
            0 0 0 1px rgba(255, 255, 255, 0.1);
        }

        .stat-icon-wrapper {
          width: 60px;
          height: 60px;
          margin: 0 auto;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 
            0 15px 40px rgba(0, 0, 0, 0.4),
            inset 0 2px 8px rgba(255, 255, 255, 0.2);
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .stat-card:hover .stat-icon-wrapper {
          transform: scale(1.15) rotateZ(8deg);
          box-shadow: 
            0 20px 50px rgba(0, 0, 0, 0.6),
            inset 0 2px 8px rgba(255, 255, 255, 0.3);
        }

        .stat-glow {
          position: absolute;
          inset: -150%;
          opacity: 0;
          filter: blur(60px);
          transition: opacity 0.5s ease;
          pointer-events: none;
        }

        .stat-card:hover .stat-glow {
          opacity: 0.2;
        }

        .feature-pill {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 18px 32px;
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(25px);
          border: 2px solid rgba(148, 163, 184, 0.15);
          border-radius: 60px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .feature-pill::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, 
            rgba(6, 182, 212, 0.1) 0%, 
            transparent 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .feature-pill:hover {
          background: rgba(15, 23, 42, 0.9);
          border-color: rgba(6, 182, 212, 0.6);
          transform: translateX(6px) scale(1.02);
          box-shadow: 
            0 10px 40px rgba(6, 182, 212, 0.3),
            0 0 0 1px rgba(6, 182, 212, 0.2);
        }

        .feature-pill:hover::before {
          opacity: 1;
        }

        .feature-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.4s ease;
        }

        .feature-pill:hover .feature-icon-wrapper {
          transform: scale(1.2) rotate(5deg);
        }

        .auth-button-advanced {
          position: relative;
          padding: 20px 56px;
          font-size: 19px;
          font-weight: 800;
          border: none;
          border-radius: 60px;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          min-width: 220px;
          letter-spacing: 0.5px;
        }

        .auth-button-primary {
          background: linear-gradient(135deg, #06b6d4 0%, #0891b2 50%, #3b82f6 100%);
          color: white;
          box-shadow: 
            0 15px 50px rgba(6, 182, 212, 0.5),
            0 5px 20px rgba(6, 182, 212, 0.3);
        }

        .auth-button-secondary {
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 50%, #ec4899 100%);
          color: white;
          box-shadow: 
            0 15px 50px rgba(139, 92, 246, 0.5),
            0 5px 20px rgba(139, 92, 246, 0.3);
        }

        .auth-button-advanced:hover {
          transform: translateY(-6px) scale(1.02);
        }

        .auth-button-primary:hover {
          box-shadow: 
            0 25px 70px rgba(6, 182, 212, 0.7),
            0 10px 30px rgba(6, 182, 212, 0.5);
        }

        .auth-button-secondary:hover {
          box-shadow: 
            0 25px 70px rgba(139, 92, 246, 0.7),
            0 10px 30px rgba(139, 92, 246, 0.5);
        }

        .auth-button-advanced:active {
          transform: translateY(-3px) scale(1);
        }

        .button-glow {
          position: absolute;
          inset: -3px;
          background: linear-gradient(45deg, 
            transparent 0%, 
            rgba(255, 255, 255, 0.4) 50%, 
            transparent 100%);
          opacity: 0;
          transition: opacity 0.5s ease;
          border-radius: 60px;
          pointer-events: none;
        }

        .button-shine {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.3) 50%,
            transparent 100%);
          transform: translateX(-100%);
          transition: transform 0.6s ease;
        }

        .auth-button-advanced:hover .button-glow {
          opacity: 1;
          animation: button-glow-pulse 2s ease-in-out infinite;
        }

        .auth-button-advanced:hover .button-shine {
          animation: button-shine 1.8s ease-in-out infinite;
        }

        @keyframes button-glow-pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        @keyframes button-shine {
          0% { transform: translateX(-100%) skewX(-20deg); }
          100% { transform: translateX(200%) skewX(-20deg); }
        }

        @media (max-width: 768px) {
          .bus-3d {
            width: 280px;
            height: 180px;
          }

          .bus-main {
            width: 200px;
            height: 100px;
          }

          .stat-card-inner {
            padding: 24px 16px;
          }

          .auth-button-advanced {
            min-width: 180px;
            padding: 16px 40px;
            font-size: 17px;
          }
        }
      `}</style>
    </div>
  );
}