package com.example.indev.utils;

import com.example.indev.exceptions.FileSizeLimitException;
import com.example.indev.exceptions.IllegalFileExtensionException;
import com.example.indev.exceptions.IllegalFileTypeException;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

import java.util.Arrays;
import java.util.List;

@NoArgsConstructor
public class FileUtils {

    private static final Long MAX_POST_FILE_SIZE = 20L * 1024 * 1024;
    private static final Long MAX_PROJECT_FILE_SIZE = 20L * 1024 * 1024;
    private static final Long MAX_AVATAR_FILE_SIZE = 10L * 1024 * 1024;

    private static final List<String> ALLOWED_EXTENSIONS = Arrays.asList("png", "jpg", "jpeg");

    public static void isValid(MultipartFile file, FileType option)  {

        long maxSize;

        switch (option) {
            case AVATAR -> maxSize = MAX_AVATAR_FILE_SIZE;
            case PROJECT -> maxSize = MAX_PROJECT_FILE_SIZE;
            case POST -> maxSize = MAX_POST_FILE_SIZE;
            default -> throw new IllegalArgumentException("Invalid file type: " + option);
        }

        if (file.getSize() > maxSize) {
            throw new FileSizeLimitException( file.getSize(), maxSize);
        }

        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new IllegalFileTypeException(contentType);
        }

        String originalFileName = file.getOriginalFilename();
        if(originalFileName == null ||!originalFileName.contains(".")){
            throw new IllegalFileExtensionException();
        }

        String extension = originalFileName.substring(originalFileName.lastIndexOf(".") +1).toLowerCase();
        if(!ALLOWED_EXTENSIONS.contains(extension)){
            throw new IllegalFileExtensionException(extension);
        }
    }
}
