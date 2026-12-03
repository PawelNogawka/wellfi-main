"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

import { AiOutlineSearch } from "@react-icons/all-files/ai/AiOutlineSearch";

import "./SearchInput.scss";

const SearchInput = ({ isBlog, setIsOpen, mobile }) => {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!search.trim()) {
      return;
    }
    router.push(`/szukaj/${search}`);
    setSearch("");
    if (mobile) {
      setIsOpen(false);
    }
  };

  return (
    <form onSubmit={handleFormSubmit} className="search-input">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        aria-label="Wyszukaj interesujące cie posty"
        placeholder="Szukaj..."
        className="search-input__input"
      />
      <button
        className="search-input__btn"
        type="submit"
        aria-label="Szukaj postów"
      >
        <AiOutlineSearch />
      </button>
    </form>
  );
};

export default SearchInput;
