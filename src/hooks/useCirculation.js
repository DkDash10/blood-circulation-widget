import { useState } from "react";

import {
    circulationFlags,
    diagramMarkers,
    circulationFeedback,
    circulationHints,
} from "../data/circulationData";

const useCirculation = () => {
    const [placedFlags, setPlacedFlags] = useState([]);
    const [activeFlag, setActiveFlag] = useState(null);
    const [feedback, setFeedback] = useState(null);
    const [resetVersion, setResetVersion] = useState(0);

    const completedCount = placedFlags.length;

    const isCompleted =
        completedCount === circulationFlags.length;

    const hasStarted = completedCount > 0;

    const handleFlagSelect = (flagId) => {
        if (placedFlags.includes(flagId)) return;

        setActiveFlag(flagId);
    };

    const handleFlagPlacement = (flagId, markerId) => {
        setActiveFlag(null);

        if (!flagId || !markerId) return false;

        if (placedFlags.includes(flagId)) return false;

        if (placedFlags.includes(markerId)) return false;

        const marker = diagramMarkers.find(
            (item) => item.id === markerId
        );

        const draggedFlag = circulationFlags.find(
            (item) => item.id === flagId
        );

        const expectedStep = completedCount + 1;

        const hint = circulationHints[expectedStep];

        if (!marker || flagId !== markerId) {
            setFeedback({
                type: "error",
                message:
                    "Not yet. Try placing the label again.",
                hint,
            });

            return false;
        }

        if (marker.step !== expectedStep) {
            setFeedback({
                type: "error",
                message: `Not yet. The blood reaches the ${draggedFlag.label.toLowerCase()} later.`,
                hint,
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
            title: circulationFeedback[flagId].title,
            description:
                circulationFeedback[flagId].description,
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

        setResetVersion((previous) => previous + 1);
    };

    return {
        placedFlags,
        activeFlag,
        feedback,
        completedCount,
        isCompleted,
        hasStarted,
        resetVersion,
        handleFlagSelect,
        handleFlagPlacement,
        handleDragCancel,
        handleReset,
    };
};

export default useCirculation;