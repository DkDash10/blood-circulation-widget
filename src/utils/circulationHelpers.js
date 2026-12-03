export const getNearestMarker = (
    pointerX,
    pointerY,
    tolerance = 30
) => {
    const markers = document.querySelectorAll(
        "[data-marker-id]:not(:disabled)"
    );

    let nearestMarker = null;
    let minimumDistance = Infinity;

    markers.forEach((marker) => {
        const rect = marker.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distance = Math.hypot(
            pointerX - centerX,
            pointerY - centerY
        );

        if (
            distance <= tolerance &&
            distance < minimumDistance
        ) {
            minimumDistance = distance;
            nearestMarker = marker;
        }
    });

    return nearestMarker?.dataset.markerId ?? null;
};