import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="app-container" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        <div style={{
          width: 120, height: 120, background: 'var(--brand-light)', 
          borderRadius: 40, margin: '0 auto 24px', display: 'flex', 
          alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 20px 25px -5px rgb(14 165 233 / 0.1), 0 8px 10px -6px rgb(14 165 233 / 0.1)'
        }}>
          <span style={{ fontSize: '4rem' }}>🗣️</span>
        </div>
        <h1 style={{ marginBottom: 16 }}>Daily 'R' Practice</h1>
        <p style={{ marginBottom: 32 }}>Takes about 3 minutes. Consistency is your superpower.</p>
        
        <button className="btn btn-primary" onClick={onStart}>
          <span>Start Session</span>
          <Play size={20} fill="currentColor" />
        </button>
      </motion.div>
    </div>
  );
}
