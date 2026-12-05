
import Link from "next/link";
import TopicCard from "./topicCard";
import { articles } from "../data/articles";
import { topicDetails } from "../data/topics";

export default function FeaturedTopics() {
  const featuredTopics = Object.entries(topicDetails).slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 transition-colors dark:text-white">
            Explore by Topic
          </h2>

          <p className="mt-3 max-w-2xl text-gray-600 transition-colors dark:text-gray-200">
            Every great journey begins with a single idea.
            Choose a topic and start exploring.
          </p>
        </div>

        <Link
          href="/topics"
          className="font-medium text-blue-600 transition-colors hover:underline dark:text-blue-400"
        >
          View All →
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {featuredTopics.map(([title, details]) => {
          const count = articles.filter(
            (article) => article.category === title
          ).length;

          return (
            <TopicCard
              key={details.slug}
              title={title}
              slug={details.slug}
              description={details.description}
              count={count}
            />
          );
        })}
      </div>
    </section>
  );
}
