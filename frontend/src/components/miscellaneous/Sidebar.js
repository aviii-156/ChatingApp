import { useState } from "react";
import { useToast } from "@chakra-ui/react";
import { ChatState } from "../../Context/ChatProvider";
import MyChats from "../MyChats";
import {
  AddIcon,
  BellIcon,
  ChevronDownIcon,
  SearchIcon,
} from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";
import ProfileModal from "./ProfileModal";
import GroupChatModal from "./GroupChatModal";
import { getSender } from "../../config/ChatLogics";
import { apiClient, getAuthConfig } from "../../config/apiClient";
import ChatLoading from "../ChatLoading";
import UserListItem from "../UserAvatar/UserListItem";

const Sidebar = ({ fetchAgain, width = 320, isMobile = false }) => {
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showLogoutMenu, setShowLogoutMenu] = useState(false);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);

  const {
    setSelectedChat,
    user,
    notification,
    setNotification,
    chats,
    setChats,
  } = ChatState();

  const toast = useToast();
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    navigate("/");
    setShowLogoutMenu(false);
  };

  const handleSearch = async (query) => {
    setSearch(query);
    if (!query) {
      setSearchResult([]);
      return;
    }

    try {
      setLoading(true);
      const { data } = await apiClient.get(`/api/user?search=${query}`, getAuthConfig(user.token));
      setLoading(false);
      setSearchResult(data);
    } catch (error) {
      toast({
        title: "Error Occured!",
        description: "Failed to Load the Search Results",
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom-left",
      });
    }
  };

  const accessChat = async (userId) => {
    try {
      const { data } = await apiClient.post(`/api/chat`, { userId }, getAuthConfig(user.token));

      if (!chats.find((c) => c._id === data._id)) setChats([data, ...chats]);
      setSelectedChat(data);
      setSearch("");
      setSearchResult([]);
    } catch (error) {
      toast({
        title: "Error fetching the chat",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom-left",
      });
    }
  };

  return (
    <aside
      className="h-screen w-full md:shrink-0 flex flex-col bg-gradient-to-b from-[#f8fbff] to-[#f3f7fe] border-r border-[#d8e5f4] py-6 md:py-10 px-4 md:px-8 text-slate-900"
      style={{ width: isMobile ? "100%" : `${width}px` }}
    >
      <div className="flex items-center gap-3 md:gap-4 mb-8 md:mb-12 px-1">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white shadow-lg shadow-blue-700/25">
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            forum
          </span>
        </div>
        <div>
          <h1 className="text-[28px] md:text-[32px] leading-8 font-extrabold tracking-tight text-slate-900">Talk-Space</h1>
          <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-slate-400">The Human Dialogue</p>
        </div>
      </div>

      <div className="relative mb-8">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
          <SearchIcon color="gray.400" />
        </span>
        <input
          type="text"
          placeholder="search people.."
          className="w-full bg-white/90 border border-[#d9e5f5] rounded-2xl py-3.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 placeholder:text-slate-400 transition-all shadow-sm"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
        />
        {search && (
          <div className="absolute top-full mt-2 w-full bg-white border border-[#d8e4f3] rounded-2xl z-10 max-h-60 overflow-y-auto hide-scrollbar shadow-xl backdrop-blur-sm">
            {loading ? (
              <ChatLoading />
            ) : (
              searchResult?.map((user) => (
                <UserListItem
                  key={user._id}
                  user={user}
                  showEmail={false}
                  handleFunction={() => accessChat(user._id)}
                />
              ))
            )}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar -mx-2 px-2">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">Recent Activity</h2>
          <GroupChatModal>
            <button className="w-8 h-8 rounded-xl bg-white border border-[#d8e4f3] flex items-center justify-center hover:bg-blue-50 hover:border-blue-200 transition-all active:scale-90 shadow-sm">
              <AddIcon color="gray.700" boxSize={3} />
            </button>
          </GroupChatModal>
        </div>

        <MyChats fetchAgain={fetchAgain} />

      </div>

      <div className="mt-6 pt-4 border-t border-[#d8e4f3]">
        <div className="flex items-center mb-4 p-3 rounded-2xl bg-white border border-[#d8e4f3] shadow-sm">
          <img
            src={user.pic}
            alt={user.name}
            className="w-11 h-11 rounded-xl mr-3 object-cover ring-2 ring-blue-100"
          />
          <div className="flex-grow min-w-0">
            <h2 className="text-sm font-bold truncate">{user.name}</h2>
            <ProfileModal user={user}>
              <span className="text-xs text-slate-500 hover:text-blue-700 hover:underline cursor-pointer font-medium">
                View Profile
              </span>
            </ProfileModal>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <div className="relative">
              <button
                onClick={() => setShowNotificationMenu((prev) => !prev)}
                className="p-2 rounded-xl hover:bg-blue-50 transition-colors"
              >
                <BellIcon fontSize="lg" color="gray.700" />
                {notification.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-[18px] text-center">
                    {notification.length}
                  </span>
                )}
              </button>
              {showNotificationMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl z-20 border border-[#d8e4f3]">
                  <div className="py-1">
                    {!notification.length && (
                      <span className="block px-4 py-2 text-sm text-gray-500">No New Messages</span>
                    )}
                    {notification.map((notif) => (
                      <button
                        key={notif._id}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-slate-100 transition-colors"
                        onClick={() => {
                          setSelectedChat(notif.chat);
                          setNotification(notification.filter((n) => n !== notif));
                          setShowNotificationMenu(false);
                        }}
                      >
                        {notif.chat.isGroupChat
                          ? `New Message in ${notif.chat.chatName}`
                          : `New Message from ${getSender(user, notif.chat.users)}`}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="relative">
              <button
                onClick={() => setShowLogoutMenu(!showLogoutMenu)}
                className="p-2 rounded-xl hover:bg-blue-50 transition-colors"
              >
                <ChevronDownIcon fontSize="xl" color="gray.700" />
              </button>
              {showLogoutMenu && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl z-20 border border-[#d8e4f3]">
                  <button
                    onClick={logoutHandler}
                    className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors font-semibold flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-base">logout</span>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <GroupChatModal>
          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-2xl text-[13px] font-bold shadow-xl shadow-blue-700/25 hover:shadow-blue-700/35 hover:-translate-y-0.5 transition-all active:scale-[0.98]">
            New Group Chat
          </button>
        </GroupChatModal>
      </div>
    </aside>
  );
};

export default Sidebar;
