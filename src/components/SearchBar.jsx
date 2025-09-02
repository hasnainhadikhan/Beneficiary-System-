import React, { useState } from "react";

const SearchBar = ({ beneficiaries }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value) {
      setResults([]);
      return;
    }

    const filtered = beneficiaries.filter(
      (b) =>
        b.cnic.includes(value) ||
        b.phone.includes(value) ||
        b.name.toLowerCase().includes(value.toLowerCase())
    );
    setResults(filtered);
  };

  return (
    <div className="mb-4">
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search by CNIC, Phone, or Name"
        className="w-full border p-2 rounded"
      />

      {results.length > 0 && (
        <div className="mt-2 bg-white shadow rounded p-3">
          <h4 className="font-semibold mb-2">Search Results:</h4>
          <ul>
            {results.map((r) => (
              <li key={r.id} className="border-b py-1">
                {r.name} - {r.cnic} - {r.phone}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
