const WidgetControls = ({
    onReset,
    onInsights,
    hasStarted,
}) => {
    return (
        <div className="widget-controls">
            <button
                type="button"
                className="reset-button"
                onClick={onReset}
                disabled={!hasStarted}
            >
                Start again
            </button>

            <button
                type="button"
                className="insights-button"
                onClick={onInsights}
                aria-haspopup="dialog"
            >
                <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    aria-hidden="true"
                >
                    <circle
                        cx="9.5"
                        cy="9.5"
                        r="7"
                        fill="#ffe74c"
                        stroke="#111111"
                        strokeWidth="2.5"
                    />

                    <path
                        d="M15 15L22 22"
                        stroke="#111111"
                        strokeWidth="4"
                        strokeLinecap="round"
                    />
                </svg>

                <span>Insights</span>
            </button>
        </div>
    );
};

export default WidgetControls;