import React from "react";

/*
  CityList
  - Renders cities for a specific state.
  - Supports deleting a city. Add operation is handled from the State level
    (it triggers a prompt in App and updates the root state).
*/
const CityList = ({ countryId, state, deleteCity }) => {
  return (
    <div className="city-list">
      {state.cities.length === 0 && <p className="empty-state">No cities in {state.name}.</p>}

      <ul>
        {state.cities.map((city, index) => (
          <li key={index} className="city-row">
            <span>{city}</span>
           <button
  className="delete"
  onClick={() => deleteCity(countryId, state.id, index)}
>
  Delete City
</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CityList;
