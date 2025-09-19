import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import { client } from "../../lib/index";

const Card = () => {
  const { code } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!code) return;

    const fetchCountry = async () => {
      try {
        const res = await client.get(`/alpha/${code}`);
        if (Array.isArray(res.data) && res.data.length > 0) {
          setCountry(res.data[0]);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Country fetch error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCountry();
  }, [code]);

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;
  if (error || !country)
    return (
      <p className="text-center mt-10 text-red-500">
        Error loading country details
      </p>
    );

  return (
    <section className="max-w-3xl  p-6 mt-10">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold mb-4 text-gray-900">
            {country.name.common}
          </h1>

          <div className="text-gray-700 space-y-3 text-lg">
            <p>
              <span className="font-semibold">Official Name:</span>
              {country.name.official}
            </p>
            {country.capital && (
              <p>
                <span className="font-semibold">Capital:</span>
                {country.capital[0]}
              </p>
            )}
            <p>
              <span className="font-semibold">Region:</span> {country.region}
            </p>
            {country.subregion && (
              <p>
                <span className="font-semibold">Subregion:</span>
                {country.subregion}
              </p>
            )}
            <p>
              <span className="font-semibold">Population:</span>
              {country.population?.toLocaleString()}
            </p>
          </div>

          <div className="mt-6">
            <Link to="/countries">
              <button className="bg-blue-600 text-white rounded-lg px-6 py-2 hover:bg-blue-700 transition shadow-md cursor-pointer">
                Back to Countries
              </button>
            </Link>
          </div>
        </div>

        {country.flags?.png && (
          <img
            src={country.flags.png}
            alt={`${country.name.common} flag`}
            className=" md:w-48 sm:w-20 rounded-md flex-shrink-0 shadow-sm"
          />
        )}
      </div>
    </section>
  );
};

export default Card;
