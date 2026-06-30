import { useState } from "react";
import useTheme from "./hooks/useTheme";
import { SIZES, SIZE_LABELS, DEFAULT_SIZES } from "./lib/sizes";
import { generateFavicons } from "./lib/favicon";
import Header from "./components/Header";
import DropZone from "./components/DropZone";
import SizeSelector from "./components/SizeSelector";
import PreviewList from "./components/PreviewList";

const App = () => {
  const { theme, toggleTheme } = useTheme();
  const [imgSrc, setImgSrc] = useState(null);
  const [imgEl, setImgEl] = useState(null);
  const [previews, setPreviews] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState(new Set(DEFAULT_SIZES));
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);

  const resetOutput = () => {
    setDone(false);
    setPreviews([]);
  };

  const loadImage = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setImgSrc(url);
    resetOutput();
    const img = new Image();
    img.onload = () => setImgEl(img);
    img.src = url;
  };

  const generate = () => {
    if (!imgEl) return;
    setGenerating(true);
    setTimeout(() => {
      setPreviews(generateFavicons(imgEl, [...selectedSizes]));
      setGenerating(false);
      setDone(true);
    }, 100);
  };

  const download = (dataUrl, size) => {
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `favicon-${size}x${size}.png`;
    a.click();
  };

  const downloadAll = () => {
    previews.forEach(({ dataUrl, size }, i) => {
      setTimeout(() => download(dataUrl, size), i * 120);
    });
  };

  const toggleSize = (size) => {
    setSelectedSizes((prev) => {
      const next = new Set(prev);
      next.has(size) ? next.delete(size) : next.add(size);
      return next;
    });
    resetOutput();
  };

  const selectAll = () => {
    setSelectedSizes(new Set(SIZES));
    resetOutput();
  };

  const selectNone = () => {
    setSelectedSizes(new Set());
    resetOutput();
  };

  return (
    <div className="min-h-screen bg-bg text-ink font-sans flex flex-col">
      <Header doneCount={done ? previews.length : 0} onDownloadAll={downloadAll} theme={theme} toggleTheme={toggleTheme} />
      <div className="max-w-5xl w-full mx-auto p-5 flex gap-4 flex-wrap">
        <div className="flex-1 min-w-[260px] flex flex-col gap-4">
          <DropZone imgSrc={imgSrc} onFile={loadImage} />
          <SizeSelector sizes={SIZES} labels={SIZE_LABELS} selected={selectedSizes} onToggle={toggleSize} onAll={selectAll} onNone={selectNone} />
          <button
            className="df-btn df-btn-primary w-full py-2.5"
            disabled={!imgEl || selectedSizes.size === 0 || generating}
            onClick={generate}
          >
            {generating ? "Generating…" : `Generate ${selectedSizes.size} favicon${selectedSizes.size !== 1 ? "s" : ""}`}
          </button>
        </div>
        <div className="flex-[2] min-w-[300px]">
          <PreviewList previews={previews} labels={SIZE_LABELS} onDownload={download} />
        </div>
      </div>
    </div>
  );
};

export default App;
