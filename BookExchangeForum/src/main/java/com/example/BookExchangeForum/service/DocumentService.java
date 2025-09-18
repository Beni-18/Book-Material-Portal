package com.example.BookExchangeForum.service;

import com.example.BookExchangeForum.model.Document;
import com.example.BookExchangeForum.model.User;
import com.example.BookExchangeForum.repository.DocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class DocumentService {

    @Autowired
    private DocumentRepository documentRepository;

    public Document uploadDocument(Document document) {
        return documentRepository.save(document);
    }

    // Upload with file support
    public Document uploadDocumentWithFile(Document document, MultipartFile file) throws IOException {
        document.setFileName(file.getOriginalFilename());
        document.setFileType(file.getContentType());
        document.setFileData(file.getBytes());
        return documentRepository.save(document);
    }

    public List<Document> getAllDocuments() {
        return documentRepository.findAll();
    }

    public List<Document> getDocumentsByUser(User uploader) {
        return documentRepository.findByUploader(uploader);
    }

    public void deleteDocument(Long id) {
        documentRepository.deleteById(id);
    }

    public Document updateDocument(Document document) {
        return documentRepository.save(document);
    }

    public Document getDocumentById(Long id) {
        return documentRepository.findById(id).orElse(null);
    }
}