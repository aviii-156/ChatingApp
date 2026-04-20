import { ViewIcon } from "@chakra-ui/icons";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useToast } from "@chakra-ui/react";
import { ChatState } from "../../Context/ChatProvider";
import { apiClient, getAuthConfig } from "../../config/apiClient";
import UserBadgeItem from "../UserAvatar/UserBadgeItem";
import UserListItem from "../UserAvatar/UserListItem";

const UpdateGroupChatModal = ({ fetchMessages, fetchAgain, setFetchAgain }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [groupChatName, setGroupChatName] = useState("");
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [renameLoading, setRenameLoading] = useState(false);
  const [groupImage, setGroupImage] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const toast = useToast();

  const { selectedChat, setSelectedChat, user } = ChatState();
  const isAdmin = useMemo(
    () => selectedChat?.groupAdmin?._id === user?._id,
    [selectedChat, user]
  );

  const handleOpen = () => {
    setGroupImage(selectedChat?.chatPic || "");
    setGroupChatName("");
    setIsOpen(true);
  };
  const handleClose = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onEscape = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [isOpen]);

  const uploadImageToCloud = async (file) => {
    if (!file || !isAdmin) return;

    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file",
        description: "Please choose an image file",
        status: "warning",
        duration: 3000,
        isClosable: true,
        position: "bottom",
      });
      return;
    }

    try {
      setImageLoading(true);
      const { data: signatureData } = await apiClient.get("/api/user/cloudinary-signature");

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", signatureData.apiKey);
      formData.append("timestamp", signatureData.timestamp);
      formData.append("signature", signatureData.signature);
      formData.append("folder", signatureData.folder);

      const uploadResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${signatureData.cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData = await uploadResponse.json();
      if (!uploadResponse.ok || !uploadData.secure_url) {
        throw new Error(uploadData?.error?.message || "Image upload failed");
      }

      setGroupImage(uploadData.secure_url);
      toast({
        title: "Image uploaded",
        status: "success",
        duration: 2500,
        isClosable: true,
        position: "bottom",
      });
    } catch (error) {
      toast({
        title: "Upload failed",
        description: error.response?.data?.message || error.message,
        status: "error",
        duration: 4000,
        isClosable: true,
        position: "bottom",
      });
    } finally {
      setImageLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setSearch(query);
    if (!query.trim() || !isAdmin) {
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

  const handleRename = async () => {
    if (!groupChatName.trim() || !isAdmin) return;

    try {
      setRenameLoading(true);
      const { data } = await apiClient.put(
        "/api/chat/rename",
        { chatId: selectedChat._id, chatName: groupChatName.trim() },
        getAuthConfig(user?.token, { "Content-type": "application/json" })
      );
      setSelectedChat(data);
      setFetchAgain((prev) => !prev);
      setGroupChatName("");
      toast({
        title: "Group name updated",
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "bottom",
      });
    } catch (error) {
      toast({
        title: "Error Occurred!",
        description: error.response?.data?.message || error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom",
      });
    } finally {
      setRenameLoading(false);
    }
  };

  const handleUpdateGroupImage = async () => {
    if (!isAdmin || imageLoading) return;

    try {
      setRenameLoading(true);
      const { data } = await apiClient.put(
        "/api/chat/rename",
        { chatId: selectedChat._id, chatPic: groupImage.trim() },
        getAuthConfig(user?.token, { "Content-type": "application/json" })
      );
      setSelectedChat(data);
      setFetchAgain((prev) => !prev);
      toast({
        title: "Group image updated",
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "bottom",
      });
    } catch (error) {
      toast({
        title: "Error Occurred!",
        description: error.response?.data?.message || error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom",
      });
    } finally {
      setRenameLoading(false);
    }
  };

  const handleAddUser = async (userToAdd) => {
    if (!isAdmin) return;

    if (selectedChat.users.find((chatUser) => chatUser._id === userToAdd._id)) {
      toast({
        title: "User already in group",
        status: "warning",
        duration: 5000,
        isClosable: true,
        position: "bottom",
      });
      return;
    }

    try {
      setLoading(true);
      const { data } = await apiClient.put(
        "/api/chat/groupadd",
        { chatId: selectedChat._id, userId: userToAdd._id },
        getAuthConfig(user?.token, { "Content-type": "application/json" })
      );
      setSelectedChat(data);
      setFetchAgain((prev) => !prev);
      toast({
        title: "Member added",
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "bottom",
      });
    } catch (error) {
      toast({
        title: "Error Occurred!",
        description: error.response?.data?.message || error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (userToRemove) => {
    const isSelf = userToRemove._id === user._id;
    if (!isAdmin && !isSelf) return;

    const confirmed = window.confirm(
      isSelf
        ? "Leave this group chat?"
        : `Remove ${userToRemove.name} from this group?`
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      const { data } = await apiClient.put(
        "/api/chat/groupremove",
        { chatId: selectedChat._id, userId: userToRemove._id },
        getAuthConfig(user?.token, { "Content-type": "application/json" })
      );

      if (isSelf) {
        setSelectedChat(null);
      } else {
        setSelectedChat(data);
      }

      setFetchAgain((prev) => !prev);
      fetchMessages();
      toast({
        title: isSelf ? "You left the group" : "Member removed",
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "bottom",
      });
    } catch (error) {
      toast({
        title: "Error Occurred!",
        description: error.response?.data?.message || error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom",
      });
    } finally {
      setLoading(false);
    }
  };

  const modalContent = isOpen ? (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 flex justify-center items-center p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <div className="relative bg-white rounded-lg p-6 w-[640px] max-w-[95vw] max-h-[85vh] overflow-y-auto text-black shadow-xl">
            <button
              onClick={handleClose}
              aria-label="Close group chat settings"
              className="absolute top-3 right-3 w-9 h-9 rounded-full border border-gray-300 bg-white text-2xl leading-none text-gray-700 hover:bg-gray-100 hover:text-black transition z-10"
            >
              &times;
            </button>
            <div className="flex justify-between items-center border-b pb-3 pr-10">
              <h2 className="text-2xl font-semibold">{selectedChat?.chatName}</h2>
            </div>
            <div className="py-4">
              {!isAdmin && (
                <div className="w-full p-3 rounded-lg bg-orange-50 border border-orange-100 mb-3">
                  <p className="font-semibold text-gray-700">
                    Only group admins can rename the chat or add/remove other members.
                  </p>
                </div>
              )}
              <div className="w-full max-h-24 overflow-y-auto flex flex-wrap pb-3">
                {selectedChat?.users.map((chatUser) => (
                  <UserBadgeItem
                    key={chatUser._id}
                    user={chatUser}
                    admin={selectedChat.groupAdmin}
                    handleFunction={() => handleRemove(chatUser)}
                  />
                ))}
              </div>
              <div className="flex w-full mb-3">
                <input
                  placeholder={isAdmin ? "Rename group" : "Only admins can rename"}
                  value={groupChatName}
                  onChange={(e) => setGroupChatName(e.target.value)}
                  className="w-full p-2 border rounded-l-md bg-gray-100 text-black placeholder-gray-500"
                  disabled={!isAdmin}
                />
                <button
                  className="bg-orange-500 text-white px-4 py-2 rounded-r-md disabled:bg-orange-200"
                  onClick={handleRename}
                  disabled={!isAdmin || !groupChatName.trim() || renameLoading}
                >
                  {renameLoading ? "Updating..." : "Update"}
                </button>
              </div>
              <div className="w-full mb-3 p-3 rounded-lg border border-gray-200 bg-gray-50">
                <p className="text-sm font-semibold text-gray-700 mb-2">Group Profile Image</p>
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={
                      groupImage ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        selectedChat?.chatName || "Group"
                      )}&background=1d4ed8&color=fff`
                    }
                    alt={selectedChat?.chatName || "Group"}
                    className="w-12 h-12 rounded-full object-cover border border-blue-300"
                  />
                  <input
                    placeholder={isAdmin ? "Paste image URL" : "Only admins can change image"}
                    value={groupImage}
                    onChange={(e) => setGroupImage(e.target.value)}
                    className="w-full p-2 border rounded-md bg-white text-black placeholder-gray-500"
                    disabled={!isAdmin || imageLoading}
                  />
                </div>
                {isAdmin && (
                  <div className="flex items-center gap-2">
                    <label className="bg-blue-600 text-white px-3 py-2 rounded-md cursor-pointer hover:bg-blue-700">
                      {imageLoading ? "Uploading..." : "Upload Image"}
                      <input
                        className="hidden"
                        type="file"
                        accept="image/*"
                        disabled={imageLoading}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          uploadImageToCloud(file);
                          e.target.value = "";
                        }}
                      />
                    </label>
                    <button
                      className="bg-green-600 text-white px-3 py-2 rounded-md disabled:bg-green-300"
                      onClick={handleUpdateGroupImage}
                      disabled={renameLoading || imageLoading}
                    >
                      Save Image
                    </button>
                  </div>
                )}
              </div>
              <div className="w-full mb-3">
                <input
                  placeholder={isAdmin ? "Add user to group" : "Only admins can add members"}
                  value={search}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full p-2 border rounded-md bg-gray-100 text-black placeholder-gray-500"
                  disabled={!isAdmin}
                />
              </div>
              <div className="w-full max-h-48 overflow-y-auto">
                {loading && <div className="flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div></div>}
                {!loading && isAdmin && search.trim() && !searchResult.length && (
                  <p className="text-sm text-gray-500">No users found for that search.</p>
                )}
                {!loading &&
                  isAdmin &&
                  searchResult?.map((searchUser) => (
                    <UserListItem
                      key={searchUser._id}
                      user={searchUser}
                      handleFunction={() => handleAddUser(searchUser)}
                    />
                  ))}
              </div>
            </div>
            <div className="flex justify-end border-t pt-3">
              <button
                className="bg-red-500 text-white px-4 py-2 rounded-md"
                onClick={() => handleRemove(user)}
              >
                Leave Group
              </button>
            </div>
          </div>
        </div>
      ) : null;

  return (
    <>
      <button
        onClick={handleOpen}
        aria-label="Manage group chat"
        className="text-blue-600 hover:text-blue-700"
      >
        <ViewIcon />
      </button>

      {modalContent ? createPortal(modalContent, document.body) : null}
    </>
  );
};

export default UpdateGroupChatModal;
