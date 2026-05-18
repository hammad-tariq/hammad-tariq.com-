import { useQuery } from "@tanstack/react-query";
import type { Skill } from "@shared/types";

export function useSkills() {
  return useQuery({
    queryKey: ["skills"],
    queryFn: async () => {
      const res = await fetch("/assets/data/skills.json");
      if (!res.ok) throw new Error("Failed to fetch skills");
      return (await res.json()) as Skill[];
    },
  });
}
