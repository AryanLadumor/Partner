import React, { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { createSocketConnection } from "../../utils/socket";
import apiCall from "../../utils/axiosInstance";

const Chat = () => {
  const { targetUserId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [targetUser, setTargetUser] = useState(null);

  const user = useSelector((store) => store.user.userInfo);
  const { _id, firstName, lastName, photoURL } = user || {};
  const userId = _id;

  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  // Maintain a reference to targetUser so socket event listeners can access its freshest state
  const targetUserRef = useRef(null);
  useEffect(() => {
    targetUserRef.current = targetUser;
  }, [targetUser]);

  // Fetch chat history message entries on initial load
  useEffect(() => {
    const fetchChatMessages = async () => {
      try {
        const chat = await apiCall.get(`chat/${targetUserId}`);

        // Safely extract and save your connection partner's full populated profile card
        if (chat.data.participants) {
          const partner = chat.data.participants.find((p) => p._id !== userId);
          console.log(chat.data.participants);
          setTargetUser(partner);
        }

        const chatMessages = chat.data.messages.map((msg) => {
          const { senderId, text, createdAt } = msg;
          const date = new Date(createdAt);
          const hours = String(date.getHours()).padStart(2, "0");
          const minutes = String(date.getMinutes()).padStart(2, "0");

          // Standardize database structure handles gracefully whether populated or raw string
          const senderObj = typeof senderId === "object" ? senderId : {};
          const currentSenderId =
            typeof senderId === "object" ? senderId?._id : senderId;

          return {
            senderId: currentSenderId,
            firstName: senderObj.firstName,
            lastName: senderObj.lastName,
            photoURL: senderObj.photoURL,
            newMessage: text,
            createdAt: `${hours}:${minutes}`,
          };
        });

        setMessages(chatMessages);
      } catch (error) {
        console.error("Error retrieving conversation records:", error);
      }
    };

    if (userId) fetchChatMessages();
  }, [targetUserId, userId]);

  // Handle active socket connectivity actions
  useEffect(() => {
    if (!userId) return;

    const socket = createSocketConnection();
    socketRef.current = socket;

    socketRef.current.emit("joinChat", {
      fn: firstName,
      userId,
      targetUserId,
    });

    const handleMessageReceived = ({
      senderId,
      firstName,
      lastName,
      photoURL,
      newMessage,
      createdAt,
    }) => {
      const date = new Date(createdAt);
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const formattedTime = `${hours}:${minutes}`;

      console.log(firstName, lastName, newMessage);
      setMessages((prev) => [
        ...prev,
        {
          senderId,
          firstName,
          lastName,
          photoURL,
          newMessage,
          createdAt: formattedTime,
        },
      ]);
    };
    socket.on("messageRecived", handleMessageReceived);

    return () => {
      socket.off("messageRecived", handleMessageReceived);
      socket.disconnect();
    };
  }, [userId, targetUserId, firstName, lastName, photoURL]);

  // Smooth scroll pinning mechanism anchor links
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    // ✅ Optimistically add to local state
    setMessages((prev) => [
      ...prev,
      {
        senderId: userId,
        firstName,
        lastName,
        photoURL,
        newMessage: newMessage.trim(),
        createdAt: `${hours}:${minutes}`,
      },
    ]);

    socketRef.current?.emit("sendMessage", {
      firstName,
      lastName,
      userId,
      photoURL,
      targetUserId,
      newMessage: newMessage.trim(),
      createdAt: now,
    });
    setNewMessage("");
  };

  return (
    <div className="partner-chat w-full max-w-4xl mx-auto flex flex-col gap-3">
      {/* Dynamic Conversation Header Bar context panel */}
      <div className="partner-panel flex items-center gap-3 p-3 sm:p-4 shrink-0">
        <Link
          to="/connections"
          className="btn partner-quiet-button btn-circle w-11 h-11 shrink-0"
          aria-label="Back to connections"
        >
          ‹
        </Link>
        <div className="avatar">
          <div className="w-10 h-10 rounded-full bg-base-300 overflow-hidden">
            <img
              src={
                targetUser?.photoURL || "https://example.com/default-avatar.png"
              }
              alt={`Chat partner avatar of ${targetUser?.firstName || "User"}`}
              className="object-cover w-full h-full"
              width="40"
              height="40"
            />
          </div>
        </div>
        <div>
          <h3 className="font-extrabold text-lg tracking-tight text-base-content">
            {targetUser
              ? `${targetUser.firstName} ${targetUser.lastName || ""}`
              : "Loading Contact..."}
          </h3>
          <span className="text-sm text-base-content/70 block">
            Active Connection Channel
          </span>
        </div>
      </div>

      {/* Primary Message Bubble Stream Window */}
      <div className="partner-panel flex-1 min-h-0 overflow-y-auto p-3 sm:p-6 space-y-4">
        {messages.map((msg, i) => {
          const isMe = String(msg.senderId) === String(userId);

          // Double safeguard data attributes configuration mapping
          const currentFirstName = isMe
            ? firstName
            : targetUser?.firstName || msg.firstName;
          const currentLastName = isMe
            ? lastName
            : targetUser?.lastName || msg.lastName;
          const currentPhotoURL = isMe
            ? photoURL
            : targetUser?.photoURL || msg.photoURL;

          return (
            <div
              key={i}
              className={`chat ${isMe ? "chat-end" : "chat-start"} animate-fadeIn`}
            >
              <div className="chat-image avatar">
                <div className="w-8 h-8 rounded-full bg-base-300 shadow-sm overflow-hidden">
                  <img
                    alt={`${currentFirstName}'s avatar`}
                    src={
                      currentPhotoURL ||
                      "https://example.com/default-avatar.png"
                    }
                    className="object-cover w-full h-full"
                    width="32"
                    height="32"
                  />
                </div>
              </div>

              <div className="chat-header text-sm text-base-content/75 font-semibold mb-1 px-1 flex flex-wrap items-baseline gap-1.5">
                <span>
                  {currentFirstName} {currentLastName || ""}
                </span>
                <time className="text-xs font-normal">
                  {msg.createdAt}
                </time>
              </div>

              <div
                className="chat-bubble text-base max-w-[min(28rem,100%)] leading-relaxed rounded-2xl"
              >
                {msg.newMessage}
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef}></div>
      </div>

      {/* Input Form Action Bar */}
      <div className="partner-panel p-2 sm:p-3 shrink-0">
        <div className="flex items-center gap-2">
          <input
            id="chat-message-input"
            name="message"
            type="text"
            placeholder="Write a message…"
            className="input partner-field w-full min-w-0 h-12 bg-base-100 px-4"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            aria-label="Write a message"
            autoComplete="off"
          />

          <button
            className="btn btn-primary h-12 px-5 font-bold shrink-0"
            onClick={sendMessage}
            aria-label="Send message"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
