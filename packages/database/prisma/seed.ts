import { prisma } from "../src/client.js";

async function main() {
  await prisma.product.deleteMany();
  await prisma.product.createMany({
    data: [
      {
        title: "Atomic Habits",
        author: "James Clear",
        description:
          "A practical guide to building good habits, breaking bad ones, and mastering the tiny behaviors that lead to remarkable results.",
        imageUrl: "/books/atomic-habits.jpg",
        price: 99,
        stock: 15,
      },
      {
        title: "The Silent Patient",
        author: "Alex Michaelides",
        description:
          "A gripping psychological thriller about a woman who shoots her husband and then never speaks another word, leaving a psychotherapist determined to uncover the truth.",
        imageUrl: "/books/the-silent-patient.jpg",
        price: 129,
        stock: 12,
      },
      {
        title: "The Midnight Library",
        author: "Matt Haig",
        description:
          "Between life and death lies a library where every book offers a chance to experience a different version of your life.",
        imageUrl: "/books/the-midnight-library.jpg",
        price: 119,
        stock: 18,
      },
      {
        title: "The Seven Husbands of Evelyn Hugo",
        author: "Taylor Jenkins Reid",
        description:
          "Hollywood icon Evelyn Hugo finally reveals the truth about her glamorous life, career, and seven marriages in this unforgettable novel.",
        imageUrl:
          "/books/the-seven-husbands-of-evelyn-hugo.jpg",
        price: 149,
        stock: 10,
      },
      {
        title: "The Housemaid",
        author: "Freida McFadden",
        description:
          "A fast-paced psychological thriller about a housemaid who discovers that the family she works for is hiding terrifying secrets.",
        imageUrl: "/books/the-housemaid.jpg",
        price: 109,
        stock: 14,
      },
      {
        title: "Fourth Wing",
        author: "Rebecca Yarros",
        description:
          "A bestselling fantasy novel filled with dragons, dangerous trials, political intrigue, and an unforgettable enemies-to-lovers romance.",
        imageUrl: "/books/fourth-wing.jpg",
        price: 159,
        stock: 20,
      },
    ],
  });
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
