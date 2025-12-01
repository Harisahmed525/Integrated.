import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import mmLogo from '../../assets/mmLogo.png'; 
import { ImagesPath } from '../../utils/images';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const navItems = [
    { 
      name: 'Dashboard', 
      path: '/dashboard',
      icon: ImagesPath.dashboardIcon,
    },
    { 
      name: 'Practice Interview', 
      path: '/interview-setup',
      icon: ImagesPath.userInterviewIcon,
    },
    { 
      name: 'Performance', 
      path: '/performance',
      icon: ImagesPath.userPerformanceIcon,
    }
  ];

  const bottomNavItems = [
    { 
      name: 'Help', 
      path: '/help',
      icon: ImagesPath.helpIcon,
    },
    { 
      name: 'Settings', 
      path: '/profile-settings',
      icon: ImagesPath.settingsIcon,
    }
  ];

  const NavLink = ({ item }: { item: { name: string; path: string; icon: any } }) => {
    const isActive = location.pathname === item.path;
    
    return (
      <Link 
        to={item.path} 
        className={twMerge(
          "flex items-center gap-2 lg:gap-[0.7vw] px-2.5 lg:px-[1vw] py-2.5 lg:py-[0.5vw] text-gray-400 hover:text-white hover:bg-[#671FC7]/20 transition-all duration-300 rounded-full group",
          isActive && "bg-gradient-to-r from-[#671FC7] to-[#7c3aed] text-white shadow-lg shadow-purple-700/40"
        )}
      >
        <img 
          src={item.icon} 
          alt={item.name} 
          className={twMerge(
            "w-5 h-5 lg:w-[1.5vw] lg:h-[1.5vw] transition-transform group-hover:scale-110",
            isActive && "drop-shadow-[0_0_4px_rgba(255,255,255,0.5)]"
          )} 
        />
        <span className="font-size-20px font-poppins-regular">{item.name}</span>
      </Link>
    );
  };
  
  return (
    <div className="w-[20vw] min-w-[200px] max-w-[350px] bg-gradient-to-b from-[#1a0a2e] via-[#160d2e] to-[#0f0a1e] border-r border-[#671FC7]/20 h-screen flex flex-col p-2.5 lg:p-[1vw]">
      {/* Logo and App Name */}
      <div className="flex items-center gap-2 mb-8 lg:mb-[3vw] px-3 lg:px-[1vw] pt-2 lg:pt-[1vw] cursor-pointer hover:opacity-90 transition-opacity" onClick={() => navigate('/dashboard')}>
        <img
          src={mmLogo}
          alt="MockMate Logo"
          className="w-[3vw] min-w-[30px] object-contain drop-shadow-[0_0_8px_rgba(103,31,199,0.4)]"
        />
        <span className="text-white font-poppins-regular font-size-40px drop-shadow-[0_0_10px_rgba(103,31,199,0.3)]"><strong>M</strong>ock<strong>M</strong>ate</span>
      </div>

      {/* Top Navigation Items */}
      <div className="flex flex-col gap-2 lg:gap-[0.8vw]">
        {navItems.map((item) => (
          <NavLink key={item.name} item={item}  />
        ))}
      </div>

      {/* Bottom Navigation Items */}
      <div className="mt-auto flex flex-col gap-2 lg:gap-[0.3vw]">
        {bottomNavItems.map((item) => (
          <NavLink key={item.name} item={item} />
        ))}
      </div>

      {/* User Info and Logout */}
      {/* {user && (
        <div className="mt-3 lg:mt-[1vw] border-t border-[#671FC7]/30 pt-2.5 lg:pt-[1vw] px-2.5 lg:px-[1vw]">
          <div className="flex items-center justify-between bg-[#671FC7]/10 rounded-lg p-2.5 lg:p-[0.5vw] hover:bg-[#671FC7]/20 transition-colors">
            <div className="flex items-center gap-2 lg:gap-[0.7vw]">
              <div className="relative">
                <div className="w-6 h-6 lg:w-[1.8vw] lg:h-[1.8vw] rounded-full bg-gradient-to-br from-[#671FC7] to-[#9d4edd] flex items-center justify-center text-white shadow-lg shadow-purple-500/30 font-size-20px font-poppins-bold">
                  {user.name.charAt(0)}
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-[#160d2e]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-white text-sm font-medium truncate max-w-[120px]">
                  {user.name}
                </span>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="text-gray-400 hover:text-purple-300 transition-colors"
              aria-label="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default Sidebar;
