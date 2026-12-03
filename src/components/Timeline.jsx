function Timeline({ steps, completedCount }) {
    return (
        <section className="timeline" aria-label="Circulation progress">
            <div className="timeline-track">
                {steps.map((step, index) => {
                    const isCompleted = index <= completedCount;

                    return (
                        <div className="timeline-step" key={step}>
                            <div
                                className={`timeline-circle ${isCompleted ? "completed" : ""
                                    }`}
                            >
                                {index === 0 ? "Start" : ""}
                            </div>

                            {index === 0 && (
                                <span className="timeline-label">
                                    Blood vessels
                                    <br />
                                    from the body
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default Timeline;