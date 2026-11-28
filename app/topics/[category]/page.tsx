
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "../../data/articles";
import { topicDetails, getTopicCategory } from "../../data/topics";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

export default async function TopicPage({ params }: Props) {
  const { category } = await params;

  const topicName = getTopicCategory(category);

  if (!topicName) {
    notFound();
  }

  const topic = topicDetails[topicName];

  const filteredArticles = articles.filter(
    (article) => article.category === topicName
  );

  return (
    <main className="min-h-screen bg-white px-6 py-20 transition-colors dark:bg-black">
      <div className="mx-auto max-w-7xl">
        <section className="mb-16">
          <Link
            href="/topics"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            ← Back to Topics
          </Link>

          <h1 className="mt-6 text-5xl font-bold text-gray-900 dark:text-white">
            {topicName}
          </h1>

          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            {filteredArticles.length}{" "}
            {filteredArticles.length === 1 ? "article" : "articles"}
          </p>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300">
            {topic.description}
          </p>
        </section>

        <div className="space-y-4">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              <Link
                href={`/articles/${article.slug}`}
                className="text-xl font-semibold text-gray-900 hover:underline dark:text-white"
              >
                {article.title}
              </Link>

              <div className="mt-2 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span>By {article.author ?? "Modern Philosophy"}</span>
                <span>•</span>
                <span>{article.readTime}</span>
              </div>

              <p className="mt-2 text-gray-600 dark:text-gray-300">
                {article.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
