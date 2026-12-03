export const circulationFlags = [
    {
        id: "body-vessels",
        label: "Blood vessels to the body",
    },
    {
        id: "left-atrium",
        label: "Left atrium",
    },
    {
        id: "right-ventricle",
        label: "Right ventricle",
    },
    {
        id: "lungs",
        label: "Lungs",
    },
    {
        id: "left-ventricle",
        label: "Left ventricle",
    },
    {
        id: "right-atrium",
        label: "Right atrium",
    },
];

export const initialTimelineSteps = [
    "Blood vessels from the body",
    "Right atrium",
    "Right ventricle",
    "Lungs",
    "Left atrium",
    "Left ventricle",
    "Blood vessels to the body",
];

export const diagramMarkers = [
    {
        id: "right-atrium",
        step: 1,
        x: 42,
        y: 51,
    },
    {
        id: "right-ventricle",
        step: 2,
        x: 47,
        y: 58,
    },
    {
        id: "lungs",
        step: 3,
        x: 40,
        y: 23,
    },
    {
        id: "left-atrium",
        step: 4,
        x: 52,
        y: 49,
    },
    {
        id: "left-ventricle",
        step: 5,
        x: 56,
        y: 56,
    },
    {
        id: "body-vessels",
        step: 6,
        x: 52,
        y: 74,
    },
];

export const circulationFeedback = {
    "right-atrium": {
        title: "Right atrium",
        description:
            "The blood goes into the heart here, at the top of the heart's right side.",
    },

    "right-ventricle": {
        title: "Right ventricle",
        description:
            "The right ventricle is at the bottom of the heart's right side.",
    },

    lungs: {
        title: "Lungs",
        description:
            "The lungs are where we take in air.",
    },

    "left-atrium": {
        title: "Left atrium",
        description:
            "The left atrium is at the top of the heart's left side.",
    },

    "left-ventricle": {
        title: "Left ventricle",
        description:
            "The left ventricle is at the bottom of the heart's left side.",
    },

    "body-vessels": {
        title: "Blood vessels to the body",
        description:
            "This flag goes where the blood takes oxygen to every part of you.",
    },
};

export const circulationHints = {
    1: "Which part of the heart comes first?",

    2: "Which part of the heart comes after the right atrium?",

    3: "Where does the blood go after the right ventricle?",

    4: "Where does the blood go after the lungs?",

    5: "Which part of the heart comes after the left atrium?",

    6: "Where does the blood go after the left ventricle?",
};

export const circulationFrames = [
    0,
    108,
    200,
    400,
    550,
    685,
    910,
];

export const circulationAnimationConfig = {
    progressivePath:
        "/assets/animations/circulation.json",

    loopPath:
        "/assets/animations/loop-circulation.json",

    playbackSpeed: 1,
};

export const markerLabelConfig = {
    "right-atrium": {
        text: "Right atrium",
        position: "left",
        offsetX: 0,
        offsetY: 0,
    },

    "right-ventricle": {
        text: "Right ventricle",
        position: "left",
        offsetX: 0,
        offsetY: 8,
    },

    "left-atrium": {
        text: "Left atrium",
        position: "right",
        offsetX: 0,
        offsetY: -22,
    },

    "left-ventricle": {
        text: "Left ventricle",
        position: "right",
        offsetX: 0,
        offsetY: 8,
    },
};