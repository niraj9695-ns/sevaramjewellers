import "./SetSelector.css";

function SetSelector({ sets, selectedSet, onSetChange }) {
  return (
    <div className="set-selector">
      {sets.map((set) => (
        <button
          key={set}
          className={selectedSet === set ? "active" : ""}
          onClick={() => onSetChange(set)}
        >
          {set}
        </button>
      ))}
    </div>
  );
}

export default SetSelector;
