import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import Button from "../components/ui/Button";
import ContentHeader from "../components/layout/ContentHeader";
import InputField from "../components/ui/InputField";
import { ImagesPath } from "../utils/images";
import CustomDropdown, { Options } from "../components/ui/CustomDropdown";

const InterviewSetupPage = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [industry, setIndustry] = useState("");
  const [educationLevel, setEducationLevel] = useState<Options | null>(null);
  const [experienceLevel, setExperienceLevel] = useState<Options | null>(null);

  const educationOptions = [
    {
      value: "High School",
      label: "High School",
    },
    {
      value: "Associate Degree",
      label: "Associate Degree",
    },
    {
      value: "Bachelor's Degree",
      label: "Bachelor's Degree",
    },
    {
      value: "Master's Degree",
      label: "Master's Degree",
    },
    {
      value: "PhD",
      label: "PhD",
    },
    {
      value: "Self-taught",
      label: "Self-taught",
    },
  ];

  const experienceLevelOptions = [
    {
      value: "entry level",
      label: "entry level",
    },
    {
      value: "mid level",
      label: "mid level",
    },
    {
      value: "senior level",
      label: "senior level",
    },
  ];

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNext = async () => {
    if (!role || !industry || !educationLevel || !experienceLevel) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Not authorized. Please sign in.");
      navigate("/login");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        desiredRole: role,
        industry,
        educationLevel: educationLevel.value,
        experienceLevel: experienceLevel.value,
      };

      const res = await fetch("http://localhost:5000/api/interview/setup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const msg = body.message || body.error || `Request failed: ${res.status}`;
        throw new Error(msg);
      }

      // parse created setup id
      const created = await res.json().catch(() => ({}));
      const setupId = created?.setup?._id || created?._id || created?.id;
      if (!setupId) {
        throw new Error("Setup created but no setup id returned from server.");
      }

      // persist setup id
      localStorage.setItem("setupId", setupId);

      // start interview session using the setup id
      const startRes = await fetch("http://localhost:5000/api/interview/start", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ setupId }),
      });

      if (!startRes.ok) {
        const body = await startRes.json().catch(() => ({}));
        const msg = body.message || body.error || `Failed to start interview: ${startRes.status}`;
        throw new Error(msg);
      }

      const startBody = await startRes.json().catch(() => ({}));
      const sessionId = startBody?.session?._id || startBody?._id || startBody?.id;
      if (sessionId) {
        localStorage.setItem("interviewSessionId", sessionId);
      }

      // navigate to interview chat
      navigate("/interview-chat");
    } catch (err: any) {
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <ContentHeader
        title="Interview Setup"
        description="Please provide your details to personalize the interview"
        backButton
      />

      <div className="flex flex-col gap-6 lg:gap-[1.5vw]">
        <InputField
          label="Desired Role"
          labelIcon={
            <img
              src={ImagesPath.roleIcon}
              alt="role"
              className="w-[90%] object-contain"
            />
          }
          type="text"
          placeholder="e.g. Front End Developer"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <InputField
          label="Industry"
          labelIcon={
            <img
              src={ImagesPath.industryIcon}
              alt="industry"
              className="w-[90%] object-contain"
            />
          }
          type="text"
          placeholder="e.g. Technology"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
        />

        <CustomDropdown
          label="Education Level"
          labelIcon={
            <img
              src={ImagesPath.educationIcon}
              alt="education"
              className="w-[90%] object-contain"
            />
          }
          options={educationOptions}
          value={educationLevel ? [educationLevel] : []}
          onOptionChange={(options) => setEducationLevel(options[0])}
          dropdownPosition="top"
        />

        <CustomDropdown
          label="Experience Level"
          labelIcon={
            <img
              src={ImagesPath.clockIcon}
              alt="education"
              className="w-[90%] object-contain"
            />
          }
          options={experienceLevelOptions}
          value={experienceLevel ? [experienceLevel] : []}
          onOptionChange={(options) => setExperienceLevel(options[0])}
          dropdownPosition="top"
        />

        {error && (
          <p className="text-sm text-red-400">{error}</p>
        )}

        <Button
          onClick={handleNext}
          className="w-full flex items-center justify-center gap-2"
          disabled={
            !role || !industry || !educationLevel || !experienceLevel || loading
          }
          icons={
            <ArrowRight className="size-5 lg:size-[1.5vw] text-gray-300" />
          }
          iconsPosition="right"
          rounded
          size="lg"
        >
          <span>{loading ? "Starting..." : "Start Interview"}</span>
        </Button>
      </div>
    </AppLayout>
  );
};

export default InterviewSetupPage;
