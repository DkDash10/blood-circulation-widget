import { useState, useCallback } from "react";

import Header from "./components/Header";
import InstructionPanel from "./components/InstructionPanel";
import CirculationDiagram from "./components/CirculationDiagram";
import FlagTray from "./components/FlagTray";
import Timeline from "./components/Timeline";
import WidgetControls from "./components/WidgetControls";
import FeedbackMessage from "./components/FeedbackMessage";
import InsightsModal from "./components/InsightsModal";

import useCirculation from "./hooks/useCirculation";
import useLottieAnimation from "./hooks/useLottieAnimation";

import {
  circulationFlags,
  initialTimelineSteps,
} from "./data/circulationData";

const App = () => {
  const [isInsightsOpen, setIsInsightsOpen] = useState(false);

  const {
    placedFlags,
    activeFlag,
    feedback,
    completedCount,
    hasStarted,
    resetVersion,
    handleFlagSelect,
    handleFlagPlacement,
    handleDragCancel,
    handleReset,
  } = useCirculation();

  const {
    progressiveContainerRef,
    loopContainerRef,
    isReady,
    isAnimating,
    isLooping,
    hasAnimationError,
    animatedCount,
  } = useLottieAnimation({
    completedCount,
    resetVersion,
  });

  const isActivityComplete =
    completedCount === circulationFlags.length &&
    (hasAnimationError || animatedCount === circulationFlags.length) &&
    !isAnimating;

  const isInteractionLocked =
    !hasAnimationError &&
    (!isReady || isAnimating);

  const handleSafeFlagSelect = (flagId) => {
    if (isInteractionLocked) return;

    handleFlagSelect(flagId);
  };

  const handleSafeFlagPlacement = (
    flagId,
    markerId
  ) => {
    if (isInteractionLocked) return false;

    return handleFlagPlacement(flagId, markerId);
  };

  const handleMarkerClick = (markerId) => {
    if (!activeFlag || isInteractionLocked) return;

    handleFlagPlacement(activeFlag, markerId);
  };

  const handleOpenInsights = () => {
    setIsInsightsOpen(true);
  };

  const handleCloseInsights = useCallback(() => {
    setIsInsightsOpen(false);
  }, []);

  return (
    <main className="app">
      <section className="widget">
        <Header />

        <div className="widget-content">
          <CirculationDiagram
            placedFlags={placedFlags}
            completedCount={completedCount}
            onMarkerClick={handleMarkerClick}
            progressiveContainerRef={progressiveContainerRef}
            loopContainerRef={loopContainerRef}
            isReady={isReady}
            isLooping={isLooping}
            isInteractionLocked={isInteractionLocked}
            animatedCount={
              hasAnimationError
                ? completedCount
                : animatedCount
            }
          />

          <div className="activity-panel">
            <InstructionPanel />

            <FlagTray
              flags={circulationFlags}
              placedFlags={placedFlags}
              activeFlag={activeFlag}
              onFlagSelect={handleSafeFlagSelect}
              onFlagDrop={handleSafeFlagPlacement}
              onDragCancel={handleDragCancel}
              isInteractionLocked={
                isInteractionLocked
              }
            />

            <WidgetControls
              onReset={handleReset}
              onInsights={handleOpenInsights}
              hasStarted={hasStarted}
            />

            <div
              className={`feedback-timeline ${feedback?.type === "success"
                ? "has-success-feedback"
                : ""
                }`}
            >
              <FeedbackMessage
                feedback={feedback}
                isActivityComplete={isActivityComplete}
              />

              <Timeline
                steps={initialTimelineSteps}
                completedCount={completedCount}
                showConnector={
                  feedback?.type === "success" &&
                  !isActivityComplete
                }
                feedback={isActivityComplete ? null : feedback}
              />
            </div>
          </div>
        </div>

        <InsightsModal
          isOpen={isInsightsOpen}
          onClose={handleCloseInsights}
        />
      </section>
    </main>
  );
};

export default App;