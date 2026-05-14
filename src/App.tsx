import { useState } from 'react';
import { StartScreen } from './components/StartScreen';
import { LessonContainer } from './components/LessonContainer';
import { EndScreen } from './components/EndScreen';
import './index.css';

type AppState = 'START' | 'LESSON' | 'END';

function App() {
  const [appState, setAppState] = useState<AppState>('START');

  return (
    <>
      {appState === 'START' && <StartScreen onStart={() => setAppState('LESSON')} />}
      {appState === 'LESSON' && <LessonContainer onComplete={() => setAppState('END')} onExit={() => setAppState('START')} />}
      {appState === 'END' && <EndScreen onFinish={() => setAppState('START')} />}
    </>
  );
}

export default App;
