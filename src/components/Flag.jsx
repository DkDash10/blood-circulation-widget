function Flag({ label, onClick, disabled }) {
    return (
        <button
            type="button"
            className="flag-button"
            onClick={onClick}
            disabled={disabled}
        >
            <img
                src="/assets/images/button-location-icon.svg"
                alt=""
                aria-hidden="true"
            />

            <span>{label}</span>
        </button>
    );
}

export default Flag;