package com.digitalPortfolio.backend.models;

public record StoredFileResponse(
    String id,
    String message,
    String fileName,
    String fileUrl,
    String fileType
) {

}
