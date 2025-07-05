import React, { useState } from 'react';

const ChatBox = () => {
  const [messages, setMessages] = useState([
    { sender: 'Doctor', text: 'Hello, how can I help you?' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setMessages([...messages, { sender: 'You', text: input }]);
      setInput('');
    }
  };

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-primary text-white">Chat</div>
      <div className="card-body" style={{ maxHeight: '200px', overflowY: 'auto' }}>
        {messages.map((msg, i) => (
          <div key={i}>
            <strong>{msg.sender}:</strong> {msg.text}
          </div>
        ))}
      </div>
      <form className="card-footer d-flex" onSubmit={sendMessage}>
        <input
          type="text"
          className="form-control me-2"
          id="messageInput"
          name="messageInput"
          placeholder="Type a message"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="btn btn-primary">Send</button>
      </form>
    </div>
  );
};

export default ChatBox;
