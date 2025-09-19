import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import CardDetail from "./Carddetili";

const countrySchema = z.object({
  name: z.string().max(50, "Name must be less than 50 characters"),
  region: z.string().nonempty("Region is required"),
});

const Countries = () => {
  const [filters, setFilters] = useState({ name: "", region: "All Regions" });

  const {
    register,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(countrySchema),
    defaultValues: { name: "", region: "All Regions" },
  });

  const watchedName = watch("name");
  const watchedRegion = watch("region");

  useEffect(() => {
    setFilters({ name: watchedName, region: watchedRegion });
  }, [watchedName, watchedRegion]);

  const regions = [
    "All Regions",
    "Africa",
    "Americas",
    "Asia",
    "Europe",
    "Oceania",
  ];

  return (
    <section className="max-w-3xl ml-8 mt-10">
      <h1 className="text-3xl font-bold mb-6">Countries</h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-center">
        <div className="w-full sm:w-1/2">
          <input
            type="text"
            placeholder="Search by name..."
            {...register("name")}
            className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:border-blue-500"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div className="w-full sm:w-1/2">
          <select
            {...register("region")}
            className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:border-blue-500"
          >
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          {errors.region && (
            <p className="text-red-500 text-sm mt-1">{errors.region.message}</p>
          )}
        </div>
      </div>
      <CardDetail filters={filters} />
    </section>
  );
};

export default Countries;
