import { useState } from "react";

const Country = ({ country, handleVisitedCountry }) => {
  const [visited, setVisited] = useState(false);

  const handleVisited = () => {
    if (visited) {
      setVisited(false);
    } else {
      setVisited(true);
    }
    handleVisitedCountry(country);
  };
  return (
    <div
      className={`space-y-3 border-2 border-amber-700 p-2 rounded ${
        visited && "bg-pink-200"
      } `}
    >
      <img
        className="object-center object-cover h-[250px] w-full"
        src={country.flags.flags.png}
        alt=""
      />
      <h3>Country name : {country.name.common}</h3>
      <p>Population {country.population.population}</p>
      <p>
        Population {country.area.area}{" "}
        {country.area.area > 300000 ? "Big Country" : "Small Country"}
      </p>
      <button onClick={handleVisited} className=" bg-green-700 ">
        {visited ? "Visited" : "Not Visited"}
      </button>
    </div>
  );
};

export default Country;
