const readlineSync = require("readline-sync");
const fs = require("fs");
const path = require("path");

// Load pizza data
const pizzaData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../data/pizza-list.json"), "utf8"),
);

class PizzaOrderingChatbot {
  constructor() {
    this.order = {
      items: [],
      totalPrice: 0,
    };
    this.prices = {
      margherita: { small: 200, medium: 300, large: 400 },
      farmhouse: { small: 250, medium: 350, large: 450 },
      paneer_tikka: { small: 280, medium: 380, large: 480 },
      pepperoni: { small: 300, medium: 400, large: 500 },
      chicken_tikka: { small: 320, medium: 420, large: 520 },
    };
    this.toppingPrices = {
      extra_cheese: 50,
      olives: 40,
      jalapenos: 30,
      mushrooms: 40,
      paneer: 60,
      chicken: 80,
    };
  }

  displayWelcome() {
    console.clear();
    console.log("\n🍕 ==================== 🍕");
    console.log("   PIZZA ORDERING CHATBOT");
    console.log("🍕 ==================== 🍕\n");
    console.log("Welcome! Let's order some delicious pizza!\n");
  }

  displayMenu() {
    console.log("\n📋 PIZZA MENU:\n");
    pizzaData.pizzas.forEach((pizza, index) => {
      const categoryEmoji = pizza.category === "veg" ? "🥬" : "🍗";
      console.log(
        `${index + 1}. ${categoryEmoji} ${pizza.name} (${pizza.category})`,
      );
      console.log(`   Ingredients: ${pizza.ingredients.join(", ")}`);
      console.log(
        `   Small: ₹${this.prices[pizza.id].small}, Medium: ₹${this.prices[pizza.id].medium}, Large: ₹${this.prices[pizza.id].large}\n`,
      );
    });
  }

  selectPizza() {
    this.displayMenu();

    const choice = readlineSync.keyInSelect(
      pizzaData.pizzas.map((p) => p.name),
      "Select a pizza (or press Q to cancel): ",
    );

    if (choice === -1) return null;
    return pizzaData.pizzas[choice];
  }

  selectSize() {
    console.log("\n📏 SELECT SIZE:\n");
    const sizeIndex = readlineSync.keyInSelect(
      pizzaData.sizes.map((s) => s.charAt(0).toUpperCase() + s.slice(1)),
      "Choose size: ",
    );

    if (sizeIndex === -1) return null;
    return pizzaData.sizes[sizeIndex];
  }

  selectCrust() {
    console.log("\n🥖 SELECT CRUST:\n");
    const crustIndex = readlineSync.keyInSelect(
      pizzaData.crusts.map((c) =>
        c
          .split("_")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" "),
      ),
      "Choose crust: ",
    );

    if (crustIndex === -1) return null;
    return pizzaData.crusts[crustIndex];
  }

  selectToppings() {
    console.log("\n🌶️  SELECT EXTRA TOPPINGS:\n");
    const toppings = [];

    let addMore = true;
    while (addMore) {
      const toppingIndex = readlineSync.keyInSelect(
        pizzaData.extra_toppings.map(
          (t) => `${t.split("_").join(" ")} (+₹${this.toppingPrices[t]})`,
        ),
        "Add topping (or press Q to finish): ",
      );

      if (toppingIndex === -1) {
        addMore = false;
      } else {
        const topping = pizzaData.extra_toppings[toppingIndex];
        toppings.push(topping);
        console.log(`✅ Added ${topping}\n`);
      }
    }

    return toppings;
  }

  calculatePrice(pizza, size, toppings) {
    let price = this.prices[pizza.id][size];
    toppings.forEach((topping) => {
      price += this.toppingPrices[topping];
    });
    return price;
  }

  addItemToOrder(pizza, size, crust, toppings) {
    const price = this.calculatePrice(pizza, size, toppings);

    const item = {
      name: pizza.name,
      size: size.charAt(0).toUpperCase() + size.slice(1),
      crust: crust
        .split("_")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" "),
      toppings:
        toppings.length > 0
          ? toppings.map((t) => t.split("_").join(" ")).join(", ")
          : "None",
      price: price,
    };

    this.order.items.push(item);
    this.order.totalPrice += price;

    console.log(`\n✅ ${pizza.name} (${size}) added to order!`);
    console.log(`Price: ₹${price}`);
  }

  displayOrder() {
    if (this.order.items.length === 0) {
      console.log("\n📭 Your order is empty!\n");
      return;
    }

    console.log("\n\n📦 ===== YOUR ORDER ===== 📦\n");
    this.order.items.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name}`);
      console.log(`   Size: ${item.size}`);
      console.log(`   Crust: ${item.crust}`);
      console.log(`   Extra Toppings: ${item.toppings}`);
      console.log(`   Price: ₹${item.price}\n`);
    });
    console.log(`📊 TOTAL: ₹${this.order.totalPrice}\n`);
  }

  continueOrdering() {
    const response = readlineSync.keyInYN(
      "Would you like to order another pizza? (Y/N): ",
    );
    return response;
  }

  confirmOrder() {
    this.displayOrder();
    const confirm = readlineSync.keyInYN(
      "Confirm order and proceed to checkout? (Y/N): ",
    );
    return confirm;
  }

  checkout() {
    console.log("\n\n💳 ===== CHECKOUT ===== 💳\n");

    const name = readlineSync.question("Enter your name: ");
    const phone = readlineSync.question("Enter your phone number: ");
    const address = readlineSync.question("Enter delivery address: ");

    console.log("\n🕐 Estimated delivery time: 30-45 minutes");
    console.log("💰 Payment method: Cash on Delivery (Available)\n");

    const confirm = readlineSync.keyInYN("Proceed with order? (Y/N): ");

    if (confirm) {
      const orderId = "ORD-" + Date.now();
      console.log(`\n\n✨ ===== ORDER CONFIRMED ===== ✨`);
      console.log(`Order ID: ${orderId}`);
      console.log(`Name: ${name}`);
      console.log(`Phone: ${phone}`);
      console.log(`Delivery Address: ${address}`);
      console.log(`Total Amount: ₹${this.order.totalPrice}`);
      console.log(`\nThank you for your order! 🙏`);
      console.log("Your pizza will be delivered soon! 🍕\n");
      return true;
    } else {
      console.log("\n❌ Order cancelled!\n");
      return false;
    }
  }

  start() {
    this.displayWelcome();

    let continueShopping = true;

    while (continueShopping) {
      const pizza = this.selectPizza();

      if (!pizza) {
        console.log("\n⚠️  Cancelled selection\n");
        break;
      }

      const size = this.selectSize();
      if (!size) {
        console.log("\n⚠️  Cancelled selection\n");
        continue;
      }

      const crust = this.selectCrust();
      if (!crust) {
        console.log("\n⚠️  Cancelled selection\n");
        continue;
      }

      const toppings = this.selectToppings();

      this.addItemToOrder(pizza, size, crust, toppings);

      continueShopping = this.continueOrdering();
    }

    if (this.order.items.length > 0) {
      if (this.confirmOrder()) {
        this.checkout();
      } else {
        console.log(
          "\n📋 Your order remains in the cart. You can continue ordering.\n",
        );
      }
    } else {
      console.log("\n👋 Thank you for visiting! Come back soon!\n");
    }
  }
}

// Main execution
const chatbot = new PizzaOrderingChatbot();
chatbot.start();
