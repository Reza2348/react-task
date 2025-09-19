import { useEffect, useState } from "react";
import { client } from "../../lib/index";
import { Link } from "react-router";

const CardDetail = ({ filters }) => {
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const getCountries = async () => {
      setIsLoading(true);
      setIsError(false);
      try {
        const response = await client.get(
          "/all?fields=name,cca3,region,population,capital"
        );
        setCountries(response.data);
      } catch (error) {
        setIsError(true);
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    getCountries();
  }, []);

  if (isLoading)
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;
  if (isError)
    return (
      <p className="text-center mt-10 text-red-500">Error receiving data</p>
    );

  const filteredCountries = countries.filter((country) => {
    const matchName = filters.name
      ? country.name.common.toLowerCase().includes(filters.name.toLowerCase())
      : true;
    const matchRegion =
      filters.region === "All Regions"
        ? true
        : country.region === filters.region;
    return matchName && matchRegion;
  });

  return (
    <section className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {filteredCountries.map((country) => (
        <Link
          to={`/countries/${country.cca3}`}
          key={country.cca3}
          className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col justify-between border border-gray-100 hover:border-blue-200"
        >
          <h2 className="text-xl font-bold text-blue-500 mb-4 hover:text-blue-500 transition-colors relative inline-block">
            <span className="after:block after:h-0.5 after:bg-blue-500 after:w-0 after:transition-all after:duration-300 hover:after:w-full">
              {country.name?.common}
            </span>
          </h2>

          <div className="text-gray-600 space-y-2 text-sm">
            <p>
              <span className="font-semibold">Region:</span> {country.region}
            </p>
            <p>
              <span className="font-semibold">Population:</span>
              {country.population.toLocaleString()}
            </p>
            {country.capital && (
              <p>
                <span className="font-semibold">Capital:</span>
                {country.capital[0]}
              </p>
            )}
          </div>
        </Link>
      ))}
    </section>
  );
};

export default CardDetail;
