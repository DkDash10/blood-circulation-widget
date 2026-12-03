# AI Tools and Prompts Used

## AI Tool

- **Tool:** OpenAI ChatGPT
- **Purpose:** Development assistance, architecture planning, implementation, debugging, responsive design and code optimization.

## Representative Prompts

The following prompts are condensed representations of the development conversations used throughout the assignment.

### 1. Assignment Analysis

Review the provided GitHub repository, storyboard and Adobe XD design references. Break down the requirements and guide me through the implementation step by step.

### 2. Project Architecture

Create a modular project structure using React, Vite, JavaScript, CSS and Lottie. Separate reusable components, custom hooks, educational data, utility functions and styles.

### 3. Initial Widget Layout

Implement the initial widget layout using the supplied graphical assets and fonts. Follow the Adobe XD design reference and position the circulation diagram on the left and the activity panel on the right.

### 4. Interactive Diagram Markers

Implement interactive placement markers over the circulation diagram using percentage-based positioning so that the markers remain aligned when the diagram resizes.

### 5. Drag-and-Drop Functionality

Implement drag-and-drop using the native Pointer Events API without an external drag-and-drop library. Support mouse and touch interactions, floating drag previews and marker proximity detection.

### 6. Click-to-Place Interaction

Provide an alternative interaction where users can select a flag and click the corresponding diagram marker to place it.

### 7. Sequential Validation

Implement validation to ensure that labels are placed in the correct anatomical location and blood circulation sequence. Prevent duplicate placements and provide appropriate feedback for incorrect attempts.

### 8. Feedback and Hints

Display contextual hints for incorrect placements and educational information for successful placements. Follow the feedback presentation provided in the design references.

### 9. Progress Timeline

Implement a dynamic seven-stage circulation timeline with numbered indicators, oxygen-rich and oxygen-poor blood colors, and a connector between successful feedback and the corresponding timeline step.

### 10. Lottie Animation Integration

Integrate the supplied circulation.json and loop-circulation.json animations using Lottie Web. Play only the corresponding animation segment after each successful label placement.

Use the manually verified stopping frames:

- Right atrium: 108
- Right ventricle: 200
- Lungs: 400
- Left atrium: 550
- Left ventricle: 685
- Blood vessels to the body: 910

### 11. Animation Synchronization

Synchronize numbered marker visibility with animation completion. Prevent additional flag placements while an animation segment is playing and unlock interactions after completion.

### 12. Anatomical Labels

Display anatomical labels and connecting lines beside completed heart chamber markers. Preserve the manually adjusted marker coordinates and maintain alignment with the animation.

### 13. Insights Modal

Implement the educational Insights modal using the supplied design references. Include the circulation pathway, educational information, close functionality and keyboard accessibility.

### 14. Final Completion State

Start the continuous blood circulation animation after the final successful placement. Hide the feedback message and timeline connector while preserving the completed diagram and timeline.

### 15. Reset Functionality

Implement the Start again functionality to reset placed flags, selected flags, feedback, timeline progression and Lottie animation playback.

### 16. Responsive Design

Improve the widget layout for desktop, laptop, tablet and mobile screens. Resolve overlapping timeline labels, Insights button positioning and diagram marker alignment without affecting existing functionality.

### 17. Code Refactoring and ESLint

Resolve unused interaction handler errors in App.jsx and synchronous state update errors inside the useLottieAnimation effect.

Refactor the animation hook to derive animation status from completed steps and reset cycles without disabling ESLint rules or changing the existing animation behavior.

### 18. Documentation

Generate project documentation covering setup instructions, technology stack, features, component architecture, custom hooks, animation management and implementation decisions.

## Developer Contribution and Verification

AI-generated suggestions were reviewed, integrated, adjusted and tested during development.

Developer-led activities included:

- Project setup and GitHub repository management.
- Reviewing the supplied design references.
- Integrating the provided graphical assets and animations.
- Manually adjusting anatomical marker positions.
- Identifying and verifying Lottie animation stopping frames.
- Testing drag-and-drop and click-to-place interactions.
- Testing incorrect placements and sequential validation.
- Testing responsive layouts across different viewport sizes.
- Verifying animation completion and reset functionality.
- Reviewing and resolving code quality issues.
- Recording the final widget demonstration.

## Conclusion

ChatGPT was used as a development assistant throughout the assignment. AI-assisted implementation was combined with manual adjustments, iterative debugging and functional verification to achieve the final widget behavior.