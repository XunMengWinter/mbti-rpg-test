import { useCallback, useEffect, useState } from 'react';
import { LandingView } from './components/LandingView';
import { PosterModal } from './components/PosterModal';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { TransitionView } from './components/TransitionView';
import { QUESTIONS } from './data/questions';
import { calculateMbtiResult } from './engine/scoring';
import {
  clearProgress,
  decodeResultFromSearch,
  encodeResultToQuery,
  loadLastResult,
  loadNickname,
  loadProgress,
  saveLastResult,
  saveNickname,
  saveProgress,
  type SavedProgress,
} from './engine/shareCodec';
import { soundEngine } from './engine/sound';
import type { AnswerValue, TestResult } from './types/mbti';

type ViewStage = 'landing' | 'quiz' | 'transition' | 'result';

export default function App() {
  const [stage, setStage] = useState<ViewStage>('landing');
  const [nickname, setNickname] = useState<string>(() => loadNickname());
  const [answers, setAnswers] = useState<Record<number, AnswerValue>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [result, setResult] = useState<TestResult | null>(null);
  const [isSharedView, setIsSharedView] = useState<boolean>(false);
  const [showPoster, setShowPoster] = useState<boolean>(false);
  const [savedProgress, setSavedProgress] = useState<SavedProgress | null>(() =>
    loadProgress()
  );
  const [lastResult, setLastResult] = useState<TestResult | null>(() =>
    loadLastResult()
  );

  // Initialize from shared URL (?r=...) if present
  useEffect(() => {
    const shared = decodeResultFromSearch(window.location.search);
    if (shared) {
      setResult(shared);
      setIsSharedView(true);
      setStage('result');
    }
  }, []);

  const handleNicknameChange = (value: string) => {
    setNickname(value);
    saveNickname(value);
  };

  const clearUrlQuery = () => {
    if (window.location.search) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleStartNew = () => {
    soundEngine.playStart();
    clearUrlQuery();
    clearProgress();
    setSavedProgress(null);
    setAnswers({});
    setCurrentIndex(0);
    setIsSharedView(false);
    setStage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeProgress = () => {
    if (!savedProgress) {
      handleStartNew();
      return;
    }
    soundEngine.playStart();
    clearUrlQuery();
    setAnswers(savedProgress.answers);
    const safeIdx = Math.max(
      0,
      Math.min(QUESTIONS.length - 1, savedProgress.currentIndex)
    );
    setCurrentIndex(safeIdx);
    if (savedProgress.nickname) {
      setNickname(savedProgress.nickname);
    }
    setIsSharedView(false);
    setStage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewLastResult = () => {
    if (!lastResult) return;
    soundEngine.playClick();
    setResult(lastResult);
    setIsSharedView(false);
    setStage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAnswer = useCallback(
    (questionId: number, value: AnswerValue) => {
      soundEngine.playClick();
      const nextAnswers: Record<number, AnswerValue> = {
        ...answers,
        [questionId]: value,
      };
      setAnswers(nextAnswers);

      const isLastQuestion = currentIndex >= QUESTIONS.length - 1;
      if (isLastQuestion) {
        const computed = calculateMbtiResult(nextAnswers, nickname);
        setResult(computed);
        setLastResult(computed);
        saveLastResult(computed);
        clearProgress();
        setSavedProgress(null);
        setIsSharedView(false);
        // Update URL quietly so refreshing preserves result
        const query = encodeResultToQuery(computed);
        window.history.replaceState(null, '', `${window.location.pathname}${query}`);
        setStage('transition');
      } else {
        const nextIdx = currentIndex + 1;
        setCurrentIndex(nextIdx);
        const progress: SavedProgress = {
          answers: nextAnswers,
          currentIndex: nextIdx,
          nickname,
          updatedAt: Date.now(),
        };
        saveProgress(progress);
        setSavedProgress(progress);
      }
    },
    [answers, currentIndex, nickname]
  );

  const handlePrevQuestion = useCallback(() => {
    if (currentIndex <= 0) return;
    soundEngine.playBack();
    const prevIdx = currentIndex - 1;
    setCurrentIndex(prevIdx);
    const progress: SavedProgress = {
      answers,
      currentIndex: prevIdx,
      nickname,
      updatedAt: Date.now(),
    };
    saveProgress(progress);
    setSavedProgress(progress);
  }, [answers, currentIndex, nickname]);

  const handleTransitionComplete = useCallback(() => {
    soundEngine.playLevelUp();
    setStage('result');
    window.scrollTo({ top: 0 });
  }, []);

  const handleGoHome = () => {
    soundEngine.playClick();
    clearUrlQuery();
    setIsSharedView(false);
    setStage('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {stage === 'landing' && (
        <LandingView
          nickname={nickname}
          onNicknameChange={handleNicknameChange}
          onStartNew={handleStartNew}
          savedProgress={savedProgress}
          onResumeProgress={handleResumeProgress}
          lastResult={lastResult}
          onViewLastResult={handleViewLastResult}
        />
      )}

      {stage === 'quiz' && (
        <QuizView
          currentIndex={currentIndex}
          answers={answers}
          onSelectAnswer={handleSelectAnswer}
          onPrev={handlePrevQuestion}
          onExitToHome={handleGoHome}
        />
      )}

      {stage === 'transition' && (
        <TransitionView onComplete={handleTransitionComplete} />
      )}

      {stage === 'result' && result && (
        <ResultView
          result={result}
          isSharedView={isSharedView}
          onOpenPoster={() => setShowPoster(true)}
          onRetake={handleStartNew}
          onGoHome={handleGoHome}
        />
      )}

      {showPoster && result && (
        <PosterModal result={result} onClose={() => setShowPoster(false)} />
      )}
    </>
  );
}
