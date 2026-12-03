package com.digitalPortfolio.backend;

import static org.junit.jupiter.api.Assertions.*;

import java.io.ByteArrayOutputStream;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.digitalPortfolio.backend.models.ProjectInfo;
import com.digitalPortfolio.backend.services.JwtUtilsService;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class ProjectMediaIntegrationTests {
    @TempDir static Path storage;
    @Value("${local.server.port}") int port;
    @Autowired JwtUtilsService jwtUtilsService;
    private final HttpClient client = HttpClient.newHttpClient();
    private final ObjectMapper json = new ObjectMapper();
    private String authorization;

    @DynamicPropertySource
    static void properties(DynamicPropertyRegistry registry) {
        registry.add("app.storage.data-root", () -> storage.toString());
    }

    @BeforeEach
    void configureAdmin() throws Exception {
        Path adminFile = storage.resolve("json/admin.json");
        Files.createDirectories(adminFile.getParent());
        Files.writeString(adminFile, "[{\"email\":\"portfolio-test@example.invalid\",\"password\":\"unused\"}]");
        authorization = "Bearer " + jwtUtilsService.generateToken("portfolio-test@example.invalid");
    }

    private HttpResponse<String> request(String method, String path, String body) throws Exception {
        var builder = HttpRequest.newBuilder(URI.create("http://localhost:" + port + path));
        builder.header("Authorization", authorization);
        if (body == null) builder.method(method, HttpRequest.BodyPublishers.noBody());
        else builder.header("Content-Type", "application/json").method(method, HttpRequest.BodyPublishers.ofString(body));
        return client.send(builder.build(), HttpResponse.BodyHandlers.ofString());
    }

    private HttpResponse<String> upload(String endpoint, String field, String... types) throws Exception {
        return upload(endpoint, field, true, types);
    }

    private HttpResponse<String> upload(String endpoint, String field, boolean authenticated, String... types) throws Exception {
        String boundary = "portfolio-test-boundary";
        ByteArrayOutputStream body = new ByteArrayOutputStream();
        for (String type : types) {
            String extension = type.equals("video/webm") ? "webm" : type.equals("application/pdf") ? "pdf" : "png";
            writeAscii(body, "--" + boundary + "\r\nContent-Disposition: form-data; name=\"" + field
                    + "\"; filename=\"same name." + extension + "\"\r\nContent-Type: " + type + "\r\n\r\n");
            body.write(sampleFile(type));
            writeAscii(body, "\r\n");
        }
        writeAscii(body, "--" + boundary + "--\r\n");
        var builder = HttpRequest.newBuilder(URI.create("http://localhost:" + port + endpoint))
                .header("Content-Type", "multipart/form-data; boundary=" + boundary)
                .POST(HttpRequest.BodyPublishers.ofByteArray(body.toByteArray()));
        if (authenticated) builder.header("Authorization", authorization);
        return client.send(builder.build(), HttpResponse.BodyHandlers.ofString());
    }

    private HttpResponse<String> uploadWithFilename(String contentType, String fileName) throws Exception {
        String boundary = "portfolio-filename-test";
        ByteArrayOutputStream body = new ByteArrayOutputStream();
        writeAscii(body, "--" + boundary + "\r\nContent-Disposition: form-data; name=\"file\"; filename=\""
                + fileName + "\"\r\nContent-Type: " + contentType + "\r\n\r\n");
        body.write(sampleFile(contentType));
        writeAscii(body, "\r\n--" + boundary + "--\r\n");
        var request = HttpRequest.newBuilder(URI.create("http://localhost:" + port + "/api/files/upload"))
                .header("Authorization", authorization)
                .header("Content-Type", "multipart/form-data; boundary=" + boundary)
                .POST(HttpRequest.BodyPublishers.ofByteArray(body.toByteArray()))
                .build();
        return client.send(request, HttpResponse.BodyHandlers.ofString());
    }

    private void writeAscii(ByteArrayOutputStream output, String value) throws Exception {
        output.write(value.getBytes(StandardCharsets.US_ASCII));
    }

    private byte[] sampleFile(String contentType) {
        return switch (contentType) {
            case "image/png" -> new byte[] {(byte) 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x01};
            case "video/webm" -> new byte[] {0x1a, 0x45, (byte) 0xdf, (byte) 0xa3, 0x01};
            case "application/pdf" -> "%PDF-1.4\n".getBytes(StandardCharsets.US_ASCII);
            default -> "sample-content".getBytes(StandardCharsets.US_ASCII);
        };
    }

    @Test
    void uploadsServePubliclyAndProjectHeadingsAndGallerySurviveSaveAndEdit() throws Exception {
        var response = upload("/api/files/upload/file-List", "files", "image/png", "video/webm", "image/png", "image/png", "image/png");
        assertEquals(200, response.statusCode(), response.body());
        JsonNode files = json.readTree(response.body());
        assertEquals(5, files.size());
        assertNotEquals(files.get(0).get("id"), files.get(2).get("id"));
        for (JsonNode file : files) {
            var served = request("GET", file.get("fileUrl").asText(), null);
            assertEquals(200, served.statusCode(), served.body());
            assertFalse(served.body().isEmpty());
        }
        var videoRequest = HttpRequest.newBuilder(URI.create("http://localhost:" + port + files.get(1).get("fileUrl").asText()))
                .header("Range", "bytes=0-5").GET().build();
        assertEquals(206, client.send(videoRequest, HttpResponse.BodyHandlers.ofString()).statusCode());

        var project = json.createObjectNode();
        project.put("id", "");
        project.put("name", "Media integration test");
        project.set("sectionTitles", json.valueToTree(Map.of("problemStatment", "Why I built it", "responsibilities", "My contribution", "features", "Highlights", "challenges", "Lessons", "decisions", "Tradeoffs", "logUpdates", "Progress", "futureUpdates", "Next steps")));
        String[] fields = { "imageFileInfo", "videoFileInfo", "sysFlowDiagramFileInfo" };
        for (int i = 0; i < fields.length; i++) project.set(fields[i], resource(files.get(i)));
        project.putArray("galleryImagesInfo").add(resource(files.get(3))).add(resource(files.get(4)));
        var created = request("POST", "/api/projects/project/add", project.toString());
        assertEquals(200, created.statusCode(), created.body());
        String id = json.readTree(created.body()).path("record").path("id").asText();
        assertFalse(id.isBlank());
        var loaded = json.readTree(request("GET", "/api/projects/project/" + id, null).body());
        assertEquals(project.get("sectionTitles"), loaded.get("sectionTitles"));
        assertEquals(project.get("galleryImagesInfo"), loaded.get("galleryImagesInfo"));
        assertEquals(project.get("videoFileInfo"), loaded.get("videoFileInfo"));
        project.putArray("galleryImagesInfo").add(resource(files.get(4)));
        project.put("id", "wrong-client-id");
        var updated = request("PUT", "/api/projects/edit/project/" + id, project.toString());
        assertEquals(200, updated.statusCode(), updated.body());
        var reloaded = json.readTree(request("GET", "/api/projects/project/" + id, null).body());
        assertEquals(id, reloaded.get("id").asText());
        assertEquals(1, reloaded.get("galleryImagesInfo").size());
        var persisted = json.readTree(Files.readString(storage.resolve("json/projects.json")));
        assertEquals(reloaded, persisted.get(0));
    }

    private JsonNode resource(JsonNode uploaded) {
        return json.valueToTree(Map.of("id", uploaded.get("id").asText(), "path", uploaded.get("fileUrl").asText()));
    }

    @Test
    void singleFileUploadRemainsCompatibleAndInvalidBatchWritesNothing() throws Exception {
        var pdf = upload("/api/files/upload", "file", "application/pdf");
        assertEquals(200, pdf.statusCode(), pdf.body());
        assertEquals("pdf", json.readTree(pdf.body()).get("fileType").asText());
        long before;
        try (var files = Files.walk(storage.resolve("uploads"))) { before = files.filter(Files::isRegularFile).count(); }
        var invalid = upload("/api/files/upload/file-List", "files", "image/png", "text/plain");
        assertEquals(400, invalid.statusCode(), invalid.body());
        try (var files = Files.walk(storage.resolve("uploads"))) { assertEquals(before, files.filter(Files::isRegularFile).count()); }

        var mismatchedExtension = uploadWithFilename("image/png", "page.html");
        assertEquals(400, mismatchedExtension.statusCode(), mismatchedExtension.body());
        try (var files = Files.walk(storage.resolve("uploads"))) { assertEquals(before, files.filter(Files::isRegularFile).count()); }
    }

    @Test
    void projectAndFileWritesRequireAuthentication() throws Exception {
        var upload = upload("/api/files/upload", "file", false, "image/png");
        assertEquals(403, upload.statusCode());

        var request = HttpRequest.newBuilder(URI.create("http://localhost:" + port + "/api/projects/project/add"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString("{\"id\":\"\",\"name\":\"unauthorized\"}"))
                .build();
        assertEquals(403, client.send(request, HttpResponse.BodyHandlers.ofString()).statusCode());
    }

    @Test
    void legacyProjectMediaSurvivesJsonRoundTripAndExplicitRemoval() throws Exception {
        var project = json.readValue("{\"imageUrl\":\"assets/main.png\",\"galleryImages\":[\"assets/one.png\",\"assets/two.png\"]}", ProjectInfo.class);
        assertEquals("assets/main.png", project.getImageFileInfo().getPath());
        assertEquals(2, project.getGalleryImagesInfo().size());
        var reloaded = json.readValue(json.writeValueAsString(project), ProjectInfo.class);
        assertEquals(project.getGalleryImagesInfo(), reloaded.getGalleryImagesInfo());
        reloaded.setGalleryImagesInfo(List.of());
        assertTrue(json.readValue(json.writeValueAsString(reloaded), ProjectInfo.class).getGalleryImagesInfo().isEmpty());
    }
}
