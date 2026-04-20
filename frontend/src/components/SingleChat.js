import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { FaVideo, FaPhone, FaEllipsisV, FaPlus, FaPaperPlane, FaArrowLeft } from "react-icons/fa";
import { BsEmojiSmile } from "react-icons/bs";
import Lottie from "react-lottie";
import io from "socket.io-client";
import Picker from "emoji-picker-react";
import { getSender, getSenderFull } from "../config/ChatLogics";
import { apiClient, getAuthConfig } from "../config/apiClient";
import ScrollableChat from "./ScrollableChat";
import animationData from "../animations/typing.json";
import UpdateGroupChatModal from "./miscellaneous/UpdateGroupChatModal";
import { ChatState } from "../Context/ChatProvider";
import { SOCKET_ENDPOINT } from "../config/appConfig";
import toast from "react-hot-toast";

import "./styles.css";

let socket;

const SingleChat = ({ fetchAgain, setFetchAgain }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [socketConnected, setSocketConnected] = useState(false);
  const [typing, setTyping] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const selectedChatRef = useRef();
  const typingTimeoutRef = useRef();

  const { selectedChat, user, setNotification, setSelectedChat } = ChatState();

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData,
    rendererSettings: { preserveAspectRatio: "xMidYMid slice" },
  };

  const fetchMessages = useCallback(async () => {
    if (!selectedChat || !user?.token) return;

    try {
      setLoading(true);
      const { data } = await apiClient.get(
        `/api/message/${selectedChat._id}`,
        getAuthConfig(user.token)
      );
      setMessages(data);
      socket?.emit("join chat", selectedChat._id);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load messages");
    } finally {
      setLoading(false);
    }
  }, [selectedChat, user]);

  useEffect(() => {
    selectedChatRef.current = selectedChat;
  }, [selectedChat]);

  useEffect(() => {
    if (!user?.token) return undefined;

    socket = io(SOCKET_ENDPOINT);
    socket.emit("setup", { token: user.token });

    const handleConnect = () => setSocketConnected(true);
    const handleDisconnect = () => {
      setSocketConnected(false);
      setIsTyping(false);
    };
    const handleTyping = () => setIsTyping(true);
    const handleStopTyping = () => setIsTyping(false);
    const handleSocketError = (message) => {
      toast.error(`Realtime connection error: ${message}`);
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("typing", handleTyping);
    socket.on("stop typing", handleStopTyping);
    socket.on("socket_error", handleSocketError);

    return () => {
      clearTimeout(typingTimeoutRef.current);
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("typing", handleTyping);
      socket.off("stop typing", handleStopTyping);
      socket.off("socket_error", handleSocketError);
      socket.disconnect();
      setSocketConnected(false);
    };
  }, [user]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  useEffect(() => {
    if (!socket) return undefined;

    const handleMessageReceived = (newMessageReceived) => {
      if (
        !selectedChatRef.current ||
        selectedChatRef.current._id !== newMessageReceived.chat._id
      ) {
        setNotification((prevNotification) => {
          if (prevNotification.some((item) => item._id === newMessageReceived._id)) {
            return prevNotification;
          }

          return [newMessageReceived, ...prevNotification];
        });
        setFetchAgain((prev) => !prev);
        return;
      }

      setMessages((prevMessages) => [...prevMessages, newMessageReceived]);
    };

    socket.on("message recieved", handleMessageReceived);

    return () => {
      socket.off("message recieved", handleMessageReceived);
    };
  }, [setFetchAgain, setNotification]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    const trimmedMessage = newMessage.trim();
    if (!trimmedMessage || !selectedChat) return;

    socket?.emit("stop typing", selectedChat._id);
    clearTimeout(typingTimeoutRef.current);
    setTyping(false);

    try {
      const { data } = await apiClient.post(
        "/api/message",
        { content: trimmedMessage, chatId: selectedChat._id },
        getAuthConfig(user?.token, { "Content-type": "application/json" })
      );
      setNewMessage("");
      setShowEmojiPicker(false);
      socket?.emit("new message", data);
      setMessages((prevMessages) => [...prevMessages, data]);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send the message");
    }
  };

  const typingHandler = (e) => {
    const value = e.target.value;
    setNewMessage(value);

    if (!socketConnected || !selectedChat) return;

    if (!value.trim()) {
      clearTimeout(typingTimeoutRef.current);
      if (typing) {
        socket.emit("stop typing", selectedChat._id);
        setTyping(false);
      }
      return;
    }

    if (!typing) {
      setTyping(true);
      socket.emit("typing", selectedChat._id);
    }

    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop typing", selectedChat._id);
      setTyping(false);
    }, 3000);
  };

  const onEmojiClick = (emojiData) => {
    if (!emojiData?.emoji) return;
    setNewMessage((prevInput) => prevInput + emojiData.emoji);
  };

  const chatAvatarSrc =
    selectedChat &&
    (selectedChat.isGroupChat
      ? selectedChat.chatPic ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(
          selectedChat.chatName || "Group"
        )}&background=1d4ed8&color=fff`
      : getSenderFull(user, selectedChat.users).pic);

  return (
    <div className="flex flex-col h-full w-full bg-white">
      {selectedChat ? (
        <>
          <header className="sticky top-0 w-full z-30 flex justify-between items-center px-4 md:px-10 h-20 md:h-24 bg-[#eaf4ff] border-b border-[#d6e6f8]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedChat(null)}
                className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
                aria-label="Back to chats"
              >
                <FaArrowLeft size={14} />
              </button>
              <img
                src={chatAvatarSrc}
                alt="avatar"
                className="w-10 h-10 md:w-12 md:h-12 rounded-2xl object-cover shadow-sm"
              />
              <div>
                <h2 className="text-[15px] md:text-[17px] font-bold text-slate-900 leading-tight mb-1 truncate max-w-[36vw] md:max-w-none">
                  {!selectedChat.isGroupChat
                    ? getSender(user, selectedChat.users)
                    : selectedChat.chatName}
                </h2>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                    Active Dialogue
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 md:gap-3">
              <button className="hidden sm:flex w-11 h-11 items-center justify-center text-slate-500 hover:bg-slate-100 rounded-2xl transition-all">
                <FaVideo size={14} />
              </button>
              <button className="hidden sm:flex w-11 h-11 items-center justify-center text-slate-500 hover:bg-slate-100 rounded-2xl transition-all">
                <FaPhone size={14} />
              </button>
              <div className="hidden sm:block w-px h-6 bg-slate-200 mx-1" />
              {selectedChat?.isGroupChat ? (
                <div className="w-11 h-11 flex items-center justify-center text-slate-500 hover:bg-slate-100 rounded-2xl transition-all">
                  <UpdateGroupChatModal
                    fetchMessages={fetchMessages}
                    fetchAgain={fetchAgain}
                    setFetchAgain={setFetchAgain}
                  />
                </div>
              ) : (
                <button className="w-11 h-11 flex items-center justify-center text-slate-500 hover:bg-slate-100 rounded-2xl transition-all">
                  <FaEllipsisV size={14} />
                </button>
              )}
            </div>
          </header>

          <section className="flex-1 overflow-y-auto px-4 md:px-12 py-6 md:py-10 space-y-10 bg-[radial-gradient(circle_at_50%_-20%,_#faf9f8_0%,_#ffffff_100%)]">
            {loading ? (
              <div className="flex justify-center items-center h-full">
                <Lottie options={defaultOptions} width={100} height={100} />
              </div>
            ) : (
              <div className="flex flex-col space-y-6">
                <div className="flex items-center justify-center py-2">
                  <div className="h-[1px] flex-1 bg-slate-200/60" />
                  <span className="px-6 text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400">
                    Today, {new Date().toLocaleDateString(undefined, { day: "2-digit", month: "short" })}
                  </span>
                  <div className="h-[1px] flex-1 bg-slate-200/60" />
                </div>
                <ScrollableChat messages={messages} />
                {isTyping ? (
                  <div className="flex items-center gap-2 pl-2">
                    <Lottie
                      options={defaultOptions}
                      width={42}
                      style={{ marginBottom: 0, marginLeft: 0 }}
                    />
                    <span className="text-sm text-slate-500 italic">
                      {!selectedChat.isGroupChat
                        ? `${getSender(user, selectedChat.users)} is typing...`
                        : "Someone is typing..."}
                    </span>
                  </div>
                ) : (
                  <></>
                )}
              </div>
            )}
          </section>

          <footer className="p-3 md:p-8 bg-white">
            <div className="max-w-4xl mx-auto relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/5 to-blue-400/5 rounded-[2.5rem] blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
              <form
                onSubmit={handleSendMessage}
                className="relative flex items-center gap-2 bg-slate-100/70 p-2.5 rounded-[2rem] border border-slate-200 transition-all group-focus-within:border-blue-600/20 group-focus-within:bg-white group-focus-within:shadow-2xl group-focus-within:shadow-blue-600/5"
              >
                <button className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-600/5 rounded-full transition-all active:scale-90" type="button">
                  <FaPlus />
                </button>
                <input
                  className="flex-1 bg-transparent border-none focus:ring-0 text-[14.5px] font-medium placeholder:text-slate-400 px-2 focus:outline-none"
                  placeholder="Write your response..."
                  type="text"
                  value={newMessage}
                  onChange={typingHandler}
                />
                <div className="relative flex items-center gap-1.5 pr-1.5">
                  <button
                    className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-600/5 rounded-full transition-all"
                    type="button"
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  >
                    <BsEmojiSmile />
                  </button>
                  {showEmojiPicker && (
                    <div className="absolute bottom-14 right-0 z-50 scale-[0.92] sm:scale-100 origin-bottom-right">
                      <button
                        type="button"
                        aria-label="Close emoji picker"
                        onClick={() => setShowEmojiPicker(false)}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800 z-10"
                      >
                        &times;
                      </button>
                      <Picker onEmojiClick={onEmojiClick} />
                    </div>
                  )}
                  <button className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 text-white flex items-center justify-center rounded-full shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 hover:scale-105 active:scale-95 transition-all" type="submit">
                    <FaPaperPlane size={15} />
                  </button>
                </div>
              </form>
              <div className="mt-4 flex justify-center">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  Type <span className="text-blue-600/70">/</span> for shortcuts
                </p>
              </div>
            </div>
          </footer>
        </>
      ) : (
        <div className="flex items-center justify-center h-full">
          <p className="text-2xl pb-3 font-sans text-gray-500">
            Click on a user to start chatting
          </p>
        </div>
      )}
    </div>
  );
};

export default SingleChat;
