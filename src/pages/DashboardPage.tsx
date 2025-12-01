import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import Button from "../components/ui/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import { useAuth } from "../contexts/AuthContext";
import ContentHeader from "../components/layout/ContentHeader";
import { ImagesPath } from "../utils/images";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalInterviews: 24,
    hoursSpent: 48,
    skillsMastered: 12,
  });

  const [upcomingInterviews, setUpcomingInterviews] = useState([
    {
      id: 1,
      title: "React Performance",
      date: "2024-05-10",
      time: "10:00 AM",
    },
    {
      id: 2,
      title: "System Design",
      date: "2024-05-12",
      time: "02:00 PM",
    },
  ]);

  useEffect(() => {
    // This would fetch dashboard data from the API in a real app
    // For now, we'll use the mock data
  }, []);

  const handleStartInterview = () => {
    navigate("/interview-setup");
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  let cardData = [
    {
      title: "Total Interviews",
      value: stats.totalInterviews,
      icon: ImagesPath.usersIcon,
    },
    {
      title: "Hours Practiced",
      value: stats.hoursSpent,
      icon: ImagesPath.clockIcon,
    },
    {
      title: "Skills Mastered",
      value: stats.skillsMastered,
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {cardData.map((card) => (
          <motion.div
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
                    className="w-4 lg:w-[1.8vw] absolute top-4 right-4 lg:top-[0.8vw] lg:right-[1vw]"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="bg-[#671FC726] border-none relative rounded-xl lg:rounded-[1.5vw] p-4 lg:p-[2vw]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 justify-between lg:gap-[0.8vw] mb-2 lg:mb-[0.5vw]">
              <div className="flex items-center gap-2 lg:gap-[0.8vw]">
                <img
                  src={ImagesPath.calendarIcon}
                  alt="Calendar"
                  className="w-4 lg:w-[1.3vw]"
                />{" "}
                <span className="font-size-24px font-poppins-bold text-white">
                  Upcoming Interviews
                </span>
              </div>
              <button className="font-size-20px font-poppins-regular text-[#671FC7] underline underline-offset-4">View All</button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingInterviews.length > 0 ? (
              <div className="flex flex-col gap-4 lg:gap-[2vw]">
                {upcomingInterviews.map((interview) => (
                  <button
                    key={interview.id}
                    className="p-4 lg:p-[1vw] rounded-lg lg:rounded-[1vw] bg-[#2F2F2F4D] border-none border-opacity-20 shadow-2xl"
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="font-size-20px font-poppins-medium text-white">
                        {interview.title}
                      </h4>
                      {/* <span className="text-xs font-medium text-purple-300 bg-purple-800/40 px-2 py-1 rounded">
                        Ready
                      </span> */}
                    </div>
                    <div className="flex items-center mt-2 text-sm text-gray-400">
                      <Calendar size={14} className="mr-1" />
                      <span>{formatDate(interview.date)}</span>
                      <span className="mx-2">•</span>
                      <Clock size={14} className="mr-1" />
                      <span>{interview.time}</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-gray-400">No upcoming interviews</p>
                <Button
                  onClick={handleStartInterview}
                  variant="outline"
                  className="mt-4"
                >
                  Schedule an Interview
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </AppLayout>
  );
};

export default DashboardPage;
