const PreviewList = ({ previews, labels, onDownload }) => {
  if (!previews.length) {
    return <div className="df-card p-10 text-center text-faint">Generated favicons will appear here</div>;
  }
  return (
    <div className="flex flex-col gap-2">
      {previews.map(({ size, dataUrl }) => {
        const box = Math.min(size, 64);
        return (
          <div key={size} className="df-card px-3.5 py-2.5 flex items-center gap-4">
            <div className="df-checker shrink-0 flex items-center justify-center border border-line rounded" style={{ width: box, height: box }}>
              <img src={dataUrl} alt={`${size}x${size}`} style={{ width: box, height: box }} />
            </div>
            <div className="flex-1">
              <div className="font-bold">
                {size}×{size}px
              </div>
              <div className="text-dim text-xs">{labels[size]}</div>
            </div>
            <button className="df-btn df-btn-info" onClick={() => onDownload(dataUrl, size)}>
              Download
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default PreviewList;
