package com.digitalPortfolio.backend.config;

import java.nio.file.Path;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class MediaConfig implements WebMvcConfigurer {
    private final Path uploadRoot;

    public MediaConfig(@Value("${app.storage.upload-directory}") String uploadDirectory) {
        uploadRoot = Path.of(uploadDirectory).toAbsolutePath().normalize();
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        for (String folder : new String[] { "images", "videos", "documents" }) {
            String location = uploadRoot.resolve(folder).toUri().toString();
            registry.addResourceHandler("/" + folder + "/**")
                    .addResourceLocations(location.endsWith("/") ? location : location + "/");
        }
    }
}
