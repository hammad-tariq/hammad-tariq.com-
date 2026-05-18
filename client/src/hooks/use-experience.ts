import { useQuery } from "@tanstack/react-query";
import type { Experience } from "@shared/types";

export function useExperience() {
  return useQuery({
    queryKey: ["experience"],
    queryFn: async () => {
      const res = await fetch("/assets/data/experience.json");
      if (!res.ok) throw new Error("Failed to fetch experience");
      return (await res.json()) as Experience[];
    },
  });
}
