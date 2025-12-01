import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import Button from "../components/ui/Button";
import ContentHeader from "../components/layout/ContentHeader";
import { ImagesPath } from "../utils/images";

interface ChatMessage {
  sender: "ai" | "user";
  text: string;
}

const InterviewChatPage = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [totalQuestions, setTotalQuestions] = useState<number | null>(null);

  // Initialize interview session
  useEffect(() => {
    const initSession = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Not authorized. Please sign in.");
        navigate("/login");
        return;
      }

      const setupId = localStorage.getItem("setupId");
      if (!setupId) {
        navigate("/interview-setup");
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const res = await fetch("http://localhost:5000/api/interview/start", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ setupId }),
        });

        if (!res.ok) throw new Error(`Failed to start interview: ${res.status}`);

        const data = await res.json();
        console.debug("/api/interview/start response:", data);

        const sId = data.sessionId || data?.session?._id;
        if (sId) {
          localStorage.setItem("interviewSessionId", sId);
          setSessionId(sId);
        }

        // Add first AI question to chat
        if (data.question) {
          setChat([{ sender: "ai", text: data.question }]);
          setTotalQuestions(data.totalQuestions || null);
          setCurrentQuestionIndex(1);
        }
      } catch (err: any) {
        setError(err.message || "Failed to start interview session");
      } finally {
        setLoading(false);
      }
    };

    initSession();
  }, [navigate]);

  // Send user's answer and fetch next AI question
  const handleSendMessage = async () => {
    if (!input.trim() || !sessionId) return;

    const token = localStorage.getItem("token");
    const answer = input;
    setInput("");

    // Add user answer to chat
    setChat((prev) => [...prev, { sender: "user", text: answer }]);

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/interview/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ sessionId, answer }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();
      console.debug("/api/interview/answer response:", data);

      // Show next AI question — support multiple response shapes
      const nextQ = data.nextQuestion || data.question || data.reply || null;
      if (nextQ) {
        setChat((prev) => [...prev, { sender: "ai", text: String(nextQ) }]);
      }

      // Update question counters if provided
      if (typeof data.current === "number") {
        setCurrentQuestionIndex(data.current);
      } else if (nextQ) {
        setCurrentQuestionIndex((prev) => (prev || 0) + 1);
      }

      if (typeof data.total === "number") setTotalQuestions(data.total);
      else if (typeof data.totalQuestions === "number") setTotalQuestions(data.totalQuestions);

      // session completion
      if (data.done || data.sessionEnded) {
        setTimeout(() => navigate("/interview-feedback"), 1000);
      }
    } catch (err: any) {
      setError(err.message || "Failed to send answer");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <AppLayout fixLayout={true}>
      <div className="flex flex-col w-full h-full">
        <ContentHeader
          title="Interview Chat"
          description="Answer the questions one by one"
          backButton
          sticky={false}
        />

        <div className="flex-1 overflow-y-auto flex flex-col gap-4 p-4">
          {loading && <p className="text-gray-400">Processing...</p>}

          {chat.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex ${msg.sender === "ai" ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`rounded-2xl px-4 py-3 max-w-[80%] text-white ${
                  msg.sender === "ai" ? "bg-purple-700" : "bg-gray-700"
                }`}
              >
                {msg.text}
                {msg.sender === "ai" && currentQuestionIndex && totalQuestions && (
                  <div className="text-xs text-gray-300 mt-1">
                    Question {currentQuestionIndex} of {totalQuestions}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="pt-4 border-t border-gray-800 px-4 pb-4">
          {error && <p className="text-sm text-red-400 mb-2">{error}</p>}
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

export default InterviewChatPage;
