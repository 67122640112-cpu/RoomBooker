
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import RoomSchedule from './components/RoomSchedule';
import AvailableRooms from './components/AvailableRooms';
import NewBookingModal from './components/NewBookingModal';
import ScheduleView from './components/ScheduleView';
import RoomsView from './components/RoomsView';
import AnalyticsView from './components/AnalyticsView';
import UsersView from './components/UsersView';
import SettingsView from './components/SettingsView';
import { INITIAL_ROOMS, INITIAL_BOOKINGS } from './constants.tsx';
import { Booking, Room, UserProfile } from './types';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState('Dashboard');
  const [rooms] = useState<Room[]>(INITIAL_ROOMS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [adminPass, setAdminPass] = useState('1234');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('Default');

  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Admin User',
    position: 'Senior System Administrator',
    department: 'IT Department',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAra4FQnQgkfWU4oafBf1xAj0cb7HrZ-JRReNSO8fFSlfFUEVXHjAZBJb90WuZ4KnsHfEbaFDzNgyl9jaBQhefaW9z_frIs69qDNIWBlCvopurJ937nUurAFJW_q1dUYi5LJeTfDtqUJQQZnU4I-UltVCbS6udzufGKNZyJ4iRUTXNPacb1dOAzoVYAWtLfZLFlt98bgro2I5-ZYT3xUWF5ZksHL_4WNM7m9_mo2mujbmloh2mYcvDzSBICLuQAo38kdBYRc9GO9tw',
    joinedDate: 'Jan 2023',
    emailNotifications: true,
    calendarSync: false
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Handle Dynamic Theme injection
  useEffect(() => {
    const styleEl = document.getElementById('theme-variables');
    if (!styleEl) return;

    let variables = '';
    switch (currentTheme) {
      case 'RedBlack':
        variables = `
          :root {
            --color-primary: #ef4444;
            --color-bg-app: #000000;
            --color-bg-app-dark: #000000;
            --color-bg-card: #111111;
            --color-bg-card-dark: #111111;
            --color-text: #ffffff;
            --color-text-dark: #ffffff;
          }
        `;
        break;
      case 'PurpleWhite':
        variables = `
          :root {
            --color-primary: #8b5cf6;
            --color-bg-app: #fafafa;
            --color-bg-app-dark: #1a102e;
            --color-bg-card: #ffffff;
            --color-bg-card-dark: #261745;
            --color-text: #2e1065;
            --color-text-dark: #f5f3ff;
          }
        `;
        break;
      case 'BlueYellow':
        variables = `
          :root {
            --color-primary: #eab308;
            --color-bg-app: #1e3a8a;
            --color-bg-app-dark: #0f172a;
            --color-bg-card: #1e40af;
            --color-bg-card-dark: #1e293b;
            --color-text: #ffffff;
            --color-text-dark: #ffffff;
          }
        `;
        break;
      default:
        variables = `
          :root {
            --color-primary: #135bec;
            --color-bg-app: #f6f6f8;
            --color-bg-app-dark: #101622;
            --color-bg-card: #ffffff;
            --color-bg-card-dark: #1a2230;
            --color-text: #0d121b;
            --color-text-dark: #ffffff;
          }
        `;
    }
    styleEl.innerHTML = variables;
  }, [currentTheme]);

  const handleNewBooking = (data: any) => {
    const newBooking: Booking = {
      ...data,
      id: `b-${Date.now()}`,
      color: bookings.length % 2 === 0 ? 'primary' : 'purple',
      bookedBy: userProfile.name
    };
    setBookings([newBooking, ...bookings]);
    setIsBookingModalOpen(false);
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    setCurrentView('Dashboard');
  };

  const upcomingMeetings = bookings.filter(b => b.date === 'Today' || b.date === 'Tomorrow').slice(0, 5);

  const renderContent = () => {
    switch (currentView) {
      case 'Schedule':
        return <ScheduleView bookings={bookings} />;
      case 'Rooms':
        return <RoomsView rooms={rooms} bookings={bookings} />;
      case 'Analytics':
        return <AnalyticsView bookings={bookings} rooms={rooms} />;
      case 'Users':
        return <UsersView bookings={bookings} userProfile={userProfile} onProfileUpdate={setUserProfile} onLogout={handleLogout} />;
      case 'Settings':
        return (
          <SettingsView 
            adminPass={adminPass} 
            isAuthenticated={isAdminAuthenticated}
            onSetAuthenticated={setIsAdminAuthenticated}
            onUpdateAdminPass={(newPass) => {
              setAdminPass(newPass);
              setCurrentView('Users');
            }} 
            currentTheme={currentTheme}
            onThemeChange={setCurrentTheme}
            onLogout={handleLogout}
          />
        );
      case 'Dashboard':
      default:
        return (
          <div className="mx-auto max-w-7xl flex flex-col gap-6 pb-12">
            {/* Page Heading */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black tracking-tight">Good Morning, {userProfile.name.split(' ')[0]}</h1>
                <p className="text-text-secondary dark:text-gray-400 mt-1">Here's the overview of meeting room utilization for today.</p>
              </div>
              <div className="flex gap-3">
                <button className="bg-card-light dark:bg-card-dark border border-gray-200 dark:border-gray-700 text-text-main dark:text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">filter_list</span>
                  Filter
                </button>
                <button 
                  onClick={() => setIsBookingModalOpen(true)}
                  className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold shadow-lg shadow-primary/30 hover:bg-blue-700 transition-all flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[20px]">add</span>
                  New Booking
                </button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card-light dark:bg-card-dark p-5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col gap-1">
                <div className="flex justify-between items-start">
                  <p className="text-text-secondary dark:text-gray-400 text-sm font-medium">Total Bookings</p>
                  <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-bold px-2 py-1 rounded-full">+12%</span>
                </div>
                <p className="text-3xl font-bold mt-2">{bookings.length}</p>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5 mt-3">
                  <div className="bg-primary h-1.5 rounded-full" style={{ width: '70%' }}></div>
                </div>
              </div>
              
              <div className="bg-card-light dark:bg-card-dark p-5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col gap-1">
                <div className="flex justify-between items-start">
                  <p className="text-text-secondary dark:text-gray-400 text-sm font-medium">Available Rooms</p>
                  <span className="material-symbols-outlined text-green-500">check_circle</span>
                </div>
                <p className="text-3xl font-bold mt-2">5 <span className="text-sm font-normal text-text-secondary dark:text-gray-500">/ 8</span></p>
                <p className="text-xs text-text-secondary dark:text-gray-500 mt-2">Currently free to book</p>
              </div>

              <div className="bg-card-light dark:bg-card-dark p-5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col gap-1">
                <div className="flex justify-between items-start">
                  <p className="text-text-secondary dark:text-gray-400 text-sm font-medium">Occupied Now</p>
                  <span className="material-symbols-outlined text-orange-500">timelapse</span>
                </div>
                <p className="text-3xl font-bold mt-2">3</p>
                <p className="text-xs text-text-secondary dark:text-gray-500 mt-2">Meetings in progress</p>
              </div>

              <div className="bg-card-light dark:bg-card-dark p-5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col gap-1">
                <div className="flex justify-between items-start">
                  <p className="text-text-secondary dark:text-gray-400 text-sm font-medium">Pending Approval</p>
                  <span className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 text-xs font-bold px-2 py-1 rounded-full">New</span>
                </div>
                <p className="text-3xl font-bold mt-2">2</p>
                <p className="text-xs text-text-secondary dark:text-gray-500 mt-2">Requires admin action</p>
              </div>
            </div>

            {/* Split Section: Calendar & Rooms */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RoomSchedule bookings={bookings} />
              </div>
              <div className="lg:col-span-1">
                <AvailableRooms 
                  rooms={rooms} 
                  onQuickBook={(room) => {
                    setIsBookingModalOpen(true);
                  }} 
                />
              </div>
            </div>

            {/* Upcoming List */}
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold">Upcoming Meetings</h3>
              <div className="bg-card-light dark:bg-card-dark rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-xs uppercase text-text-secondary dark:text-gray-400">
                      <tr>
                        <th className="px-6 py-4 font-bold">Meeting Title</th>
                        <th className="px-6 py-4 font-bold">Date & Time</th>
                        <th className="px-6 py-4 font-bold">Location</th>
                        <th className="px-6 py-4 font-bold">Attendees</th>
                        <th className="px-6 py-4 font-bold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                      {upcomingMeetings.map((meeting) => (
                        <tr key={meeting.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                          <td className="px-6 py-4 font-bold">{meeting.title}</td>
                          <td className="px-6 py-4 text-text-secondary dark:text-gray-400">{meeting.date}, {meeting.startTime} - {meeting.endTime}</td>
                          <td className="px-6 py-4">
                            <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-xs px-2 py-1 rounded font-medium">{meeting.roomName}</span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex -space-x-2">
                              {[...Array(Math.min(3, meeting.attendees))].map((_, i) => (
                                <div key={i} className={`h-6 w-6 rounded-full bg-gray-${300 + i * 100} border-2 border-white dark:border-gray-800`}></div>
                              ))}
                              {meeting.attendees > 3 && (
                                <div className="h-6 w-6 rounded-full bg-gray-500 border-2 border-white dark:border-gray-800 flex items-center justify-center text-[8px] text-white font-bold">+{meeting.attendees - 3}</div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="text-text-secondary hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors">
                              <span className="material-symbols-outlined">more_vert</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark font-display text-text-main dark:text-text-dark-main">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <div className="flex flex-1 flex-col h-full overflow-hidden relative">
        <Header 
          isDarkMode={isDarkMode} 
          onThemeToggle={() => setIsDarkMode(!isDarkMode)} 
          userProfile={userProfile}
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>

      <NewBookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
        onSave={handleNewBooking}
        existingBookings={bookings}
      />
    </div>
  );
};

export default App;
