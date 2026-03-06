import React, { useState, useRef, useCallback, useEffect } from "react";
import Webcam from "react-webcam";
import Cropper from "react-easy-crop";
import axios from "axios";

/* ─────────────────────────────────────────
   Inject styles once
───────────────────────────────────────── */
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .pp-root {
    --bg:        #0c0e12;
    --surface:   #13161d;
    --glass:     rgba(255,255,255,0.04);
    --border:    rgba(255,255,255,0.08);
    --accent:    #c9a96e;
    --accent2:   #e8c98a;
    --text:      #e8e6e1;
    --muted:     #8a8880;
    --danger:    #e07070;
    --radius:    18px;
    --transition: 0.25s cubic-bezier(0.4,0,0.2,1);

    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg);
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
    padding: 24px;
  }

  /* ── Card ── */
  .pp-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 40px 36px 36px;
    width: 100%;
    max-width: 420px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 28px;
    box-shadow:
      0 0 0 1px rgba(201,169,110,0.06),
      0 40px 80px rgba(0,0,0,0.5),
      inset 0 1px 0 rgba(255,255,255,0.05);
  }

  .pp-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: var(--text);
    text-align: center;
  }

  .pp-subtitle {
    font-size: 0.8rem;
    color: var(--muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-align: center;
    margin-top: -18px;
  }

  /* ── Avatar ── */
  .pp-avatar-wrap {
    position: relative;
    width: 140px;
    height: 140px;
    flex-shrink: 0;
  }

  .pp-avatar {
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: var(--glass);
    border: 2px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    transition: border-color var(--transition);
  }

  .pp-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }

  .pp-avatar-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    color: var(--muted);
  }

  .pp-avatar-empty svg {
    width: 36px;
    height: 36px;
    opacity: 0.5;
  }

  .pp-avatar-empty span {
    font-size: 0.7rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .pp-avatar-ring {
    position: absolute;
    inset: -5px;
    border-radius: 50%;
    border: 1.5px solid transparent;
    background: linear-gradient(135deg, var(--accent), transparent 60%) border-box;
    -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: destination-out;
    mask-composite: exclude;
    pointer-events: none;
    opacity: 0;
    transition: opacity var(--transition);
  }

  .pp-avatar-wrap:hover .pp-avatar-ring,
  .pp-avatar-wrap.has-image .pp-avatar-ring {
    opacity: 1;
  }

  /* ── Status badge ── */
  .pp-badge {
    position: absolute;
    bottom: 4px;
    right: 4px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--surface);
    border: 2px solid var(--surface);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
  }

  .pp-badge.ready { background: #5cb85c; }
  .pp-badge.empty { background: var(--glass); border-color: var(--border); }

  /* ── Buttons ── */
  .pp-actions {
    display: flex;
    gap: 12px;
    width: 100%;
  }

  .pp-btn {
    flex: 1;
    height: 44px;
    border-radius: 10px;
    border: none;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.875rem;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    transition: all var(--transition);
    position: relative;
    overflow: hidden;
    letter-spacing: 0.02em;
  }

  .pp-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0);
    transition: background var(--transition);
  }

  .pp-btn:hover::after { background: rgba(255,255,255,0.06); }
  .pp-btn:active { transform: scale(0.97); }

  .pp-btn.outline {
    background: transparent;
    border: 1px solid var(--border);
    color: var(--muted);
  }

  .pp-btn.outline:hover { border-color: var(--accent); color: var(--accent); }

  .pp-btn.gold {
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    color: #1a1500;
    font-weight: 600;
    box-shadow: 0 4px 20px rgba(201,169,110,0.25);
  }

  .pp-btn.gold:hover { box-shadow: 0 6px 28px rgba(201,169,110,0.4); }

  .pp-btn.ghost {
    background: var(--glass);
    border: 1px solid var(--border);
    color: var(--text);
  }

  .pp-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
  }

  .pp-btn.loading { pointer-events: none; }

  /* ── Divider ── */
  .pp-divider {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--muted);
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .pp-divider::before, .pp-divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  /* ── Upload zone ── */
  .pp-upload-zone {
    width: 100%;
    border: 1.5px dashed var(--border);
    border-radius: 12px;
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    transition: all var(--transition);
    color: var(--muted);
    position: relative;
  }

  .pp-upload-zone:hover {
    border-color: var(--accent);
    background: rgba(201,169,110,0.04);
    color: var(--accent);
  }

  .pp-upload-zone input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
    width: 100%;
    height: 100%;
  }

  .pp-upload-zone svg { width: 28px; height: 28px; }
  .pp-upload-zone .pp-uz-title { font-size: 0.875rem; font-weight: 500; }
  .pp-upload-zone .pp-uz-sub { font-size: 0.75rem; opacity: 0.7; }

  /* ── Spinner ── */
  @keyframes spin { to { transform: rotate(360deg); } }

  .pp-spinner {
    width: 16px;
    height: 16px;
    border: 2px solid rgba(26,21,0,0.3);
    border-top-color: #1a1500;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  /* ── Overlay ── */
  .pp-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.85);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: pp-fade-in 0.2s ease;
  }

  @keyframes pp-fade-in { from { opacity: 0; } to { opacity: 1; } }
  @keyframes pp-slide-up { from { opacity: 0; transform: translateY(24px) scale(0.97); } to { opacity: 1; transform: none; } }

  /* ── Camera modal ── */
  .pp-camera-modal {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    overflow: hidden;
    width: 100%;
    max-width: 640px;
    box-shadow: 0 40px 80px rgba(0,0,0,0.6);
    animation: pp-slide-up 0.25s cubic-bezier(0.4,0,0.2,1);
  }

  .pp-camera-video {
    display: block;
    width: 100%;
    aspect-ratio: 16/9;
    object-fit: cover;
  }

  .pp-camera-video video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .pp-camera-footer {
    padding: 20px 24px;
    display: flex;
    align-items: center;
    gap: 12px;
    border-top: 1px solid var(--border);
    background: rgba(0,0,0,0.2);
  }

  /* ── Crop modal ── */
  .pp-crop-modal {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    overflow: hidden;
    width: 100%;
    max-width: 560px;
    box-shadow: 0 40px 80px rgba(0,0,0,0.6);
    animation: pp-slide-up 0.25s cubic-bezier(0.4,0,0.2,1);
    display: flex;
    flex-direction: column;
  }

  .pp-crop-header {
    padding: 20px 24px 16px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .pp-crop-header h3 {
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem;
    font-weight: 500;
  }

  .pp-crop-header p {
    font-size: 0.78rem;
    color: var(--muted);
    margin-top: 2px;
  }

  .pp-close-btn {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--muted);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all var(--transition);
    font-size: 16px;
  }

  .pp-close-btn:hover { border-color: var(--danger); color: var(--danger); background: rgba(224,112,112,0.08); }

  .pp-cropper-box {
    position: relative;
    height: 360px;
    background: #000;
  }

  .pp-crop-controls {
    padding: 20px 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    background: rgba(0,0,0,0.15);
  }

  .pp-control-row {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .pp-control-label {
    font-size: 0.75rem;
    color: var(--muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    width: 62px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .pp-control-label svg { width: 13px; height: 13px; }

  .pp-slider {
    -webkit-appearance: none;
    appearance: none;
    flex: 1;
    height: 3px;
    border-radius: 2px;
    background: var(--border);
    outline: none;
    cursor: pointer;
    position: relative;
  }

  .pp-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--accent);
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(201,169,110,0.4);
    transition: transform 0.15s;
  }

  .pp-slider::-webkit-slider-thumb:hover { transform: scale(1.2); }

  .pp-slider::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border: none;
    border-radius: 50%;
    background: var(--accent);
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(201,169,110,0.4);
  }

  .pp-control-value {
    font-size: 0.78rem;
    color: var(--accent);
    width: 34px;
    text-align: right;
    font-weight: 600;
  }

  .pp-shape-btns {
    display: flex;
    gap: 8px;
    flex: 1;
  }

  .pp-shape-btn {
    flex: 1;
    height: 34px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--muted);
    cursor: pointer;
    font-size: 0.75rem;
    font-family: 'DM Sans', sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    transition: all var(--transition);
    letter-spacing: 0.04em;
  }

  .pp-shape-btn.active, .pp-shape-btn:hover {
    border-color: var(--accent);
    color: var(--accent);
    background: rgba(201,169,110,0.08);
  }

  .pp-rotate-btns {
    display: flex;
    gap: 8px;
    flex: 1;
  }

  .pp-rotate-btn {
    flex: 1;
    height: 34px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--muted);
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.8rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    transition: all var(--transition);
  }

  .pp-rotate-btn:hover { border-color: var(--accent); color: var(--accent); }

  .pp-crop-footer {
    padding: 16px 24px;
    display: flex;
    gap: 10px;
    border-top: 1px solid var(--border);
  }

  /* ── Info strip ── */
  .pp-info {
    width: 100%;
    background: rgba(201,169,110,0.06);
    border: 1px solid rgba(201,169,110,0.15);
    border-radius: 10px;
    padding: 12px 14px;
    font-size: 0.78rem;
    color: var(--muted);
    display: flex;
    align-items: center;
    gap: 8px;
    line-height: 1.4;
  }

  .pp-info svg { width: 15px; height: 15px; flex-shrink: 0; color: var(--accent); opacity: 0.8; }

  /* ── Preview card after upload ── */
  .pp-preview-strip {
    width: 100%;
    background: var(--glass);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 14px 16px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .pp-preview-thumb {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    overflow: hidden;
    flex-shrink: 0;
    border: 1.5px solid var(--border);
  }

  .pp-preview-thumb img { width: 100%; height: 100%; object-fit: cover; }

  .pp-preview-info { flex: 1; min-width: 0; }
  .pp-preview-name { font-size: 0.85rem; font-weight: 500; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .pp-preview-size { font-size: 0.75rem; color: var(--muted); margin-top: 2px; }

  /* ── Drag active ── */
  .pp-upload-zone.drag-active {
    border-color: var(--accent);
    background: rgba(201,169,110,0.06);
  }
`;

function injectStyles() {
  if (document.getElementById("pp-styles")) return;
  const tag = document.createElement("style");
  tag.id = "pp-styles";
  tag.textContent = STYLES;
  document.head.appendChild(tag);
}

/* ─────────────────────────────────────────
   SVG icons
───────────────────────────────────────── */
const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconUpload = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18">
    <polyline points="16 16 12 12 8 16" />
    <line x1="12" y1="12" x2="12" y2="21" />
    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
  </svg>
);

const IconCamera = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
);

const IconSave = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const IconInfo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

/* ─────────────────────────────────────────
   Crop canvas helper
───────────────────────────────────────── */
async function getCroppedImg(imageSrc, croppedAreaPixels, rotation = 0, shape = "round") {
  const image = new Image();
  image.src = imageSrc;
  await new Promise((res, rej) => { image.onload = res; image.onerror = rej; });

  const canvas = document.createElement("canvas");
  const SIZE = 400;
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d");

  ctx.save();
  ctx.translate(SIZE / 2, SIZE / 2);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.translate(-SIZE / 2, -SIZE / 2);

  ctx.drawImage(
    image,
    croppedAreaPixels.x,
    croppedAreaPixels.y,
    croppedAreaPixels.width,
    croppedAreaPixels.height,
    0, 0, SIZE, SIZE
  );

  ctx.restore();

  if (shape === "round") {
    ctx.globalCompositeOperation = "destination-in";
    ctx.beginPath();
    ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvas.toDataURL("image/png", 1.0);
}

/* ─────────────────────────────────────────
   Main component
───────────────────────────────────────── */
const ProfilePhoto = () => {
  useEffect(() => { injectStyles(); }, []);

  const webcamRef = useRef(null);
  const [showCamera, setShowCamera] = useState(false);
  const [showCrop, setShowCrop] = useState(false);
  const [loading, setLoading] = useState(false);

  const [imageSrc, setImageSrc] = useState(null);
  const [finalImage, setFinalImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [dragActive, setDragActive] = useState(false);

  // Crop state
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [cropShape, setCropShape] = useState("round");
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  // Fetch existing photo
  useEffect(() => {
    const fetchProfilePhoto = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;
        const res = await axios.get("http://localhost:5000/api/user/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.profilePhoto) setFinalImage(res.data.profilePhoto);
      } catch (err) {
        console.error("Failed to fetch profile photo:", err);
      }
    };
    fetchProfilePhoto();
  }, []);

  // ── Upload (no crop) ──
  const processFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) { alert("Please select a valid image file"); return; }
    if (file.size > 5 * 1024 * 1024) { alert("Image size should be less than 5MB"); return; }

    setFileName(file.name);
    setFileSize((file.size / 1024).toFixed(0) + " KB");

    const reader = new FileReader();
    reader.onload = () => setFinalImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleUpload = (e) => processFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    processFile(e.dataTransfer.files[0]);
  };

  // ── Camera ──
  const capturePhoto = () => {
    const img = webcamRef.current?.getScreenshot();
    if (!img) return;
    setShowCamera(false);
    setImageSrc(img);
    setFileName("camera-capture.jpg");
    resetCropState();
    setShowCrop(true);
  };

  // ── Crop ──
  const onCropComplete = useCallback((_, pixels) => setCroppedAreaPixels(pixels), []);

  const confirmCrop = async () => {
    try {
      const cropped = await getCroppedImg(imageSrc, croppedAreaPixels, rotation, cropShape);
      setFinalImage(cropped);
      setShowCrop(false);
      resetCropState();
    } catch (e) {
      console.error(e);
      alert("Failed to crop image. Please try again.");
    }
  };

  const resetCropState = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    setCroppedAreaPixels(null);
    setCropShape("round");
  };

  const reset = () => {
    setFinalImage(null);
    setImageSrc(null);
    setShowCrop(false);
    setFileName("");
    setFileSize("");
    resetCropState();
  };

  // ── Submit ──
  const submitPhoto = async () => {
    if (!finalImage) return;
    setLoading(true);
    try {
      const blob = await fetch(finalImage).then((r) => r.blob());
      const formData = new FormData();
      formData.append("photo", blob, "profile.jpg");

      const token = localStorage.getItem("token");
      if (!token) throw new Error("User not logged in");

      const res = await axios.post("http://localhost:3000/users/profilepic", formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      });

      alert("Profile photo updated successfully!");
      if (res.data.profilePhoto) setFinalImage(res.data.profilePhoto);
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload photo. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pp-root">
      <div className="pp-card">
        {/* Header */}
        <div style={{ textAlign: "center", width: "100%" }}>
          <h2 className="pp-title">Profile Photo</h2>
          <p className="pp-subtitle">Upload or capture your image</p>
        </div>

        {/* Avatar */}
        <div className={`pp-avatar-wrap ${finalImage ? "has-image" : ""}`}>
          <div className="pp-avatar-ring" />
          <div className="pp-avatar">
            {finalImage ? (
              <img src={finalImage} alt="Profile" />
            ) : (
              <div className="pp-avatar-empty">
                <IconUser />
                <span>No photo</span>
              </div>
            )}
          </div>
          <div className={`pp-badge ${finalImage ? "ready" : "empty"}`}>
            {finalImage ? "✓" : ""}
          </div>
        </div>

        {/* Preview strip for uploaded file */}
        {finalImage && fileName && (
          <div className="pp-preview-strip">
            <div className="pp-preview-thumb">
              <img src={finalImage} alt="" />
            </div>
            <div className="pp-preview-info">
              <div className="pp-preview-name">{fileName}</div>
              <div className="pp-preview-size">{fileSize} · Ready to save</div>
            </div>
          </div>
        )}

        {/* No photo: show upload zone + camera */}
        {!finalImage && (
          <>
            <div
              className={`pp-upload-zone ${dragActive ? "drag-active" : ""}`}
              onDragEnter={() => setDragActive(true)}
              onDragLeave={() => setDragActive(false)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <input type="file" accept="image/*" onChange={handleUpload} />
              <IconUpload />
              <span className="pp-uz-title">Drop image here or click to browse</span>
              <span className="pp-uz-sub">JPG, PNG, WEBP — max 5 MB</span>
            </div>

            <div className="pp-divider">or</div>

            <button className="pp-btn ghost" style={{ width: "100%" }} onClick={() => setShowCamera(true)}>
              <IconCamera />
              Take photo with camera
            </button>

            <div className="pp-info">
              <IconInfo />
              After taking a photo with the camera, you can crop and adjust it. Uploaded images are saved directly.
            </div>
          </>
        )}

        {/* Has photo: action buttons */}
        {finalImage && (
          <div className="pp-actions">
            <button className="pp-btn outline" onClick={reset}>
              ↺ Change
            </button>
            <button
              className={`pp-btn gold ${loading ? "loading" : ""}`}
              onClick={submitPhoto}
              disabled={loading}
            >
              {loading ? (
                <><div className="pp-spinner" /> Saving…</>
              ) : (
                <><IconSave /> Save Photo</>
              )}
            </button>
          </div>
        )}
      </div>

      {/* ── Camera overlay ── */}
      {showCamera && (
        <div className="pp-overlay" onClick={() => setShowCamera(false)}>
          <div className="pp-camera-modal" onClick={(e) => e.stopPropagation()}>
            <div className="pp-camera-video">
              <Webcam
                ref={webcamRef}
                audio={false}
                screenshotFormat="image/jpeg"
                screenshotQuality={0.95}
                style={{ width: "100%", display: "block" }}
                videoConstraints={{ width: 1280, height: 720, facingMode: "user" }}
              />
            </div>
            <div className="pp-camera-footer">
              <button className="pp-btn outline" onClick={() => setShowCamera(false)}>
                ✕ Cancel
              </button>
              <button className="pp-btn gold" style={{ flex: 2 }} onClick={capturePhoto}>
                <IconCamera /> Capture Photo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Advanced Crop overlay ── */}
      {showCrop && (
        <div className="pp-overlay" onClick={() => { setShowCrop(false); resetCropState(); }}>
          <div className="pp-crop-modal" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="pp-crop-header">
              <div>
                <h3>Adjust & Crop</h3>
                <p>Position, zoom and rotate your photo</p>
              </div>
              <button className="pp-close-btn" onClick={() => { setShowCrop(false); resetCropState(); }}>✕</button>
            </div>

            {/* Cropper */}
            <div className="pp-cropper-box">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                rotation={rotation}
                aspect={1}
                cropShape={cropShape}
                showGrid={true}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>

            {/* Controls */}
            <div className="pp-crop-controls">
              {/* Zoom */}
              <div className="pp-control-row">
                <span className="pp-control-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
                  </svg>
                  Zoom
                </span>
                <input
                  type="range" className="pp-slider"
                  min={1} max={3} step={0.05} value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                />
                <span className="pp-control-value">{zoom.toFixed(1)}×</span>
              </div>

              {/* Rotation */}
              <div className="pp-control-row">
                <span className="pp-control-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <polyline points="23 4 23 10 17 10"/>
                    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                  </svg>
                  Rotate
                </span>
                <input
                  type="range" className="pp-slider"
                  min={-180} max={180} step={1} value={rotation}
                  onChange={(e) => setRotation(parseInt(e.target.value))}
                />
                <span className="pp-control-value">{rotation}°</span>
              </div>

              {/* Quick rotate buttons */}
              <div className="pp-control-row">
                <span className="pp-control-label" style={{ width: 62 }}>Quick</span>
                <div className="pp-rotate-btns">
                  <button className="pp-rotate-btn" onClick={() => setRotation((r) => r - 90)}>↺ −90°</button>
                  <button className="pp-rotate-btn" onClick={() => setRotation(0)}>Reset</button>
                  <button className="pp-rotate-btn" onClick={() => setRotation((r) => r + 90)}>↻ +90°</button>
                </div>
              </div>

              {/* Shape */}
              <div className="pp-control-row">
                <span className="pp-control-label">Shape</span>
                <div className="pp-shape-btns">
                  <button
                    className={`pp-shape-btn ${cropShape === "round" ? "active" : ""}`}
                    onClick={() => setCropShape("round")}
                  >
                    ● Circle
                  </button>
                  <button
                    className={`pp-shape-btn ${cropShape === "rect" ? "active" : ""}`}
                    onClick={() => setCropShape("rect")}
                  >
                    ■ Square
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pp-crop-footer">
              <button className="pp-btn outline" onClick={() => { setShowCrop(false); resetCropState(); }}>
                Cancel
              </button>
              <button className="pp-btn gold" style={{ flex: 2 }} onClick={confirmCrop}>
                <IconSave /> Apply Crop
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePhoto;