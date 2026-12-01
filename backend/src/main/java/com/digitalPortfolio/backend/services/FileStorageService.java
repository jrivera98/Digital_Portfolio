package com.digitalPortfolio.backend.services;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import com.digitalPortfolio.backend.models.StoredFileResponse;

@Service
public class FileStorageService 
{

    private static final Set<String> ALLOWED_IMAGE_TYPES = Set.of(
            MediaType.IMAGE_JPEG_VALUE,
            MediaType.IMAGE_PNG_VALUE,
            "image/gif",
            "image/webp"
    );

    private final Path uploadRoot;
    private final Path imageDirectory;
    private final Path documentDirectory;

//constructor-----------------------------------------------------------------------------------------------
    public FileStorageService(@Value("${app.storage.upload-directory}") String uploadDirectory) throws IOException 
    {
        this.uploadRoot = Paths.get(uploadDirectory).toAbsolutePath().normalize();

        this.imageDirectory = uploadRoot.resolve("images").normalize();

        this.documentDirectory = uploadRoot.resolve("documents").normalize();

        Files.createDirectories(imageDirectory);
        Files.createDirectories(documentDirectory);
    }

//private ---------------------------------------------------------------------------------------------------
    private String sanitizeBaseName(String fileName) 
    {
        String baseName = fileName;
        String extension = StringUtils.getFilenameExtension(fileName);

        if (extension != null) 
        {
            baseName = fileName.substring(0,fileName.length() - extension.length() - 1);
        }

        String sanitized = baseName
                .replaceAll("[^a-zA-Z0-9-_]", "-")
                .replaceAll("-{2,}", "-")
                .replaceAll("^-|-$", "");

        return sanitized.isBlank()
                ? "uploaded-file"
                : sanitized;
    }

//public---------------------------------------------------------------------------------------------------
    // public StoredFileResponse saveFile(MultipartFile file, String newId) throws IOException 
    public StoredFileResponse saveFile(MultipartFile file) throws IOException 
    {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException(
                    "No file was selected."
            );
        }

        String contentType = file.getContentType();

        boolean isImage =
                contentType != null &&
                ALLOWED_IMAGE_TYPES.contains(contentType);

        boolean isPdf =
                MediaType.APPLICATION_PDF_VALUE.equals(contentType);

        if (!isImage && !isPdf) 
        {
            throw new IllegalArgumentException(
                    "Only JPG, PNG, GIF, WEBP, and PDF files are allowed."
            );
        }

        String originalFileName = StringUtils.cleanPath(
                file.getOriginalFilename() == null
                        ? "uploaded-file"
                        : file.getOriginalFilename()
        );

        String extension = StringUtils.getFilenameExtension(originalFileName);

        if (extension == null || extension.isBlank()) {
            extension = isPdf ? "pdf" : "img";
        }

        String fileId = UUID.randomUUID().toString();
        // String fileId = newId;


        String savedFileName = fileId+ "-"+ sanitizeBaseName(originalFileName)+ "."+ extension.toLowerCase(Locale.ROOT);

        Path destinationDirectory =
                isImage
                        ? imageDirectory
                        : documentDirectory;

        Path destinationFile = destinationDirectory
                .resolve(savedFileName)
                .normalize();

        // Prevent path traversal outside the upload directory
        if (!destinationFile.startsWith(destinationDirectory)) 
        {
            throw new IllegalArgumentException(
                    "Invalid file path."
            );
        }

        //permentaly save file in path
        try (InputStream inputStream = file.getInputStream()) 
        {
            Files.copy(
                    inputStream,
                    destinationFile,
                    StandardCopyOption.REPLACE_EXISTING
            );

        }

        String folder = isImage
                ? "images"
                : "documents";

        String publicUrl ="/" + folder + "/" + savedFileName;
        // String publicUrl ="/files/" + folder + "/" + savedFileName;

        return new StoredFileResponse(
                fileId,
                "File uploaded successfully.",
                savedFileName,
                publicUrl,
                isImage ? "image" : "pdf"
        );
    }


    public String deleteFile(String filePath) throws IOException 
    {
        String path = String.valueOf(uploadRoot)+filePath;

        Files.delete(Path.of(path));

        return "File delete successfully.";
    }

}