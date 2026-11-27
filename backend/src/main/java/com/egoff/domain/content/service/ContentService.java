package com.egoff.domain.content.service;

import com.egoff.domain.content.dto.ContentResponse;
import com.egoff.domain.content.entity.Content;
import com.egoff.domain.content.repository.ContentRepository;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional(readOnly = true)
public class ContentService {
    private final ContentRepository repository;
    private final String assetsBaseUrl;
    public ContentService(ContentRepository repository, @Value("${ASSETS_BASE_URL:}") String assetsBaseUrl) {
        this.repository = repository;
        this.assetsBaseUrl = assetsBaseUrl == null ? "" : assetsBaseUrl.strip().replaceAll("/+$", "");
    }
    public List<ContentResponse> getContents(String category) {
        var contents = category == null || category.isBlank()
                ? repository.findByVisibleTrueOrderByDisplayOrderAscIdAsc()
                : repository.findByCategoryAndVisibleTrueOrderByDisplayOrderAscIdAsc(category.strip());
        return contents.stream().map(this::toResponse).toList();
    }
    public ContentResponse getContent(Long id) {
        return toResponse(repository.findByIdAndVisibleTrue(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "콘텐츠를 찾을 수 없습니다.")));
    }
    private ContentResponse toResponse(Content content) {
        String key = content.getThumbnail();
        String url = null;
        if (!assetsBaseUrl.isBlank() && key != null && !key.isBlank()) {
            key = key.strip().replaceAll("^/+", "");
            if (!key.isEmpty()) url = assetsBaseUrl + "/" + key;
        }
        return new ContentResponse(content.getId(), content.getCategory(), content.getTitle(),
                content.getDescription(), url, content.getExternalUrl());
    }
}
