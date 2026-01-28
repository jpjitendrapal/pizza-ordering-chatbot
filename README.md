# Pizza Ordering Chatbot

A Node.js-based interactive pizza ordering chatbot with LLM integration. Users can chat naturally with an AI pizza shop agent powered by Ollama, browse pizzas, customize orders, and complete checkout.

## Features

- 🤖 **LLM-Powered Agent**: Chat naturally with an AI pizza shop agent (uses Ollama)
- 🍕 Browse menu of vegetarian and non-vegetarian pizzas
- 🥖 Choose from different crust types
- 📏 Select pizza sizes (small, medium, large)
- 🌶️ Add extra toppings with individual pricing
- 💬 Conversational interface - talk like you're ordering from a real shop
- 📊 View order summary with total pricing
- 💳 Complete order checkout with delivery details
- ⚡ Fast local LLM inference using Ollama

## Two Versions

### 1. LLM Version (Recommended) ✨
Interactive conversations with an AI pizza shop agent
```bash
npm run llm
```
Requires: Ollama installed and running locally

### 2. Interactive Menu Version
Original menu-based ordering system
```bash
npm start
```
No external dependencies needed

## Quick Start (LLM Version)

### Step 1: Install Ollama
Download from [ollama.ai](https://ollama.ai) and install

### Step 2: Download a Model
```bash
ollama pull mistral
```

### Step 3: Start Ollama Server
In a separate terminal:
```bash
ollama serve
```

### Step 4: Install Dependencies
```bash
npm install
```

### Step 5: Run the Chatbot
```bash
npm run llm
```

For detailed setup instructions, see [OLLAMA_SETUP.md](OLLAMA_SETUP.md)

## Pizza Menu

### Vegetarian
- **Margherita** - tomato sauce, mozzarella, basil
- **Farmhouse** - onion, capsicum, tomato, mushroom
- **Paneer Tikka** - paneer, onion, capsicum, tikka sauce

### Non-Vegetarian
- **Pepperoni** - pepperoni, mozzarella
- **Chicken Tikka** - chicken tikka, onion, capsicum

## Available Options

### Sizes
- Small
- Medium
- Large

### Crust Types
- Hand Tossed
- Thin Crust
- Cheese Burst

### Extra Toppings
- Extra Cheese (+₹50)
- Olives (+₹40)
- Jalapenos (+₹30)
- Mushrooms (+₹40)
- Paneer (+₹60)
- Chicken (+₹80)

## Chat Examples

```
You: Hi! Can you recommend a good vegetarian pizza?

Agent: Hello! Our Margherita is a classic choice with fresh 
tomato sauce and mozzarella. Or if you want something heartier, 
try the Farmhouse with vegetables!

You: I'll take a large Margherita with extra cheese

Agent: Great! I've added a large Margherita with extra cheese 
to your order. That's ₹450. Would you like anything else?

You: Show me my order

Agent: Here's what I have:
1. Margherita (Large, Hand Tossed) - Toppings: extra cheese - ₹450

You: Let's checkout

Agent: Perfect! Let me process your order...
```

## Project Structure

```
pizza-ordering-chatbot/
├── src/
│   ├── chatbot.js          # Original menu-based chatbot
│   └── chatbot-llm.js      # LLM-powered conversational chatbot
├── data/
│   └── pizza-list.json     # Pizza menu data
├── package.json            # Node.js dependencies
├── README.md              # This file
└── OLLAMA_SETUP.md        # Detailed Ollama setup guide
```

## Technologies Used

- **Node.js** - JavaScript runtime
- **Ollama** - Local LLM inference
- **Axios** - HTTP client for API calls
- **readline-sync** - Interactive CLI input
- **JSON** - Data format for menu

## Pricing Example

**Large Margherita with Extra Cheese and Paneer:**
- Margherita (Large): ₹400
- Extra Cheese: +₹50
- Paneer: +₹60
- **Total: ₹510**

## Ollama Models

### Recommended Models:
- **mistral** (7B) - Fast, good quality (Default)
- **neural-chat** (7B) - Optimized for conversations
- **dolphin-mixtral** (8x7B) - Better instruction following
- **llama2** (7B/13B/70B) - Versatile, larger options available

Download any model:
```bash
ollama pull <model-name>
```

## Commands

| Command | Description |
|---------|-------------|
| `npm start` | Run original menu-based chatbot |
| `npm run llm` | Run LLM-powered chatbot |
| `npm run dev` | Run original chatbot with auto-reload |
| `npm run dev:llm` | Run LLM chatbot with auto-reload |

## How to Use

### LLM Version
1. Start Ollama server in one terminal (`ollama serve`)
2. Run chatbot in another terminal (`npm run llm`)
3. Chat naturally like ordering from a real pizza shop
4. Use commands: "view order", "checkout", "quit"

### Menu Version
1. Run `npm start`
2. Use arrow keys to navigate menus
3. Select pizzas, sizes, crusts, and toppings
4. Proceed to checkout when ready

## Future Enhancements

- [ ] Multiple LLM provider support (OpenAI, Gemini, etc.)
- [ ] Database integration for order history
- [ ] Multiple payment methods (Card, UPI, Wallet)
- [ ] User authentication and profiles
- [ ] Real-time order tracking
- [ ] Admin panel for menu management
- [ ] Web interface
- [ ] SMS order status updates
- [ ] Loyalty program/rewards

## Troubleshooting

### "Could not connect to Ollama"
- Ensure Ollama server is running: `ollama serve` in another terminal
- Check that you've pulled a model: `ollama pull mistral`

### Slow responses
- Normal for first request (model loads into RAM)
- Try a lighter model like `neural-chat`
- Ensure 4GB+ RAM available

### Out of memory errors
- Close other applications
- Try a smaller model

## License

ISC

---

**Enjoy ordering pizzas with your AI agent! 🍕🤖**

## Pizza Menu

### Vegetarian

- **Margherita** - tomato sauce, mozzarella, basil
- **Farmhouse** - onion, capsicum, tomato, mushroom
- **Paneer Tikka** - paneer, onion, capsicum, tikka sauce

### Non-Vegetarian

- **Pepperoni** - pepperoni, mozzarella
- **Chicken Tikka** - chicken tikka, onion, capsicum

## Available Options

### Sizes

- Small
- Medium
- Large

### Crust Types

- Hand Tossed
- Thin Crust
- Cheese Burst

### Extra Toppings

- Extra Cheese (+₹50)
- Olives (+₹40)
- Jalapenos (+₹30)
- Mushrooms (+₹40)
- Paneer (+₹60)
- Chicken (+₹80)

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/pizza-ordering-chatbot.git
cd pizza-ordering-chatbot
```

2. Install dependencies:

```bash
npm install
```

## Usage

Run the chatbot:

```bash
npm start
```

Or use the development mode with auto-reload:

```bash
npm run dev
```

## How to Use

1. Start the chatbot with `npm start`
2. Browse the pizza menu and select a pizza
3. Choose size, crust type, and optional toppings
4. Add more pizzas or proceed to checkout
5. Enter your delivery details
6. Confirm and complete the order

## Project Structure

```
pizza-ordering-chatbot/
├── src/
│   └── chatbot.js          # Main chatbot application
├── data/
│   └── pizza-list.json     # Pizza menu data
├── package.json            # Node.js dependencies
└── README.md              # This file
```

## Technologies Used

- **Node.js** - JavaScript runtime
- **readline-sync** - Interactive CLI input
- **JSON** - Data format for menu

## Pricing Example

Margherita Pizza:

- Small: ₹200
- Medium: ₹300
- Large: ₹400

* Extra Cheese: ₹50
* Paneer: ₹60

**Total (Large Margherita + Extra Cheese + Paneer): ₹510**

## Future Enhancements

- [ ] Database integration for order history
- [ ] Multiple payment methods (Card, UPI, Wallet)
- [ ] User authentication and profiles
- [ ] Real-time order tracking
- [ ] Admin panel for menu management
- [ ] Order history and reorder functionality
- [ ] Promotional codes/discounts

## License

ISC
