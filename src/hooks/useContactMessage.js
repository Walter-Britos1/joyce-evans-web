import { useState } from 'react';
import axiosPublic from '@/api/axiosPublic';

export const useContactMessage = () => {
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (payload) => {
    setSending(true);
    setError(null);
    setSuccess(false);

    try {
      await axiosPublic.post('/contact/message', payload);
      setSuccess(true);
    } catch (err) {
      const message = err.response?.data?.message || 'Error sending message';

      setError(message);
      throw err; // 👈 importante para que el form sepa que falló
    } finally {
      setSending(false);
    }
  };

  return {
    sendMessage,
    sending,
    success,
    error,
  };
};
