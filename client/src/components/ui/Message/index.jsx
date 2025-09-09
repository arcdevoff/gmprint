'use client';
import React from 'react';
import styles from './Message.module.scss';

const Message = ({ message, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [message.text, onClose]);

  if (message.text) {
    return (
      <div onClick={onClose} className={styles.root}>
        <div className={message.status ? styles.success : styles.error}>
          <span className={styles.text}>{message.text}</span>
        </div>
      </div>
    );
  }

  return '';
};

export default Message;
