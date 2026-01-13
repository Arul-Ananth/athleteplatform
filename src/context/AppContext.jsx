import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  mockCurrentUser,
  mockFeedPosts,
  mockMessages,
  mockUsers,
  trendingSports
} from '../mock/data';
import { mergeSports } from '../mock/generators';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(mockCurrentUser);
  const [sportsCatalog, setSportsCatalog] = useState(trendingSports);
  const [reports, setReports] = useState([]);
  const [messages, setMessages] = useState(mockMessages);
  const [feedPosts, setFeedPosts] = useState(mockFeedPosts);

  const updateSportsCatalog = (sports) => {
    setSportsCatalog((prev) => mergeSports(prev, sports));
  };

  const value = useMemo(
    () => ({
      currentUser,
      setCurrentUser,
      users: mockUsers,
      sportsCatalog,
      updateSportsCatalog,
      reports,
      setReports,
      messages,
      setMessages,
      feedPosts,
      setFeedPosts
    }),
    [currentUser, sportsCatalog, reports, messages, feedPosts]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useAppContext = () => useContext(AppContext);
