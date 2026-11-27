package com.egoff.domain.film.entity;

import com.egoff.domain.festival.entity.FestivalYear;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "film")
public class Film {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "festival_year_id", nullable = false)
    private FestivalYear festivalYear;

    @Column(name = "title", nullable = false, length = 255)
    private String title;
    @Column(name = "director", length = 255)
    private String director;
    @Column(name = "country", length = 100)
    private String country;
    @Column(name = "production_year")
    private Integer productionYear;
    @Column(name = "runtime")
    private Integer runtime;
    @Column(name = "synopsis", columnDefinition = "text")
    private String synopsis;
    @Column(name = "poster", length = 1000)
    private String poster;
    @Column(name = "still_image", length = 1000)
    private String stillImage;
    @Column(name = "section", length = 100)
    private String section;

    // DB가 시각을 관리하므로 JPA 감사 리스너 및 쓰기에서 제외한다.
    @Column(name = "created_at", nullable = false, insertable = false, updatable = false)
    private LocalDateTime createdAt;
    @Column(name = "updated_at", nullable = false, insertable = false, updatable = false)
    private LocalDateTime updatedAt;

    protected Film() { }

    public Long getId() { return id; }
    public FestivalYear getFestivalYear() { return festivalYear; }
    public String getTitle() { return title; }
    public String getDirector() { return director; }
    public String getCountry() { return country; }
    public Integer getProductionYear() { return productionYear; }
    public Integer getRuntime() { return runtime; }
    public String getSynopsis() { return synopsis; }
    public String getPoster() { return poster; }
    public String getStillImage() { return stillImage; }
    public String getSection() { return section; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
