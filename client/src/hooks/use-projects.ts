import { useQuery } from "@tanstack/react-query";
import type { Project } from "@shared/types";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await fetch("/assets/data/projects.json");
      if (!res.ok) throw new Error("Failed to fetch projects");
      return (await res.json()) as Project[];
    },
  });
}
