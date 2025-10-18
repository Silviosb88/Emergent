// Mock data and functions for frontend-only testing

export const handleContactSubmit = async (formData) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock success response
  console.log('Mock: Contact form submitted', formData);
  
  // Store in localStorage for demonstration
  const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
  messages.push({
    ...formData,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('contactMessages', JSON.stringify(messages));
  
  return {
    success: true,
    message: 'Mensagem enviada com sucesso!'
  };
};

// Function to retrieve mock messages (for testing purposes)
export const getMockMessages = () => {
  return JSON.parse(localStorage.getItem('contactMessages') || '[]');
};