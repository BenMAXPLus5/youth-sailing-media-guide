import React, { useEffect, useState } from 'react';
import Icon from './Icon';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type = 'info', onClose, duration = 3000 }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const bgColor = {
    success: 'bg-green-600',
    error: 'bg-coral-600',
    info: 'bg-sea-600',
  }[type];

  return (
    <div
      role="alert"
      className={`fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl text-white text-sm font-medium shadow-lg flex items-center gap-2 transition-opacity ${bgColor} ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <Icon name={type === 'success' ? 'check' : type === 'error' ? 'alert-triangle' : 'info'} size={16} />
      {message}
    </div>
  );
}
