package com.digitalPortfolio.backend.services;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.nio.charset.StandardCharsets;
import java.util.Map;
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

    private static final Map<String, Set<String>> ALLOWED_EXTENSIONS_BY_TYPE = Map.of(
            MediaType.IMAGE_JPEG_VALUE, Set.of("jpg", "jpeg"),
            MediaType.IMAGE_PNG_VALUE, Set.of("png"),
            "image/gif", Set.of("gif"),
            "image/webp", Set.of("webp"),
            MediaType.APPLICATION_PDF_VALUE, Set.of("pdf"),
            "video/mp4", Set.of("mp4"),
            "video/webm", Set.of("webm"),
            "video/ogg", Set.of("ogg", "ogv")
    );

    private static final Map<String, String> STORED_EXTENSION_BY_TYPE = Map.of(
            MediaType.IMAGE_JPEG_VALUE, "jpg",
            MediaType.IMAGE_PNG_VALUE, "png",
            "image/gif", "gif",
            "image/webp", "webp",
            MediaType.APPLICATION_PDF_VALUE, "pdf",
            "video/mp4", "mp4",
            "video/webm", "webm",
            "video/ogg", "ogg"
    );

    private final Path uploadRoot;
    private final Path imageDirectory;
    private final Path documentDirectory;
    private final Path videoDirectory;

//constructor-----------------------------------------------------------------------------------------------
    public FileStorageService(@Value("${app.storage.upload-directory}") String uploadDirectory) throws IOException 
    {
        this.uploadRoot = Paths.get(uploadDirectory).toAbsolutePath().normalize();

        this.imageDirectory = uploadRoot.resolve("images").normalize();

        this.documentDirectory = uploadRoot.resolve("documents").normalize();
        this.videoDirectory = uploadRoot.resolve("videos").normalize();

        Files.createDirectories(imageDirectory);
        Files.createDirectories(documentDirectory);
        Files.createDirectories(videoDirectory);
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

    private boolean startsWith(byte[] data, byte[] signature) {
        if (data.length < signature.length) return false;
        for (int index = 0; index < signature.length; index++) {
            if (data[index] != signature[index]) return false;
        }
        return true;
    }

    private boolean containsAsciiAt(byte[] data, int offset, String value) {
        byte[] expected = value.getBytes(StandardCharsets.US_ASCII);
        if (data.length < offset + expected.length) return false;
        for (int index = 0; index < expected.length; index++) {
            if (data[offset + index] != expected[index]) return false;
        }
        return true;
    }

    private boolean hasExpectedSignature(MultipartFile file, String contentType) throws IOException {
        byte[] header;
        try (InputStream inputStream = file.getInputStream()) {
            header = inputStream.readNBytes(16);
        }

        return switch (contentType) {
            case MediaType.IMAGE_JPEG_VALUE -> startsWith(header, new byte[] {(byte) 0xff, (byte) 0xd8, (byte) 0xff});
            case MediaType.IMAGE_PNG_VALUE -> startsWith(header, new byte[] {(byte) 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a});
            case "image/gif" -> containsAsciiAt(header, 0, "GIF87a") || containsAsciiAt(header, 0, "GIF89a");
            case "image/webp" -> containsAsciiAt(header, 0, "RIFF") && containsAsciiAt(header, 8, "WEBP");
            case MediaType.APPLICATION_PDF_VALUE -> containsAsciiAt(header, 0, "%PDF");
            case "video/mp4" -> containsAsciiAt(header, 4, "ftyp");
            case "video/webm" -> startsWith(header, new byte[] {0x1a, 0x45, (byte) 0xdf, (byte) 0xa3});
            case "video/ogg" -> containsAsciiAt(header, 0, "OggS");
            default -> false;
        };
    }

//public---------------------------------------------------------------------------------------------------
    // public StoredFileResponse saveFile(MultipartFile file, String newId) throws IOException 
    public StoredFileResponse saveFile(MultipartFile file) throws IOException 
    {
        validateFile(file);

        String contentType = file.getContentType().toLowerCase(Locale.ROOT);
        boolean isImage = contentType.startsWith("image/");
        boolean isVideo = contentType.startsWith("video/");

        String originalFileName = StringUtils.cleanPath(
                file.getOriginalFilename() == null ? "uploaded-file" : file.getOriginalFilename());
        String extension = STORED_EXTENSION_BY_TYPE.get(contentType);
        String fileId = UUID.randomUUID().toString();
        String savedFileName = fileId + "-" + sanitizeBaseName(originalFileName) + "." + extension.toLowerCase(Locale.ROOT);
        Path destinationDirectory = isImage ? imageDirectory : isVideo ? videoDirectory : documentDirectory;
        Path destinationFile = destinationDirectory.resolve(savedFileName).normalize();
        if (!destinationFile.startsWith(destinationDirectory)) {
            throw new IllegalArgumentException("Invalid file path.");
        }
        try (InputStream inputStream = file.getInputStream()) {
            Files.copy(inputStream, destinationFile, StandardCopyOption.REPLACE_EXISTING);
        }
        String folder = isImage ? "images" : isVideo ? "videos" : "documents";
        return new StoredFileResponse(fileId, "File uploaded successfully.", savedFileName,
                "/" + folder + "/" + savedFileName, isImage ? "image" : isVideo ? "video" : "pdf");
    }

    public void validateFile(MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException(
                    "No file was selected."
            );
        }

        String contentType = file.getContentType() == null
                ? ""
                : file.getContentType().toLowerCase(Locale.ROOT);
        Set<String> allowedExtensions = ALLOWED_EXTENSIONS_BY_TYPE.get(contentType);
        if (allowedExtensions == null)
        {
            throw new IllegalArgumentException(
                    "Only JPG, PNG, GIF, WEBP, PDF, MP4, WEBM, and OGG files are allowed."
            );
        }

        String originalFileName = StringUtils.cleanPath(
                file.getOriginalFilename() == null ? "" : file.getOriginalFilename());
        String extension = StringUtils.getFilenameExtension(originalFileName);
        if (extension == null || !allowedExtensions.contains(extension.toLowerCase(Locale.ROOT))) {
            throw new IllegalArgumentException("The file extension does not match its selected file type.");
        }

        if (!hasExpectedSignature(file, contentType)) {
            throw new IllegalArgumentException("The file contents do not match its selected file type.");
        }
    }

    public String deleteFile(String filePath) throws IOException 
    {
        String path = String.valueOf(uploadRoot)+filePath;

        Files.delete(Path.of(path));

        return "File delete successfully.";
    }

}
