import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client.js";
import { drinks } from "./seed/drinks.js";
import { toppings } from "./seed/toppings.js";

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb(process.env["DATABASE_URL"]!),
});

async function main() {
  for (const [index, topping] of toppings.entries()) {
    await prisma.topping.upsert({
      where: { code: topping.code },
      update: { name: topping.name, sortOrder: index + 1 },
      create: { ...topping, sortOrder: index + 1 },
    });
  }

  for (const drink of drinks) {
    await prisma.drink.upsert({
      where: { category_name: { category: drink.category, name: drink.name } },
      update: {
        series: drink.series,
        iceOnly: drink.iceOnly,
        sizeOption: drink.sizeOption,
        sortOrder: drink.sortOrder,
      },
      create: drink,
    });
  }

  console.log(`seeded ${toppings.length} toppings, ${drinks.length} drinks`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
