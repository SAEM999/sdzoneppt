
import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronLeft, ChevronRight, TrendingUp, Sparkles, Code, Database, Users, Rocket,
  DollarSign, Calendar, Target, Lightbulb, Zap, GitBranch
} from 'lucide-react';

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 0,
      title: "SDZone.shop",
      subtitle: "Trading Indicator Marketplace Platform",
      content: "A Full-Stack Web Application Project",
      gradient: "from-purple-600 via-pink-600 to-red-600",
      icon: TrendingUp,
      team: true
    },
    {
      id: 1,
      title: "Problem Statement",
      subtitle: "Why We Built This",
      points: [
        "Traders struggle to find quality indicators",
        "Complex Pine Script code sharing is difficult",
        "No proper marketplace for custom indicators",
        "Manual payment & access management issues"
      ],
      gradient: "from-red-600 via-orange-600 to-yellow-600",
      icon: Target
    },
    {
      id: 2,
      title: "Our Solution",
      subtitle: "SDZone Platform",
      points: [
        "Web-based indicator marketplace",
        "Automated payment & access system",
        "Direct TradingView integration",
        "User-friendly dashboard interface"
      ],
      gradient: "from-blue-600 via-cyan-600 to-teal-600",
      icon: Lightbulb
    },
    {
      id: 3,
      title: "System Architecture",
      subtitle: "How It Works",
      workflow: true,
      gradient: "from-cyan-600 via-blue-600 to-indigo-600",
      icon: GitBranch
    },
    {
      id: 4,
      title: "System Flow Diagram",
      subtitle: "Complete Data Flow",
      flowDiagram: true,
      gradient: "from-teal-600 via-cyan-600 to-blue-600",
      icon: GitBranch
    },
    {
      id: 5,
      title: "Technical Implementation",
      subtitle: "Technologies Used",
      tech: [
        { name: "HTML/CSS", color: "bg-orange-500", desc: "Frontend UI" },
        { name: "JavaScript", color: "bg-yellow-500", desc: "Client Logic" },
        { name: "Node.js", color: "bg-green-600", desc: "Backend Server" },
        { name: "MongoDB", color: "bg-green-700", desc: "Database" },
        { name: "Razorpay API", color: "bg-indigo-600", desc: "Payment Gateway" },
        { name: "Pine Script", color: "bg-purple-600", desc: "Indicators" }
      ],
      gradient: "from-indigo-600 via-purple-600 to-pink-600",
      icon: Code
    },
    {
      id: 6,
      title: "Key Features Implemented",
      subtitle: "What We Built",
      points: [
        "User authentication & authorization system",
        "Razorpay payment integration",
        "MongoDB database for user & transaction data",
        "Automated TradingView access management"
      ],
      gradient: "from-green-600 via-emerald-600 to-teal-600",
      icon: Zap
    },
    {
      id: 7,
      title: "Database Schema",
      subtitle: "MongoDB Collections",
      database: true,
      gradient: "from-purple-600 via-indigo-600 to-blue-600",
      icon: Database
    },
    {
      id: 8,
      title: "Challenges Faced",
      subtitle: "Problem Solving",
      points: [
        "Integrating Razorpay payment callbacks",
        "Securing user data & transactions",
        "Managing TradingView API limitations",
        "Handling asynchronous operations"
      ],
      gradient: "from-orange-600 via-red-600 to-pink-600",
      icon: Target
    },
    {
      id: 9,
      title: "Future Enhancements",
      subtitle: "Roadmap",
      features: [
        { 
          icon: DollarSign, 
          text: "Money Management Tool", 
          desc: "Portfolio tracking system",
          link: "https://money-managerr-woad.vercel.app/" // added link
        },
        { 
          icon: Calendar, 
          text: "SchedulX", 
          desc: "Trading scheduler app" 
        }
      ],
      gradient: "from-pink-600 via-rose-600 to-red-600",
      icon: Rocket
    },
    {
      id: 10,
      title: "Learning Outcomes",
      subtitle: "What We Gained",
      points: [
        "Full-stack web development experience",
        "Payment gateway integration skills",
        "Database design & management",
        "Real-world problem solving"
      ],
      gradient: "from-green-600 via-teal-600 to-cyan-600",
      icon: Sparkles
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToSlide = (index) => setCurrentSlide(index);

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  // Refs and touch handlers for swipe support
  const containerRef = useRef(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleTouchStart = (e) => {
      touchStartX.current = e.touches[0].clientX;
    };
    const handleTouchEnd = (e) => {
      if (touchStartX.current == null) return;
      const touchEndX = e.changedTouches?.[0]?.clientX ?? null;
      if (touchEndX == null) return;
      const delta = touchStartX.current - touchEndX;
      const threshold = 50;
      if (delta > threshold) nextSlide();
      else if (delta < -threshold) prevSlide();
      touchStartX.current = null;
    };

    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">

      {/* MAIN SLIDE AREA */}
      <div
        ref={containerRef}
        className={`flex-1 bg-gradient-to-br ${slide.gradient} relative overflow-hidden`}>

        {/* CONTENT */}
        <div className="relative z-10 h-full p-10 flex flex-col items-center justify-center text-center select-none">

          {/* ICON */}
          <Icon size={60} className="mx-auto mb-6" />

          {/* TITLE */}
          <h1 className="text-5xl font-bold mb-4">{slide.title}</h1>

          {/* SUBTITLE */}
          <p className="text-2xl text-white/80 mb-6">{slide.subtitle}</p>

          {/* CONTENT */}
          {slide.content && <p className="text-xl">{slide.content}</p>}

          {/* TEAM MEMBERS */}
          {slide.team && (
            <div className="flex gap-10 mt-8">
              <div>
                <Users size={40} className="mx-auto" />
                <p className="font-bold">Ashish</p>
                <p className="text-white/60">Developer</p>
              </div>
              <div>
                <Users size={40} className="mx-auto" />
                <p className="font-bold">Saem</p>
                <p className="text-white/60">Developer</p>
              </div>
            </div>
          )}

          {/* FLOW DIAGRAM */}
          {slide.flowDiagram && (
            <div className="mt-8 space-y-4 text-lg">
              <p>User (Browser)</p>
              <p>↓</p>
              <p>Backend Server – Node.js + Express</p>
              <p>↓</p>
              <p>Authentication / MongoDB / Razorpay / TradingView</p>
              <p>↓</p>
              <p>Response sent back to User</p>
            </div>
          )}

          {/* WORKFLOW */}
          {slide.workflow && (
            <div className="text-left mt-6 space-y-4 text-lg">
              <p>1. User Registration – login/signup</p>
              <p>2. Browse Indicators – view pricing</p>
              <p>3. Payment – Razorpay</p>
              <p>4. TradingView Access Granted</p>
            </div>
          )}

          {/* DATABASE SCHEMA */}
          {slide.database && (
            <div className="text-left mt-6 space-y-4 text-lg">
              <p><strong>Users Collection</strong></p>
              <p>Name, Email, Password, TradingView ID</p>

              <p><strong>Subscriptions</strong></p>
              <p>UserID, Plan, Status, Dates</p>

              <p><strong>Transactions</strong></p>
              <p>UserID, Amount, Status, PaymentID</p>
            </div>
          )}

          {/* TECH STACK */}
          {slide.tech && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {slide.tech.map((tech, idx) => (
                <div 
                  key={idx} 
                  className={`p-4 rounded-xl ${tech.color} text-black font-bold`}
                >
                  {tech.name} – {tech.desc}
                </div>
              ))}
            </div>
          )}

          {/* BULLET POINTS */}
          {slide.points && (
            <div className="mt-6 space-y-3 text-xl">
              {slide.points.map((point, idx) => (
                <p key={idx}>{point}</p>
              ))}
            </div>
          )}

          {/* FUTURE FEATURES */}
          {slide.features && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {slide.features.map((feature, idx) => {
                const FeatureIcon = feature.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 bg-white/10 rounded-xl cursor-pointer"
                    onClick={() => feature.link && window.open(feature.link, "_blank")}
                  >
                    <FeatureIcon size={40} className="mx-auto mb-2" />
                    <p className="font-bold">{feature.text}</p>
                    <p className="text-white/70">{feature.desc}</p>
                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* NAVIGATION */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          tabIndex={0}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-50 p-4 rounded-full pointer-events-auto"
          style={{ background: 'rgba(255,255,255,0.08)' }}
        >
          <ChevronLeft size={40} />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          tabIndex={0}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-50 p-4 rounded-full pointer-events-auto"
          style={{ background: 'rgba(255,255,255,0.08)' }}
        >
          <ChevronRight size={40} />
        </button>

      </div>

      {/* BOTTOM BAR */}
      <div className="bg-gray-900 p-4 text-center">
        <p className="text-white text-lg">
          {currentSlide + 1} / {slides.length}
        </p>
      </div>
    </div>
  );
};

export default Presentation;

