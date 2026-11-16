import confetti from 'canvas-confetti';

/**
 * Fires a celebratory confetti burst upon successful form submissions.
 * Includes multiple bursts with Leadosia brand colors and reduced-motion safety.
 */
export function fireSubmissionConfetti() {
  if (typeof window === 'undefined') return;
  try {
    // 1. Center main burst
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#1E4FD8', '#3E7BFF', '#06B6D4', '#10B981', '#F59E0B', '#8B5CF6'],
      disableForReducedMotion: true,
      zIndex: 9999,
    });

    // 2. Coordinated left and right celebratory cannons
    setTimeout(() => {
      try {
        confetti({
          particleCount: 30,
          angle: 60,
          spread: 55,
          origin: { x: 0.05, y: 0.68 },
          colors: ['#1E4FD8', '#06B6D4', '#10B981'],
          disableForReducedMotion: true,
          zIndex: 9999,
        });
        confetti({
          particleCount: 30,
          angle: 120,
          spread: 55,
          origin: { x: 0.95, y: 0.68 },
          colors: ['#3E7BFF', '#F59E0B', '#8B5CF6'],
          disableForReducedMotion: true,
          zIndex: 9999,
        });
      } catch {
        // Safe fallback
      }
    }, 140);
  } catch {
    // Graceful fallback for environments where canvas/window is unavailable
  }
}
