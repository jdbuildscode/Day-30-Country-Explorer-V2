import { useState } from "react";
import { useCountries } from "./hooks/useCountries";
import { Country } from "./types";
import styles from "./App.module.css";

export default function App() {
  const { data, isLoading, isError } = useCountries();
  const [search, setSearch] = useState("");

  if (isLoading)
    return (
      <div className={styles.container}>
        <p>Loading countries...</p>
      </div>
    );

  if (isError)
    return (
      <div className={styles.container}>
        <p>Something went wrong. Try again.</p>
      </div>
    );

  const filtered = data?.filter((country: Country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🌍 Country Explorer</h1>

      <div className={styles.searchWrapper}>
        <input
          type="text"
          placeholder="Search countries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.search}
        />
      </div>

      <div className={styles.grid}>
        {filtered?.map((country: Country) => (
          <div key={country.cca3} className={styles.card}>
            <img
              src={country.flags.png}
              alt={country.flags.alt}
              className={styles.flag}
            />
            <div className={styles.cardBody}>
              <h2 className={styles.cardTitle}>{country.name.common}</h2>
              <p className={styles.cardText}>🌐 {country.region}</p>
              <p className={styles.cardText}>
                👥 {country.population.toLocaleString()}
              </p>
              <p className={styles.cardText}>
                🏙️ {country.capital?.[0] ?? "N/A"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
