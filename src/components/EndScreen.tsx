import { motion } from 'framer-motion';
import { Flame, CheckCircle, Award } from 'lucide-react';

interface EndScreenProps {
  onFinish: () => void;
}

export function EndScreen({ onFinish }: EndScreenProps) {
  return (
    <div className="app-container" style={{ justifyContent: 'space-between' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          style={{ marginBottom: 32 }}
        >
          <div className="streak-circle">
            <Flame size={48} color="#F59E0B" fill="#F59E0B" />
            <div className="streak-number">12</div>
            <div className="streak-text">Day Streak</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h1 style={{ marginBottom: 12, color: 'var(--brand-dark)' }}>Session Complete!</h1>
          <p style={{ marginBottom: 24, fontSize: '1.125rem' }}>
            You're building strong neural pathways. 
            Keep showing up!
          </p>
          
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--success-bg)', color: 'var(--success-dark)', padding: '8px 16px', borderRadius: 'var(--radius-full)', fontWeight: 600 }}>
              <CheckCircle size={20} /> 90% Accuracy
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--brand-light)', color: 'var(--brand-dark)', padding: '8px 16px', borderRadius: 'var(--radius-full)', fontWeight: 600 }}>
              <Award size={20} /> +50 XP
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <button className="btn btn-primary" onClick={onFinish}>
          Continue
        </button>
      </motion.div>
    </div>
  );
}
