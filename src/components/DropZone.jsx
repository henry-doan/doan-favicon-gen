import { useRef, useState } from "react";

const DropZone = ({ imgSrc, onFile }) => {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    onFile(e.dataTransfer.files[0]);
  };

  return (
    <div
      onDrop={onDrop}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onClick={() => inputRef.current?.click()}
      className={`df-card border-2 border-dashed rounded-lg px-6 py-10 text-center cursor-pointer transition-colors ${dragging ? "border-accent" : "border-line2"}`}
      style={dragging ? { background: "color-mix(in srgb, var(--accent) 8%, var(--panel))" } : undefined}
    >
      {imgSrc ? (
        <div className="flex flex-col items-center gap-3">
          <img src={imgSrc} alt="preview" className="w-20 h-20 object-contain border border-line rounded" />
          <span className="text-accent text-[13px]">Click to change image</span>
        </div>
      ) : (
        <>
          <div className="text-3xl mb-2">🖼</div>
          <div className="text-ink">
            Drag &amp; drop an image, or <span className="text-accent underline">browse</span>
          </div>
          <div className="text-faint text-xs mt-1">PNG, JPG, SVG, WebP — square images work best</div>
        </>
      )}
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files[0])} />
    </div>
  );
};

export default DropZone;
