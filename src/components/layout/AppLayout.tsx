// import { ReactNode, useState, useRef, useEffect } from "react";
// import Sidebar from "./Sidebar";
// import { ChevronDown, Settings, HelpCircle, LogOut } from "lucide-react";
// import mmLogo from '../../assets/mmLogo.png';
// import { useNavigate } from "react-router-dom";
// import ConfirmationModal from "../ui/ConfirmationModal";

// interface AppLayoutProps {
//   children: ReactNode;
//   mainClassName?: string;
// }

// const AppLayout = ({ children, mainClassName }: AppLayoutProps) => {
//   const navigate = useNavigate();
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [showLogoutModal, setShowLogoutModal] = useState(false);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
//         setIsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   const menuItems = [
//     {
//       icon: Settings,
//       label: "Settings",
//       onClick: () => {
//         setIsDropdownOpen(false);
//         navigate("/profile-settings");
//       },
//       color: "#4A329F",
//     },
//     {
//       icon: HelpCircle,
//       label: "Help",
//       onClick: () => {
//         setIsDropdownOpen(false);
//         navigate("/help");
//       },
//       color: "#3c9a72",
//     },
//     {
//       icon: LogOut,
//       label: "Log Out",
//       onClick: () => {
//         setIsDropdownOpen(false);
//         setShowLogoutModal(true);
//       },
//       color: "#f6616a",
//     },
//   ];

//   return (
//     <div className="flex h-screen bg-black text-white">
//       <Sidebar />
//       <main className="flex-1 flex flex-col">
//         <div className="flex gap-4 justify-end items-center lg:gap-[6rem] py-2 lg:py-[1vw] px-1.5 lg:px-[1vw] bg-[#2F2F2F99]">
//           {/* <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="bg-[#671FC7] hover:bg-[#671FC7]/80 outline-[2px] outline-[#431480] rounded-full transition-all aspect-square w-[40px] lg:w-[2vw] h-[40px] lg:h-[2vw] flex items-center justify-center">
//             <ChevronLeft size={20} className={`text-white ${isSidebarOpen ? 'scale-x-[-1]' : ''} transition-all duration-300`} />
//           </button> */}
//           <div className="relative" ref={dropdownRef}>
//             <div
//               onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//               className="flex items-center gap-1 lg:gap-[0.5vw] cursor-pointer hover:bg-[#681fc735] rounded-full transition-all duration-300 px-3 py-1 lg:px-[1vw] lg:py-[0.4vw]"
//             >
//               <img src={mmLogo} alt="MockMate Logo" className="w-[2vw] min-w-[30px] object-contain" />
//               <h1 className="text-white font-poppins-semibold font-size-20px">MockMate</h1>
//               <ChevronDown
//                 size={20}
//                 className={`text-white lg:size-[1.5vw] transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}
//               />
//             </div>

//             {/* Dropdown Menu */}
//             {isDropdownOpen && (
//               <div className="absolute right-0 mt-2 w-48 lg:w-[12vw] bg-[#1a1a1a] border border-[#671FC7] rounded-lg lg:rounded-[0.8vw] shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
//                 {menuItems.map((item, index) => (
//                   <button
//                     key={item.label}
//                     onClick={item.onClick}
//                     className={`w-full flex items-center gap-3 lg:gap-[0.8vw] px-4 py-3 lg:px-[1vw] lg:py-[0.8vw] hover:bg-[#671FC726] transition-colors ${
//                       index !== menuItems.length - 1 ? 'border-b border-[#671FC7]/20' : ''
//                     }`}
//                   >
//                     <item.icon
//                       className="w-5 h-5 lg:w-[1.5vw] lg:h-[1.5vw]"
//                       style={{ color: item.color }}
//                     />
//                     <span
//                       className="font-size-18px font-poppins-regular"
//                       style={{ color: item.color }}
//                     >
//                       {item.label}
//                     </span>
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//         <div className="flex-1 relative">
//           <div className={`absolute top-0 left-0 right-0 bottom-0 overflow-y-auto p-4 lg:p-[2vw] ${mainClassName}`}>
//             {children}
//           </div>
//         </div>
//       </main>

//       {/* Logout Confirmation Modal */}
//       <ConfirmationModal
//         isOpen={showLogoutModal}
//         onClose={() => setShowLogoutModal(false)}
//         onConfirm={handleLogout}
//         title="Confirm Logout"
//         message="Are you sure you want to log out? You will need to sign in again to access your account."
//         confirmText="Log Out"
//         cancelText="Cancel"
//         confirmColor="#f6616a"
//       />
//     </div>
//   );
// };

// export default AppLayout;

import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface AppLayoutProps {
  children: ReactNode;
  mainClassName?: string;
  fixLayout?: boolean;
}

const AppLayout = ({
  children,
  mainClassName,
  fixLayout = false,
}: AppLayoutProps) => {
  return (
    <div className="flex h-screen bg-black text-white">
      <Sidebar />
      {fixLayout ? (
        <main className="flex-1 flex flex-col">
          <Header />
          <div className="flex-1 relative">
            <div
              className={`absolute top-0 left-0 right-0 bottom-0 overflow-y-auto px-4 lg:px-[2vw] pb-4 lg:pb-[2vw] ${mainClassName}`}
            >
              {children}
            </div>
          </div>
        </main>
      ) : (
        <main className="flex-1 flex flex-col">
          <div className="flex-1 relative">
            <div
              className={`absolute top-0 left-0 right-0 bottom-0 overflow-y-auto scrollbar-hide ${mainClassName}`}
            >
              <Header />
              <div className="px-4 lg:px-[2vw] pb-4 lg:pb-[2vw]">{children}</div>
            </div>
          </div>
        </main>
      )}

      {/* Logout Confirmation Modal */}
    </div>
  );
};

export default AppLayout;
