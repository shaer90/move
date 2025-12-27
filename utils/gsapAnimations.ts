import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Fade in animation
export const fadeIn = (element: string | Element, options = {}) => {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      ...options,
    }
  );
};

// Fade in from left
export const fadeInLeft = (element: string | Element, options = {}) => {
  return gsap.fromTo(
    element,
    { opacity: 0, x: -50 },
    {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: 'power3.out',
      ...options,
    }
  );
};

// Fade in from right
export const fadeInRight = (element: string | Element, options = {}) => {
  return gsap.fromTo(
    element,
    { opacity: 0, x: 50 },
    {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: 'power3.out',
      ...options,
    }
  );
};

// Scale in animation
export const scaleIn = (element: string | Element, options = {}) => {
  return gsap.fromTo(
    element,
    { opacity: 0, scale: 0.8 },
    {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: 'back.out(1.7)',
      ...options,
    }
  );
};

// Stagger animation for multiple elements
export const staggerFadeIn = (elements: string | Element[], options = {}) => {
  return gsap.fromTo(
    elements,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      ...options,
    }
  );
};

// Reveal animation with scroll trigger
export const scrollReveal = (element: string | Element, options = {}) => {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
      ...options,
    }
  );
};

// Parallax effect
export const parallax = (element: string | Element, speed = 0.5) => {
  return gsap.to(element, {
    y: () => window.innerHeight * speed,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });
};

// Rotate and scale on hover
export const hoverScale = (element: Element) => {
  const timeline = gsap.timeline({ paused: true });

  timeline.to(element, {
    scale: 1.05,
    duration: 0.3,
    ease: 'power2.out',
  });

  return {
    play: () => timeline.play(),
    reverse: () => timeline.reverse(),
  };
};

// Button pulse animation
export const buttonPulse = (element: string | Element) => {
  return gsap.to(element, {
    scale: 1.05,
    duration: 0.5,
    ease: 'power1.inOut',
    yoyo: true,
    repeat: -1,
  });
};

// Text reveal animation (word by word)
export const textReveal = (element: string | Element, options = {}) => {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: 'power3.out',
      ...options,
    }
  );
};

// Card flip animation
export const cardFlip = (element: string | Element, options = {}) => {
  return gsap.fromTo(
    element,
    { rotationY: -90, opacity: 0 },
    {
      rotationY: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      transformPerspective: 1000,
      ...options,
    }
  );
};

// Smooth scroll to section
export const scrollToSection = (target: string | Element, offset = 0) => {
  return gsap.to(window, {
    duration: 1,
    scrollTo: {
      y: target,
      offsetY: offset,
    },
    ease: 'power3.inOut',
  });
};

// Magnetic button effect
export const magneticEffect = (element: Element, strength = 0.3) => {
  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(element, {
      x: x * strength,
      y: y * strength,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)',
    });
  };

  element.addEventListener('mousemove', handleMouseMove as EventListener);
  element.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    element.removeEventListener('mousemove', handleMouseMove as EventListener);
    element.removeEventListener('mouseleave', handleMouseLeave);
  };
};

// Morphing animation
export const morphShape = (element: string | Element, options = {}) => {
  return gsap.to(element, {
    morphSVG: options,
    duration: 1,
    ease: 'power2.inOut',
  });
};

// Liquid effect
export const liquidEffect = (element: string | Element) => {
  return gsap.to(element, {
    scaleX: 1.2,
    scaleY: 0.8,
    duration: 0.6,
    ease: 'elastic.out(1, 0.3)',
    yoyo: true,
    repeat: -1,
  });
};

// Glitch effect
export const glitchEffect = (element: string | Element, options = {}) => {
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 });

  tl.to(element, {
    x: -2,
    duration: 0.05,
    ...options,
  })
  .to(element, {
    x: 2,
    duration: 0.05,
  })
  .to(element, {
    x: -2,
    duration: 0.05,
  })
  .to(element, {
    x: 0,
    duration: 0.05,
  });

  return tl;
};

// Wave animation
export const waveAnimation = (elements: string | Element[], options = {}) => {
  return gsap.to(elements, {
    y: -20,
    duration: 0.6,
    stagger: {
      each: 0.1,
      repeat: -1,
      yoyo: true,
    },
    ease: 'sine.inOut',
    ...options,
  });
};

// Typewriter effect
export const typewriterEffect = (element: Element, text: string, speed = 0.05) => {
  const chars = text.split('');
  element.textContent = '';

  return gsap.to({}, {
    duration: chars.length * speed,
    onUpdate: function() {
      const progress = Math.floor(this.progress() * chars.length);
      element.textContent = chars.slice(0, progress).join('');
    },
  });
};

// Spotlight effect
export const spotlightEffect = (element: string | Element, options = {}) => {
  return gsap.fromTo(
    element,
    {
      clipPath: 'circle(0% at 50% 50%)',
    },
    {
      clipPath: 'circle(100% at 50% 50%)',
      duration: 1.5,
      ease: 'power2.out',
      ...options,
    }
  );
};

// 3D rotation effect
export const rotate3D = (element: string | Element, options = {}) => {
  return gsap.to(element, {
    rotationY: 360,
    rotationX: 360,
    duration: 2,
    ease: 'power2.inOut',
    transformStyle: 'preserve-3d',
    ...options,
  });
};

// Bounce entrance
export const bounceEntrance = (element: string | Element, options = {}) => {
  return gsap.fromTo(
    element,
    {
      y: -100,
      opacity: 0,
      scale: 0.5,
    },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: 'bounce.out',
      ...options,
    }
  );
};

// Elastic scale
export const elasticScale = (element: string | Element, options = {}) => {
  return gsap.to(element, {
    scale: 1.2,
    duration: 0.8,
    ease: 'elastic.out(1, 0.3)',
    yoyo: true,
    repeat: -1,
    ...options,
  });
};

export { gsap, ScrollTrigger };
