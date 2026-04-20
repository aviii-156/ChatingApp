import { useEffect, useState } from "react";
import ChatBox from "../components/ChatBox";
import { ChatState } from "../Context/ChatProvider";
import Sidebar from "../components/miscellaneous/Sidebar";

const ChatPage = () => {
  const [fetchAgain, setFetchAgain] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(320);
  const [isResizing, setIsResizing] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const { user, selectedChat } = ChatState();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isResizing || isMobile) return undefined;

    const handleMouseMove = (event) => {
      const minWidth = 250;
      const maxWidth = 560;
      const nextWidth = Math.min(Math.max(event.clientX, minWidth), maxWidth);
      setSidebarWidth(nextWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isMobile, isResizing]);

  const showSidebar = user && (!isMobile || !selectedChat);
  const showChatBox = user && (!isMobile || !!selectedChat);

  return (
    <div className="w-full h-screen flex bg-[#faf9f8] text-slate-900 overflow-hidden" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />
      {showSidebar && <Sidebar fetchAgain={fetchAgain} width={sidebarWidth} isMobile={isMobile} />}
      {!isMobile && showSidebar && showChatBox && (
        <div
          className={`w-[2px] cursor-col-resize transition-colors ${isResizing ? "bg-blue-500" : "bg-slate-200 hover:bg-blue-300"}`}
          onMouseDown={() => setIsResizing(true)}
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize layout divider"
        />
      )}
      {showChatBox && (
        <ChatBox fetchAgain={fetchAgain} setFetchAgain={setFetchAgain} isMobile={isMobile} />
      )}
    </div>
  );
};

export default ChatPage;
