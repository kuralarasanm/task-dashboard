// LeadContext.js
import React, { createContext, useState, useEffect } from 'react';

export const LeadContext = createContext();

export const LeadProvider = ({ children }) => {
    const [leads, setLeads] = useState(() => {
        const storedLeads = localStorage.getItem('leads');
        return storedLeads ? JSON.parse(storedLeads) : [];
    });

    useEffect(() => {
        localStorage.setItem('leads', JSON.stringify(leads));
    }, [leads]);

    const addLead = (lead) => {
        setLeads(prev => [...prev, lead]);
    };

    return (
        <LeadContext.Provider value={{ leads, addLead }}>
            {children}
        </LeadContext.Provider>
    );
};
