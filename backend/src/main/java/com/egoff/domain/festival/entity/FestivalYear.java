package com.egoff.domain.festival.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "festival_year")
public class FestivalYear {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "edition_number", nullable = false, unique = true)
    private Integer editionNumber;

    @Column(name = "year", nullable = false)
    private Integer year;

    @Column(name = "title", nullable = false, length = 200)
    private String title;

    @Column(name = "slogan", length = 255)
    private String slogan;

    @Column(name = "description", columnDefinition = "text")
    private String description;

    @Column(name = "poster", length = 1000)
    private String poster;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "venue", length = 255)
    private String venue;

    // DB의 DEFAULT/ON UPDATE가 관리한다. JPA 감사용 BaseTimeEntity는 상속하지 않는다.
    @Column(name = "created_at", nullable = false, insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false, insertable = false, updatable = false)
    private LocalDateTime updatedAt;

    protected FestivalYear() {
    }

    public Long getId() {
        return id;
    }

    public Integer getEditionNumber() {
        return editionNumber;
    }

    public Integer getYear() {
        return year;
    }

    public String getTitle() {
        return title;
    }

    public String getSlogan() {
        return slogan;
    }

    public String getDescription() {
        return description;
    }

    public String getPoster() {
        return poster;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public String getVenue() {
        return venue;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
