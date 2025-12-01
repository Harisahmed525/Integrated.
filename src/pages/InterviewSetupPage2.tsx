import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';

const InterviewSetupPage2 = () => {
  const navigate = useNavigate();
  const [experienceLevel, setExperienceLevel] = useState('');
  const [showExperienceDropdown, setShowExperienceDropdown] = useState(false);
  
  const experienceOptions = [
    'Entry Level (0-2 years)',
    'Mid Level (3-5 years)',
    'Senior Level (5-8 years)',
    'Expert (8+ years)'
  ];

  const handleBack = () => {
    navigate('/interview-setup');
  };

  const handleStartInterview = () => {
    if (experienceLevel) {
      navigate('/interview-chat');
    }
  };

  return (
    <AppLayout>
      <div className="p-6 md:p-8 max-w-4xl">
        <div className="mb-6">
          <button 
            onClick={handleBack} 
            className="flex items-center text-purple-500 hover:text-purple-400 transition-colors"
          >
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
        </div>

        <h1 className="text-2xl font-bold mb-2">Interview Setup</h1>
        <p className="text-gray-400 mb-8">Please provide additional details to customize your experience</p>

        <Card>
          <CardContent className="pt-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-purple-500 mb-2">Experience Level</label>
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Select Experience Level"
                  value={experienceLevel}
                  onClick={() => setShowExperienceDropdown(!showExperienceDropdown)}
                  readOnly
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                
                {showExperienceDropdown && (
                  <div className="absolute z-10 mt-1 w-full bg-[#1a1325] border border-purple-800 rounded-md shadow-lg">
                    <ul className="py-1 max-h-60 overflow-auto">
                      {experienceOptions.map((option) => (
                        <li 
                          key={option}
                          className="px-3 py-2 text-sm text-gray-300 hover:bg-purple-900/30 cursor-pointer"
                          onClick={() => {
                            setExperienceLevel(option);
                            setShowExperienceDropdown(false);
                          }}
                        >
                          {option}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <Button 
              onClick={handleStartInterview}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600"
              disabled={!experienceLevel}
            >
              Start Interview →
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default InterviewSetupPage2;