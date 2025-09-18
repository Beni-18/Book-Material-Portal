package com.example.BookExchangeForum.controller;

import com.example.BookExchangeForum.model.Document;
import com.example.BookExchangeForum.model.User;
import com.example.BookExchangeForum.service.DocumentService;
import com.example.BookExchangeForum.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = "*")
public class DocumentController {

    @Autowired
    private DocumentService documentService;

    @Autowired
    private UserService userService;

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> uploadDocument(
            @RequestParam("title") String title,
            @RequestParam("author") String author,
            @RequestParam("description") String description,
            @RequestParam("uploaderId") Long uploaderId,
            @RequestParam("file") MultipartFile file
    ) {
        System.out.println("[DocumentController] Upload endpoint hit: " + title);

        try {
            Optional<User> optionalUser = userService.findById(uploaderId);
            if (optionalUser.isEmpty()) {
                System.out.println("[DocumentController] Uploader not found: " + uploaderId);
                return ResponseEntity.badRequest().body("Uploader not found.");
            }

            User uploader = optionalUser.get();
            Document document = new Document(title, author, description, uploader);
            Document savedDocument = documentService.uploadDocumentWithFile(document, file);

            System.out.println("[DocumentController] File uploaded: " + file.getOriginalFilename());
            return ResponseEntity.ok(savedDocument);

        } catch (IOException e) {
            System.out.println("[DocumentController] Error uploading file: " + e.getMessage());
            return ResponseEntity.status(500).body("Error uploading file: " + e.getMessage());
        }
    }

    @GetMapping
    public List<Document> getAllDocuments() {
        System.out.println("[DocumentController] List all documents endpoint hit");
        return documentService.getAllDocuments();
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getDocumentsByUser(@PathVariable Long userId) {
        System.out.println("[DocumentController] List documents by user endpoint hit: " + userId);
        Optional<User> optionalUser = userService.findById(userId);
        if (optionalUser.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found.");
        }
        List<Document> docs = documentService.getDocumentsByUser(optionalUser.get());
        return ResponseEntity.ok(docs);
    }

    @GetMapping(value = "/{id}/view", produces = MediaType.ALL_VALUE)
    public ResponseEntity<?> viewDocument(@PathVariable Long id) {
        System.out.println("[DocumentController] View document endpoint hit: " + id);
        Document doc = documentService.getDocumentById(id);
        if (doc == null) return ResponseEntity.notFound().build();

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(doc.getFileType()))
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + doc.getFileName() + "\"")
                .body(doc.getFileData());
    }

    @GetMapping(value = "/{id}/download", produces = MediaType.ALL_VALUE)
    public ResponseEntity<?> downloadDocument(@PathVariable Long id) {
        System.out.println("[DocumentController] Download document endpoint hit: " + id);
        Document doc = documentService.getDocumentById(id);
        if (doc == null) return ResponseEntity.notFound().build();

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(doc.getFileType()))
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + doc.getFileName() + "\"")
                .body(doc.getFileData());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateDocument(
            @PathVariable Long id,
            @RequestParam String title,
            @RequestParam String author,
            @RequestParam String description,
            @RequestParam Long requesterId
    ) {
        System.out.println("[DocumentController] Update document endpoint hit: " + id);
        Document doc = documentService.getDocumentById(id);
        if (doc == null) return ResponseEntity.notFound().build();

        if (!doc.getUploader().getId().equals(requesterId)) {
            return ResponseEntity.status(403).body("Not allowed to edit this document");
        }

        doc.setTitle(title);
        doc.setAuthor(author);
        doc.setDescription(description);

        Document updated = documentService.updateDocument(doc);
        System.out.println("[DocumentController] Document updated: " + id);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDocument(@PathVariable Long id, @RequestParam Long requesterId) {
        System.out.println("[DocumentController] Delete document endpoint hit: " + id);
        Document doc = documentService.getDocumentById(id);
        if (doc == null) return ResponseEntity.notFound().build();

        if (!doc.getUploader().getId().equals(requesterId)) {
            return ResponseEntity.status(403).body("Not allowed to delete this document");
        }

        documentService.deleteDocument(id);
        System.out.println("[DocumentController] Document deleted: " + id);
        return ResponseEntity.ok("Document deleted successfully");
    }
}