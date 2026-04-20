import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useToast } from "@chakra-ui/react";
import { BellIcon, ChevronDownIcon } from "@chakra-ui/icons";

import { getSender } from "../../config/ChatLogics";
import { ChatState } from "../../Context/ChatProvider";
import ChatLoading from "../ChatLoading";
import UserListItem from "../UserAvatar/UserListItem";
import ProfileModal from "./ProfileModal";

function SideDrawer() {
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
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
  };

  const handleSearch = async () => {
    if (!search) {
      toast({
        title: "Please Enter something in search",
        status: "warning",
        duration: 5000,
        isClosable: true,
        position: "top-left",
      });
      return;
    }

    try {
      setLoading(true);

      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const { data } = await axios.get(`/api/user?search=${search}`, config);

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
      setLoadingChat(true);
      const config = {
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.post(`/api/chat`, { userId }, config);

      if (!chats.find((c) => c._id === data._id)) setChats([data, ...chats]);
      setSelectedChat(data);
      setLoadingChat(false);
      setShowDrawer(false);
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
    <>
      <div className="flex items-center justify-between w-full p-2 bg-white border-b">
        <div className="relative group">
          <button
            className="flex items-center p-2"
            onClick={() => setShowDrawer(true)}
          >
            <i className="fas fa-search"></i>
            <span className="hidden md:flex px-4">Search User</span>
          </button>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 mb-10 w-auto p-2 text-xs text-white bg-gray-900 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
            Search Users to chat
          </div>
        </div>
        <h1 className="text-2xl font-semibold">Talk-A-Tive</h1>
        <div className="flex items-center">
          <div className="relative">
            <button
              className="p-1"
              onClick={() => setShowNotificationMenu(!showNotificationMenu)}
            >
              {notification.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-[18px] text-center">
                  {notification.length}
                </span>
              )}
              <BellIcon className="h-6 w-6" />
            </button>
            {showNotificationMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                {!notification.length && (
                  <p className="px-4 py-2 text-sm text-gray-700">
                    No New Messages
                  </p>
                )}
                {notification.map((notif) => (
                  <button
                    key={notif._id}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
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
            )}
          </div>
          <div className="relative">
            <button
              className="flex items-center p-1"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <img
                className="h-8 w-8 rounded-full"
                src={user.pic}
                alt={user.name}
              />
              <ChevronDownIcon />
            </button>
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                <ProfileModal user={user}>
                  <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    My Profile
                  </button>
                </ProfileModal>
                <hr className="my-1" />
                <button
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={logoutHandler}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showDrawer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-20">
          <div className="fixed inset-y-0 left-0 w-80 bg-white p-4">
            <h2 className="text-lg font-semibold border-b pb-2">
              Search Users
            </h2>
            <div className="flex pt-2">
              <input
                type="text"
                placeholder="Search by name or email"
                className="p-2 border rounded-l-md w-full"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button
                className="p-2 bg-blue-500 text-white rounded-r-md"
                onClick={handleSearch}
              >
                Go
              </button>
            </div>
            {loading ? (
              <ChatLoading />
            ) : (
              searchResult?.map((user) => (
                <UserListItem
                  key={user._id}
                  user={user}
                  handleFunction={() => accessChat(user._id)}
                />
              ))
            )}
            {loadingChat && (
              <div className="flex justify-center mt-4">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div>
              </div>
            )}
            <button
              className="absolute top-4 right-4"
              onClick={() => setShowDrawer(false)}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default SideDrawer;
