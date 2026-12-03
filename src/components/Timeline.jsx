const Timeline = ({
    steps,
    completedCount,
    showConnector = false,
}) => {
    const getStepColor = (index) => {
        if (index === 3) return "mixed";
        if (index > 3) return "oxygen-rich";

        return "oxygen-poor";
    };

    return (
        <div
            className="timeline"
            aria-label="Blood circulation progress"
        >
            <div className="timeline-track">
                {steps.map((step, index) => {
                    const isCompleted =
                        index <= completedCount;

                    const isCurrent =
                        index === completedCount;

                    const hasConnector =
                        showConnector &&
                        isCurrent &&
                        index > 0;

                    return (
                        <div
                            key={step}
                            className={[
                                "timeline-step",
                                isCurrent ? "current" : "",
                                hasConnector
                                    ? "step-connected"
                                    : "",
                            ]
                                .filter(Boolean)
                                .join(" ")}
                            aria-current={
                                isCurrent ? "step" : undefined
                            }
                        >
                            <div
                                className={[
                                    "timeline-circle",
                                    isCompleted
                                        ? "completed"
                                        : "pending",
                                    isCompleted
                                        ? getStepColor(index)
                                        : "",
                                ]
                                    .filter(Boolean)
                                    .join(" ")}
                            >
                                {isCompleted &&
                                    (index === 0
                                        ? "Start"
                                        : index)}
                            </div>

                            <span
                                className={`timeline-label ${!isCompleted
                                    ? "timeline-label-hidden"
                                    : ""
                                    }`}
                            >
                                {step}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Timeline;