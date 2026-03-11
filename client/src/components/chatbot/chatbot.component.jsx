import React from "react";
import ChatBot from "react-simple-chatbot";
import { ThemeProvider } from "styled-components";

const theme = {
  background: "#f5f8fb",
  headerBgColor: "#000",
  headerFontColor: "#fff",
  botBubbleColor: "#000",
  botFontColor: "#fff",
  userBubbleColor: "#fff",
  userFontColor: "#000",
};

const ChatBotComponent = () => {
  const steps = [
    {
      id: "1",
      message: "Hello! Welcome to M&M Clothing 👑",
      trigger: "2"
    },
    {
      id: "2",
      message: "How can I help you?",
      trigger: "3"
    },
    {
      id: "3",
      options: [
        { value: "shop", label: "Shop products", trigger: "4" },
        { value: "contact", label: "Contact support", trigger: "5" }
      ]
    },
    {
      id: "4",
      message: "You can browse products in the SHOP section.",
      end: true
    },
    {
      id: "5",
      message: "Email us at M&M@benha-clothing.com",
      end: true
    }
  ];

  return (
    <ThemeProvider theme={theme}>
      <ChatBot steps={steps} floating />
    </ThemeProvider>
  );
};

export default ChatBotComponent;
