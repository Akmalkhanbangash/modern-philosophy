
import TopicCard from "../components/topicCard";
import { articles } from "../data/articles";
import { topicDetails } from "../data/topics";

export default function TopicsPage() {
  const topics = Object.entries(topicDetails).map(([title, details]) => {
    const topicArticles = articles.filter(
      (article) => article.category === title
    );

    return {
      title,
      slug: details.slug,
      description: details.description,
      count: topicArticles.length,
    };
  });

  return (
    <main className="min-h-screen bg-white transition-colors dark:bg-black">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white">
          Explore Topics
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
          Explore ideas, perspectives, and thoughtful conversations
          about philosophy and everyday life.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <TopicCard
              key={topic.slug}
              title={topic.title}
              slug={topic.slug}
              description={topic.description}
              count={topic.count}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
