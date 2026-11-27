package com.egoff.domain.content.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

@Entity
@Table(name = "content")
public class Content {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "category", nullable = false, length = 50)
    private String category;
    @Column(name = "title", nullable = false, length = 255)
    private String title;
    @Column(name = "description", columnDefinition = "text")
    private String description;
    @Column(name = "thumbnail", length = 1000)
    private String thumbnail;
    @Column(name = "external_url", length = 1000)
    private String externalUrl;
    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;
    @Column(name = "is_visible", nullable = false, columnDefinition = "tinyint(1)")
    private boolean visible;
    // DB가 생성/수정 시각을 관리한다. JPA 감사 리스너는 사용하지 않는다.
    @Column(name = "created_at", nullable = false, insertable = false, updatable = false)
    private LocalDateTime createdAt;
    @Column(name = "updated_at", nullable = false, insertable = false, updatable = false)
    private LocalDateTime updatedAt;

    protected Content() { }
    public Long getId() { return id; }
    public String getCategory() { return category; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getThumbnail() { return thumbnail; }
    public String getExternalUrl() { return externalUrl; }
}
