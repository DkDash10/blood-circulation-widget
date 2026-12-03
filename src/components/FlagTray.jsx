import Flag from "./Flag";

const FlagTray = ({
    flags,
    placedFlags,
    activeFlag,
    onFlagSelect,
    onFlagDrop,
    onDragCancel,
    isInteractionLocked = false,
}) => {
    return (
        <div
            className="flag-tray"
            aria-busy={isInteractionLocked}
        >
            {flags.map((flag) => (
                <Flag
                    key={flag.id}
                    flag={flag}
                    isActive={activeFlag === flag.id}
                    isPlaced={placedFlags.includes(flag.id)}
                    isInteractionLocked={
                        isInteractionLocked
                    }
                    onSelect={onFlagSelect}
                    onDrop={onFlagDrop}
                    onCancel={onDragCancel}
                />
            ))}
        </div>
    );
};

export default FlagTray;