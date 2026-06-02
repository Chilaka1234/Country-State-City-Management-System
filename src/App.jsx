import { useEffect, useState } from "react";
import CountryList from "./components/CountryList";
import "./App.css";

const defaultCountries = [
  {
    id: 1,
    name: "India",
    states: [
      {
        id: 1,
        name: "Karnataka",
        cities: ["Bengaluru", "Mysuru"],
      },
    ],
  },
];

const App = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  const [countries, setCountries] = useState(() => {
    const savedCountries = localStorage.getItem("countries");
    return savedCountries ? JSON.parse(savedCountries) : defaultCountries;
  });

  const [newCountryName, setNewCountryName] = useState("");
  const [showAddCountry, setShowAddCountry] = useState(false);

  useEffect(() => {
    localStorage.setItem("countries", JSON.stringify(countries));
  }, [countries]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  const addCountry = (name) => {
    const countryName = name ?? prompt("Enter Country Name");
    if (!countryName) return;

    setCountries((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: countryName,
        states: [],
      },
    ]);
  };

  const editCountry = (countryId) => {
    const country = countries.find((c) => c.id === countryId);
    if (!country) return;

    const newName = prompt("Edit Country Name", country.name);
    if (!newName) return;

    if (!confirm("Are you sure you want to edit this country?")) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId ? { ...country, name: newName } : country
      )
    );
  };

  const deleteCountry = (countryId) => {
    if (
      !confirm(
        "Delete this country?\nAll states and cities will also be deleted."
      )
    ) {
      return;
    }

    setCountries(countries.filter((country) => country.id !== countryId));
  };

  const addState = (countryId, name) => {
    const stateName = name ?? prompt("Enter State Name");
    if (!stateName) return;

    setCountries((prevCountries) =>
      prevCountries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: [
                ...country.states,
                {
                  id: Date.now(),
                  name: stateName,
                  cities: [],
                },
              ],
            }
          : country
      )
    );
  };

  const editState = (countryId, stateId) => {
    const country = countries.find((c) => c.id === countryId);
    if (!country) return;

    const state = country.states.find((s) => s.id === stateId);
    if (!state) return;

    const newName = prompt("Edit State Name", state.name);
    if (!newName) return;

    if (!confirm("Are you sure you want to edit this state?")) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map((state) =>
                state.id === stateId ? { ...state, name: newName } : state
              ),
            }
          : country
      )
    );
  };

  const deleteState = (countryId, stateId) => {
    if (
      !confirm(
        "Delete this state?\nAll cities inside this state will be removed."
      )
    ) {
      return;
    }

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.filter((s) => s.id !== stateId),
            }
          : country
      )
    );
  };

  const addCity = (countryId, stateId, name) => {
    const cityName = name ?? prompt("Enter City Name");
    if (!cityName) return;

    setCountries((prevCountries) =>
      prevCountries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map((state) =>
                state.id === stateId
                  ? { ...state, cities: [...state.cities, cityName] }
                  : state
              ),
            }
          : country
      )
    );
  };

  const deleteCity = (countryId, stateId, cityIndex) => {
    if (!confirm("Delete this city?")) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map((state) =>
                state.id === stateId
                  ? {
                      ...state,
                      cities: state.cities.filter((_, i) => i !== cityIndex),
                    }
                  : state
              ),
            }
          : country
      )
    );
  };

  const handleAddCountryFromInput = (e) => {
    e.preventDefault();

    if (!newCountryName.trim()) return;

    addCountry(newCountryName.trim());
    setNewCountryName("");
    setShowAddCountry(false);
  };

  return (
    <div className="app">
      <div className="container">
        <div className="top-bar">
          <div>
            <h1>Geo Ledger</h1>
            <p className="subtitle">Country → State → City (CRUD)</p>
          </div>

          <button type="button" className="theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        <div className="subform">
          {!showAddCountry ? (
            <button
              type="button"
              className="add-country-btn"
              onClick={() => setShowAddCountry(true)}
            >
              + Add Country
            </button>
          ) : (
            <>
              <input
                type="text"
                placeholder="New country name"
                value={newCountryName}
                onChange={(e) => setNewCountryName(e.target.value)}
                className="inline-input"
              />

              <button
                type="button"
                className="add-country-btn"
                onClick={handleAddCountryFromInput}
              >
                Save
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowAddCountry(false)}
              >
                Cancel
              </button>
            </>
          )}
        </div>

        <CountryList
          countries={countries}
          editCountry={editCountry}
          deleteCountry={deleteCountry}
          addState={addState}
          editState={editState}
          deleteState={deleteState}
          addCity={addCity}
          deleteCity={deleteCity}
        />
      </div>
    </div>
  );
};

export default App;