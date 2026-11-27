package com.egoff.domain.festival.repository;

import com.egoff.domain.festival.entity.FestivalYear;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FestivalYearRepository extends JpaRepository<FestivalYear, Long> {

    Optional<FestivalYear> findByEditionNumber(Integer editionNumber);

    List<FestivalYear> findAllByOrderByEditionNumberDesc();
}
