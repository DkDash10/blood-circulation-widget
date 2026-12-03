import { markerLabelConfig } from "../data/circulationData";

const DiagramMarker = ({
    marker,
    placedFlag,
    onMarkerClick,
    isInteractionLocked = false,
    animatedCount = 0,
}) => {
    const isPlaced = Boolean(placedFlag);

    const isRevealed =
        isPlaced && marker.step <= animatedCount;

    const label = markerLabelConfig[marker.id];

    const markerStyle = {
        left: `${marker.x}%`,
        top: `${marker.y}%`,
    };

    const markerColor =
        marker.step <= 3 ? "#0754c6" : "#ff1010";

    // Shared SVG for both marker states
    const markerIcon = (
        <svg
            className="diagram-pin-icon"
            viewBox="0 0 24 30"
            aria-hidden="true"
        >
            <path
                d="M12 29
       C9 24 1 17 1 12
       A11 11 0 0 1 23 12
       C23 17 15 24 12 29Z

       M12 7
       A5 5 0 1 0 12 17
       A5 5 0 1 0 12 7Z"
                fill="#ffffff"
                fillRule="evenodd"
            />

            {isRevealed ? (
                <>
                    <circle
                        cx="12"
                        cy="12"
                        r="9.5"
                        fill={markerColor}
                    />

                    <text
                        x="12"
                        y="12.5"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#ffffff"
                        fontSize="12"
                        fontWeight="700"
                    >
                        {marker.step}
                    </text>
                </>
            ) : (
                <circle
                    cx="12"
                    cy="12"
                    r="5"
                    fill="transparent"
                />
            )}
        </svg>
    );

    // Completed marker
    if (isRevealed) {
        return (
            <div
                className="diagram-marker diagram-marker-completed"
                style={markerStyle}
                role="img"
                aria-label={`Step ${marker.step}: ${placedFlag.label}`}
            >
                {markerIcon}

                {label && (
                    <span
                        className={`diagram-marker-label label-${label.position}`}
                        style={{
                            "--label-offset-x": `${label.offsetX ?? 0}px`,
                            "--label-offset-y": `${label.offsetY ?? 0}px`,
                        }}
                    >
                        {label.text}
                    </span>
                )}
            </div>
        );
    }

    // Interactive marker
    return (
        <button
            type="button"
            className="diagram-marker"
            style={markerStyle}
            aria-label={`Placement position ${marker.step}`}
            data-marker-id={marker.id}
            disabled={isPlaced || isInteractionLocked}
            onClick={() => onMarkerClick(marker.id)}
        >
            {markerIcon}
        </button>
    );
};

export default DiagramMarker;