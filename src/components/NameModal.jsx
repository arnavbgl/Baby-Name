import React, { useEffect } from "react";
import "../App.css";

const NameModal = ({ selectedName, closeModal, spellName, isSpeaking, toggleFavorite, favorites }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  if (!selectedName) return null;

  const isFavorite = favorites?.includes(selectedName.name);
  const genderLabel =
    selectedName.gender === "female"
      ? "Girl"
      : selectedName.gender === "male"
        ? "Boy"
        : "Unisex";

  const sections = [
    ["Pronunciation", selectedName.pronunciation],
    ["Meaning", selectedName.meaning],
    ["Origin", selectedName.origin],
    ["Popularity", selectedName.popularity],
    ["Personality", selectedName.personalities],
    ["Variants", selectedName.variants],
  ].filter(([, value]) => value);

  return (
    <div className="name-modal-overlay" onClick={closeModal}>
      <div
        className="name-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Details for ${selectedName.name}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-modal" onClick={closeModal} aria-label="Close details">
          ×
        </button>

        <div className="modal-header">
          <h2 className="modal-title">{selectedName.name}</h2>
          <button
            className={`audio-button modal-audio-button ${isSpeaking ? "speaking" : ""}`}
            onClick={() => spellName(selectedName.name)}
            aria-label={`Listen to ${selectedName.name} spelled out`}
            disabled={isSpeaking}
          >
            🔊
          </button>
          <span className={`gender-tag ${selectedName.gender || "unisex"}`}>{genderLabel}</span>
        </div>

        <div className="modal-content">
          {sections.map(([label, value]) => (
            <div className="detail-section" key={label}>
              <h3>{label}</h3>
              <p>{value}</p>
            </div>
          ))}
        </div>

        <div className="modal-footer">
          <button
            className="favorite-button-large"
            onClick={() => toggleFavorite(selectedName.name)}
            aria-pressed={isFavorite}
          >
            {isFavorite ? "♥ Saved to favourites" : "♡ Save to favourites"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NameModal;
