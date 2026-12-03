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
            >
                Insights
            </button>
        </div>
    );
};

export default WidgetControls;