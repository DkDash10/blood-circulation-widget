import { useState } from "react";
import {
    circulationFlags,
    diagramMarkers,
} from "../data/circulationData";

const useCirculation = () => {
    const [placedFlags, setPlacedFlags] = useState([]);
    const [activeFlag, setActiveFlag] = useState(null);
    const [feedback, setFeedback] = useState(null);

    const completedCount = placedFlags.length;

    const isCompleted =
        completedCount === circulationFlags.length;

    const hasStarted = completedCount > 0;

    const handleFlagSelect = (flagId) => {
        if (placedFlags.includes(flagId)) return;

        setActiveFlag(flagId);
        setFeedback(null);
    };

    const handleFlagPlacement = (flagId, markerId) => {
        setActiveFlag(null);

        if (!flagId || !markerId) return false;

        if (placedFlags.includes(flagId)) return false;

        if (placedFlags.includes(markerId)) return false;

        const marker = diagramMarkers.find(
            (item) => item.id === markerId
        );

        if (
            !marker ||
            flagId !== markerId ||
            marker.step !== completedCount + 1
        ) {
            setFeedback({
                type: "error",
                message: "Try again.",
            });

            return false;
        }

        setPlacedFlags((previous) => [
            ...previous,
            flagId,
        ]);

        setFeedback({
            type: "success",
            flagId,
            step: marker.step,
        });

        return true;
    };

    const handleDragCancel = () => {
        setActiveFlag(null);
    };

    const handleReset = () => {
        setPlacedFlags([]);
        setActiveFlag(null);
        setFeedback(null);
    };

    return {
        placedFlags,
        activeFlag,
        feedback,
        completedCount,
        isCompleted,
        hasStarted,
        handleFlagSelect,
        handleFlagPlacement,
        handleDragCancel,
        handleReset,
    };
};

export default useCirculation;