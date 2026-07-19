import Image from "next/image";
import Link from "next/link";

type BookCardProps = {
  id: string;
  title: string;
  author: string;
  price: number;
  imageUrl: string;
};

export default function BookCard({
  id,
  title,
  author,
  price,
  imageUrl,
}: Readonly<BookCardProps>) {
  return (
    <Link
      href={`/books/${id}`}
      className="group shrink-0 flex flex-col w-53 h-112 gap-5 cursor-pointer"
    >
      <div className="relative h-[330px] w-[212px]">
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="212px"
          className="rounded-lg object-cover"
        />
      </div>
      <div className="flex flex-col flex-1 text-left">
        <div>
          <p className="text-xs leading-4 italic text-gray-300">
            By {author}
          </p>
          <h2 className="font-semibold leading-7 group-hover:text-teal-500 transition duration-300">
            {title}
          </h2>
        </div>
        <p className="text-lg leading-7 text-orange-500 font-semibold mt-auto">
          ${price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}
