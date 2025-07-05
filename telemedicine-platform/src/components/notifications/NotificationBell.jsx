import React, { useState, useEffect } from 'react';
import { FaBell } from 'react-icons/fa';
import NotificationList from './NotificationList';

const NotificationBell = () => {
  const [showList, setShowList] = useState(false);
  const [notifications, setNotifications] = useState([
    { message: 'Welcome to MediAI!', time: new Date().toLocaleTimeString() },
  ]);

  // Simulate receiving a new notification every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const newNotification = {
        message: 'New AI report generated!',
        time: new Date().toLocaleTimeString(),
      };
      setNotifications(prev => [newNotification, ...prev]);
    }, 10000); // every 10 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div className="position-relative">
      <button
        className="btn btn-light position-relative"
        onClick={() => setShowList(!showList)}
      >
        <FaBell className="text-primary fs-5" />
        {notifications.length > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {notifications.length}
          </span>
        )}
      </button>

      {showList && (
        <div
          className="position-absolute end-0 mt-2"
          style={{ width: '300px', zIndex: 999 }}
        >
          <NotificationList notifications={notifications} />
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
