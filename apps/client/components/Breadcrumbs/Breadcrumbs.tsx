import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = Readonly<{
  items: BreadcrumbItem[];
}>;

export default function Breadcrumbs({
  items,
}: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-8 flex items-center text-sm"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div
            key={item.label}
            className="flex items-center"
          >
            {isLast ? (
              <span
                aria-current="page"
                className="text-white"
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href!}
                className="text-gray-400 transition-colors hover:text-teal-500"
              >
                {item.label}
              </Link>
            )}

            {!isLast && (
              <span className="mx-2 text-gray-600">›</span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
