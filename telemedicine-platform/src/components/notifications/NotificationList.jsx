import React from 'react';

const NotificationList = ({ notifications }) => {
  return (
    <div className="card shadow border-0">
      <div className="card-header bg-primary text-white py-2">
        <strong>Notifications</strong>
      </div>
      <ul className="list-group list-group-flush">
        {notifications.map((n, i) => (
          <li className="list-group-item" key={i}>
            <div>{n.message}</div>
            <small className="text-muted">{n.time}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationList;
