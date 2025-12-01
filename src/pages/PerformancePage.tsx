import { useState } from "react";
import { motion } from "framer-motion";
import AppLayout from "../components/layout/AppLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import ProgressBar from "../components/ui/ProgressBar";
import Button from "../components/ui/Button";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import ContentHeader from "../components/layout/ContentHeader";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const PerformancePage = () => {
  const [activeTab, setActiveTab] = useState("answer-quality");

  const answerQualityData = {
    labels: [
      "Technical Accuracy",
      "Completeness",
      "Conciseness",
      "Problem Solving",
    ],
    scores: [90, 85, 80, 85],
  };

  const bodyLanguageData = {
    labels: ["Eye Contact", "Facial Expressions", "Hand Gestures"],
    scores: [85, 70, 75, 75],
  };

  const progressOverTimeData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"],
    datasets: [
      {
        label: "Overall Performance",
        data: [65, 68, 72, 75, 79, 82],
        borderColor: "#a855f7",
        backgroundColor: "rgba(168, 85, 247, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
        ticks: {
          color: "rgba(255, 255, 255, 0.7)",
        },
      },
      x: {
        grid: {
          color: "rgba(255, 255, 255, 0.1)",
        },
        ticks: {
          color: "rgba(255, 255, 255, 0.7)",
        },
      },
    },
    plugins: {
      legend: {
        labels: {
          color: "rgba(255, 255, 255, 0.7)",
        },
      },
    },
  };

  return (
    <AppLayout>
      <ContentHeader
        title="Performance"
        description="Track your interview performance metrics"
        backButton
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-[1vw] mb-2 lg:mb-[1vw]">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2 lg:pb-[0.5vw]">
            <CardTitle className="font-size-30px font-poppins-semibold">Progress Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 lg:h-[20vw]">
              <Line data={progressOverTimeData} options={chartOptions} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 lg:pb-[0.5vw]">
            <CardTitle className="font-size-30px font-poppins-semibold">Interview Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 lg:space-y-[0.5vw]">
              <div>
                <div className="flex justify-between items-center mb-1 lg:mb-[0.5vw]">
                  <span className="font-size-14px font-poppins-regular text-gray-400">
                    Interviews Completed
                  </span>
                  <span className="font-size-14px font-poppins-medium">
                    24/30
                  </span>
                </div>
                <ProgressBar value={24} max={30} colorClass="bg-blue-500" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1 lg:mb-[0.5vw]">
                  <span className="font-size-14px font-poppins-regular text-gray-400">
                    Overall Score
                  </span>
                  <span className="font-size-14px font-poppins-medium">
                    82%
                  </span>
                </div>
                <ProgressBar value={82} max={100} colorClass="bg-purple-600" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1 lg:mb-[0.5vw]">
                  <span className="font-size-14px font-poppins-regular text-gray-400">
                    Improvement
                  </span>
                  <span className="font-size-14px font-poppins-medium">
                    +12%
                  </span>
                </div>
                <ProgressBar value={12} max={100} colorClass="bg-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2 lg:pb-[0.5vw]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 lg:gap-[0.5vw]">
            <CardTitle className="font-size-30px font-poppins-semibold">Detailed Analysis</CardTitle>
            <div className="flex lg:gap-[0.5vw]">
              <Button
                variant={activeTab === "answer-quality" ? "default" : "ghost"}
                onClick={() => setActiveTab("answer-quality")}
                className="rounded-r-none"
              >
                Answer Quality
              </Button>
              <Button
                variant={activeTab === "body-language" ? "default" : "ghost"}
                onClick={() => setActiveTab("body-language")}
                className="rounded-l-none"
              >
                Body Language
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {activeTab === "answer-quality" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 lg:space-y-[0.8vw]"
            >
              <div className="flex items-center justify-between mb-4 lg:mb-[1vw]">
                <h3 className="font-size-20px font-poppins-bold">Answer Quality</h3>
                <span className="font-size-20px font-poppins-medium text-purple-400">85%</span>
              </div>

              {answerQualityData.labels.map((label, index) => (
                <div key={label}>
                  <div className="flex justify-between items-center mb-1 lg:mb-[0.3vw]">
                    <span className="font-size-14px font-poppins-regular text-gray-400">{label}</span>
                    <span className="font-size-14px font-poppins-medium">
                      {answerQualityData.scores[index]}%
                    </span>
                  </div>
                  <ProgressBar
                    value={answerQualityData.scores[index]}
                    max={100}
                    colorClass="bg-purple-600"
                  />
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "body-language" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 lg:space-y-[0.8vw]"
            >
              <div className="flex items-center justify-between mb-4 lg:mb-[1vw]">
                <h3 className="font-size-20px font-poppins-bold">Body Language</h3>
                <span className="font-size-20px font-poppins-medium text-purple-400">76%</span>
              </div>

              {bodyLanguageData.labels.map((label, index) => (
                <div key={label}>
                  <div className="flex justify-between items-center mb-1 lg:mb-[0.3vw]">
                    <span className="font-size-14px font-poppins-regular text-gray-400">{label}</span>
                    <span className="font-size-14px font-poppins-medium">
                      {bodyLanguageData.scores[index]}%
                    </span>
                  </div>
                  <ProgressBar
                    value={bodyLanguageData.scores[index]}
                    max={100}
                    colorClass="bg-blue-500"
                  />
                </div>
              ))}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </AppLayout>
  );
};

export default PerformancePage;
