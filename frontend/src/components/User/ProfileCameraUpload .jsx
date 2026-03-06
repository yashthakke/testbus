import React, { useState, useRef, useCallback } from "react";
import Webcam from "react-webcam";
import "../../assets/user/profilePhoto.css";

const ProfilePhotoModal = () => {
  const [photo, setPhoto] = useState(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState(null);

  const webcamRef = useRef(null);

  const openCamera = () => {
    console.log("OPEN CAMERA CLICKED"); // DEBUG
    setCapturedPhoto(null);
    setCameraOpen(true);
  };

  const closeCamera = () => {
    setCameraOpen(false);
    setCapturedPhoto(null);
  };

  const capturePhoto = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (imageSrc) setCapturedPhoto(imageSrc);
  }, []);

  const confirmPhoto = () => {
    setPhoto(capturedPhoto);
    closeCamera();
  };

  return (
    <>
      {/* MAIN UI */}
      <div className="profile-photo-container">
        <h3>Profile Photo</h3>

        <div className="avatar-preview">
          {photo ? (
            <img src={photo} className="avatar-img" />
          ) : (
            <div className="avatar-placeholder">+</div>
          )}
        </div>

        {!photo && (
          <button className="start-camera-btn" onClick={openCamera}>
            Use Camera
          </button>
        )}
      </div>

      {/* ✅ MODAL (ONLY RENDER WHEN TRUE) */}
      {cameraOpen && (
        <div className="camera-modal">
          <div className="camera-box">
            {!capturedPhoto ? (
              <>
                <Webcam
                  ref={webcamRef}
                  audio={false}
                  screenshotFormat="image/png"
                  className="webcam-preview"
                />
                <div className="camera-controls">
                  <button className="primary" onClick={capturePhoto}>
                    Take Photo
                  </button>
                  <button className="danger" onClick={closeCamera}>
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <img src={capturedPhoto} className="webcam-preview" />
                <div className="camera-controls">
                  <button className="primary" onClick={confirmPhoto}>
                    Confirm
                  </button>
                  <button
                    className="danger"
                    onClick={() => setCapturedPhoto(null)}
                  >
                    Retake
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ProfilePhotoModal;
