package com.egoff.domain.film.repository;

import com.egoff.domain.film.entity.Film;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface FilmRepository extends JpaRepository<Film, Long> {
    @Query("select f from Film f join fetch f.festivalYear order by f.festivalYear.editionNumber desc, f.id asc")
    List<Film> findAllForArchive();

    @EntityGraph(attributePaths = "festivalYear")
    List<Film> findByFestivalYear_EditionNumberOrderByIdAsc(Integer editionNumber);

    @Override
    @EntityGraph(attributePaths = "festivalYear")
    Optional<Film> findById(Long id);
}
