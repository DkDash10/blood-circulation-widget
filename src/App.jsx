import { useState } from "react";

import Header from "./components/Header";
import InstructionPanel from "./components/InstructionPanel";
import CirculationDiagram from "./components/CirculationDiagram";
import FlagTray from "./components/FlagTray";
import Timeline from "./components/Timeline";
import WidgetControls from "./components/WidgetControls";
import FeedbackMessage from "./components/FeedbackMessage";

import useCirculation from "./hooks/useCirculation";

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
    handleFlagSelect,
    handleFlagPlacement,
    handleDragCancel,
    handleReset,
  } = useCirculation();

  const handleMarkerClick = (markerId) => {
    if (!activeFlag) return;

    handleFlagPlacement(activeFlag, markerId);
  };

  const handleOpenInsights = () => {
    setIsInsightsOpen(true);
  };

  const handleCloseInsights = () => {
    setIsInsightsOpen(false);
  };

  return (
    <main className="app">
      <section className="widget">
        <Header />

        <div className="widget-content">
          <CirculationDiagram
            placedFlags={placedFlags}
            onMarkerClick={handleMarkerClick}
          />

          <div className="activity-panel">
            <InstructionPanel />

            <FlagTray
              flags={circulationFlags}
              placedFlags={placedFlags}
              activeFlag={activeFlag}
              onFlagSelect={handleFlagSelect}
              onFlagDrop={handleFlagPlacement}
              onDragCancel={handleDragCancel}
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
              <FeedbackMessage feedback={feedback} />

              <Timeline
                steps={initialTimelineSteps}
                completedCount={completedCount}
                showConnector={feedback?.type === "success"}
              />
            </div>
          </div>
        </div>

        {isInsightsOpen && (
          <div
            className="modal-backdrop"
            onClick={handleCloseInsights}
          >
            <div
              className="insights-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="insights-title"
              onClick={(event) => event.stopPropagation()}
            >
              <h2 id="insights-title">Insights</h2>

              <p>
                Learn how blood circulates through the
                heart, lungs and the rest of the body.
              </p>

              <button
                type="button"
                onClick={handleCloseInsights}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export default App;