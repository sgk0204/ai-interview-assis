import React, { useEffect } from 'react';
import { notification } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { removeNotification } from '../../redux/slices/uiSlice';

const NotificationSystem = () => {
  const dispatch = useDispatch();
  const { notifications } = useSelector(state => state.ui);

  useEffect(() => {
    notifications.forEach(notif => {
      notification[notif.type || 'info']({
        message: notif.title,
        description: notif.message,
        duration: notif.duration || 4.5,
        onClose: () => dispatch(removeNotification(notif.id)),
        key: notif.id
      });
    });
  }, [notifications, dispatch]);

  return null; // This component doesn't render anything
};

export default NotificationSystem;
