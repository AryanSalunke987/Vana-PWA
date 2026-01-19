import React, { useRef } from 'react';

const ARLauncher = ({ modelUrl, poster }) => {
    const viewerRef = useRef(null);

    const activateAR = () => {
        if (viewerRef.current) {
            viewerRef.current.activateAR();
        }
    };

    return (
        <div className="ar-container">
            {/* 
         model-viewer is a web component. We need to use it as a custom element.
         We hide it visually because we only want the AR capability when button is clicked.
       */}
            <model-viewer
                ref={viewerRef}
                src={modelUrl}
                ar
                ar-modes="scene-viewer webxr quick-look"
                camera-controls
                auto-rotate
                style={{ display: 'none' }}
            >
            </model-viewer>

            <button
                className="ar-button"
                onClick={activateAR}
                aria-label="View in Augmented Reality"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 8h14M5 8a2 2 0 1 1 0-4h14a2 2 0 1 1 0 4M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8m-9 4h4" />
                </svg>
                View in AR
            </button>
        </div>
    );
};

export default ARLauncher;
