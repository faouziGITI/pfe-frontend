import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function WelcomeScreen({ onComplete }) {
  const overlayRef = useRef(null);
  const logoOverlayRef = useRef(null);
  const logoPathRef = useRef(null);
  const blocksRef = useRef([]);
  const textRef = useRef(null);

  useEffect(() => {
    // 1. Generate the 20 sliding blocks
    if (overlayRef.current) {
      overlayRef.current.innerHTML = "";
      const blocks = [];
      for (let i = 0; i < 20; i++) {
        const block = document.createElement("div");
        block.className = "block";
        overlayRef.current.appendChild(block);
        blocks.push(block);
      }
      blocksRef.current = blocks;
    }

    // 2. Setup Logo Drawing
    const path = logoPathRef.current;
    const pathLength = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
      fill: "transparent",
      stroke: "#22c55e",
    });

    // 3. Setup Welcome Text Letters
    const letters = textRef.current.querySelectorAll('.welcome-char');
    gsap.set(letters, { color: "#ffffff", opacity: 0, y: 10 });

    // 4. The Animation Sequence
    const tl = gsap.timeline({
      onComplete: () => onComplete()
    });

    // STEP A: Draw the Logo
    tl.to(path, {
      strokeDashoffset: 0,
      duration: 2,
      ease: "power2.inOut",
    })
    .to(path, {
      fill: "#22c55e",
      duration: 0.8,
      ease: "power2.out",
    }, "-=0.3")

    // STEP B: Show "WELCOME!" and start color wipe
    .to(letters, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.05,
    }, "-=0.2")
    
    // Green Wipe: Letters go Green one by one
    .to(letters, {
      color: "#22c55e",
      duration: 0.4,
      stagger: 0.1, // This creates the "moving green" effect
      ease: "power1.inOut"
    })

    // White Vanish: Letters return to White one by one
    .to(letters, {
      color: "#ffffff",
      duration: 0.4,
      stagger: 0.1,
      ease: "power1.inOut"
    }, "-=0.5") // Overlap slightly so green is still moving while white starts

    // STEP C: Fade out and slide blocks
    .to(logoOverlayRef.current, {
      opacity: 0,
      duration: 0.5,
      delay: 0.5
    })
    .to(blocksRef.current, {
      scaleX: 0,
      duration: 0.6,
      stagger: 0.03,
      ease: "power2.inOut",
      transformOrigin: "right",
    }, "-=0.3");

  }, [onComplete]);

  // Helper to split the word into letters
  const welcomeText = "WELCOME!";

  return (
    <>
      <div ref={overlayRef} className="transition-overlay" />
      <div ref={logoOverlayRef} className="logo-overlay flex-col">
        {/* Logo */}
        <div className="mb-8">
          <svg width="180" height="180" viewBox="-4 -4 133 136">
            <path
              ref={logoPathRef}
              d="M82.6306 0C79.8604 5.32092 74.9984 15.6531 72.43 24.0313C80.497 18.2644 89.0129 13.5149 97.6896 10.449C93.9825 17.5694 87.0092 32.5146 84.7598 42.5941C93.0521 37.1488 101.702 32.6834 110.474 29.7215C105.427 39.0923 95.1513 60.5111 94.4257 71.2193C83.5883 74.5743 52.906 88.8011 18.5906 118.443C25.5824 101.301 45.556 73.6638 70.6591 53.0204C57.6282 59.6057 38.4488 71.4317 17.8355 89.7486C22.896 76.8262 36.1412 57.0952 53.4438 40.1036C42.5167 46.1741 28.2058 55.6353 13 69.1471C20.7367 49.3908 50.4126 11.3841 82.6306 0Z"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Welcome Text */}
        <div ref={textRef} className="text-6xl md:text-8xl font-black tracking-tighter uppercase flex">
          {welcomeText.split("").map((char, i) => (
            <span key={i} className="welcome-char inline-block">{char}</span>
          ))}
        </div>
      </div>
    </>
  );
}
