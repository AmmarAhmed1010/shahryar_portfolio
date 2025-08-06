import React, { useEffect, useRef } from 'react';

const SoundManager = ({ enabled }) => {
  const audioContextRef = useRef(null);
  const gainNodeRef = useRef(null);

  // Create AudioContext only once
  useEffect(() => {
    if (!audioContextRef.current && enabled) {
      try {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        gainNodeRef.current = audioContextRef.current.createGain();
        gainNodeRef.current.connect(audioContextRef.current.destination);
        gainNodeRef.current.gain.value = 0.2; // Slightly louder
      } catch (error) {
        console.log('Web Audio API not supported');
      }
    }
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    };
  }, [enabled]);

  const playSound = async (frequency = 800, duration = 100, type = 'sine') => {
    if (!enabled || !audioContextRef.current || !gainNodeRef.current) return;
    try {
      // Resume context if suspended (required by browser autoplay policies)
      if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }
      const oscillator = audioContextRef.current.createOscillator();
      const envelope = audioContextRef.current.createGain();
      oscillator.connect(envelope);
      envelope.connect(gainNodeRef.current);
      oscillator.frequency.value = frequency;
      oscillator.type = type;
      envelope.gain.setValueAtTime(0, audioContextRef.current.currentTime);
      envelope.gain.linearRampToValueAtTime(0.1, audioContextRef.current.currentTime + 0.01);
      envelope.gain.exponentialRampToValueAtTime(0.001, audioContextRef.current.currentTime + duration / 1000);
      oscillator.start(audioContextRef.current.currentTime);
      oscillator.stop(audioContextRef.current.currentTime + duration / 1000);
    } catch (error) {
      console.log('Error playing sound:', error);
    }
  };

  useEffect(() => {
    if (!enabled) return;

    const handleClick = (e) => {
      const target = e.target;
      if (target.tagName === 'BUTTON' || target.tagName === 'A') {
        playSound(1000, 50); // Click sound
      }
    };

    const handleHover = (e) => {
      const target = e.target;
      if (target.tagName === 'BUTTON' || target.tagName === 'A') {
        playSound(600, 30); // Hover sound
      }
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('mouseenter', handleHover, true);

    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('mouseenter', handleHover, true);
    };
  }, [enabled, playSound]);

  return null; // This component doesn't render anything
};

export default SoundManager;
