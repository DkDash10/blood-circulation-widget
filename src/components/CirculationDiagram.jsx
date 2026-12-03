function CirculationDiagram() {
    return (
        <section className="diagram-card">
            <img
                className="circulation-diagram"
                src="/assets/images/diagram.svg"
                alt="Diagram showing blood circulation through the lungs, heart and body"
            />

            <div className="diagram-legend">
                <span>
                    <i className="legend-dot oxygen-poor" />
                    Blood that needs oxygen
                </span>

                <span>
                    <i className="legend-dot oxygen-rich" />
                    Blood full of oxygen
                </span>
            </div>

            <p className="diagram-note">
                The heart is drawn facing you, so its right side is on your left.
            </p>
        </section>
    );
}

export default CirculationDiagram;