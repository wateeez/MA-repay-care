
import React, { createContext, useState, useContext, ReactNode } from 'react';
import type { Content } from '../types';

const initialContent: Content = {
  home: {
    hero: {
      title: 'Compassionate Care for Your Loved Ones',
      subtitle: 'At MA Repay Care, we provide professional and heartfelt caregiving services tailored to your family\'s needs.',
      image: 'https://picsum.photos/id/1015/1200/800'
    },
    about: {
      title: 'Your Trusted Partner in Care',
      text: 'We are a team of dedicated caregivers committed to enhancing the quality of life for our clients. We believe in providing care with dignity, respect, and compassion.'
    },
    testimonials: [
      { id: 1, name: 'John D.', relation: 'Son of a client', quote: 'The caregivers from MA Repay Care have been a blessing. My mother is happier and healthier than ever.' },
      { id: 2, name: 'Sarah P.', relation: 'Client', quote: 'I feel safe and well-cared for. My caregiver is not just a helper, but a friend.' }
    ]
  },
  about: {
    title: 'Our Story & Mission',
    mission: 'Our mission is to provide exceptional, client-centered care that allows individuals to live safely and comfortably in their own homes. We strive to be the leading provider of in-home care services, recognized for our dedication, professionalism, and the positive impact we make on the communities we serve.',
    values: 'We are guided by our core values of compassion, integrity, respect, and excellence. These principles inform every decision we make and every interaction we have with our clients and their families.',
    image: 'https://picsum.photos/id/1016/1200/800'
  },
  services: [
    { id: 1, title: 'Personal Care', description: 'Assistance with daily activities such as bathing, dressing, and grooming.', icon: 'bath' },
    { id: 2, title: 'Companion Care', description: 'Providing companionship, conversation, and social engagement.', icon: 'users' },
    { id: 3, title: 'Meal Preparation', description: 'Planning and preparing nutritious meals according to dietary needs.', icon: 'utensils' },
    { id: 4, title: 'Medication Reminders', description: 'Helping ensure medications are taken on time as prescribed.', icon: 'pills' }
  ]
};

interface ContentContextType {
  content: Content;
  setContent: React.Dispatch<React.SetStateAction<Content>>;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<Content>(initialContent);

  return (
    <ContentContext.Provider value={{ content, setContent }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};
