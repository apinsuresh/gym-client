import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, Zap } from 'lucide-react';
import athleteImg from '../assets/athlete.png';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = ({ onStartClick }) => {
  const progressRef = useRef(null);
  const lightsRef = useRef(null);
  const textRef = useRef(null);
  const heroRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Initial load animation
      tl.fromTo(headlineRef.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.5 })
        .fromTo(textRef.current, { opacity: 0 }, { opacity: 1, stagger: 0.2 }, "-=0.5");

      // Scroll triggering: Brighten lights and increase progress bar
      gsap.to(lightsRef.current, {
        opacity: 1,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to(progressRef.current, {
        width: '100%',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }, heroRef);

    return () => ctx.revert(); // clean up
  }, []);

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero-background">
        <img src={athleteImg} alt="Elite Training" className="hero-img" />
        <div className="hero-overlay"></div>
        <div className="hero-lights" ref={lightsRef}></div>
      </div>

      <div className="container hero-content">
        <div className="hero-left">
          <div className="hero-badges">
            <span className="badge"><Zap size={14} /> ELITE RESULTS ONLY</span>
          </div>
          <h1 ref={headlineRef}>
            WEAKNESS <br />
            <span className="accent-red glow-text-red">ENDS HERE.</span>
          </h1>
          <div ref={textRef}>
            <p className="hero-subtext">
              Build strength, discipline, and a body that commands respect. 
              The journey to your ultimate self starts now.
            </p>
            <div className="hero-actions">
              <button 
                className="btn btn-primary"
                onClick={onStartClick}
              >
                START YOUR TRANSFORMATION <ChevronRight />
              </button>
              <button 
                className="btn btn-outline"
                onClick={() => document.getElementById('membership')?.scrollIntoView({ behavior: 'smooth' })}
              >
                VIEW MEMBERSHIP
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="transformation-progress">
        <div className="progress-label">YOUR TRANSFORMATION JOURNEY</div>
        <div className="progress-bar-container">
          <div className="progress-bar" ref={progressRef}></div>
        </div>
        <div className="progress-level">
          STRENGTH LEVEL: <span className="level-value">EVOLVING...</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
