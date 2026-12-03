const DiagramMarker = ({
    marker,
    placedFlag,
    onMarkerClick,
    isInteractionLocked = false,
}) => {
    const isPlaced = Boolean(placedFlag);

    if (isPlaced) return null;

    return (
        <button
            type="button"
            className="diagram-marker"
            style={{
                left: `${marker.x}%`,
                top: `${marker.y}%`,
            }}
            aria-label={`Placement position ${marker.step}`}
            data-marker-id={marker.id}
            disabled={isInteractionLocked}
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