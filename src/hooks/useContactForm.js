import { useState } from 'react';
import { useContactMessage } from '@/hooks/useContactMessage';

const initialForm = {
  email: '',
  firstName: '',
  lastName: '',
  phone: '',
  message: '',
  contactMethod: '',
};

export const useContactForm = () => {
  const { sendMessage, sending, success, error } = useContactMessage();
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContactMethodChange = (method) => {
    setForm((prev) => ({
      ...prev,
      contactMethod: method,
    }));
  };

  const handleCallRedirect = () => {
    const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

    window.location.href = `tel:${phoneNumber}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.contactMethod) {
      return;
    }

    if (form.contactMethod === 'call') {
      handleCallRedirect();
      return;
    }

    try {
      await sendMessage(form);
      setForm(initialForm);
    } catch {
      // El error ya está manejado en el hook interno
    }
  };

  return {
    form,
    handleChange,
    handleContactMethodChange,
    handleCallRedirect,
    handleSubmit,
    sending,
    success,
    error,
  };
};
