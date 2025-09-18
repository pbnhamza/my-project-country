import React, { use, useState } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesPromise }) => {
  const [countryVisited, setCountryVisited] = useState([]);

  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  const handleVisitedCountry = (country) => {
    const newVisitedCountry = [...countryVisited, country];
    setCountryVisited(newVisitedCountry);
  };

  return (
    <div>
      <h2 className="py-5 font-extrabold">All Country {countries.length}</h2>
      <h2 className="py-5 font-extrabold">
        Visited Country {countryVisited.length}
        <ol className="list-decimal list-inside text-left gap-5 flex">
          {countryVisited.map((country, i) => (
            <li key={i}>{country.name.common}</li>
          ))}
        </ol>
      </h2>
      <div className="grid grid-cols-3 gap-5">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handleVisitedCountry={handleVisitedCountry}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
