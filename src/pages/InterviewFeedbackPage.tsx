import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import AppLayout from "../components/layout/AppLayout";
import Button from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/Card";
import { ImagesPath } from "../utils/images";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";

const InterviewFeedbackPage = () => {
  const navigate = useNavigate();

  const handleViewAnalytics = () => {
    navigate("/performance");
  };

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scores, setScores] = useState<{
    technicalAccuracy?: number;
    completeness?: number;
    conciseness?: number;
    problemSolving?: number;
    summary?: string;
  }>({});

  useEffect(() => {
    const fetchEvaluation = async () => {
      const token = localStorage.getItem("token");
      const sessionId = localStorage.getItem("interviewSessionId");
      if (!sessionId) {
        setError("No interview session found.");
        return;
      }
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("http://localhost:5000/api/interview/finish", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({ sessionId }),
        });

        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.message || `Server error: ${res.status}`);
        }

        const data = await res.json();
        // backend returns fields described in your snippet
        setScores({
          technicalAccuracy: data.technicalAccuracy,
          completeness: data.completeness,
          conciseness: data.conciseness,
          problemSolving: data.problemSolving,
          summary: data.summary || data.aiSummary || "",
        });
      } catch (err: any) {
        setError(err?.message || "Failed to fetch evaluation");
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluation();
  }, []);

  return (
    <AppLayout fixLayout>
      <div className="w-full h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full flex items-center justify-center"
        >
          <Card className="bg-[#671FC726] mx-auto max-w-[90%] lg:max-w-4xl xl:max-w-[50vw] w-full relative">
            <Star className="size-5 lg:size-[2vw] text-yellow-400 absolute top-4 right-4" />
            <CardContent className="pt-8 pb-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 lg:w-[6vw] lg:h-[6vw]">
                  <img
                    src={ImagesPath.trophyIcon}
                    alt="ai"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <h2 className="font-size-40px font-poppins-bold mb-2">
                Congratulations Haris!
              </h2>
              <p className="font-size-22px font-poppins-regular text-[#939393] mb-8 lg:mb-[2vw] max-w-[80%] mx-auto">
                You've successfully completed the technical interview
              </p>

              {loading && (
                <p className="text-gray-300 mb-4">Evaluating your answers, please wait...</p>
              )}

              {error && (
                <p className="text-red-400 mb-4">{error}</p>
              )}
              <div className="items-center mx-auto mb-6 max-w-[80%] grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 bg-[#2F2F2F4D] shadow-lg rounded-lg lg:rounded-[1vw] p-4 lg:p-[1vw] items-center justify-center">
                  <p className="font-size-28px font-poppins-bold text-purple-400 leading-none">
                    {scores.technicalAccuracy ?? "--"}%
                  </p>
                  <p className="font-size-16px font-poppins-regular text-[#939393] whitespace-nowrap">
                    Technical Accuracy
                  </p>
                </div>
                <div className="flex flex-col gap-1 bg-[#2F2F2F4D] shadow-lg rounded-lg lg:rounded-[1vw] p-4 lg:p-[1vw] items-center justify-center">
                  <p className="font-size-28px font-poppins-bold text-green-400 leading-none">
                    {scores.completeness ?? "--"}%
                  </p>
                  <p className="font-size-16px font-poppins-regular text-[#939393]">
                    Completeness
                  </p>
                </div>
              </div>

              <div className="items-center mx-auto mb-6 max-w-[80%] grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 bg-[#2F2F2F4D] shadow-lg rounded-lg lg:rounded-[1vw] p-4 lg:p-[1vw] items-center justify-center">
                  <p className="font-size-28px font-poppins-bold text-yellow-400 leading-none">
                    {scores.conciseness ?? "--"}%
                  </p>
                  <p className="font-size-16px font-poppins-regular text-[#939393] whitespace-nowrap">
                    Conciseness
                  </p>
                </div>
                <div className="flex flex-col gap-1 bg-[#2F2F2F4D] shadow-lg rounded-lg lg:rounded-[1vw] p-4 lg:p-[1vw] items-center justify-center">
                  <p className="font-size-28px font-poppins-bold text-blue-400 leading-none">
                    {scores.problemSolving ?? "--"}%
                  </p>
                  <p className="font-size-16px font-poppins-regular text-[#939393]">
                    Problem Solving
                  </p>
                </div>
              </div>

              <div className="max-w-[80%] mx-auto mb-6 text-left">
                <h3 className="font-poppins-semibold mb-2">AI Summary</h3>
                <p className="text-[#bdbdbd]">{scores.summary ?? "No summary available."}</p>
              </div>

              <Button
                onClick={handleViewAnalytics}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 w-full mx-auto max-w-[80%]"
                size="lg"
              >
                View Detailed Analytics
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default InterviewFeedbackPage;
