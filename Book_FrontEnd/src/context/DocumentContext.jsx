import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../lib/axios';

const DocumentContext = createContext();

export const useDocuments = () => {
  const context = useContext(DocumentContext);
  if (!context) {
    throw new Error('useDocuments must be used within a DocumentProvider');
  }
  return context;
};

export const DocumentProvider = ({ children }) => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/api/documents`);
      setDocuments(data);
    } catch (err) {
      console.error('Failed to load documents', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const addDocument = (doc) => {
    setDocuments(prev => [doc, ...prev]);
  };

  const removeDocument = async (documentId) => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
      const requesterId = currentUser?.id;
      await api.delete(`/api/documents/${documentId}`, { params: { requesterId } });
      setDocuments(prev => prev.filter(d => d.id !== documentId));
    } catch (err) {
      alert(err?.response?.data || 'Failed to delete document');
    }
  };

  const updateDocument = async (documentId, updates) => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
      const requesterId = currentUser?.id;
      const params = new URLSearchParams({ ...updates, requesterId });
      const { data } = await api.put(`/api/documents/${documentId}?${params.toString()}`);
      setDocuments(prev => prev.map(d => (d.id === documentId ? data : d)));
    } catch (err) {
      alert(err?.response?.data || 'Failed to update document');
    }
  };

  const value = {
    documents,
    loading,
    fetchDocuments,
    addDocument,
    removeDocument,
    updateDocument,
  };

  return (
    <DocumentContext.Provider value={value}>
      {children}
    </DocumentContext.Provider>
  );
};
