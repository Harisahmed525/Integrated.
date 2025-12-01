import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  // Brain,
  // MessageSquare,
  // Activity,
  ArrowRight,
  LogIn,
} from "lucide-react";
import Button from "../components/ui/Button";
import { useAuth } from "../contexts/AuthContext";
import mmLogo from "../assets/mmLogo.png"; // ✅ logo import
import { ImagesPath } from "../utils/images";

const HomePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate("/dashboard");
    } else {
      navigate("/signup");
    }
  };

  const featureCards = [
    {
      icon: ImagesPath.aiDrivenMockInterviewsIcon,
      title: "AI-Driven Mock Interviews",
      desc: "Get realistic interview practice sessions powered by cutting-edge AI technology",
    },
    {
      icon: ImagesPath.nlpAnalysisIcon,
      title: "NLP Analysis",
      desc: "Analyze your interview responses with advanced natural language processing techniques",
    },
    {
      icon: ImagesPath.emotionDetectionIcon,
      title: "Emotion Detection",
      desc: "Understand emotional cues and improve your interview confidence with emotion detection insights",
    },
  ];

  return (
    <div className="relative w-screen bg-[#0c0617] h-screen overflow-y-auto overflow-x-hidden">
      <div className="w-screen h-screen absolute top-0 left-0">
        <img
          src={ImagesPath.mainHomePageBg}
          alt="Home Background"
          className="w-full h-full object-cover blur-3xl"
        />
      </div>
      <div className="text-white relative z-10 max-w-[90%] lg:max-w-[80vw] mx-auto">
        <header className="w-full mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img
              src={mmLogo}
              alt="MockMate Logo"
              className="w-[3vw] min-w-[50px] object-contain drop-shadow-[0_0_8px_rgba(103,31,199,0.4)]"
            />
            <span className="text-white font-poppins-regular font-size-40px drop-shadow-[0_0_10px_rgba(103,31,199,0.3)]">
              <strong>M</strong>ock<strong>M</strong>ate
            </span>
          </div>
          <div className="flex gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/login")}
              size="lg"
            >
              Log in
            </Button>
            <Button onClick={() => navigate("/signup")} size="lg">
              Sign up
            </Button>
          </div>
        </header>

        <main className="w-full mx-auto">
          <section className="w-full mx-auto py-10 md:py-[4vw]">
            <div className="w-full text-center">
              <motion.h1
                className="font-size-62px font-poppins-bold leading-none md:font-size-60px mb-4 lg:mb-[1vw]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Master Your Interview Skills with AI
              </motion.h1>
              <motion.p
                className="font-size-20px font-poppins-regular leading-none md:font-size-22px text-gray-400 mb-4 lg:mb-[1vw] w-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Practice with intelligent AI interviews that adapt to your
                responses and help you improve
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-6 lg:mb-[4vw]"
              >
                <Button
                  onClick={handleGetStarted}
                  size="lg"
                  className="mx-auto"
                  icons={<ArrowRight className="size-5 lg:size-[1.5vw]" />}
                  iconsPosition="right"
                >
                  <span className="font-size-20px font-poppins-bold leading-none">
                    Get Started
                  </span>
                </Button>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-[1vw]">
                {featureCards.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="relative group h-full"
                  >
                    <div className="bg-[#681fc70e] rounded-2xl lg:rounded-[1vw] p-1.5 lg:p-[0.5vw] flex flex-col md:flex-row justify-start h-full transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_10px_rgba(147,51,234,0.3)] border border-[#1a132f] gap-4 lg:gap-[0.5vw] items-center cursor-pointer">
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="w-12 h-12 lg:w-[7vw] lg:h-[7vw] object-contain shadow-full-white rounded-full "
                      />
                      <div className="flex flex-col justify-center">
                        <h3 className="font-size-30px font-poppins-bold leading-tight text-center mb-3 lg:mb-[0.5vw]">
                          {item.title}
                        </h3>
                        <p className="font-size-20px font-poppins-light text-gray-400 leading-tight">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default HomePage;
