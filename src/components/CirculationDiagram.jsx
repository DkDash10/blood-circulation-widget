import DiagramMarker from "./DiagramMarker";

import {
    diagramMarkers,
    circulationFlags,
} from "../data/circulationData";

const CirculationDiagram = ({
    placedFlags,
    onMarkerClick,
    progressiveContainerRef,
    loopContainerRef,
    isLooping,
    isReady,
    isInteractionLocked,
    animatedCount,
}) => {
    return (
        <div className="diagram-card">
            <div className="diagram-wrapper">

                {/* Static fallback and layout placeholder */}

                <img
                    src="/assets/images/diagram.svg"
                    alt="Blood circulation diagram"
                    className={`diagram-image ${isReady
                        ? "diagram-image-hidden"
                        : ""
                        }`}
                    draggable={false}
                />

                {/* Main circulation animation */}

                <div
                    ref={progressiveContainerRef}
                    className={`circulation-animation progressive-animation ${isReady
                        ? "animation-visible"
                        : ""
                        }`}
                    aria-hidden="true"
                />

                {/* Continuous blood flow overlay */}

                <div
                    ref={loopContainerRef}
                    className={`circulation-animation loop-animation ${isReady && isLooping
                        ? "animation-visible"
                        : ""
                        }`}
                    aria-hidden="true"
                />

                {isReady && (
                    <div className="diagram-anatomy-labels">
                        <span className="anatomy-label anatomy-lungs">
                            Lungs
                        </span>

                        <span className="anatomy-label anatomy-heart">
                            Heart
                        </span>

                        <span className="anatomy-label anatomy-body">
                            Body
                        </span>
                    </div>
                )}

                {/* Interactive markers */}

                {diagramMarkers.map((marker) => {
                    const placedFlag =
                        placedFlags.includes(marker.id)
                            ? circulationFlags.find(
                                (flag) =>
                                    flag.id === marker.id
                            )
                            : null;

                    return (
                        <DiagramMarker
                            key={marker.id}
                            marker={marker}
                            placedFlag={placedFlag}
                            onMarkerClick={onMarkerClick}
                            isInteractionLocked={isInteractionLocked}
                            animatedCount={animatedCount}
                        />
                    );
                })}
            </div>

            {/* Oxygen legend */}

            {isReady && (
                <>
                    <div className="diagram-legend">
                        <span>
                            <span className="legend-dot oxygen-poor" />
                            Blood that needs oxygen
                        </span>

                        <span>
                            <span className="legend-dot oxygen-rich" />
                            Blood full of oxygen
                        </span>
                    </div>

                    <p className="diagram-note">
                        The heart is drawn facing you,
                        so its right side is on your left.
                    </p>
                </>
            )}
        </div>
    );
};

export default CirculationDiagram;