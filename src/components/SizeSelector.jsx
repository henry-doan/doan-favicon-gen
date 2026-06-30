const SizeSelector = ({ sizes, labels, selected, onToggle, onAll, onNone }) => {
  return (
    <div className="df-card overflow-hidden">
      <div className="flex items-center justify-between bg-bg border-b border-line px-3 py-1.5">
        <span className="text-xs font-bold uppercase tracking-wide text-dim">Sizes</span>
        <div className="flex gap-3 text-xs font-semibold">
          <button className="text-accent hover:underline" onClick={onAll}>
            All
          </button>
          <button className="text-red-500 hover:underline" onClick={onNone}>
            None
          </button>
        </div>
      </div>
      <div className="px-3 py-2 max-h-[320px] overflow-auto">
        {sizes.map((size) => (
          <label key={size} className="flex items-center gap-2 py-1 cursor-pointer">
            <input type="checkbox" className="accent-[var(--accent)] w-4 h-4" checked={selected.has(size)} onChange={() => onToggle(size)} />
            <span className="font-bold min-w-[58px]">
              {size}×{size}
            </span>
            <span className="text-dim text-xs">{labels[size]}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default SizeSelector;
