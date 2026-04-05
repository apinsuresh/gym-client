import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Users, Activity, Flame, Dumbbell, 
  ChevronRight, Award, Shield, Layout,
  Calendar, MapPin, Phone, MessageSquare, Send
} from 'lucide-react';
import './MainContent.css';
import transformation1 from '../assets/transformation1.png';

gsap.registerPlugin(ScrollTrigger);

const MainContent = ({ onRegisterClick }) => {
  const statsRef = useRef(null);
  const mainRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Stats Counter Animation
      if (statsRef.current) {
        const stats = statsRef.current.querySelectorAll('.stat-number');
        stats.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target'));
          gsap.fromTo(stat, { innerText: 0 }, {
            innerText: target,
            duration: 2,
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: stat,
              start: 'top 80%',
            }
          });
        });
      }

      // Fade in sections
      gsap.utils.toArray('.reveal').forEach(section => {
        gsap.fromTo(section, { y: 100, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          }
        });
      });
    }, mainRef);

    return () => ctx.revert(); // cleanup
  }, []);

  return (
    <main className="main-content" ref={mainRef}>
      
      {/* 1. TRANSFORMATION PATH */}
      <section id="path" className="section path-section reveal">
        <div className="container">
          <div className="section-header center">
            <h4 className="accent-cyan">STAGES OF POWER</h4>
            <h2>YOUR TRANSFORMATION <span className="accent-red">PATH</span></h2>
          </div>
          
          <div className="path-grid">
            {[
              { stage: "Stage 1", name: "Awaken", desc: "Break the cycle. Awaken the dormant strength within you and set your foundation.", level: "Beginner" },
              { stage: "Stage 2", name: "Build", desc: "Forging the steel. Intense focus on muscle development and structural integrity.", level: "Developing" },
              { stage: "Stage 3", name: "Dominate", desc: "Pushing limits. Advanced techniques to master your body and command respect.", level: "Advanced" },
              { stage: "Stage 4", name: "Become Elite", desc: "Peak performance. Achieving a level of fitness elite athletes strive for.", level: "Peak" }
            ].map((p, i) => (
              <div key={i} className="path-card">
                <div className="card-stage">{p.stage}</div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="card-level">{p.level}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. GYM EXPERIENCE FEATURES */}
      <section id="experience" className="section experience-section reveal">
        <div className="container">
          <div className="section-header">
            <h4 className="accent-cyan">WORLD CLASS FACILITY</h4>
            <h2>THE ELITE <span className="accent-red">EXPERIENCE</span></h2>
          </div>
          
          <div className="feature-cards">
            {[
              { icon: <Award />, title: "Elite Equipment", desc: "Premium specialized gear designed for maximum muscle engagement." },
              { icon: <Users />, title: "Professional Trainers", desc: "Expert coaches with proven track records in transformation." },
              { icon: <Activity />, title: "Fitness Community", desc: "A brotherhood of athletes pushing each other to greatness." },
              { icon: <Shield />, title: "Personalized Plans", desc: "Customized protocols tailored to your unique biology." }
            ].map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LIVE ENERGY STATS */}
      <section className="live-energy" ref={statsRef}>
        <div className="container stats-grid">
          {[
            { icon: <Users />, label: "Members Trained Today", target: 842 },
            { icon: <Flame />, label: "Calories Burned", target: 52400 },
            { icon: <Activity />, label: "Active Trainers", target: 24 },
            { icon: <Dumbbell />, label: "Workouts Completed", target: 12500 }
          ].map((s, i) => (
            <div key={i} className="stat-card">
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-number" data-target={s.target}>0</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TRANSFORMATION GALLERY (BEFORE/AFTER) */}
      <section className="section gallery-section reveal">
        <div className="container">
          <div className="section-header center">
            <h4 className="accent-cyan">REAL RESULTS</h4>
            <h2>MEMBER <span className="accent-red">TRANSFORMATIONS</span></h2>
          </div>
          
          <div className="before-after-container">
            <div className="ba-image">
               <img src={transformation1} alt="Transformation result" />
               <div className="ba-labels">
                 <span className="ba-label">BEFORE</span>
                 <span className="ba-label) ">AFTER</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRAINER SPOTLIGHT */}
      <section id="trainers" className="section trainers-section reveal">
        <div className="container">
          <div className="section-header">
            <h4 className="accent-cyan">MEET THE COACHES</h4>
            <h2>ELITE <span className="accent-red">LEADERS</span></h2>
          </div>
          
          <div className="trainers-grid">
            {[
              { name: "John 'Iron' Wick", role: "Strength & Conditioning", exp: "12 Years" },
              { name: "Sarah 'Peak' Miller", role: "Body Transformation", exp: "8 Years" },
              { name: "Alex 'Power' Chen", role: "Hypertrophy Specialist", exp: "15 Years" }
            ].map((t, i) => (
              <div key={i} className="trainer-card">
                <div className="trainer-img-placeholder"></div>
                <h3>{t.name}</h3>
                <p className="trainer-role">{t.role}</p>
                <p className="trainer-exp">{t.exp} Experience</p>
                <button className="btn btn-outline btn-sm">VIEW PHILOSOPHY</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEMBERSHIP PRICING */}
      <section id="membership" className="section pricing-section reveal">
        <div className="container">
          <div className="section-header center">
            <h4 className="accent-cyan">CHOOSE YOUR PROGRAM</h4>
            <h2>MEMBERSHIP <span className="accent-red">PLANS</span></h2>
          </div>
          
          <div className="pricing-grid">
            {[
              { plan: "Starter Plan", price: "$49", features: ["Standard Equipment", "Gym Access (8am-8pm)", "Group Classes", "Locker Access"] },
              { plan: "Athlete Plan", price: "$89", features: ["24/7 Access", "All Premium Gear", "Personal Trainer (2x/mo)", "Diet Protocol"], popular: true },
              { plan: "Elite Plan", price: "$149", features: ["24/7 VIP Access", "Unlimited PT", "Bio-tracking Reports", "Private Recovery Suite"] }
            ].map((p, i) => (
              <div key={i} className={`pricing-card ${p.popular ? 'popular' : ''}`}>
                {p.popular && <div className="popular-tag">MOST POPULAR</div>}
                <h3>{p.plan}</h3>
                <div className="price">{p.price}<span>/mo</span></div>
                <ul>
                  {p.features.map((f, j) => <li key={j}><ChevronRight size={14} /> {f}</li>)}
                </ul>
                <button 
                  className={`btn ${p.popular ? 'btn-primary' : 'btn-outline'}`}
                  onClick={onRegisterClick}
                >
                  GET STARTED
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 30-DAY CHALLENGE */}
      <section className="section challenge-section">
        <div className="container challenge-container reveal">
          <div className="challenge-content">
             <h4 className="accent-cyan">ARE YOU READY?</h4>
             <h2>CAN YOU SURVIVE <span className="accent-red">30 DAYS?</span></h2>
             <p>Join our most intense transformation challenge. Full training protocol, meal plans, and daily accountability.</p>
             <div className="challenge-form-wrapper">
               <input type="email" placeholder="Your Email Address" className="challenge-input" />
               <button 
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  onRegisterClick();
                }}
               >
                 JOIN CHALLENGE
               </button>
             </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER / CONTACT */}
      <footer className="footer">
        <div className="container foot-grid">
          <div className="foot-info">
             <div className="logo">GYM<span className="accent-cyan">ELITE</span></div>
             <p>Transforming lives through strength and discipline since 2012.</p>
             <div className="social-links">
               <MessageSquare size={20} /> <Send size={20} /> <Layout size={20} />
             </div>
          </div>
          
          <div className="foot-contact">
             <h3>CONTACT US</h3>
             <p><MapPin size={16} /> 123 Elite Way, Fitness Plaza</p>
             <p><Phone size={16} /> +1 (555) 000-POWER</p>
             <button className="btn btn-primary btn-sm mt-3">WHATSAPP US</button>
          </div>
          
          <div className="foot-map">
             <div className="map-placeholder">MAP LOCATION</div>
          </div>
        </div>
        <div className="foot-bottom">
           &copy; 2026 GYM ELITE. ALL RIGHTS RESERVED.
        </div>
      </footer>

    </main>
  );
};

export default MainContent;
