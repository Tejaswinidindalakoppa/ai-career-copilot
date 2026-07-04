package com.careercopilot.service;

import com.careercopilot.entity.Resume;
import com.careercopilot.entity.User;
import com.careercopilot.repository.ResumeRepository;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.util.Optional;

@Service
public class ResumeService {

    private final ResumeRepository resumeRepository;

    public ResumeService(ResumeRepository resumeRepository) {
        this.resumeRepository = resumeRepository;
    }

    @Transactional
    public Resume uploadResume(User user, MultipartFile file) throws IOException {
        String fileName = file.getOriginalFilename();
        if (fileName == null || !fileName.toLowerCase().endsWith(".pdf")) {
            throw new IllegalArgumentException("Only PDF files are supported.");
        }

        String rawText = parsePdf(file.getInputStream());
        if (rawText == null || rawText.trim().isEmpty()) {
            throw new IllegalArgumentException("Could not extract text from the PDF file. Ensure it is not empty or scanned.");
        }

        Resume resume = new Resume(user, fileName, rawText);
        return resumeRepository.save(resume);
    }

    @Transactional(readOnly = true)
    public Optional<Resume> getResume(Long id) {
        return resumeRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public Optional<Resume> getLatestResumeForUser(Long userId) {
        return resumeRepository.findTopByUserIdOrderByUploadedAtDesc(userId);
    }

    private String parsePdf(InputStream inputStream) throws IOException {
        try (PDDocument document = PDDocument.load(inputStream)) {
            PDFTextStripper stripper = new PDFTextStripper();
            return stripper.getText(document);
        }
    }
}
