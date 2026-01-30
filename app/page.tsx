'use client'

import { Heart, Calendar, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function AnniversaryPage() {
  const [days, setDays] = useState(0)

  useEffect(() => {
    setDays(1)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-accent/5 overflow-hidden">
      {/* Animated floating hearts background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-accent opacity-30 animate-float" style={{ animationDuration: '6s' }}>
          <Heart className="w-8 h-8" fill="currentColor" />
        </div>
        <div className="absolute top-40 right-20 text-accent opacity-20 animate-float" style={{ animationDuration: '7s', animationDelay: '0.5s' }}>
          <Heart className="w-6 h-6" fill="currentColor" />
        </div>
        <div className="absolute bottom-40 left-1/4 text-accent opacity-25 animate-float" style={{ animationDuration: '8s', animationDelay: '1s' }}>
          <Heart className="w-7 h-7" fill="currentColor" />
        </div>
        <div className="absolute bottom-20 right-10 text-accent opacity-30 animate-float" style={{ animationDuration: '9s', animationDelay: '1.5s' }}>
          <Heart className="w-8 h-8" fill="currentColor" />
        </div>
        <div className="absolute top-1/2 left-1/3 text-accent opacity-20 animate-float" style={{ animationDuration: '7.5s', animationDelay: '2s' }}>
          <Heart className="w-5 h-5" fill="currentColor" />
        </div>
        <div className="absolute top-1/3 right-1/3 text-accent opacity-25 animate-float" style={{ animationDuration: '6.5s', animationDelay: '2.5s' }}>
          <Heart className="w-6 h-6" fill="currentColor" />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-2xl mx-auto">
          {/* Header with celebration */}
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center justify-center gap-2 mb-4 animate-bounce" style={{ animationDuration: '2s' }}>
              <Sparkles className="w-6 h-6 text-accent animate-spin" style={{ animationDuration: '3s' }} />
              <span className="text-accent font-serif text-lg">One Month</span>
              <Sparkles className="w-6 h-6 text-accent animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
            </div>
            <h1 className="font-serif text-6xl md:text-7xl text-primary mb-4 leading-tight text-balance animate-slide-down">
              Happy Anniversary
            </h1>
            <p className="text-foreground/70 text-xl md:text-2xl font-light animate-fade-in-delayed">
              A month of love, laughter, and wonderful memories
            </p>
          </div>

          {/* Main content card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-12 border border-border animate-scale-in">
            <div className="mb-8">
              <div className="flex items-center justify-center gap-3 mb-6 animate-fade-in-delayed" style={{ animationDelay: '0.2s' }}>
                <Calendar className="w-5 h-5 text-accent animate-pulse" />
                <span className="text-foreground/60 font-light">One Month Together</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-primary mb-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                You make every day special
              </h2>
              <p className="text-foreground/70 leading-relaxed text-lg mb-6 animate-fade-in-delayed" style={{ animationDelay: '0.4s' }}>
                From the moment you came into my life, everything changed. These past 30 days have been filled with genuine laughter, heartfelt conversations, and simple moments that mean everything. Thank you for being exactly who you are.
              </p>
              <div className="bg-accent/5 rounded-2xl p-6 my-6 border border-accent/20 animate-fade-in-delayed" style={{ animationDelay: '0.5s' }}>
                <p className="text-foreground text-lg leading-relaxed italic font-light">
                  "Every moment with you feels like home. Your smile melts my heart, your laugh is my favorite song, and your presence makes everything feel right. I'm falling deeper in love with you every single day."
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
              <div className="text-center animate-fade-in-delayed p-4 rounded-lg hover:bg-accent/5 transition-colors" style={{ animationDelay: '0.6s' }}>
                <Heart className="w-8 h-8 text-accent mx-auto mb-3 animate-heartbeat" fill="currentColor" />
                <h3 className="font-serif text-primary text-lg mb-2">Care</h3>
                <p className="text-foreground/60 text-sm">Your thoughtfulness brightens my days and reminds me why I love you</p>
              </div>
              <div className="text-center animate-fade-in-delayed p-4 rounded-lg hover:bg-accent/5 transition-colors" style={{ animationDelay: '0.7s' }}>
                <Sparkles className="w-8 h-8 text-accent mx-auto mb-3 animate-spin" style={{ animationDuration: '3s' }} />
                <h3 className="font-serif text-primary text-lg mb-2">Joy</h3>
                <p className="text-foreground/60 text-sm">You bring out the best in me and make every moment beautiful</p>
              </div>
              <div className="text-center animate-fade-in-delayed p-4 rounded-lg hover:bg-accent/5 transition-colors" style={{ animationDelay: '0.8s' }}>
                <Heart className="w-8 h-8 text-accent mx-auto mb-3 animate-heartbeat" fill="currentColor" />
                <h3 className="font-serif text-primary text-lg mb-2">Love</h3>
                <p className="text-foreground/60 text-sm">Growing stronger and deeper with every passing day</p>
              </div>
            </div>

            {/* CTA Button */}
            <button className="mt-8 px-8 py-4 bg-primary text-primary-foreground rounded-full font-serif text-lg hover:shadow-lg transition-all duration-300 animate-fade-in-delayed hover:scale-105" style={{ animationDelay: '0.9s' }}>
              Here&apos;s to Many More
            </button>
          </div>

          {/* Footer message */}
          <div className="text-center animate-fade-in-delayed" style={{ animationDelay: '1s' }}>
            <p className="text-foreground/50 italic text-base mb-4">
              "One month down, a lifetime to go..."
            </p>
            <p className="text-foreground/60 text-sm mb-4 leading-relaxed max-w-md mx-auto">
              Thank you for choosing me every single day. For your love, your laughter, and for making my life infinitely better. I can't wait to celebrate many more anniversaries with you.
            </p>
            <div className="flex items-center justify-center gap-2 animate-pulse">
              <Heart className="w-5 h-5 text-accent fill-accent animate-heartbeat" style={{ animationDelay: '0s' }} />
              <Heart className="w-5 h-5 text-accent fill-accent animate-heartbeat" style={{ animationDelay: '0.1s' }} />
              <Heart className="w-5 h-5 text-accent fill-accent animate-heartbeat" style={{ animationDelay: '0.2s' }} />
            </div>
          </div>
        </div>
      </div>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in-delayed {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
        
        @keyframes heartbeat {
          0%, 100% {
            transform: scale(1);
          }
          25% {
            transform: scale(1.2);
          }
          50% {
            transform: scale(1);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-fade-in-delayed {
          animation: fade-in-delayed 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slide-down {
          animation: slide-down 0.8s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-scale-in {
          animation: scale-in 0.6s ease-out;
        }
        
        .animate-float {
          animation: float ease-in-out infinite;
        }
        
        .animate-heartbeat {
          animation: heartbeat 1.5s ease-in-out infinite;
        }
      `}</style>
    </main>
  )
}
