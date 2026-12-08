import React, { useState } from "react";
import CustomerSidebar from "../components/CustomerSidebar";
import "./CustomerMessages.css";

function CustomerMessages() {
  const [activeConversation, setActiveConversation] = useState(1);
  const [messageInput, setMessageInput] = useState("");

  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: "Grace Okafor",
      service: "Cleaning Services",
      image: "https://i.pravatar.cc/150?img=47",
      online: true,
      messages: [
        {
          id: 1,
          text: "Hello! Thank you for reaching out. How can I help you?",
          sender: "provider",
          time: "10:30 AM",
        },
        {
          id: 2,
          text: "Hello Grace, I would like to enquire about your cleaning service.",
          sender: "customer",
          time: "10:32 AM",
        },
        {
          id: 3,
          text: "Of course! I would be happy to help.",
          sender: "provider",
          time: "10:33 AM",
        },
      ],
    },
    {
      id: 2,
      name: "David Eze",
      service: "Plumbing Services",
      image: "https://i.pravatar.cc/150?img=12",
      online: false,
      messages: [
        {
          id: 1,
          text: "Good afternoon. Are you available for a plumbing appointment?",
          sender: "customer",
          time: "Yesterday",
        },
        {
          id: 2,
          text: "Yes, I am available. Please let me know your preferred date.",
          sender: "provider",
          time: "Yesterday",
        },
      ],
    },
    {
      id: 3,
      name: "Amaka Nwosu",
      service: "Hair & Beauty",
      image: "https://i.pravatar.cc/150?img=44",
      online: true,
      messages: [
        {
          id: 1,
          text: "Thank you for your interest in my services!",
          sender: "provider",
          time: "Monday",
        },
      ],
    },
  ]);

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === activeConversation
  );

  const sendMessage = (event) => {
    event.preventDefault();

    const trimmedMessage = messageInput.trim();

    if (!trimmedMessage) return;

    setConversations((currentConversations) =>
      currentConversations.map((conversation) =>
        conversation.id === activeConversation
          ? {
              ...conversation,
              messages: [
                ...conversation.messages,
                {
                  id: Date.now(),
                  text: trimmedMessage,
                  sender: "customer",
                  time: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                },
              ],
            }
          : conversation
      )
    );

    setMessageInput("");
  };

  return (
    <div className="customer-messages-layout">
      <CustomerSidebar />

      <main className="customer-messages-main">
        <header className="customer-messages-header">
          <div>
            <h1>Messages</h1>
            <p>Communicate with your service providers.</p>
          </div>
        </header>

        <section className="customer-chat-container">
          <aside className="customer-chat-list">
            <div className="customer-chat-list-heading">
              <h2>Conversations</h2>
              <span>{conversations.length}</span>
            </div>

            {conversations.map((conversation) => {
              const lastMessage =
                conversation.messages[conversation.messages.length - 1];

              return (
                <button
                  type="button"
                  key={conversation.id}
                  className={`customer-chat-person ${
                    activeConversation === conversation.id ? "selected" : ""
                  }`}
                  onClick={() => setActiveConversation(conversation.id)}
                >
                  <div className="customer-chat-avatar">
                    <img src={conversation.image} alt={conversation.name} />
                    {conversation.online && (
                      <span className="customer-online-indicator"></span>
                    )}
                  </div>

                  <div className="customer-chat-person-info">
                    <h3>{conversation.name}</h3>
                    <p>{conversation.service}</p>
                    <small>{lastMessage.text}</small>
                  </div>
                </button>
              );
            })}
          </aside>

          {selectedConversation && (
            <div className="customer-chat-window">
              <div className="customer-chat-topbar">
                <div className="customer-chat-avatar">
                  <img
                    src={selectedConversation.image}
                    alt={selectedConversation.name}
                  />
                  {selectedConversation.online && (
                    <span className="customer-online-indicator"></span>
                  )}
                </div>

                <div>
                  <h3>{selectedConversation.name}</h3>
                  <p>
                    {selectedConversation.online ? "Online" : "Offline"} ·{" "}
                    {selectedConversation.service}
                  </p>
                </div>
              </div>

              <div className="customer-chat-messages">
                {selectedConversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`customer-message-row ${message.sender}`}
                  >
                    <div className="customer-message-bubble">
                      <p>{message.text}</p>
                      <small>{message.time}</small>
                    </div>
                  </div>
                ))}
              </div>

              <form
                className="customer-chat-input-area"
                onSubmit={sendMessage}
              >
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={messageInput}
                  onChange={(event) => setMessageInput(event.target.value)}
                />

                <button type="submit">Send</button>
              </form>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default CustomerMessages;