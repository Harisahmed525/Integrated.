import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import InterviewSetupPage from './pages/InterviewSetupPage';
import InterviewSetupPage2 from './pages/InterviewSetupPage2';
import PerformancePage from './pages/PerformancePage';
import HelpPage from './pages/HelpPage';
import ProfileSettingsPage from './pages/ProfileSettingsPage';
import ProfileInfoPage from './pages/ProfileInfoPage';
import InterviewChatPage from './pages/InterviewChatPage';
import InterviewFeedbackPage from './pages/InterviewFeedbackPage';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/dashboard" element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            } />
            <Route path="/interview-setup" element={
              <PrivateRoute>
                <InterviewSetupPage />
              </PrivateRoute>
            } />
            <Route path="/interview-setup-2" element={
              <PrivateRoute>
                <InterviewSetupPage2 />
              </PrivateRoute>
            } />
            <Route path="/performance" element={
              <PrivateRoute>
                <PerformancePage />
              </PrivateRoute>
            } />
            <Route path="/help" element={
              <PrivateRoute>
                <HelpPage />
              </PrivateRoute>
            } />
            <Route path="/profile-settings" element={
              <PrivateRoute>
                <ProfileSettingsPage />
              </PrivateRoute>
            } />
            <Route path="/profile-info" element={
              <PrivateRoute>
                <ProfileInfoPage />
              </PrivateRoute>
            } />
            <Route path="/interview-chat" element={
              <PrivateRoute>
                <InterviewChatPage />
              </PrivateRoute>
            } />
            <Route path="/interview-feedback" element={
              <PrivateRoute>
                <InterviewFeedbackPage />
              </PrivateRoute>
            } />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;