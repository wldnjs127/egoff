package com.egoff.domain.content.service;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;
import com.egoff.domain.content.entity.Content;
import com.egoff.domain.content.repository.ContentRepository;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

class ContentServiceTest {
    private final ContentRepository repository = mock(ContentRepository.class);
    @Test
    void publicQueriesUseDeterministicRepositoryOrder() {
        var a = mock(Content.class);
        var b = mock(Content.class);
        when(a.getId()).thenReturn(4L);
        when(b.getId()).thenReturn(7L);
        when(a.getThumbnail()).thenReturn("/shop/goods/test.png");
        when(repository.findByVisibleTrueOrderByDisplayOrderAscIdAsc()).thenReturn(List.of(a,b));
        when(repository.findByCategoryAndVisibleTrueOrderByDisplayOrderAscIdAsc("goods")).thenReturn(List.of(a));
        var service = new ContentService(repository,"https://assets.example.test///");
        assertThat(service.getContents(null)).extracting("id").containsExactly(4L,7L);
        assertThat(service.getContents("goods").getFirst().thumbnailUrl()).isEqualTo("https://assets.example.test/shop/goods/test.png");
        assertThat(new ContentService(repository,"").getContents("goods").getFirst().thumbnailUrl()).isNull();
        when(a.getThumbnail()).thenReturn("  ");
        assertThat(service.getContents("goods").getFirst().thumbnailUrl()).isNull();
    }
    @Test
    void absentOrPrivateContentIs404AndNullableFieldsArePreserved() {
        when(repository.findByIdAndVisibleTrue(99L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> new ContentService(repository, "").getContent(99L))
                .isInstanceOfSatisfying(ResponseStatusException.class, e -> assertThat(e.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND));
        var content = mock(Content.class);
        when(repository.findByIdAndVisibleTrue(1L)).thenReturn(Optional.of(content));
        var result = new ContentService(repository, "").getContent(1L);
        assertThat(result.description()).isNull();
        assertThat(result.externalUrl()).isNull();
        assertThat(result.thumbnailUrl()).isNull();
        verify(repository, never()).findById(anyLong());
    }
}
