import ThemeToggle from "./ThemeToggle";

const Header = ({ doneCount, onDownloadAll, theme, toggleTheme }) => {
  return (
    <header className="bg-panel border-b border-line px-4 py-2.5 flex items-center gap-3 sticky top-0 z-10">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-accent text-onaccent grid place-items-center font-display font-bold text-lg">◆</div>
        <div>
          <h1 className="font-display text-[17px] font-bold leading-none tracking-tight">Doan Favicon Generator</h1>
          <small className="block text-[10px] text-dim mt-0.5">one image → every icon size</small>
        </div>
      </div>
      <div className="flex-1" />
      {doneCount > 0 && (
        <button className="df-btn df-btn-ok" onClick={onDownloadAll}>
          Download all ({doneCount})
        </button>
      )}
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
    </header>
  );
};

export default Header;
