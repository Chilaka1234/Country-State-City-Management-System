import React, { useState } from "react";
import StateList from "./StateList";

/*
  CountryList
  - Renders all countries and provides controls to edit/delete each country.
  - Delegates state and city rendering to `StateList`.
  - Receives handler props from App and calls them when user interacts.
*/
const CountryList = ({
  countries,
  editCountry,
  deleteCountry,
  addState,
  editState,
  deleteState,
  addCity,
  deleteCity,
}) => {
  const [newStateNames, setNewStateNames] = useState({});
  const [showStateForm, setShowStateForm] = useState({});

  const handleStateNameChange = (countryId, value) => {
    setNewStateNames((prev) => ({ ...prev, [countryId]: value }));
  };

  const handleAddState = (countryId) => {
    const name = newStateNames[countryId]?.trim();
    if (!name) return;
    addState(countryId, name);
    setNewStateNames((prev) => ({ ...prev, [countryId]: "" }));
    setShowStateForm((prev) => ({ ...prev, [countryId]: false }));
  };

  return (
    <div className="country-list">
      {countries.length === 0 && <p>No countries added yet.</p>}

      {countries.map((country) => (
        <div className="country" key={country.id}>
          <div className="country-header">
            <strong>{country.name}</strong>

            <div className="header-actions">
              <div className="controls">
                <button
  className="edit-btn"
  onClick={() => editCountry(country.id)}
>
  Edit
</button>

<button
  className="delete"
  onClick={() => deleteCountry(country.id)}
>
  Delete
</button>
              </div>

              {!showStateForm[country.id] ? (
                <button
                  className="add-country-btn small"
                  type="button"
                  onClick={() => setShowStateForm((prev) => ({ ...prev, [country.id]: true }))}
                >
                  + Add State
                </button>
              ) : (
                <div className="inline-form">
                  <input
                    type="text"
                    value={newStateNames[country.id] || ""}
                    placeholder="New state name"
                    onChange={(e) => handleStateNameChange(country.id, e.target.value)}
                    className="inline-input"
                  />
                  <button
  type="button"
  className="add-state-btn"
  onClick={() => handleAddState(country.id)}
>
  Save
</button>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setShowStateForm((prev) => ({ ...prev, [country.id]: false }))}
                  >
                    Cancel
                  </button>
                  <button
  type="button"
  className="add-state-btn"
  onClick={() => addState(country.id)}
>
  Use prompt
</button>
                </div>
              )}
            </div>
          </div>

          <StateList
            country={country}
            editState={editState}
            deleteState={deleteState}
            addCity={addCity}
            deleteCity={deleteCity}
          />
        </div>
      ))}
    </div>
  );
};

export default CountryList;
