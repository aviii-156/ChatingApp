import { useEffect, useRef } from "react";
import {
  isLastMessage,
  isSameSender,
} from "../config/ChatLogics";
import { ChatState } from "../Context/ChatProvider";

const ScrollableChat = ({ messages }) => {
  const { user } = ChatState();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  return (
    <div className="h-full overflow-y-auto">
      {messages &&
        messages.map((m, i) => (
          <div
            className={`flex items-start mb-8 ${
              m.sender._id === user._id ? "justify-end" : "justify-start"
            }`}
            key={m._id}
          >
            <div
              className={`flex ${
                m.sender._id === user._id ? "flex-row-reverse" : "flex-row"
              } items-start gap-3 max-w-[75%]`}
            >
              {(isSameSender(messages, m, i, user._id) ||
                isLastMessage(messages, i, user._id)) && (
                <div className="relative group">
                  <img
                    className="w-9 h-9 rounded-xl cursor-pointer object-cover mt-1"
                    alt={m.sender.name}
                    src={m.sender.pic}
                  />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-auto px-3 py-1.5 text-xs text-white bg-gray-800 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                    {m.sender.name}
                  </div>
                </div>
              )}
              <div className={`flex flex-col ${m.sender._id === user._id ? "items-end" : "items-start"}`}>
                <div
                  className={`${
                    m.sender._id === user._id
                      ? "bg-blue-600 text-white rounded-2xl rounded-br-sm shadow-lg shadow-blue-600/10"
                      : "bg-slate-100 text-slate-900 rounded-2xl rounded-tl-sm"
                  } 
                  px-6 py-4 text-[14.5px] leading-relaxed font-medium break-words`}
                >
                  {m.content}
                </div>
                <p className={`text-[10px] mt-2 px-1 font-bold uppercase tracking-wider ${
                  m.sender._id === user._id ? "text-slate-400" : "text-slate-400"
                }`}>
                  {new Date(m.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </div>
        ))}
      <div ref={bottomRef} />
    </div>
  );
};

export default ScrollableChat;
