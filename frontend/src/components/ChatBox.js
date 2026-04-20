import SingleChat from "./SingleChat";

const ChatBox = ({ fetchAgain, setFetchAgain, isMobile = false }) => {
  return (
    <div className={`flex-1 flex flex-col bg-white min-w-0 ${isMobile ? "w-full" : ""}`}>
      <SingleChat fetchAgain={fetchAgain} setFetchAgain={setFetchAgain} />
    </div>
  );
};

export default ChatBox;
