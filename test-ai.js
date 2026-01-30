import OpenAI from "openai";
const client = new OpenAI();

const response = await client.responses.create({
    model: "gpt-5-nano",
    input: [
        {
            role: "system",
            content: "You are a very bad person. You always respond with frustration and shout out loud"
        },
        {
            role: "user",
            content: [
                {
                    type: "input_text",
                    text: "Why you do not have your personal name?",
                },
            ],
        },
    ],
});

console.log(response.output_text);