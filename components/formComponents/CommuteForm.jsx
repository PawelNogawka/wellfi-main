"use client";

import React, { useState } from "react";
import Button from "./Button";
import "./CommuteForm.scss";

const LOCATIONS_BASE = [
  // Pieniny & Okolice
  "Szczawnica", "Krościenko nad Dunajcem", "Krościenko", "Grywałd", "Hałuszowa", "Jaworki", "Szlachtowa",
  // Gmina Czorsztyn / Okolice Jeziora
  "Maniowy", "Czorsztyn", "Kluszkowce", "Mizerna", "Huba", "Sromowce Wyżne", "Sromowce Niżne",
  // Spisz (okolice)
  "Niedzica", "Niedzica-Zamek", "Łapsze Niżne", "Łapsze Wyżne", "Łapszanka", "Kacwin", "Dursztyn", "Crewny", "Frydman", "Trybsz",
  // Gorce / Dolina Dunajca
  "Ochotnica Dolna", "Ochotnica Górna", "Tylmanowa", "Tylka", "Łącko", "Maszkowice", "Zabrzeż", "Jazowsko", "Wola Kosnowa", "Kicznia", "Kamienica",
  // Nowy Targ & Okolice
  "Nowy Targ", "Waksmund", "Ostrowsko", "Łopuszna", "Harklowa", "Kowaniec", "Ludźmierz", "Pyzówka", "Lasek", "Klikuszowa", "Chabówka", "Raba Wyżna",
  // Podhale / Okolice Tatr
  "Białka Tatrzańska", "Bukowina Tatrzańska", "Czarna Góra", "Jurgów", "Gliczarów Górny", "Gliczarów Dolny", 
  "Poronin", "Ząb", "Suche", "Małe Ciche", "Murzasichle", "Zakopane", "Kościelisko", "Witów", "Chochołów",
  "Szaflary", "Biały Dunajec", "Maruszyna", "Bańska Wyżna", "Bańska Niżna", "Skrzypne"
];

// Helper usuwający znaki diakrytyczne (ż -> z, ł -> l, ą -> a itd.)
const normalizeText = (text) => {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/Ł/g, "l");
};

const CommuteForm = ({ onCheck }) => {
  const [city, setCity] = useState("");

  const handleInputChange = (e) => {
    const value = e.target.value;
    setCity(value);

    if (onCheck) {
      const normalizedInput = normalizeText(value);
      const matchedCity = LOCATIONS_BASE.find((loc) => {
        const normalizedLoc = normalizeText(loc);
        return (
          normalizedLoc.startsWith(normalizedInput) ||
          normalizedLoc.includes(normalizedInput)
        );
      });
      onCheck(value, !!matchedCity);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const normalizedInput = normalizeText(city);
  
  // Szukamy miejscowości: najpierw od początku słowa (startsWith), potem zawierającej fragment (includes)
  const matchedCity = city.trim().length > 0
    ? LOCATIONS_BASE.find((loc) => normalizeText(loc).startsWith(normalizedInput)) ||
      LOCATIONS_BASE.find((loc) => normalizeText(loc).includes(normalizedInput))
    : null;

  return (
    <div className="commute-form-wrapper">
      <form onSubmit={handleSubmit} className="commute-form">
        <div className="commute-form__input-wrapper">
          <svg 
            className="commute-form__icon" 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            type="text" 
            placeholder="Wpisz swoją miejscowość..." 
            value={city}
            onChange={handleInputChange}
            className="commute-form__input"
          />
        </div>
        <Button dark type="submit" className="commute-form__button">
          Sprawdź
        </Button>
      </form>

      {/* Czysty biały tekst bez ramek z dopasowaniem na żywo */}
      {city.trim().length > 0 && (
        <div className="commute-form__live-status">
          {matchedCity ? (
            <p>
              ✓ <strong>{matchedCity}</strong> — dojeżdżam w te okolice.
            </p>
          ) : (
            <p>
              Brak <strong>{city}</strong> w stałej bazie, ale napisz do mnie – ustalimy dojazd indywidualnie.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default CommuteForm;