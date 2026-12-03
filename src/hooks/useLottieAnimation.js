import { useEffect, useRef, useState } from "react";
import lottie from "lottie-web";

import {
    circulationFrames,
    circulationAnimationConfig,
} from "../data/circulationData";

const useLottieAnimation = ({
    completedCount,
    resetVersion,
}) => {
    const progressiveContainerRef = useRef(null);
    const loopContainerRef = useRef(null);

    const progressiveAnimationRef = useRef(null);
    const loopAnimationRef = useRef(null);

    const [isReady, setIsReady] = useState(false);

    const [hasAnimationError, setHasAnimationError] =
        useState(false);

    const [finishedStep, setFinishedStep] = useState(null);

    // Derive animation status from the current reset cycle

    const animatedCount =
        finishedStep?.resetVersion === resetVersion
            ? Math.min(finishedStep.count, completedCount)
            : 0;

    const isAnimating =
        isReady &&
        !hasAnimationError &&
        completedCount > animatedCount;

    const isLooping =
        isReady &&
        !hasAnimationError &&
        completedCount === circulationFrames.length - 1 &&
        animatedCount === completedCount;

    // Initialize both Lottie animations

    useEffect(() => {
        if (
            !progressiveContainerRef.current ||
            !loopContainerRef.current
        ) {
            return;
        }

        let progressiveReady = false;
        let loopReady = false;

        const checkReadiness = () => {
            if (progressiveReady && loopReady) {
                setIsReady(true);
            }
        };

        const progressiveAnimation = lottie.loadAnimation({
            container: progressiveContainerRef.current,
            renderer: "svg",
            loop: false,
            autoplay: false,
            path: circulationAnimationConfig.progressivePath,
            rendererSettings: {
                preserveAspectRatio: "xMidYMid meet",
            },
        });

        const loopAnimation = lottie.loadAnimation({
            container: loopContainerRef.current,
            renderer: "svg",
            loop: true,
            autoplay: false,
            path: circulationAnimationConfig.loopPath,
            rendererSettings: {
                preserveAspectRatio: "xMidYMid meet",
            },
        });

        progressiveAnimationRef.current =
            progressiveAnimation;

        loopAnimationRef.current = loopAnimation;

        // Progressive animation ready

        const handleProgressiveReady = () => {
            progressiveAnimation.goToAndStop(0, true);

            progressiveAnimation.setSpeed(
                circulationAnimationConfig.playbackSpeed
            );

            progressiveReady = true;

            checkReadiness();
        };

        // Loop animation ready

        const handleLoopReady = () => {
            loopAnimation.goToAndStop(0, true);

            loopReady = true;

            checkReadiness();
        };

        // Animation loading error

        const handleError = () => {
            setHasAnimationError(true);
            setIsReady(false);
        };

        progressiveAnimation.addEventListener(
            "DOMLoaded",
            handleProgressiveReady
        );

        loopAnimation.addEventListener(
            "DOMLoaded",
            handleLoopReady
        );

        progressiveAnimation.addEventListener(
            "data_failed",
            handleError
        );

        loopAnimation.addEventListener(
            "data_failed",
            handleError
        );

        // Cleanup on unmount

        return () => {
            progressiveAnimation.destroy();
            loopAnimation.destroy();

            progressiveAnimationRef.current = null;
            loopAnimationRef.current = null;
        };
    }, []);

    // Synchronize playback with activity progress

    useEffect(() => {
        if (!isReady || hasAnimationError) return;

        const progressiveAnimation =
            progressiveAnimationRef.current;

        const loopAnimation =
            loopAnimationRef.current;

        if (!progressiveAnimation || !loopAnimation) {
            return;
        }

        progressiveAnimation.pause();
        loopAnimation.pause();

        // Initial state or reset

        if (completedCount === 0) {
            progressiveAnimation.resetSegments(true);
            progressiveAnimation.goToAndStop(0, true);

            loopAnimation.goToAndStop(0, true);

            return;
        }

        // Determine animation segment

        const startFrame =
            circulationFrames[completedCount - 1];

        const stopFrame =
            circulationFrames[completedCount];

        if (
            startFrame === undefined ||
            stopFrame === undefined
        ) {
            return;
        }

        // Handle animation completion

        const handleAnimationComplete = () => {
            progressiveAnimation.resetSegments(true);

            progressiveAnimation.goToAndStop(
                stopFrame,
                true
            );

            setFinishedStep({
                count: completedCount,
                resetVersion,
            });

            // Start continuous circulation after final step

            if (
                completedCount ===
                circulationFrames.length - 1
            ) {
                loopAnimation.goToAndPlay(0, true);
            }
        };

        progressiveAnimation.addEventListener(
            "complete",
            handleAnimationComplete
        );

        // Lottie treats the segment end as exclusive.
        // Adding 1 includes our verified stopping frame.

        progressiveAnimation.playSegments(
            [startFrame, stopFrame + 1],
            true
        );

        // Cleanup previous animation segment

        return () => {
            progressiveAnimation.removeEventListener(
                "complete",
                handleAnimationComplete
            );

            progressiveAnimation.pause();
        };
    }, [
        completedCount,
        resetVersion,
        isReady,
        hasAnimationError,
    ]);

    return {
        progressiveContainerRef,
        loopContainerRef,
        isReady,
        isAnimating,
        isLooping,
        hasAnimationError,
        animatedCount,
    };
};

export default useLottieAnimation;