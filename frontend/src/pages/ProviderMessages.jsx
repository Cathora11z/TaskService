import React, { useState } from "react";
import ProviderSidebar from "../components/ProviderSidebar";
import "./ProviderMessages.css";

function ProviderMessages() {
  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: "Customer One",
      initial: "C",
      service: "Cleaning Service",
      messages: [
        {
          id: 1,
          text: "Hello, I would like to enquire about your cleaning services.",
          sender: "customer",
          time: "10:30 AM"
        },
        {
          id: 2,
          text: "Hello! Thank you for contacting me. How can I help you?",
          sender: "provider",
          time: "10:35 AM"
        }
      ]
    },
    {
      id: 2,
      name: "Customer Two",
      initial: "C",
      service: "Home Service",
      messages: [
        {
          id: 1,
          text: "Are you available this weekend?",
          sender: "customer",
          time: "Yesterday"
        }
      ]
    }
  ]);

  const [activeConversation, setActiveConversation] = useState(1);
  const [newMessage, setNewMessage] = useState("");

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === activeConversation
  );

  function handleSendMessage(e) {
    e.preventDefault();

    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      text: newMessage.trim(),
      sender: "provider",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === activeConversation
          ? {
              ...conversation,
              messages: [...conversation.messages, message]
            }
          : conversation
      )
    );

    setNewMessage("");
  }

  return (
    <div className="provider-messages-layout">
      <ProviderSidebar />

      <main className="provider-messages-main">

        <div className="provider-messages-header">
          <div>
            <span className="provider-messages-label">
              COMMUNICATION
            </span>
            <h1>Messages</h1>
            <p>Stay connected with customers who contact you.</p>
          </div>
        </div>

        <section className="provider-messages-container">

          {/* Conversations List */}
          <div className="provider-conversations">

            <div className="provider-conversations-heading">
              <h2>Conversations</h2>
              <span>{conversations.length}</span>
            </div>

            <div className="provider-conversations-list">

              {conversations.map((conversation) => {
                const lastMessage =
                  conversation.messages[
                    conversation.messages.length - 1
                  ];

                return (
                  <button
                    key={conversation.id}
                    className={`provider-conversation-item ${
                      activeConversation === conversation.id
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      setActiveConversation(conversation.id)
                    }
                  >
                    <div className="provider-customer-avatar">
                      {conversation.initial}
                    </div>

                    <div className="provider-conversation-details">
                      <div className="provider-conversation-top">
                        <h3>{conversation.name}</h3>
                        <span>{lastMessage?.time}</span>
                      </div>

                      <p>{conversation.service}</p>

                      <div className="provider-message-preview">
                        {lastMessage?.text}
                      </div>
                    </div>
                  </button>
                );
              })}

            </div>
          </div>

          {/* Chat Area */}
          <div className="provider-chat-area">

            {selectedConversation ? (
              <>
                <div className="provider-chat-header">
                  <div className="provider-customer-avatar">
                    {selectedConversation.initial}
                  </div>

                  <div>
                    <h2>{selectedConversation.name}</h2>
                    <p>{selectedConversation.service}</p>
                  </div>
                </div>

                <div className="provider-chat-messages">

                  {selectedConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`provider-chat-message ${
                        message.sender === "provider"
                          ? "sent"
                          : "received"
                      }`}
                    >
                      <div className="provider-chat-bubble">
                        <p>{message.text}</p>
                        <span>{message.time}</span>
                      </div>
                    </div>
                  ))}

                </div>

                <form
                  className="provider-chat-input-area"
                  onSubmit={handleSendMessage}
                >
                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />

                  <button type="submit" disabled={!newMessage.trim()}>
                    Send <span>➤</span>
                  </button>
                </form>
              </>
            ) : (
              <div className="provider-no-conversation">
                <span>✉</span>
                <h2>Select a conversation</h2>
                <p>Choose a customer from your messages to view the conversation.</p>
              </div>
            )}

          </div>

        </section>

        <footer className="provider-messages-footer">
          © 2026 TaskService. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

export default ProviderMessages;