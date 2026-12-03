import { useEffect, useRef } from "react";

import {
    insightsPathway,
    insightsData,
} from "../data/insightsData";

const InsightsModal = ({ isOpen, onClose }) => {
    const closeButtonRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;

        const previousFocus = document.activeElement;

        closeButtonRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }

            if (event.key === "Tab") {
                event.preventDefault();
                closeButtonRef.current?.focus();
            }
        };

        document.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {
            document.removeEventListener(
                "keydown",
                handleKeyDown
            );

            previousFocus?.focus();
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="modal-backdrop"
            onClick={onClose}
        >
            <section
                className="insights-modal"
                role="dialog"
                aria-modal="true"
                aria-label="Blood circulation insights"
                onClick={(event) =>
                    event.stopPropagation()
                }
            >
                <button
                    ref={closeButtonRef}
                    type="button"
                    className="modal-close"
                    aria-label="Close insights"
                    onClick={onClose}
                >
                    <svg
                        viewBox="0 0 24 24"
                        width="28"
                        height="28"
                        aria-hidden="true"
                    >
                        <path
                            d="M5 5L19 19M19 5L5 19"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>

                <div className="insights-content">
                    <h2 className="insights-pathway">
                        {insightsPathway}
                    </h2>

                    <ul className="insights-list">
                        {insightsData.map((item) => (
                            <li key={item}>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
};

export default InsightsModal;