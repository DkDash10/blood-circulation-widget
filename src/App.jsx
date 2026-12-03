import { useState } from "react";

import Header from "./components/Header";
import InstructionPanel from "./components/InstructionPanel";
import CirculationDiagram from "./components/CirculationDiagram";
import FlagTray from "./components/FlagTray";
import Timeline from "./components/Timeline";
import WidgetControls from "./components/WidgetControls";

import { circulationFlags, initialTimelineSteps } from "./data/circulationData";

function App() {
  const [selectedFlags, setSelectedFlags] = useState([]);
  const [isInsightsOpen, setIsInsightsOpen] = useState(false);

  const handleFlagClick = (flag) => {
    setSelectedFlags((currentFlags) => {
      if (currentFlags.some((item) => item.id === flag.id)) {
        return currentFlags;
      }

      return [...currentFlags, flag];
    });
  };

  const handleReset = () => {
    setSelectedFlags([]);
  };

  return (
    <main className="app">
      <div className="widget">
        <Header />

        <div className="widget-content">
          <CirculationDiagram />

          <div className="activity-panel">
            <InstructionPanel />

            <FlagTray
              flags={circulationFlags.filter(
                (flag) =>
                  !selectedFlags.some(
                    (selectedFlag) => selectedFlag.id === flag.id
                  )
              )}
              onFlagClick={handleFlagClick}
            />

            <WidgetControls
              onReset={handleReset}
              onInsights={() => setIsInsightsOpen(true)}
              canReset={selectedFlags.length > 0}
            />

            <Timeline
              steps={initialTimelineSteps}
              completedCount={selectedFlags.length}
            />
          </div>
        </div>

        {isInsightsOpen && (
          <div
            className="modal-backdrop"
            onClick={() => setIsInsightsOpen(false)}
          >
            <section
              className="insights-modal"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="insights-title"
            >
              <button
                className="modal-close"
                type="button"
                onClick={() => setIsInsightsOpen(false)}
                aria-label="Close insights"
              >
                ×
              </button>

              <h2 id="insights-title">Blood circulation</h2>

              <p>
                Blood moves around the body in a loop, always in the same
                direction.
              </p>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;