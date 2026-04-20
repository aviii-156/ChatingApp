import { useToast } from "@chakra-ui/toast";
import { useEffect, useState } from "react";
import { getSender, getSenderFull } from "../config/ChatLogics";
import ChatLoading from "./ChatLoading";
import { ChatState } from "../Context/ChatProvider";
import { apiClient, getAuthConfig } from "../config/apiClient";

const MyChats = ({ fetchAgain }) => {
  const [loggedUser, setLoggedUser] = useState();

  const { selectedChat, setSelectedChat, user, chats, setChats } = ChatState();
  const activeUser = user || loggedUser;

  const toast = useToast();

  const fetchChats = async () => {
    if (!activeUser?.token) return;

    try {
      const { data } = await apiClient.get(
        "/api/chat",
        getAuthConfig(activeUser.token)
      );
      setChats(data);
    } catch (error) {
      toast({
        title: "Error Occured!",
        description: "Failed to Load the chats",
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom-left",
      });
    }
  };

  useEffect(() => {
    setLoggedUser(JSON.parse(localStorage.getItem("userInfo")));
  }, []);

  useEffect(() => {
    fetchChats();
    // eslint-disable-next-line
  }, [fetchAgain, activeUser]);

  return (
    <div className="flex flex-col w-full h-full">
      {chats ? (
        <div className="space-y-3 pr-1">
          {chats.map((chat) => (
            <div
              onClick={() => setSelectedChat(chat)}
              className={`cursor-pointer px-4 py-3 rounded-2xl transition-all duration-300 ${
                selectedChat === chat
                  ? "bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg shadow-blue-700/20 border border-blue-700 text-white"
                  : "bg-white/75 border border-[#d8e4f3] hover:bg-white hover:border-blue-200 text-slate-900 shadow-sm"
              }`}
              key={chat._id}
            >
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden bg-slate-200 ring-1 ring-[#d8e4f3]">
                    <img
                      src={
                        chat.isGroupChat
                          ? chat.chatPic ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              chat.chatName || "Group"
                            )}&background=e2e8f0&color=0f172a`
                          : getSenderFull(loggedUser || user, chat.users)?.pic
                      }
                      alt={chat.chatName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {selectedChat === chat && (
                    <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 border-2 border-white bg-amber-500 rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <p className={`text-[15px] truncate ${selectedChat === chat ? "font-bold text-white" : "font-semibold text-slate-800"}`}>
                      {!chat.isGroupChat
                        ? getSender(loggedUser, chat.users)
                        : chat.chatName}
                    </p>
                    {chat.latestMessage && (
                      <p className={`text-[10px] font-medium ${selectedChat === chat ? "text-blue-100" : "text-slate-500"}`}>
                        {new Date(chat.latestMessage.createdAt).toLocaleTimeString(
                          [],
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )}
                      </p>
                    )}
                  </div>
                  {chat.latestMessage && (
                    <p className={`text-[13px] truncate ${selectedChat === chat ? "text-blue-100 font-semibold" : "text-slate-500"}`}>
                      {chat.latestMessage.content.length > 36
                        ? `${chat.latestMessage.content.substring(0, 37)}...`
                        : chat.latestMessage.content}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <ChatLoading />
      )}
    </div>
  );
};

export default MyChats;
