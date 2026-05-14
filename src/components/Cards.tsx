import { useState, useEffect } from 'react';
import { Volume2, Mic, Eye, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export interface CardProps {
  onCheck: (isCorrect: boolean, message: string, type: 'success' | 'error' | 'therapy') => void;
  disabled?: boolean;
}

// 1. Listen & Repeat
export function ListenRepeatCard({ onCheck, disabled }: CardProps) {
  const [recording, setRecording] = useState(false);

  const handleRecord = () => {
    if (disabled) return;
    setRecording(true);
    setTimeout(() => {
      setRecording(false);
      // Simulate checking speech...
      onCheck(true, "Great resonance on that 'R' sound!", "success");
    }, 2000);
  };

  return (
    <div className="card">
      <div>
        <h2 className="card-title">Listen and repeat</h2>
        <p className="card-subtitle">Pay attention to your tongue placement.</p>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32, flex: 1, justifyContent: 'center' }}>
        <button className="btn btn-secondary" style={{ width: 'auto', padding: '16px 32px', borderRadius: 'var(--radius-full)' }} disabled={disabled}>
          <Volume2 size={24} />
          <span style={{ fontSize: '1.25rem' }}>"Rabbit"</span>
        </button>
        
        <div className="mic-btn-container">
          <button 
            className={`mic-btn ${recording ? 'recording' : ''}`}
            onClick={handleRecord}
            disabled={disabled || recording}
          >
            <Mic size={48} />
          </button>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
          {recording ? "Listening..." : "Tap to speak"}
        </p>
      </div>
    </div>
  );
}

// 2. Word Selection
export function WordSelectionCard({ onCheck, disabled }: CardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  
  const options = ["Wabbit", "Rabbit", "Labbit"];
  
  const handleSelect = (index: number) => {
    if (disabled) return;
    setSelected(index);
    if (index === 1) {
      onCheck(true, "Perfect phonetic distinction.", "success");
    } else {
      onCheck(false, "That sounded like a 'W' or 'L'. Listen closely to the 'R'.", "error");
    }
  };

  return (
    <div className="card">
      <div>
        <h2 className="card-title">Which word did you hear?</h2>
        <p className="card-subtitle">Train your ear to recognize the correct sound.</p>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
        <button className="btn btn-secondary" style={{ width: '80px', height: '80px', borderRadius: '50%' }}>
          <Volume2 size={32} color="var(--brand-main)" />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {options.map((opt, i) => (
          <button 
            key={i} 
            className={`option-btn ${selected === i ? 'selected' : ''}`}
            onClick={() => handleSelect(i)}
            disabled={disabled}
          >
            <span>{opt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// 3. Mirror Mode
export function MirrorModeCard({ onCheck, disabled }: CardProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Simulate loading camera
    const t = setTimeout(() => setReady(true), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="card">
      <div>
        <h2 className="card-title">Mirror Check</h2>
        <p className="card-subtitle">Watch your mouth. Your lips should not round.</p>
      </div>
      
      <div className="mirror-container">
        {!ready ? (
          <div style={{ color: 'var(--text-secondary)' }}>Requesting camera...</div>
        ) : (
          <>
            {/* Simulated camera feed with a placeholder icon or gradient */}
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Eye size={64} color="#9CA3AF" opacity={0.5} />
            </div>
            <div className="mirror-overlay">"Red Rose"</div>
          </>
        )}
      </div>

      <div style={{ marginTop: 'auto' }}>
        <button 
          className="btn btn-primary" 
          disabled={!ready || disabled}
          onClick={() => onCheck(true, "Great visual alignment.", "success")}
        >
          Done, my lips stayed relaxed
        </button>
      </div>
    </div>
  );
}

// 4. Tactile Reflection (The Innovation)
export function TactileReflectionCard({ onCheck, disabled }: CardProps) {
  return (
    <div className="card">
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--therapy-bg)', color: 'var(--therapy-dark)', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 600, marginBottom: 12 }}>
          <HelpCircle size={16} /> Clinical Check-in
        </div>
        <h2 className="card-title">Feel the vibration</h2>
        <p className="card-subtitle">Unlike language learning, speech therapy is physical.</p>
      </div>
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ background: 'var(--bg-secondary)', padding: 24, borderRadius: 'var(--radius-lg)', textAlign: 'center', marginBottom: 32 }}
        >
          <p style={{ color: 'var(--text-primary)', fontSize: '1.125rem', fontWeight: 500, marginBottom: 16 }}>
            Place your hand on your throat. Say "Arrgh" like a pirate.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Did you feel a strong buzz in your vocal cords?
          </p>
        </motion.div>

        <div style={{ display: 'flex', gap: 16 }}>
          <button 
            className="btn btn-secondary" 
            style={{ flex: 1 }}
            disabled={disabled}
            onClick={() => onCheck(true, "Perfect. That buzz means your vocal cords are engaged. Remember this feeling.", "therapy")}
          >
            Yes, I felt it
          </button>
          <button 
            className="btn btn-secondary" 
            style={{ flex: 1 }}
            disabled={disabled}
            onClick={() => onCheck(true, "That's okay! Try pressing a bit firmer and speaking louder. Awareness is the first step.", "therapy")}
          >
            Not really
          </button>
        </div>
      </div>
    </div>
  );
}
