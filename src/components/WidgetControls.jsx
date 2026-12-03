function WidgetControls({ onReset, onInsights, canReset }) {
    return (
        <>
            <button
                type="button"
                className="reset-button"
                onClick={onReset}
                disabled={!canReset}
            >
                Start again
            </button>

            <button
                type="button"
                className="insights-button"
                onClick={onInsights}
            >
                <span aria-hidden="true">🔍</span>
                Insights
            </button>
        </>
    );
}

export default WidgetControls;