import { useState } from 'react';
import { X, CheckCircle, XCircle, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ListenRepeatCard, WordSelectionCard, MirrorModeCard, TactileReflectionCard } from './Cards';

interface LessonContainerProps {
  onComplete: () => void;
  onExit: () => void;
}

type FeedbackState = {
  isOpen: boolean;
  isCorrect: boolean;
  message: string;
  type: 'success' | 'error' | 'therapy';
};

const CARD_SEQUENCE = [
  'LISTEN',
  'WORD',
  'MIRROR',
  'TACTILE'
];

export function LessonContainer({ onComplete, onExit }: LessonContainerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackState>({ isOpen: false, isCorrect: false, message: '', type: 'success' });
  const [isTransitioning, setIsTransitioning] = useState(false);

  const progress = (currentIndex / CARD_SEQUENCE.length) * 100;

  const handleCheck = (isCorrect: boolean, message: string, type: 'success' | 'error' | 'therapy') => {
    setFeedback({ isOpen: true, isCorrect, message, type });
  };

  const handleNext = () => {
    setFeedback({ ...feedback, isOpen: false });
    setIsTransitioning(true);
    
    setTimeout(() => {
      if (currentIndex + 1 >= CARD_SEQUENCE.length) {
        onComplete();
      } else {
        setCurrentIndex(prev => prev + 1);
      }
      setIsTransitioning(false);
    }, 400); // Wait for drawer to close and card to slide out
  };

  const renderCurrentCard = () => {
    const props = { onCheck: handleCheck, disabled: feedback.isOpen || isTransitioning };
    
    switch (CARD_SEQUENCE[currentIndex]) {
      case 'LISTEN': return <ListenRepeatCard key={`card-${currentIndex}`} {...props} />;
      case 'WORD': return <WordSelectionCard key={`card-${currentIndex}`} {...props} />;
      case 'MIRROR': return <MirrorModeCard key={`card-${currentIndex}`} {...props} />;
      case 'TACTILE': return <TactileReflectionCard key={`card-${currentIndex}`} {...props} />;
      default: return null;
    }
  };

  return (
    <div className="app-container" style={{ padding: 0 }}>
      {/* Header & Progress */}
      <div className="header" style={{ padding: '24px 24px 0 24px' }}>
        <button onClick={onExit} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
          <X size={24} />
        </button>
        <div className="progress-bg">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Card Content Area */}
      <div className="content-area" style={{ padding: '24px' }}>
        <AnimatePresence mode="wait">
          {!isTransitioning && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              style={{ height: '100%' }}
            >
              {renderCurrentCard()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Feedback Drawer */}
      <div className={`feedback-drawer ${feedback.type} ${feedback.isOpen ? 'open' : ''}`}>
        <div className="feedback-header">
          {feedback.type === 'success' && <CheckCircle size={24} />}
          {feedback.type === 'error' && <XCircle size={24} />}
          {feedback.type === 'therapy' && <HeartPulse size={24} />}
          <span>
            {feedback.type === 'success' ? 'Great job!' : 
             feedback.type === 'error' ? 'Not quite.' : 
             'Clinical Note'}
          </span>
        </div>
        <p className="feedback-message">{feedback.message}</p>
        
        <button 
          className={`btn ${feedback.type === 'error' ? 'btn-error' : feedback.type === 'therapy' ? 'btn-primary' : 'btn-success'}`}
          onClick={handleNext}
          style={feedback.type === 'therapy' ? { background: 'var(--therapy-main)', boxShadow: '0 4px 0 var(--therapy-dark)' } : {}}
        >
          {feedback.type === 'error' ? 'Got it' : 'Continue'}
        </button>
      </div>
    </div>
  );
}
