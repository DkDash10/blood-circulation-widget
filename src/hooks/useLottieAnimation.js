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
    const [isAnimating, setIsAnimating] = useState(false);
    const [isLooping, setIsLooping] = useState(false);
    const [hasAnimationError, setHasAnimationError] =
        useState(false);
    const [animatedCount, setAnimatedCount] = useState(0);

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

        const handleProgressiveReady = () => {
            progressiveAnimation.goToAndStop(0, true);

            progressiveAnimation.setSpeed(
                circulationAnimationConfig.playbackSpeed
            );

            progressiveReady = true;
            checkReadiness();
        };

        const handleLoopReady = () => {
            loopAnimation.goToAndStop(0, true);

            loopReady = true;
            checkReadiness();
        };

        const handleError = () => {
            setHasAnimationError(true);
            setIsAnimating(false);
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

        setIsLooping(false);

        // Initial state or reset

        if (completedCount === 0) {
            progressiveAnimation.resetSegments(true);
            progressiveAnimation.goToAndStop(0, true);

            loopAnimation.goToAndStop(0, true);

            setIsAnimating(false);
            setAnimatedCount(0);

            return;
        }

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

        setIsAnimating(true);

        const handleAnimationComplete = () => {
            progressiveAnimation.resetSegments(true);

            progressiveAnimation.goToAndStop(
                stopFrame,
                true
            );

            setAnimatedCount(completedCount);
            setIsAnimating(false);

            if (
                completedCount ===
                circulationFrames.length - 1
            ) {
                loopAnimation.goToAndPlay(0, true);

                setIsLooping(true);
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