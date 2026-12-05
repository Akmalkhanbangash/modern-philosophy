export const topicDetails = {
  Stoicism: {
    slug: "stoicism",
    description:
      "Discover timeless philosophical ideas about wisdom, resilience, and living with purpose.",
  },

  "Modern Life": {
    slug: "modern-life",
    description:
      "Explore how technology, changing lifestyles, and modern challenges shape the way we think and live.",
  },

  "Life & Reflection": {
    slug: "life-reflection",
    description:
      "Pause, observe everyday experiences, and discover meaning in the moments that make up life.",
  },
};

export function getTopicCategory(
  slug: string
): keyof typeof topicDetails | undefined {
  return (Object.keys(topicDetails) as Array<keyof typeof topicDetails>)
    .find((category) => topicDetails[category].slug === slug);
}