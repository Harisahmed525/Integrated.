import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import Button from "../components/ui/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import ContentHeader from "../components/layout/ContentHeader";
import { ImagesPath } from "../utils/images";
import axios from "axios";

const DashboardPage = () => {
  const navigate = useNavigate();

  // DEFAULT INSTANT UI VALUES (no loading screen)
  const [summary, setSummary] = useState({
    interviewsCompleted: 0,
    averagePercentage: 0,
    improvement: 0,
    lastInterviewSummary: "",
  });

  const [aiTips, setAiTips] = useState<string[]>([]);

  const token = localStorage.getItem("token");

  // Fetch summary (runs instantly)
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/dashboard/summary",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (res.data?.summary) {
          setSummary(res.data.summary);
        }
      } catch (err) {
        console.error("Dashboard Load Error:", err);
      }
    };

    fetchDashboard();
  }, [token]);

  // Fetch AI tips
  useEffect(() => {
    const fetchAITips = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/dashboard/ai-tips", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        if (data.success) setAiTips(data.tips || []);
      } catch (err) {
        console.error("AI Tips Error:", err);
      }
    };

    fetchAITips();
  }, [token]);

  const handleStartInterview = () => {
    navigate("/interview-setup");
  };

  // CARD VALUES
  const cardData = [
    {
      title: "Interviews Completed",
      value: summary.interviewsCompleted,
      icon: ImagesPath.usersIcon,
    },
    {
      title: "Average Score",
      value: `${summary.averagePercentage}%`,
      icon: ImagesPath.clockIcon,
    },
    {
      title: "Improvement",
      value:
        summary.improvement >= 0
          ? `+${summary.improvement}%`
          : `${summary.improvement}%`,
      icon: ImagesPath.skillsIcon,
    },
  ];

  return (
    <AppLayout>
      <ContentHeader
        title="Dashboard"
        description="Track your interview preparation progress"
        sideButtons={
          <Button
            onClick={handleStartInterview}
            size="lg"
            icons={<ArrowRight className="size-5 lg:size-[1vw]" />}
            iconsPosition="right"
          >
            Start Interview
          </Button>
        }
      />

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {cardData.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-[#671FC726] border-none relative rounded-xl lg:rounded-[1.5vw]">
              <CardContent className="p-4 lg:p-[0.8vw]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-size-40px font-poppins-bold text-white">
                      {card.value}
                    </h3>
                    <p className="font-size-20px font-poppins-regular text-white">
                      {card.title}
                    </p>
                  </div>
                  <img
                    src={card.icon}
                    alt={card.title}
                    className="w-6 lg:w-[1.8vw] absolute top-4 right-4"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* LAST SUMMARY */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="bg-[#671FC726] border-none rounded-xl lg:rounded-[1.5vw] p-5">
          <CardHeader>
            <CardTitle className="font-size-28px text-white">
              Last Interview Summary
            </CardTitle>
          </CardHeader>

          <CardContent>
            {summary.lastInterviewSummary ? (
              <p className="text-gray-300 leading-relaxed font-size-20px">
                {summary.lastInterviewSummary}
              </p>
            ) : (
              <p className="text-gray-400">No interviews completed yet.</p>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* AI TIPS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-8"
      >
        <Card className="bg-[#671FC726] border-none rounded-xl p-5 lg:p-[2vw]">
          <CardHeader>
            <CardTitle className="font-size-24px font-poppins-bold text-white">
              AI Tips for Your Next Interview
            </CardTitle>
          </CardHeader>

          <CardContent>
            {aiTips.length === 0 ? (
              <p className="text-gray-400">No tips available yet. Complete an interview to receive AI tips.</p>
            ) : (
              <ul className="space-y-4 text-gray-300 font-size-18px leading-relaxed">
                {aiTips.map((tip, idx) => (
                  <li key={idx} className="bg-[#2F2F2F4D] p-4 rounded-lg">
                    • {tip}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </motion.div>

    </AppLayout>
  );
};

export default DashboardPage;
