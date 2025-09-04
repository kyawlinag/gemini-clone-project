//const apiKey = "AIzaSyDU2_jWUVXbgq05FnuwTJBIKv4IvLINPMU";

//node --version 
//npm install @google/generative

import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";
//gemini-1.0-pro
const MODEL_NAME = "gemini-2.5-flash";
const API_KEY = "AIzaSyDU2_jWUVXbgq05FnuwTJBIKv4IvLINPMU";

async function runChat(prompt){
  const genAi  = new GoogleGenerativeAI(API_KEY);
  const model = genAi.getGenerativeModel({model: MODEL_NAME });

  // const generationConfig = {
  //   temperatrue: 0.9,
  //   topK: 1,
  //   topP: 1,
  //   maxOutputTokens: 2048,
  // };

  const safetySettings = [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
  ];

  const chat = model.startChat({
    // generationConfig,
    safetySettings,
    history:[

    ],
  });

  const result = await chat.sendMessage(prompt);
  const response = result.response;
  console.log(response.text());
  return response.text();
}

export default runChat;

// import { GoogleGenerativeAI } from "@google/generative-ai";

// // const ai = new GoogleGenerativeAI({ apiKey: "AIzaSyDU2_jWUVXbgq05FnuwTJBIKv4IvLINPMU" });

// const API_KEY = "AIzaSyDU2_jWUVXbgq05FnuwTJBIKv4IvLINPMU"; // Ensure this is a valid key
// const genAI = new GoogleGenerativeAI(API_KEY);

// async function runChat() {
//   const response = await genAI.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "Explain how AI works in a few words",
//   });
//   console.log(response.text);
// }

// //export default runChat;