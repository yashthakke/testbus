import React, { useState, useEffect } from 'react';

export const BusBookingLoader = ()=> {
  const [progress, setProgress] = useState(0);
  const [showOptions, setShowOptions] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowOptions(true), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    // Simulate navigation
    setTimeout(() => {
      alert(`Redirecting to ${role} ${role === 'company' ? 'Portal' : 'Login'}...`);
    }, 800);
  };

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {/* Animated gradient orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-40 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />
        
        {/* Stars */}
        {[...Array(80)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-twinkle"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 3 + 's',
              animationDuration: Math.random() * 2 + 1 + 's'
            }}
          />
        ))}
      </div>

      {/* Animated cityscape */}
      <div className="absolute bottom-32 left-0 right-0 flex items-end justify-center gap-2 px-4 opacity-20">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-t-lg animate-fadeInUp"
            style={{
              width: Math.random() * 40 + 30 + 'px',
              height: Math.random() * 100 + 80 + 'px',
              animationDelay: i * 0.1 + 's'
            }}
          />
        ))}
      </div>

      {/* Animated road */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-800 to-gray-900 overflow-hidden shadow-2xl">
        <div className="absolute top-1/2 left-0 right-0 h-2 bg-yellow-400 transform -translate-y-1/2 shadow-lg">
          <div className="flex h-full animate-roadLine">
            {[...Array(30)].map((_, i) => (
              <div key={i} className="w-16 h-full bg-yellow-400 mr-12" />
            ))}
          </div>
        </div>
        
        {/* Road texture lines */}
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute top-0 left-0 right-0 h-px bg-gray-700" style={{ top: `${i * 20}%` }} />
        ))}
      </div>

      {/* Main animated bus */}
      <div className="absolute bottom-32 left-0 right-0 flex justify-center animate-busEnter">
        <div className="relative animate-busFloat">
          {/* Bus shadow */}
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-64 h-4 bg-black opacity-30 rounded-full blur-md animate-pulse" />
          
          {/* Bus body */}
          <div className="relative w-72 h-36 bg-gradient-to-br from-orange-500 via-red-500 to-red-600 rounded-2xl shadow-2xl transform transition-transform hover:scale-105">
            {/* Shine effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white to-transparent opacity-20 rounded-2xl animate-shimmer" />
            
            {/* Top stripe */}
            <div className="absolute top-0 left-0 right-0 h-3 bg-yellow-400 rounded-t-2xl" />
            
            {/* Windows */}
            <div className="absolute top-6 left-10 right-10 flex gap-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex-1 h-14 bg-gradient-to-b from-sky-300 to-sky-500 rounded-lg shadow-inner animate-windowGlow" style={{ animationDelay: i * 0.3 + 's' }}>
                  <div className="w-full h-1/2 bg-gradient-to-b from-white to-transparent opacity-50 rounded-t-lg" />
                </div>
              ))}
            </div>
            
            {/* Front headlights */}
            <div className="absolute top-24 left-2 w-8 h-6 bg-yellow-300 rounded-lg animate-pulse shadow-lg shadow-yellow-500" />
            <div className="absolute top-24 left-12 w-8 h-6 bg-yellow-300 rounded-lg animate-pulse shadow-lg shadow-yellow-500" style={{ animationDelay: '0.5s' }} />
            
            {/* Door */}
            <div className="absolute top-24 left-24 w-14 h-12 bg-gray-800 rounded-lg border-2 border-gray-600">
              <div className="absolute top-1/2 right-2 w-1 h-4 bg-gray-400 rounded transform -translate-y-1/2" />
            </div>
            
            {/* Middle stripe */}
            <div className="absolute top-1/2 left-0 right-0 h-2 bg-yellow-400 transform -translate-y-1/2 shadow" />
            
            {/* Brand text on bus */}
            <div className="absolute bottom-4 right-8 text-white font-bold text-xs opacity-80">BusGO</div>
          </div>
          
          {/* Wheels with better animation */}
          <div className="absolute -bottom-6 left-16 w-14 h-14 bg-gray-900 rounded-full border-4 border-gray-700 animate-wheelSpin shadow-lg">
            <div className="absolute inset-2 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full">
              <div className="absolute top-1/2 left-1/2 w-1 h-full bg-gray-400 transform -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute top-1/2 left-1/2 w-full h-1 bg-gray-400 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>
          <div className="absolute -bottom-6 right-16 w-14 h-14 bg-gray-900 rounded-full border-4 border-gray-700 animate-wheelSpin shadow-lg">
            <div className="absolute inset-2 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full">
              <div className="absolute top-1/2 left-1/2 w-1 h-full bg-gray-400 transform -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute top-1/2 left-1/2 w-full h-1 bg-gray-400 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>
          
          {/* Exhaust smoke */}
          <div className="absolute -right-4 top-8 flex flex-col gap-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-4 h-4 bg-gray-400 rounded-full opacity-40 animate-smoke" style={{ animationDelay: i * 0.5 + 's' }} />
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        {!showOptions ? (
          <>
            {/* Logo with enhanced animation */}
            <div className="mb-8 animate-logoEntry">
              <div className="text-7xl font-black text-white mb-3 tracking-wider drop-shadow-2xl">
                <span className="inline-block animate-bounce" style={{ animationDelay: '0s' }}>B</span>
                <span className="inline-block animate-bounce" style={{ animationDelay: '0.1s' }}>u</span>
                <span className="inline-block animate-bounce" style={{ animationDelay: '0.2s' }}>s</span>
                <span className="text-yellow-400 inline-block animate-bounce" style={{ animationDelay: '0.3s' }}>G</span>
                <span className="text-yellow-400 inline-block animate-bounce" style={{ animationDelay: '0.4s' }}>O</span>
              </div>
              <div className="text-2xl text-pink-200 text-center font-light tracking-wide animate-pulse">
                Your Journey, Our Passion
              </div>
            </div>

            {/* Loading text with animation */}
            <div className="mt-20 mb-8">
              <div className="text-white text-3xl font-bold animate-textGlow">
                {progress < 100 ? 'Preparing Your Journey' : 'Ready to Go'}
                <span className="inline-block animate-dots">...</span>
              </div>
            </div>

            {/* Enhanced progress bar */}
            <div className="w-96 h-4 bg-gray-800 bg-opacity-50 rounded-full overflow-hidden shadow-2xl backdrop-blur-sm border border-white border-opacity-20">
              <div 
                className="h-full bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 rounded-full transition-all duration-300 ease-out relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 animate-progressShine" />
              </div>
            </div>

            {/* Percentage with animation */}
            <div className="mt-6 text-yellow-300 text-2xl font-bold animate-bounce">
              {progress}%
            </div>

            {/* Feature icons with stagger animation */}
            <div className="flex gap-12 mt-16">
              {[
                { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', text: 'Quick Booking', delay: '0s' },
                { icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', text: 'Safe Journey', delay: '0.2s' },
                { icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', text: 'Best Price', delay: '0.4s' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center animate-featureSlide" style={{ animationDelay: item.delay }}>
                  <div className="w-20 h-20 bg-white bg-opacity-10 backdrop-blur-md rounded-full flex items-center justify-center mb-3 hover:bg-opacity-20 transition-all hover:scale-110 border border-white border-opacity-20 shadow-xl">
                    <svg className="w-10 h-10 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                  </div>
                  <span className="text-white text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="animate-fadeIn">
            {/* Welcome message */}
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold text-white mb-4 drop-shadow-lg animate-slideDown">
                Welcome to BusGO!
              </h2>
              <p className="text-xl text-pink-200 animate-slideDown" style={{ animationDelay: '0.2s' }}>
                Choose how you'd like to continue
              </p>
            </div>

            {/* Role selection cards */}
            <div className="flex gap-8 mb-8">
              {/* User Card */}
              <div
                onClick={() => handleRoleSelect('user')}
                className={`group relative w-80 h-96 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl shadow-2xl cursor-pointer transform transition-all duration-500 hover:scale-105 hover:rotate-1 animate-cardSlideIn ${selectedRole === 'user' ? 'scale-105 ring-4 ring-yellow-400' : ''}`}
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300" />
                
                <div className="relative h-full flex flex-col items-center justify-center p-8">
                  {/* Icon */}
                  <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-opacity-30 transition-all">
                    <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  
                  <h3 className="text-4xl font-bold text-white mb-4">I'm a User</h3>
                  <p className="text-center text-white text-lg mb-6 opacity-90">
                    Book your next bus journey with ease
                  </p>
                  
                  <div className="space-y-3 text-white text-sm">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Easy ticket booking</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Track your buses</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Best deals & offers</span>
                    </div>
                  </div>
                  
                  <button className="mt-8 px-8 py-3 bg-white text-purple-600 rounded-full font-bold text-lg hover:bg-yellow-300 hover:text-purple-800 transition-all transform hover:scale-110 shadow-lg">
                    Continue
                  </button>
                </div>
              </div>

              {/* Company Card */}
              <div
                onClick={() => handleRoleSelect('company')}
                className={`group relative w-80 h-96 bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl shadow-2xl cursor-pointer transform transition-all duration-500 hover:scale-105 hover:-rotate-1 animate-cardSlideIn ${selectedRole === 'company' ? 'scale-105 ring-4 ring-yellow-400' : ''}`}
                style={{ animationDelay: '0.2s' }}
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300" />
                
                <div className="relative h-full flex flex-col items-center justify-center p-8">
                  {/* Icon */}
                  <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-opacity-30 transition-all">
                    <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  
                  <h3 className="text-4xl font-bold text-white mb-4">I'm a Company</h3>
                  <p className="text-center text-white text-lg mb-6 opacity-90">
                    Manage your fleet and operations
                  </p>
                  
                  <div className="space-y-3 text-white text-sm">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Fleet management</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Route optimization</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Real-time analytics</span>
                    </div>
                  </div>
                  
                  <button className="mt-8 px-8 py-3 bg-white text-red-600 rounded-full font-bold text-lg hover:bg-yellow-300 hover:text-red-800 transition-all transform hover:scale-110 shadow-lg">
                    Continue
                  </button>
                </div>
              </div>
            </div>

            {/* Additional option */}
            <div className="text-center animate-fadeIn" style={{ animationDelay: '0.6s' }}>
              <p className="text-white text-lg mb-2">Already have an account?</p>
              <button className="text-yellow-300 font-semibold text-xl hover:text-yellow-400 transition-colors underline">
                Sign In Here
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        @keyframes roadLine {
          0% { transform: translateX(0); }
          100% { transform: translateX(-112px); }
        }

        @keyframes busEnter {
          0% { transform: translateX(-200%); }
          100% { transform: translateX(0); }
        }

        @keyframes busFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes wheelSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes windowGlow {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }

        @keyframes smoke {
          0% { transform: translateX(0) translateY(0) scale(1); opacity: 0.6; }
          100% { transform: translateX(-30px) translateY(-20px) scale(1.5); opacity: 0; }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @keyframes progressShine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }

        @keyframes logoEntry {
          0% { opacity: 0; transform: scale(0.5) rotate(-10deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }

        @keyframes textGlow {
          0%, 100% { text-shadow: 0 0 10px rgba(255, 255, 255, 0.5); }
          50% { text-shadow: 0 0 20px rgba(255, 255, 255, 0.8), 0 0 30px rgba(255, 255, 255, 0.6); }
        }

        @keyframes dots {
          0%, 20% { content: '.'; }
          40% { content: '..'; }
          60%, 100% { content: '...'; }
        }

        @keyframes featureSlide {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }

        @keyframes slideDown {
          0% { opacity: 0; transform: translateY(-30px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes cardSlideIn {
          0% { opacity: 0; transform: translateY(50px) scale(0.9); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }

        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-roadLine {
          animation: roadLine 1.5s linear infinite;
        }

        .animate-busEnter {
          animation: busEnter 2s ease-out;
        }

        .animate-busFloat {
          animation: busFloat 3s ease-in-out infinite;
        }

        .animate-wheelSpin {
          animation: wheelSpin 0.4s linear infinite;
        }

        .animate-windowGlow {
          animation: windowGlow 2s ease-in-out infinite;
        }

        .animate-smoke {
          animation: smoke 2s ease-out infinite;
        }

        .animate-shimmer {
          animation: shimmer 3s infinite;
        }

        .animate-progressShine {
          animation: progressShine 2s infinite;
        }

        .animate-logoEntry {
          animation: logoEntry 1s ease-out;
        }

        .animate-textGlow {
          animation: textGlow 2s ease-in-out infinite;
        }

        .animate-dots::after {
          content: '...';
          animation: dots 1.5s steps(4, end) infinite;
        }

        .animate-featureSlide {
          animation: featureSlide 0.8s ease-out forwards;
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }

        .animate-slideDown {
          animation: slideDown 0.8s ease-out forwards;
        }

        .animate-cardSlideIn {
          animation: cardSlideIn 0.8s ease-out forwards;
        }

        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }

        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}