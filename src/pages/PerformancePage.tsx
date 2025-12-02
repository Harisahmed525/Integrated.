import { useEffect, useState } from "react";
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

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";

import ContentHeader from "../components/layout/ContentHeader";
import axios from "axios";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const PerformancePage = () => {
  const [summary, setSummary] = useState<any>({
    interviewsCompleted: 0,
    overallScore: 0,
    improvement: 0,
    progressOverTime: [],
    answerQuality: {
      score: 0,
      technicalAccuracy: 0,
      completeness: 0,
      conciseness: 0,
      problemSolving: 0,
    },
  });

  const [activeTab, setActiveTab] = useState("answer-quality");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/performance/summary", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res?.data?.summary) {
          setSummary(res.data.summary);
        }
      } catch (error) {
        console.error("Performance Error:", error);
      }
    };

    fetchSummary();
  }, [token]);

  // === SAFE GRAPH VALUES ===
  const hasData = summary.progressOverTime.length > 0;

  const interviewLabels = hasData
    ? summary.progressOverTime.map((_: any, i: number) => `Interview ${i + 1}`)
    : ["No Data"];

  const graphScores = hasData ? summary.progressOverTime : [0];

  // === CLEAN BAR CHART (REFERENCE STYLE) ===
const barData = {
  labels: interviewLabels,
  datasets: [
    {
      label: "Interview Score",
      data: graphScores,
      backgroundColor: "rgba(168, 85, 247, 0.6)",
      borderRadius: 6,
      barThickness: 40, // 👈 Forces fixed width & left alignment
      maxBarThickness: 40,
      minBarLength: 10
    }
  ]
};




  const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: "rgba(255,255,255,0.7)" },

      // REMOVE categoryPercentage & barPercentage completely
    },
    y: {
      beginAtZero: true,
      max: 100,
      ticks: { color: "rgba(255,255,255,0.7)" },
      grid: { color: "rgba(255,255,255,0.1)" },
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

      {/* TOP SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">

        {/* BAR CHART */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-2xl font-semibold">
              Performance Per Interview
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="h-64 lg:h-[22vw]">
              <Bar data={barData} options={barOptions} />
            </div>
          </CardContent>
        </Card>

        {/* STATS PANEL */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-semibold">
              Interview Stats
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">

              {/* Completed */}
              <div>
                <div className="flex justify-between mb-1 text-gray-300">
                  <span>Interviews Completed</span>
                  <span>{summary.interviewsCompleted}</span>
                </div>
                <ProgressBar
                  value={summary.interviewsCompleted}
                  max={Math.max(summary.interviewsCompleted, 1)}
                  colorClass="bg-blue-500"
                />
              </div>

              {/* Overall Score */}
              <div>
                <div className="flex justify-between mb-1 text-gray-300">
                  <span>Overall Score</span>
                  <span>{summary.overallScore}%</span>
                </div>
                <ProgressBar
                  value={summary.overallScore}
                  max={100}
                  colorClass="bg-purple-600"
                />
              </div>

              {/* Improvement */}
              <div>
                <div className="flex justify-between mb-1 text-gray-300">
                  <span>Improvement</span>
                  <span>
                    {summary.improvement >= 0 ? "+" : ""}
                    {summary.improvement}%
                  </span>
                </div>
                <ProgressBar
                  value={summary.improvement}
                  max={100}
                  colorClass="bg-green-500"
                />
              </div>

            </div>
          </CardContent>
        </Card>
      </div>

      {/* DETAILED ANALYSIS */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-2xl font-semibold">
              Detailed Analysis
            </CardTitle>

            <div className="flex">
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
          {/* ANSWER QUALITY */}
          {activeTab === "answer-quality" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="flex justify-between mb-4">
                <h3 className="text-xl font-bold">Answer Quality</h3>
                <span className="text-xl text-purple-400">
                  {summary.answerQuality.score}%
                </span>
              </div>

              {Object.entries(summary.answerQuality)
                .filter(([key]) => key !== "score")
                .map(([key, value]: any) => (
                  <div key={key}>
                    <div className="flex justify-between text-gray-300 mb-1">
                      <span>{key.replace(/^\w/, (c: string) => c.toUpperCase())}</span>
                      <span>{value}%</span>
                    </div>
                    <ProgressBar
                      value={value}
                      max={100}
                      colorClass="bg-purple-600"
                    />
                  </div>
                ))}
            </motion.div>
          )}

          {/* BODY LANGUAGE (STATIC) */}
          {activeTab === "body-language" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex justify-between mb-4">
                <h3 className="text-xl font-bold">Body Language</h3>
                <span className="text-xl text-purple-400">76%</span>
              </div>

              {["Eye Contact", "Facial Expressions", "Hand Gestures"].map(
                (label, i) => (
                  <div key={label}>
                    <div className="flex justify-between text-gray-300 mb-1">
                      <span>{label}</span>
                      <span>{[85, 70, 75][i]}%</span>
                    </div>
                    <ProgressBar
                      value={[85, 70, 75][i]}
                      max={100}
                      colorClass="bg-blue-500"
                    />
                  </div>
                )
              )}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </AppLayout>
  );
};

export default PerformancePage;
