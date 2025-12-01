import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import Button from "../components/ui/Button";
import ContentHeader from "../components/layout/ContentHeader";
import { ImagesPath } from "../utils/images";

interface Message {
  id: number;
  text: string;
  sender: "ai" | "user";
}

const HelpPage = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I’m here to help you with any questions about MockMate. What would you like to know?",
      sender: "ai",
    },
    {
      id: 2,
      text: "How does MockMate work?",
      sender: "user",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (input.trim() === "") return;

    const newUserMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: "user",
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInput("");

    // Simulate AI response after a short delay
    setTimeout(() => {
      const aiResponses = [
        "Tell me about a time you solved a difficult problem at work.",
        "How do you handle working under pressure with tight deadlines?",
        "What's your approach to learning new technologies?",
        "Can you describe a situation where you had to work with a difficult team member?",
        "What are your greatest strengths and how do they apply to this role?",
      ];

      const randomResponse =
        aiResponses[Math.floor(Math.random() * aiResponses.length)];

      const newAiMessage: Message = {
        id: messages.length + 2,
        text: randomResponse,
        sender: "ai",
      };

      setMessages((prev) => [...prev, newAiMessage]);

      // If we've reached a certain number of questions, navigate to feedback
      if (messages.length >= 6) {
        setTimeout(() => {
          navigate("/interview-feedback");
        }, 2000);
      }
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <AppLayout fixLayout>
      <div className="flex flex-col w-full h-full">
        <ContentHeader
          title="Help"
          description="If you need help, please contact our support team"
          backButton
        />

        <div className="flex-1 relative">
          <div className="absolute top-0 left-0 w-full h-full overflow-y-auto flex flex-col gap-4 lg:gap-[1vw]">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`text-white max-w-[80%] lg:max-w-[60%] rounded-2xl lg:rounded-[1.5vw] flex gap-2 lg:gap-[0.5vw] ${
                    message.sender === "user"
                      ? " flex-row-reverse"
                      : ""
                  }`}
                >
                  <img
                    src={
                      message.sender === "ai"
                        ? ImagesPath.botIcon
                        : ImagesPath.userIcon
                    }
                    alt="ai"
                    className={`object-contain w-4 h-4 lg:w-[2.5vw] lg:h-[2.5vw] `}
                  ></img>
                  <p
                    className={`font-size-20px font-poppins-regular text-white rounded-2xl lg:rounded-[1.5vw] flex gap-2 lg:gap-[0.5vw] ${
                      message.sender === "user"
                        ? "bg-purple-600 px-4 py-3 text-white flex-row-reverse"
                        : "bg-[#2F2F2F] px-4 py-3 text-white"
                    }`}
                  >
                    {message.text}
                  </p>
                </div>
              </motion.div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="pt-4 lg:pt-[1vw] border-t border-gray-800">
          <div className="relative flex items-center w-full">
            <textarea
              value={input}
              ref={textareaRef}
              onChange={(e) => {
                setInput(e.target.value);
                if (textareaRef.current) {
                  textareaRef.current.style.height = "auto";
                  textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
                }
              }}
              onKeyDown={handleKeyDown}
              placeholder="Type your answer..."
              className="w-full px-4 py-3 pr-12 rounded-lg bg-[#1a1325] border border-purple-800 focus:outline-none focus:ring-2 focus:ring-purple-600 text-white resize-none scrollbar-hide"
              rows={1}
            />
            <Button
              onClick={handleSendMessage}
              className="absolute right-2 p-2 rounded-md bg-transparent hover:bg-purple-900/20 text-purple-500"
              size="icon"
            >
              <Send size={20} />
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default HelpPage;
