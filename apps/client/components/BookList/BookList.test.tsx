import { render, screen } from "@testing-library/react";
import BookList from "./BookList";
import { getAllProducts } from "@/lib/api/products/products";

jest.mock("@/lib/api/products/products");
jest.mock("../BookCard", () => ({
  __esModule: true,
  default: ({ title }: { title: string }) => (
    <div data-testid="book-card">{title}</div>
  ),
}));
jest.mock("../EmptyBookList", () => ({
  __esModule: true,
  default: () => <div data-testid="empty-book-list" />,
}));

const mockedGetAllProducts = jest.mocked(getAllProducts);

describe("BookList", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render all books returned by API", async () => {
    const mockBooks = [
      {
        id: "1",
        title: "Book 1",
        author: "Author 1",
        description: "Description 1",
        imageUrl: "http://example.com/image1.jpg",
        price: 10.99,
        stock: 5,
        createdAt: "2024-06-01T00:00:00.000Z",
        updatedAt: "2024-06-01T00:00:00.000Z",
      },
    ];

    mockedGetAllProducts.mockResolvedValue(mockBooks);
    const bookListElement = await BookList();
    render(bookListElement);

    expect(mockedGetAllProducts).toHaveBeenCalled();
    expect(screen.getAllByTestId("book-card")).toHaveLength(
      mockBooks.length,
    );
  });

  it("should render empty state when there are no books", async () => {
    mockedGetAllProducts.mockResolvedValue([]);
    const bookListElement = await BookList();
    render(bookListElement);
    expect(
      screen.getByTestId("empty-book-list"),
    ).toBeInTheDocument();
  });
});
