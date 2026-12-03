const FeedbackMessage = ({
    feedback,
    isActivityComplete = false,
}) => {
    return (
        <div
            className={`feedback-container ${isActivityComplete ? "feedback-hidden" : ""
                }`}
            role="status"
            aria-live="polite"
            aria-atomic="true"
        >
            {feedback?.type === "error" && (
                <div className="feedback-error">
                    <p>{feedback.message}</p>

                    {feedback.hint && (
                        <p>{feedback.hint}</p>
                    )}
                </div>
            )}

            {feedback?.type === "success" && (
                <div className="feedback-success">
                    <p className="feedback-success-title">
                        Label placed correctly!
                    </p>

                    <div className="feedback-information">
                        <h3>{feedback.title}</h3>

                        <p>{feedback.description}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FeedbackMessage;