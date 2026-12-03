import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getNearestMarker } from "../utils/circulationHelpers";

const Flag = ({
    flag,
    isActive,
    isPlaced,
    isInteractionLocked = false,
    onSelect,
    onDrop,
    onCancel,
}) => {
    const [dragPosition, setDragPosition] = useState(null);
    const dragRef = useRef(null);

    const handlePointerDown = (event) => {
        if (isPlaced || isInteractionLocked) return;

        if (!event.isPrimary || event.button !== 0) return;

        event.currentTarget.setPointerCapture(
            event.pointerId
        );

        dragRef.current = {
            startX: event.clientX,
            startY: event.clientY,
            isDragging: false,
        };

        onSelect(flag.id);
    };

    const handlePointerMove = (event) => {
        if (!dragRef.current || isPlaced) return;

        const distance = Math.hypot(
            event.clientX - dragRef.current.startX,
            event.clientY - dragRef.current.startY
        );

        if (distance > 5) {
            dragRef.current.isDragging = true;
        }

        if (!dragRef.current.isDragging) return;

        setDragPosition({
            x: event.clientX,
            y: event.clientY,
        });
    };

    const handlePointerUp = (event) => {
        if (!dragRef.current) return;

        const wasDragging = dragRef.current.isDragging;

        dragRef.current = null;
        setDragPosition(null);

        if (!wasDragging) return;

        const markerId = getNearestMarker(
            event.clientX,
            event.clientY,
            30
        );

        if (markerId) {
            onDrop(flag.id, markerId);
        } else {
            onCancel();
        }
    };

    const handlePointerCancel = () => {
        dragRef.current = null;
        setDragPosition(null);
        onCancel();
    };

    const flagContent = (
        <>
            <img
                src="/assets/images/button-location-icon.svg"
                alt=""
                draggable={false}
            />

            <span>{flag.label}</span>
        </>
    );

    return (
        <>
            <button
                type="button"
                className={[
                    "flag-button",
                    isPlaced ? "flag-placed" : "",
                    dragPosition ? "flag-dragging" : "",
                    isActive && !isPlaced ? "flag-selected" : "",
                    isInteractionLocked && !isPlaced
                        ? "flag-locked"
                        : "",
                ]
                    .filter(Boolean)
                    .join(" ")}
                disabled={isPlaced || isInteractionLocked}
                aria-pressed={isActive && !isPlaced}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                onLostPointerCapture={() => {
                    if (dragRef.current) handlePointerCancel();
                }}
                onClick={(event) => {
                    if (
                        event.detail === 0 &&
                        !isPlaced &&
                        !isInteractionLocked
                    ) {
                        onSelect(flag.id);
                    }
                }}
            >
                {flagContent}
            </button>

            {dragPosition &&
                !isPlaced &&
                createPortal(
                    <div
                        className="flag-button flag-drag-preview"
                        aria-hidden="true"
                        style={{
                            left: dragPosition.x,
                            top: dragPosition.y,
                        }}
                    >
                        {flagContent}
                    </div>,
                    document.body
                )}
        </>
    );
};

export default Flag;