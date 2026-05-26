import { useQuery } from "@tanstack/react-query";
import { fetchCountries } from "../api/countries";
import { Country } from "../types";

export const useCountries = () => {
  return useQuery<Country[]>({
    queryKey: ["countries"],
    queryFn: fetchCountries,
  });
};
