import React, { createContext, useContext, useState } from "react";
import { useAuth } from "./AuthContext";

const RequestsContext = createContext();
export const useRequests = () => useContext(RequestsContext);

export function RequestsProvider({ children }) {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);

  const addRequest = (item, from, to) => {
    const newReq = {
      id: Date.now(),
      itemId: item.id,
      itemName: item.name,
      requester: user?.name || "Guest",
      requesterRole: user?.role || "User",
      status: "Pending",
      date: new Date().toLocaleDateString(),
      from,
      to,
    };

    setRequests((prev) => [...prev, newReq]);
  };

  
  const updateStatus = (id, status) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

 
  const myRequests = requests;
  const allRequests = requests;

  return (
    <RequestsContext.Provider value={{ requests, addRequest, updateStatus, myRequests, allRequests }}>
      {children}
    </RequestsContext.Provider>
  );
}
