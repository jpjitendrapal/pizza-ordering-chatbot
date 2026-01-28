# Ollama Setup Guide

This guide will help you set up and run the LLM-powered pizza ordering chatbot with Ollama.

## Prerequisites

- macOS (Ollama is available for macOS, Linux, and Windows)
- Node.js installed

## Step 1: Install Ollama

### On macOS:

1. Download Ollama from [ollama.ai](https://ollama.ai)
2. Install it like any other macOS application (drag to Applications folder)
3. Verify installation by opening Terminal and running:
   ```bash
   ollama --version
   ```

## Step 2: Download a Model

Ollama supports various models. For the chatbot, I recommend **Mistral** (fast and good quality):

```bash
ollama pull mistral
```

Other model options:

```bash
ollama pull llama2        # Larger, more accurate but slower
ollama pull neural-chat   # Optimized for conversations
ollama pull dolphin-mixtral  # Good instruction following
```

This download may take a few minutes depending on your internet speed.

## Step 3: Start Ollama Server

In a **separate terminal**, start the Ollama server:

```bash
ollama serve
```

You should see output like:

```
pulling manifest
pulling bc7ac8d17c8e
...
Listening on 127.0.0.1:11434
```

**Keep this terminal open while using the chatbot.**

## Step 4: Install Dependencies

In your project directory:

```bash
npm install
```

## Step 5: Run the LLM Chatbot

In a **new terminal**, run:

```bash
npm run llm
```

Or with auto-reload during development:

```bash
npm run dev:llm
```

## How to Use the Chatbot

The chatbot is now conversational! You can:

- **Natural conversation**: "I'd like a large margherita with extra cheese"
- **Ask questions**: "What pizzas do you have?"
- **View your order**: "Show me my order"
- **Clear order**: "Clear my order"
- **Checkout**: "I want to pay now" or "Checkout"
- **Exit**: "Bye" or "Quit"

## Common Issues

### Issue: "Could not connect to Ollama"

**Solution**: Make sure the Ollama server is running in another terminal with `ollama serve`

### Issue: Model takes too long to respond

**Solution**: This is normal for the first response. Subsequent responses should be faster. If it's too slow:

- Try a smaller model: `ollama pull neural-chat`
- Change the MODEL variable in chatbot-llm.js

### Issue: Out of memory error

**Solution**: Ensure your system has at least 4GB of free RAM. If not, use a smaller model like `neural-chat` instead of `mistral`.

## Available Commands in Chatbot

| Command     | Example                                    |
| ----------- | ------------------------------------------ |
| Order pizza | "I want a large margherita with mushrooms" |
| View menu   | "What pizzas do you have?"                 |
| View order  | "Show me my order" or "What's in my cart?" |
| Clear order | "Clear my order" or "Delete everything"    |
| Checkout    | "I want to pay" or "Confirm my order"      |
| Exit        | "Bye", "Goodbye", or "Quit"                |

## Switching Models

To use a different model, edit `src/chatbot-llm.js` and change:

```javascript
const MODEL = "mistral"; // Change this to your preferred model
```

Then restart the chatbot.

## Performance Tips

1. **First response slower**: The first interaction loads the model into memory. Subsequent responses are faster.
2. **Use lighter models**: For faster responses, use `neural-chat` or `dolphin-mixtral`
3. **More RAM = Better performance**: Close other applications to free up RAM
4. **GPU acceleration**: If your Mac has a strong GPU, Ollama will automatically use it

## Troubleshooting

For more help with Ollama:

- Visit [ollama.ai](https://ollama.ai)
- Check [Ollama GitHub](https://github.com/ollama/ollama)

---

Enjoy chatting with your pizza ordering agent! 🍕🤖
