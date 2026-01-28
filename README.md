# Pizza Ordering Chatbot

A Node.js-based interactive pizza ordering chatbot that allows users to browse pizzas, customize orders, select sizes, crusts, and toppings, and complete checkout.

## Features

- 🍕 Browse menu of vegetarian and non-vegetarian pizzas
- 🥖 Choose from different crust types
- 📏 Select pizza sizes (small, medium, large)
- 🌶️ Add extra toppings with individual pricing
- 💳 Complete order checkout with delivery details
- 📊 View order summary with total pricing
- ✨ Interactive command-line interface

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
