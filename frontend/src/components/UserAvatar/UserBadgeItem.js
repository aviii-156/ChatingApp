import { CloseIcon } from "@chakra-ui/icons";

const UserBadgeItem = ({ user, handleFunction, admin }) => {
  const isAdmin = admin?._id === user?._id;

  return (
    <div className="relative group">
      <div
        className={`inline-flex items-center px-3 py-1.5 m-1 rounded-full text-sm font-medium cursor-pointer transition-all duration-150 ease-in-out hover:opacity-80 hover:scale-105 ${
          isAdmin ? "bg-orange-500 text-white" : "bg-purple-500 text-white"
        }`}
      >
        <span className="truncate">
          {user.name}
          {isAdmin && <span className="font-bold"> (Admin)</span>}
        </span>
        <button
          type="button"
          onClick={handleFunction}
          className="ml-2 flex-shrink-0"
        >
          <CloseIcon style={{ fontSize: "10px" }} />
        </button>
      </div>
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-auto p-2 text-xs text-white bg-gray-900 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
        Remove {user.name}
      </div>
    </div>
  );
};

export default UserBadgeItem;
