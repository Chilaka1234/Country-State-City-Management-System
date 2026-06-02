import React, { useState } from "react";
import CityList from "./CityList";

/*
  StateList
  - Renders all states for a given country.
  - Exposes edit / delete state actions and allows adding cities under each state.
*/
const StateList = ({ country, editState, deleteState, addCity, deleteCity }) => {
  const [newCityNames, setNewCityNames] = useState({});
  const [showCityForm, setShowCityForm] = useState({});

  const handleCityNameChange = (stateId, value) => {
    setNewCityNames((prev) => ({ ...prev, [stateId]: value }));
  };

  const handleAddCity = (stateId) => {
    const name = newCityNames[stateId]?.trim();
    if (!name) return;
    addCity(country.id, stateId, name);
    setNewCityNames((prev) => ({ ...prev, [stateId]: "" }));
    setShowCityForm((prev) => ({ ...prev, [stateId]: false }));
  };

  return (
    <div className="state-list">
      {country.states.length === 0 && (
        <p className="empty-text">No states in {country.name}.</p>
      )}

      {country.states.map((state) => (
        <div className="state" key={state.id}>
          <div className="state-header">
            <span>{state.name}</span>
            <div className="header-actions">
              <div className="controls">
                <button
  className="edit-btn"
  onClick={() => editState(country.id, state.id)}
>
  Edit State
</button>

<button
  className="delete"
  onClick={() => deleteState(country.id, state.id)}
>
  Delete State
</button>
              </div>

              {!showCityForm[state.id] ? (
                <button
                  type="button"
                  className="add-country-btn small"
                  onClick={() => setShowCityForm((prev) => ({ ...prev, [state.id]: true }))}
                >
                  + Add City
                </button>
              ) : (
                <div className="inline-form">
                  <input
                    type="text"
                    value={newCityNames[state.id] || ""}
                    placeholder="New city name"
                    onChange={(e) => handleCityNameChange(state.id, e.target.value)}
                    className="inline-input"
                  />
                  <button
  type="button"
  className="add-city-btn"
  onClick={() => handleAddCity(state.id)}
>
  Save
</button>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setShowCityForm((prev) => ({ ...prev, [state.id]: false }))}
                  >
                    Cancel
                  </button>
          <button
  type="button"
  className="add-city-btn"
  onClick={() => addCity(country.id, state.id)}
>
  Use prompt
</button>
                </div>
              )}
            </div>
          </div>

          {/* Render city list for this state */}
          <CityList
            countryId={country.id}
            state={state}
            deleteCity={deleteCity}
          />
        </div>
      ))}
    </div>
  );
};

export default StateList;
