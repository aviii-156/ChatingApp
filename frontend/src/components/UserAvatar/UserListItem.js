const UserListItem = ({ user, handleFunction, showEmail = true }) => {
  return (
    <div
      onClick={handleFunction}
      className="cursor-pointer bg-[#f7faff] hover:bg-blue-600 active:bg-blue-700 text-slate-900 hover:text-white w-full flex items-center gap-3 px-3 py-3 mb-2 rounded-2xl border border-[#d8e4f3] hover:border-blue-600 transition-all duration-200 ease-in-out overflow-hidden shadow-sm"
    >
      <img
        className="h-12 w-12 rounded-xl flex-shrink-0 object-cover ring-1 ring-[#d8e4f3]"
        src={user.pic}
        alt={user.name}
      />
      <div className="flex-1 min-w-0">
        <p className="font-semibold truncate w-full tracking-tight">{user.name}</p>
        {showEmail && (
          <p className="text-sm text-inherit opacity-80 truncate w-full">
            <b>Email:</b> {user.email}
          </p>
        )}
      </div>
    </div>
  );
};

export default UserListItem;
