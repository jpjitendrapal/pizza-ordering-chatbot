const readlineSync = require("readline-sync");
const fs = require("fs");
const path = require("path");
const axios = require("axios");

// Load pizza data
const pizzaData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../data/pizza-list.json"), "utf8"),
);

const OLLAMA_API_URL = "http://localhost:11434/api/generate";
const MODEL = "mistral"; // You can also use "llama2", "neural-chat", etc.

class LLMPizzaChatbot {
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
    this.conversationHistory = [];
  }

  getPizzaInfo() {
    let info = "Available Pizzas:\n";
    pizzaData.pizzas.forEach((pizza) => {
      info += `- ${pizza.name} (${pizza.category}): ${pizza.ingredients.join(", ")}. Prices: Small ₹${this.prices[pizza.id].small}, Medium ₹${this.prices[pizza.id].medium}, Large ₹${this.prices[pizza.id].large}\n`;
    });
    info += `\nAvailable Sizes: ${pizzaData.sizes.join(", ")}\n`;
    info += `Available Crusts: ${pizzaData.crusts.join(", ")}\n`;
    info += `Extra Toppings: ${pizzaData.extra_toppings.map((t) => `${t} (+₹${this.toppingPrices[t]})`).join(", ")}\n`;
    return info;
  }

  getOrderInfo() {
    if (this.order.items.length === 0) {
      return "Current Order: Empty";
    }
    let info = "Current Order:\n";
    this.order.items.forEach((item, index) => {
      info += `${index + 1}. ${item.name} (${item.size}, ${item.crust}) - Toppings: ${item.toppings} - ₹${item.price}\n`;
    });
    info += `Total: ₹${this.order.totalPrice}`;
    return info;
  }

  buildSystemPrompt() {
    return `You are a friendly and helpful pizza shop agent named "Pizza Pete". Your job is to help customers order delicious pizzas. You should:
1. Be conversational and friendly
2. Help customers choose pizzas based on their preferences
3. Suggest sizes, crusts, and toppings
4. Answer questions about menu items
5. Help confirm their order
6. Be brief in responses (1-3 sentences max)

${this.getPizzaInfo()}

${this.getOrderInfo()}

When a customer wants to add something to their order, respond naturally but also include a structured response like:
[ADD_ITEM] pizza_name | size | crust | toppings (separated by commas)

When a customer wants to see their order, say so naturally.
When a customer wants to checkout, say so naturally.
When a customer wants to view the menu, say so naturally.`;
  }

  async generateResponse(userMessage) {
    try {
      console.log("\n🤔 Agent is thinking...\n");

      const systemPrompt = this.buildSystemPrompt();
      this.conversationHistory.push({ role: "user", content: userMessage });

      const fullPrompt = `${systemPrompt}\n\nCustomer: ${userMessage}\n\nPizza Pete:`;

      const response = await axios.post(
        OLLAMA_API_URL,
        {
          model: MODEL,
          prompt: fullPrompt,
          stream: false,
          temperature: 0.7,
        },
        { timeout: 30000 },
      );

      const agentResponse = response.data.response.trim();
      this.conversationHistory.push({
        role: "assistant",
        content: agentResponse,
      });

      return agentResponse;
    } catch (error) {
      console.error("\n❌ Error communicating with Ollama:", error.message);
      console.log(
        "\n⚠️  Make sure Ollama is running: run 'ollama serve' in another terminal",
      );
      return null;
    }
  }

  parseAddItemRequest(response) {
    const addItemMatch = response.match(/\[ADD_ITEM\](.*?)(?:\[|$)/);
    if (addItemMatch) {
      const itemStr = addItemMatch[1].trim();
      const parts = itemStr.split("|").map((p) => p.trim());

      if (parts.length >= 3) {
        const pizzaName = parts[0].toLowerCase();
        const size = parts[1].toLowerCase();
        const crust = parts[2].toLowerCase();
        const toppingStr = parts[3] || "";
        const toppings = toppingStr
          ? toppingStr.split(",").map((t) => t.trim().toLowerCase())
          : [];

        const pizza = pizzaData.pizzas.find(
          (p) =>
            p.name.toLowerCase() === pizzaName ||
            p.id === pizzaName.replace(/\s+/g, "_"),
        );

        if (pizza && this.prices[pizza.id][size]) {
          const price = this.calculatePrice(pizza, size, toppings);
          const item = {
            name: pizza.name,
            size: size.charAt(0).toUpperCase() + size.slice(1),
            crust: crust
              .split("_")
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
              .join(" "),
            toppings: toppings.length > 0 ? toppings.join(", ") : "None",
            price: price,
          };

          this.order.items.push(item);
          this.order.totalPrice += price;
          return `✅ Added ${pizza.name} to your order!`;
        }
      }
    }
    return null;
  }

  calculatePrice(pizza, size, toppings) {
    let price = this.prices[pizza.id][size];
    toppings.forEach((topping) => {
      if (this.toppingPrices[topping]) {
        price += this.toppingPrices[topping];
      }
    });
    return price;
  }

  displayOrder() {
    if (this.order.items.length === 0) {
      console.log("\n📭 Your order is empty!");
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

  async checkout() {
    this.displayOrder();

    const name = readlineSync.question("\n👤 Your name: ");
    const phone = readlineSync.question("📱 Your phone number: ");
    const address = readlineSync.question("📍 Delivery address: ");

    console.log("\n🕐 Estimated delivery time: 30-45 minutes");
    console.log("💰 Payment method: Cash on Delivery\n");

    const confirm = readlineSync.keyInYN("Proceed with order? (Y/N): ");

    if (confirm) {
      const orderId = "ORD-" + Date.now();
      console.log(`\n✨ ===== ORDER CONFIRMED ===== ✨`);
      console.log(`Order ID: ${orderId}`);
      console.log(`Name: ${name}`);
      console.log(`Phone: ${phone}`);
      console.log(`Delivery Address: ${address}`);
      console.log(`Total Amount: ₹${this.order.totalPrice}`);
      console.log(`\nThank you for your order! 🙏`);
      console.log("Your pizza will be delivered soon! 🍕\n");

      const thankYouMessage = await this.generateResponse(
        `Thank you for the order! Please confirm my order #${orderId}.`,
      );
      if (thankYouMessage) {
        console.log(`🤖 Agent: ${thankYouMessage}\n`);
      }

      return true;
    } else {
      console.log("\n❌ Order cancelled!");
      return false;
    }
  }

  displayWelcome() {
    console.clear();
    console.log("\n🍕 ==================== 🍕");
    console.log("  LLM PIZZA ORDERING AGENT");
    console.log("🍕 ==================== 🍕\n");
  }

  async start() {
    this.displayWelcome();

    const welcomeMessage = await this.generateResponse(
      "Hi! I want to order some pizza. What do you have available?",
    );

    if (!welcomeMessage) {
      console.log(
        "\n❌ Could not connect to Ollama. Please make sure Ollama is running.",
      );
      console.log("Run 'ollama pull mistral' to download the model first.");
      console.log(
        "Then run 'ollama serve' in a separate terminal to start the server.\n",
      );
      return;
    }

    console.log(`🤖 Agent: ${welcomeMessage}\n`);

    let ordering = true;

    while (ordering) {
      const userInput = readlineSync.question("You: ");

      if (!userInput.trim()) continue;

      // Check for special commands
      if (
        userInput.toLowerCase().includes("checkout") ||
        userInput.toLowerCase().includes("pay") ||
        userInput.toLowerCase().includes("confirm order")
      ) {
        if (this.order.items.length === 0) {
          const response = await this.generateResponse(
            "I want to checkout but I don't have anything in my order yet.",
          );
          if (response) console.log(`🤖 Agent: ${response}\n`);
        } else {
          const proceedCheckout = await this.checkout();
          if (proceedCheckout) {
            ordering = false;
          }
        }
        continue;
      }

      if (
        userInput.toLowerCase().includes("view order") ||
        userInput.toLowerCase().includes("show order") ||
        userInput.toLowerCase().includes("my order")
      ) {
        this.displayOrder();
        continue;
      }

      if (
        userInput.toLowerCase().includes("clear order") ||
        userInput.toLowerCase().includes("cancel order")
      ) {
        this.order = { items: [], totalPrice: 0 };
        const response = await this.generateResponse(
          "I want to clear my order.",
        );
        if (response) console.log(`🤖 Agent: ${response}\n`);
        continue;
      }

      if (
        userInput.toLowerCase().includes("quit") ||
        userInput.toLowerCase().includes("exit") ||
        userInput.toLowerCase().includes("bye")
      ) {
        const goodbyeMessage = await this.generateResponse(
          "Thanks for everything! Goodbye!",
        );
        if (goodbyeMessage) console.log(`🤖 Agent: ${goodbyeMessage}\n`);
        ordering = false;
        continue;
      }

      // Generate response from agent
      const agentResponse = await this.generateResponse(userInput);

      if (agentResponse) {
        // Display the response (remove any [ADD_ITEM] tags for display)
        const displayResponse = agentResponse
          .replace(/\[ADD_ITEM\].*?(?=\[|$)/g, "")
          .trim();
        console.log(`\n🤖 Agent: ${displayResponse}\n`);

        // Check if the agent detected an item to add
        const addItemResult = this.parseAddItemRequest(agentResponse);
        if (addItemResult) {
          console.log(`${addItemResult}\n`);
        }
      }
    }

    console.log("\n👋 Thanks for using Pizza Ordering Agent. See you soon!\n");
  }
}

// Main execution
const chatbot = new LLMPizzaChatbot();
chatbot.start();
