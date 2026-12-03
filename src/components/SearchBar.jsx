import { useState } from 'react';

function SearchBar({ onSearch }) {
  const [city, setCity] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search for a city..."
        aria-label="City name"
        value={city}
        onChange={event => setCity(event.target.value)}
        required
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;