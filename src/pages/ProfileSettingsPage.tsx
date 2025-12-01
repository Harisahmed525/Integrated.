import {
  CheckIcon,
  ChevronRight,
  Edit,
  EyeIcon,
  EyeOffIcon,
  Loader2,
  XIcon,
} from "lucide-react";
import AppLayout from "../components/layout/AppLayout";
import { useNavigate } from "react-router-dom";
import ContentHeader from "../components/layout/ContentHeader";
import { ImagesPath } from "../utils/images";
import { useEffect, useRef, useState } from "react";
import ConfirmationModal from "../components/ui/ConfirmationModal";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";

// -------------------------------------------------------
// Reusable editable input
// -------------------------------------------------------
const CustomInput = ({
  label,
  onSave,
  value,
  loading,
  readOnly,
  placeholder,
  type,
}: {
  label: string;
  onSave: (value: string) => void;
  value: string;
  loading?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  type?: "text" | "password";
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const [inputType, setInputType] = useState<"text" | "password">(type || "text");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInputValue(value);
    setIsEditing(false);
    inputRef.current?.blur();
  }, [value]);

  const togglePassword = () => {
    setInputType((prev) => (prev === "password" ? "text" : "password"));
  };

  return (
    <div className="flex flex-col gap-2 lg:gap-[0.5vw]">
      <label className="font-size-20px font-poppins-regular text-white">
        {label}
      </label>

      <div className="flex items-center gap-2 bg-[#2F2F2F] px-4 rounded-full">
        <input
          ref={inputRef}
          type={inputType}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          readOnly={!isEditing || readOnly}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-white outline-none py-2"
        />

        {isEditing && type === "password" && (
          <button onClick={togglePassword} className="cursor-pointer">
            {inputType === "password" ? (
              <EyeIcon className="text-[#3c709a]" />
            ) : (
              <EyeOffIcon className="text-[#3c709a]" />
            )}
          </button>
        )}

        {!readOnly && (
          <button
            onClick={() => {
              if (isEditing) {
                setIsEditing(false);
                setInputValue(value);
              } else {
                inputRef.current?.focus();
                setIsEditing(true);
              }
            }}
          >
            {isEditing ? (
              <XIcon className="text-[#db5a87]" />
            ) : (
              <Edit className="text-[#4a329f]" />
            )}
          </button>
        )}

        {isEditing && (
          <button
            onClick={() => onSave(inputValue)}
            className="cursor-pointer"
          >
            {loading ? (
              <Loader2 className="animate-spin text-[#db5a87]" />
            ) : (
              <CheckIcon className="text-[#3c9a72]" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

// -------------------------------------------------------
// Profile Input Section
// -------------------------------------------------------
const ProfileSettingsComponent = ({
  user,
  token,
  refreshUser,
}: {
  user: any;
  token: string;
  refreshUser: () => Promise<void>;
}) => {
  const [loadingName, setLoadingName] = useState(false);
  const [loadingEmail, setLoadingEmail] = useState(false);

  const updateName = async (newName: string) => {
    setLoadingName(true);
    await axios.put(
      "http://localhost:5000/api/profile/update",
      { name: newName },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    await refreshUser();
    setLoadingName(false);
  };

  const updateEmail = async (newEmail: string) => {
    setLoadingEmail(true);
    await axios.put(
      "http://localhost:5000/api/profile/update",
      { email: newEmail },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    await refreshUser();
    setLoadingEmail(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <CustomInput
        label="Full Name"
        value={user.name}
        onSave={updateName}
        loading={loadingName}
      />
      <CustomInput
        label="Email"
        value={user.email}
        onSave={updateEmail}
        loading={loadingEmail}
      />
    </div>
  );
};

// -------------------------------------------------------
// Password Section
// -------------------------------------------------------
const PasswordSecurityComponent = () => {
  const { token } = useAuth();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handlePasswordUpdate = async () => {
    setError("");
    setSuccess("");

    if (!oldPassword || !newPassword) {
      setError("Both fields are required.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.put(
        "http://localhost:5000/api/profile/update-password",
        {
          oldPassword,
          newPassword,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setSuccess("Password updated successfully!");

      // Clear fields
      setOldPassword("");
      setNewPassword("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 lg:gap-[1.5vw]">

      {/* Old Password */}
      <CustomInput
        label="Old Password"
        value={oldPassword}
        type="password"
        placeholder="Enter current password..."
        onSave={(v) => setOldPassword(v)}
      />

      {/* New Password */}
      <CustomInput
        label="New Password"
        value={newPassword}
        type="password"
        placeholder="Enter new password..."
        onSave={(v) => setNewPassword(v)}
      />

      {/* Error Message */}
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}

      {/* Success Message */}
      {success && (
        <p className="text-green-500 text-sm mt-1">{success}</p>
      )}

      {/* Submit Button */}
      <button
        onClick={handlePasswordUpdate}
        disabled={loading}
        className="mt-2 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-full transition"
      >
        {loading ? "Updating..." : "Update Password"}
      </button>
    </div>
  );
};

// -------------------------------------------------------
// Main Page
// -------------------------------------------------------
const ProfileSettingsPage = () => {
  const navigate = useNavigate();
  const { user, token, loading, refreshUser, logout } = useAuth();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Fetch latest user from backend
  useEffect(() => {
    if (!loading && token) {
      refreshUser();
    }
  }, [loading, token]);

  if (loading) {
    return (
      <AppLayout>
        <div className="text-center text-white p-10">Loading...</div>
      </AppLayout>
    );
  }

  if (!token || !user) return null;

  const accountTabs = [
    {
      title: "Profile Information",
      description: "Update your personal details",
      icon: ImagesPath.userCircleIcon,
      collapsedComponent: (
        <ProfileSettingsComponent
          user={user}
          token={token}
          refreshUser={refreshUser}
        />
      ),
    },
    {
      title: "Password & Security",
      description: "Manage your security preferences",
      icon: ImagesPath.passwordIcon,
      collapsedComponent: (
        <PasswordSecurityComponent />
      ),
    },
    {
      title: "Log Out",
      description: "Sign out of your account",
      onClick: () => setShowLogoutModal(true),
      icon: ImagesPath.logoutIcon,
      color: "#f6616a",
    },
  ];

  return (
    <AppLayout>
      <ContentHeader
        title="Settings"
        description="Manage your Account Settings and Preferences"
        backButton
      />

      <div className="flex flex-col gap-6">
        <h2 className="font-size-24px text-[#4A329F]">Account</h2>

        <div className="flex flex-col gap-3">
          {accountTabs.map((tab) => (
            <div
              key={tab.title}
              className="bg-[#671FC726] p-4 rounded-md"
              onClick={tab.onClick}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-white">{tab.title}</h3>
                  <p className="text-gray-400">{tab.description}</p>
                </div>
                <ChevronRight className="text-white" />
              </div>
              {tab.collapsedComponent}
            </div>
          ))}
        </div>
      </div>

      <ConfirmationModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={logout}
        title="Confirm Logout"
        message="Are you sure you want to log out?"
        confirmText="Log Out"
        cancelText="Cancel"
        confirmColor="#f6616a"
      />
    </AppLayout>
  );
};

export default ProfileSettingsPage;
