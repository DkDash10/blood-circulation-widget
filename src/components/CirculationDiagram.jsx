import DiagramMarker from "./DiagramMarker";
import { diagramMarkers, circulationFlags, } from "../data/circulationData";

const CirculationDiagram = ({ placedFlags, onMarkerClick }) => {
    return (
        <section className="diagram-card">
            <div className="diagram-wrapper">
                <img
                    src="/assets/images/diagram.svg"
                    alt="Blood circulation diagram"
                    className="diagram-image"
                    draggable={false}
                />

                {diagramMarkers.map((marker) => {
                    const placedFlag = placedFlags.includes(marker.id)
                        ? circulationFlags.find(
                            (flag) => flag.id === marker.id
                        )
                        : null;

                    return (
                        <DiagramMarker
                            key={marker.id}
                            marker={marker}
                            placedFlag={placedFlag}
                            onMarkerClick={onMarkerClick}
                        />
                    );
                })}
            </div>

            <div className="diagram-legend">
                <span>
                    <i className="legend-dot oxygen-poor" />
                    Blood that needs oxygen
                </span>

                <span>
                    <i className="legend-dot oxygen-rich" />
                    Blood full of oxygen
                </span>
            </div>

            <p className="diagram-note">
                The heart is drawn facing you, so its right side is on your left.
            </p>
        </section>
    );
}

export default CirculationDiagram;