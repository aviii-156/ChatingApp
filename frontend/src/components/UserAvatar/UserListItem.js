const UserListItem = ({ user, handleFunction }) => {
  return (
    <div
      onClick={handleFunction}
      className="cursor-pointer bg-slate-100 hover:bg-blue-600 active:bg-blue-700 text-slate-900 hover:text-white w-full flex items-center gap-3 px-3 py-3 mb-2 rounded-xl border border-slate-200 hover:border-blue-600 transition-all duration-200 ease-in-out overflow-hidden"
    >
      <img
        className="h-12 w-12 rounded-xl flex-shrink-0 object-cover"
        src={user.pic}
        alt={user.name}
      />
      <div className="flex-1 min-w-0">
        <p className="font-semibold truncate w-full">{user.name}</p>
        <p className="text-sm text-inherit opacity-85 truncate w-full">
          <b>Email:</b> {user.email}
        </p>
      </div>
    </div>
  );
};

export default UserListItem;
