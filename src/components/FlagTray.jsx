import Flag from "./Flag";

const FlagTray = ({
    flags,
    placedFlags,
    activeFlag,
    onFlagSelect,
    onFlagDrop,
    onDragCancel,
}) => {
    return (
        <div className="flag-tray">
            {flags.map((flag) => (
                <Flag
                    key={flag.id}
                    flag={flag}
                    isActive={activeFlag === flag.id}
                    isPlaced={placedFlags.includes(flag.id)}
                    onSelect={onFlagSelect}
                    onDrop={onFlagDrop}
                    onCancel={onDragCancel}
                />
            ))}
        </div>
    );
};

export default FlagTray;