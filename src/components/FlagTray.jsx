import Flag from "./Flag";

function FlagTray({ flags, onFlagClick }) {
    return (
        <section className="flag-tray" aria-label="Available flags">
            {flags.map((flag) => (
                <Flag
                    key={flag.id}
                    label={flag.label}
                    onClick={() => onFlagClick(flag)}
                />
            ))}
        </section>
    );
}

export default FlagTray;