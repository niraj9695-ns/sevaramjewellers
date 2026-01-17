import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import "./SortDropdown.css";

function SortDropdown({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const sortOptions = [
    { value: "name-asc", label: "Alphabetically, A-Z" },
    { value: "name-desc", label: "Alphabetically, Z-A" },
    { value: "price-asc", label: "Price, low to high" },
    { value: "price-desc", label: "Price, high to low" },
  ];

  const currentOption =
    sortOptions.find((opt) => opt.value === value) || sortOptions[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className="sort-dropdown" ref={dropdownRef}>
      <button
        className="sort-dropdown-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="sort-label">Sort by:</span>
        <span className="sort-value">{currentOption.label}</span>
        <ChevronDown
          size={20}
          className={`dropdown-icon ${isOpen ? "open" : ""}`}
        />
      </button>
      {isOpen && (
        <ul className="sort-dropdown-menu">
          {sortOptions.map((option) => (
            <li
              key={option.value}
              className={`sort-dropdown-item ${
                option.value === value ? "active" : ""
              }`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SortDropdown;
