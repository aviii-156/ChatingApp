import { ViewIcon } from "@chakra-ui/icons";
import { useEffect, useState } from "react";
import { useToast } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { ChatState } from "../../Context/ChatProvider";
import { apiClient, getAuthConfig } from "../../config/apiClient";

const ProfileModal = ({ user, children, hideTrigger = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [saving, setSaving] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const { user: appUser, setUser } = ChatState();
  const toast = useToast();
  const navigate = useNavigate();
  const currentUser = appUser || user;

  useEffect(() => {
    if (!isOpen || !currentUser) return;
    setDisplayName(currentUser.name || "");
    setProfileImage(currentUser.pic || "");
  }, [isOpen, currentUser]);

  const onOpen = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);

  const onLogout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
    onClose();
    navigate("/");
  };

  const handleUploadImage = async (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file",
        description: "Please choose an image file.",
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

      setProfileImage(uploadData.secure_url);
      toast({
        title: "Image uploaded",
        status: "success",
        duration: 2200,
        isClosable: true,
        position: "bottom",
      });
    } catch (error) {
      toast({
        title: "Upload failed",
        description: error.response?.data?.message || error.message,
        status: "error",
        duration: 3500,
        isClosable: true,
        position: "bottom",
      });
    } finally {
      setImageLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!currentUser?.token) return;
    if (!displayName.trim()) {
      toast({
        title: "Name is required",
        description: "Please enter a valid name.",
        status: "warning",
        duration: 3000,
        isClosable: true,
        position: "bottom",
      });
      return;
    }

    try {
      setSaving(true);
      const { data } = await apiClient.put(
        "/api/user/profile",
        {
          name: displayName.trim(),
          pic: profileImage.trim(),
        },
        getAuthConfig(currentUser.token, { "Content-type": "application/json" })
      );

      setUser(data);
      localStorage.setItem("userInfo", JSON.stringify(data));
      toast({
        title: "Profile updated",
        status: "success",
        duration: 2500,
        isClosable: true,
        position: "bottom",
      });
    } catch (error) {
      toast({
        title: "Unable to update profile",
        description: error.response?.data?.message || error.message,
        status: "error",
        duration: 4000,
        isClosable: true,
        position: "bottom",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {!hideTrigger &&
        (children ? (
          <span className="cursor-pointer" onClick={onOpen}>
            {children}
          </span>
        ) : (
          <div className="relative group">
            <button
              className="p-2"
              onClick={onOpen}
              aria-label="View Profile"
            >
              <ViewIcon />
            </button>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 mb-10 w-auto p-2 text-xs text-white bg-gray-900 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
              View Profile
            </div>
          </div>
        ))}

      {isOpen && (
        <div
          className="fixed inset-0 bg-transparent z-20 flex justify-center items-center"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <div className="relative bg-white rounded-3xl p-6 w-full max-w-md shadow-xl border border-slate-200">
            <button
              onClick={onClose}
              aria-label="Close profile modal"
              className="absolute top-3 right-3 w-9 h-9 rounded-full border border-slate-200 text-2xl leading-none text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              &times;
            </button>
            <h2 className="text-2xl font-semibold mb-1 text-slate-900">Profile Settings</h2>
            <p className="text-sm text-slate-500 mb-5">Manage your name and profile picture</p>

            <div className="flex justify-center mb-4">
              <img
                className="h-32 w-32 rounded-full object-cover border-4 border-blue-100"
                src={profileImage || currentUser?.pic}
                alt={displayName || currentUser?.name}
              />
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Full Name</label>
                <input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Email</label>
                <input
                  value={currentUser?.email || ""}
                  readOnly
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Profile Image URL</label>
                <input
                  value={profileImage}
                  onChange={(e) => setProfileImage(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  placeholder="Paste image URL"
                />
              </div>

              <div className="flex items-center gap-2">
                <label className="inline-flex items-center justify-center px-3 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer">
                  {imageLoading ? "Uploading..." : "Upload Image"}
                  <input
                    className="hidden"
                    type="file"
                    accept="image/*"
                    disabled={imageLoading}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      handleUploadImage(file);
                      e.target.value = "";
                    }}
                  />
                </label>

                <button
                  onClick={handleSaveProfile}
                  disabled={saving || imageLoading}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:bg-blue-300"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

                <button
                  onClick={onLogout}
                  className="ml-auto px-4 py-2 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileModal;
