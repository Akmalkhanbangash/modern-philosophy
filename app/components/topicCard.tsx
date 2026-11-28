
import Link from "next/link";

type TopicCardProps = {
  title: string;
  slug: string;
  description: string;
  count: number;
};

export default function TopicCard({
  title,
  slug,
  description,
  count,
}: TopicCardProps) {
  return (
    <Link
      href={`/topics/${slug}`}
      className="
        block rounded-xl border border-gray-200 bg-white p-6 shadow-sm
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg
        dark:border-gray-800 dark:bg-gray-900 dark:hover:bg-gray-800
      "
    >
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
        {title}
      </h2>

      <p className="mt-2 leading-7 text-gray-600 dark:text-gray-300">
        {description}
      </p>

      <div className="mt-5 flex items-center justify-between">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {count} {count === 1 ? "article" : "articles"}
        </span>

        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
          Explore →
        </span>
      </div>
    </Link>
  );
}
