const DiagramMarker = ({
    marker,
    placedFlag,
    onMarkerClick,
}) => {
    const isPlaced = Boolean(placedFlag);
    if (isPlaced) return null;

    return (
        <button
            type="button"
            className={`diagram-marker ${isPlaced ? "diagram-marker-placed" : ""
                }`}
            style={{
                left: `${marker.x}%`,
                top: `${marker.y}%`,
            }}
            aria-label={
                isPlaced
                    ? `${placedFlag.label} completed`
                    : `Placement position ${marker.step}`
            }
            data-marker-id={marker.id}
            disabled={isPlaced}
            onClick={() => onMarkerClick(marker.id)}
        >
            <img
                src="/assets/images/diagram-location-icon.svg"
                alt=""
                draggable={false}
            />
        </button>
    );
};

export default DiagramMarker;