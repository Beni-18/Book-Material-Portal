import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDocuments } from "../context/DocumentContext";
import api from "../lib/axios";
import "../App.css";

const Home = () => {

  const { documents, removeDocument, updateDocument } = useDocuments();
  const [editingDocument, setEditingDocument] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', author: '', description: '' });
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

  const handleViewDocument = (document) => {
    if (!document?.id) return;
    const url = `${api.defaults.baseURL}/api/documents/${document.id}/view`;
    window.open(url, '_blank');
  };

  const handleDownloadDocument = (document) => {
    if (!document?.id) return;
    const url = `${api.defaults.baseURL}/api/documents/${document.id}/download`;
    window.open(url, '_blank');
  };

  const handleDeleteDocument = (documentId, doc) => {
    const isOwner = currentUser?.id && doc?.uploader?.id === currentUser.id;
    if (!isOwner) return;
    if (window.confirm('Are you sure you want to delete this document?')) {
      removeDocument(documentId);
    }
  };

  const handleEditDocument = (document) => {
    const isOwner = currentUser?.id && document?.uploader?.id === currentUser.id;
    if (!isOwner) return;
    setEditingDocument(document.id);
    setEditForm({
      title: document.title || '',
      author: document.author || '',
      description: document.description || ''
    });
  };

  const handleSaveEdit = (documentId, doc) => {
    const isOwner = currentUser?.id && doc?.uploader?.id === currentUser.id;
    if (!isOwner) return;
    if (editForm.title.trim() && editForm.author.trim()) {
      updateDocument(documentId, {
        title: editForm.title.trim(),
        author: editForm.author.trim(),
        description: editForm.description.trim(),
      });
      setEditingDocument(null);
      setEditForm({ title: '', author: '', description: '' });
    } else {
      alert('Please fill in at least title and author');
    }
  };

  const handleCancelEdit = () => {
    setEditingDocument(null);
    setEditForm({ title: '', author: '', description: '' });
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="home-page">
      <nav className="navbar navbar-expand-lg custom-navbar w-100">
        <div className="container-fluid px-4">
          <Link className="navbar-brand" to="/">Book Forum</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/features">Features</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/upload">Upload</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/login">Logout</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="page container-fluid px-4 py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="page-title mb-0">Welcome</h2>
          <Link to="/upload" className="btn btn-green">
            <span className="btn-icon">📤</span>
            Upload New Document
          </Link>
        </div>

        {documents.length === 0 ? (
          <div className="text-center py-5">
            <h3>No documents uploaded yet</h3>
            <p>Be the first to share study materials with the community!</p>
            <Link to="/upload" className="btn btn-green btn-lg">
              <span className="btn-icon">📤</span>
              Upload Your First Document
            </Link>
          </div>
        ) : (
          <div className="cards-grid">
            {documents.map((document) => {
              const isOwner = currentUser?.id && document?.uploader?.id === currentUser.id;
              return (
                <div key={document.id} className="card note-card p-3">
                  <div className="document-header">
                    {editingDocument === document.id ? (
                      <div className="edit-form">
                        <input
                          type="text"
                          value={editForm.title}
                          onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                          className="form-control mb-2"
                          placeholder="Title"
                        />
                        <input
                          type="text"
                          value={editForm.author}
                          onChange={(e) => setEditForm({...editForm, author: e.target.value})}
                          className="form-control mb-2"
                          placeholder="Author"
                        />
                        <textarea
                          value={editForm.description}
                          onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                          className="form-control mb-2"
                          placeholder="Description"
                        />
                        <div className="edit-buttons">
                          <button 
                            className="btn btn-sm btn-success me-1"
                            onClick={() => handleSaveEdit(document.id, document)}
                          >
                            Save
                          </button>
                          <button 
                            className="btn btn-sm btn-secondary"
                            onClick={handleCancelEdit}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h5 className="document-title">{document.title}</h5>
                        <div className="document-actions">
                          {isOwner && (
                            <>
                              <button 
                                className="btn btn-sm btn-outline-primary me-1"
                                onClick={() => handleEditDocument(document)}
                                title="Edit document"
                              >
                                ✏️
                              </button>
                              <button 
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDeleteDocument(document.id, document)}
                                title="Delete document"
                              >
                                🗑️
                              </button>
                            </>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                  {editingDocument !== document.id && (
                    <>
                      <p className="document-uploader">Uploaded by {document.uploader?.username || 'Unknown'}</p>
                      <div className="document-details">
                        <small className="text-muted">
                          📄 {document.fileName || 'file'}
                        </small>
                        <br />
                        <small className="text-muted">
                          📅 {formatDate(document.createdAt)}
                        </small>
                      </div>
                      <div className="document-buttons">
                        <button 
                          className="btn btn-green w-100 mb-2"
                          onClick={() => handleViewDocument(document)}
                        >
                          <span className="btn-icon"></span>
                          View Document
                        </button>
                        <button 
                          className="btn btn-outline-green w-100"
                          onClick={() => handleDownloadDocument(document)}
                        >
                          <span className="btn-icon">⬇️</span>
                          Download Document
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;