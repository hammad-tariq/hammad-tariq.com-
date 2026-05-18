import { useQuery } from "@tanstack/react-query";
import type { Testimonial } from "@shared/types";

export function useTestimonials() {
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      const res = await fetch("/assets/data/testimonials.json");
      if (!res.ok) throw new Error("Failed to fetch testimonials");
      return (await res.json()) as Testimonial[];
    },
  });
}
