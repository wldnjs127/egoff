package com.egoff.domain.content.repository;

import com.egoff.domain.content.entity.Content;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContentRepository extends JpaRepository<Content, Long> {
    List<Content> findByVisibleTrueOrderByDisplayOrderAscIdAsc();
    List<Content> findByCategoryAndVisibleTrueOrderByDisplayOrderAscIdAsc(String category);
    Optional<Content> findByIdAndVisibleTrue(Long id);
}
