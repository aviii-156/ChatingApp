import { useState } from "react";
import { useToast } from "@chakra-ui/react";
import { ChatState } from "../../Context/ChatProvider";
import { apiClient, getAuthConfig } from "../../config/apiClient";
import UserBadgeItem from "../UserAvatar/UserBadgeItem";
import UserListItem from "../UserAvatar/UserListItem";

const GroupChatModal = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [groupChatName, setGroupChatName] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [creatingGroup, setCreatingGroup] = useState(false);
  const toast = useToast();

  const { user, setChats } = ChatState();

  const resetModal = () => {
    setGroupChatName("");
    setSelectedUsers([]);
    setSearch("");
    setSearchResult([]);
  };

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => {
    resetModal();
    setIsOpen(false);
  };

  const handleGroup = (userToAdd) => {
    if (selectedUsers.find((selectedUser) => selectedUser._id === userToAdd._id)) {
      toast({
        title: "User already added",
        status: "warning",
        duration: 5000,
        isClosable: true,
        position: "top",
      });
      return;
    }

    setSelectedUsers((prevUsers) => [...prevUsers, userToAdd]);
  };

  const handleDelete = (userToDelete) => {
    setSelectedUsers((prevUsers) =>
      prevUsers.filter((selectedUser) => selectedUser._id !== userToDelete._id)
    );
  };

  const handleSearch = async (query) => {
    setSearch(query);
    if (!query.trim()) {
      setSearchResult([]);
      return;
    }

    try {
      setLoading(true);
      const { data } = await apiClient.get(
        `/api/user?search=${encodeURIComponent(query.trim())}`,
        getAuthConfig(user?.token)
      );
      setSearchResult(data);
    } catch (error) {
      toast({
        title: "Error Occurred!",
        description: error.response?.data?.message || "Failed to load search results",
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom-left",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!groupChatName.trim() || selectedUsers.length < 2) {
      toast({
        title: "Add a name and at least two users",
        status: "warning",
        duration: 5000,
        isClosable: true,
        position: "top",
      });
      return;
    }

    try {
      setCreatingGroup(true);
      const { data } = await apiClient.post(
        "/api/chat/group",
        {
          name: groupChatName,
          users: JSON.stringify(selectedUsers.map((u) => u._id)),
        },
        getAuthConfig(user.token)
      );
      setChats((prevChats) => [data, ...prevChats]);
      handleClose();
      toast({
        title: "New Group Chat Created!",
        status: "success",
        duration: 5000,
        isClosable: true,
        position: "bottom",
      });
    } catch (error) {
      toast({
        title: "Failed to Create the Chat!",
        description: error.response.data,
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom",
      });
    } finally {
      setCreatingGroup(false);
    }
  };

  return (
    <>
      <span onClick={handleOpen}>{children}</span>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-20 flex justify-center items-center">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center border-b pb-3">
              <h2 className="text-2xl font-semibold">Create Group Chat</h2>
              <button onClick={handleClose}>&times;</button>
            </div>
            <div className="py-4">
              <input
                type="text"
                placeholder="Chat Name"
                className="w-full p-2 border rounded-md mb-3"
                value={groupChatName}
                onChange={(e) => setGroupChatName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Add Users eg: John, Piyush, Jane"
                className="w-full p-2 border rounded-md mb-3"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
              />
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedUsers.map((u) => (
                  <UserBadgeItem
                    key={u._id}
                    user={u}
                    handleFunction={() => handleDelete(u)}
                  />
                ))}
              </div>
              {loading ? (
                <div className="flex justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div>
                </div>
              ) : (
                searchResult
                  ?.slice(0, 4)
                  .map((user) => (
                    <UserListItem
                      key={user._id}
                      user={user}
                      handleFunction={() => handleGroup(user)}
                    />
                  ))
              )}
            </div>
            <div className="flex justify-end border-t pt-3">
              <button
                onClick={handleSubmit}
                className="bg-blue-500 text-white px-4 py-2 rounded-md disabled:bg-blue-200"
                disabled={creatingGroup || selectedUsers.length < 2 || !groupChatName.trim()}
              >
                {creatingGroup ? "Creating..." : "Create Chat"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GroupChatModal;
