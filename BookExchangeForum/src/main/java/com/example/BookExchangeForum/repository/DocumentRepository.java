package com.example.BookExchangeForum.repository;
import com.example.BookExchangeForum.model.Document;
import com.example.BookExchangeForum.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findByUploader(User uploader);
}