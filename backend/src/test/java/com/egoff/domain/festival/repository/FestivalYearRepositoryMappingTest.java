package com.egoff.domain.festival.repository;

import static org.assertj.core.api.Assertions.assertThat;

import com.egoff.domain.festival.entity.FestivalYear;
import org.hibernate.cfg.Configuration;
import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.repository.support.JpaRepositoryFactory;

class FestivalYearRepositoryMappingTest {

    @Test
    void entityAndDerivedQueriesBootstrapWithoutDatabaseAccess() {
        // 애플리케이션/비밀 설정을 읽지 않고, JDBC 접속 및 모든 스키마 생성을 막는다.
        Configuration configuration = new Configuration()
                .addAnnotatedClass(FestivalYear.class)
                .setProperty("hibernate.dialect", "org.hibernate.dialect.MariaDBDialect")
                .setProperty("hibernate.boot.allow_jdbc_metadata_access", "false")
                .setProperty("hibernate.connection.provider_class",
                        "org.hibernate.engine.jdbc.connections.internal.UserSuppliedConnectionProviderImpl")
                .setProperty("hibernate.hbm2ddl.auto", "none")
                .setProperty("jakarta.persistence.schema-generation.database.action", "none")
                .setProperty("jakarta.persistence.schema-generation.scripts.action", "none");

        try (var sessionFactory = configuration.buildSessionFactory();
                var entityManager = sessionFactory.createEntityManager()) {
            // Repository 생성 시 파생 조회 메서드의 엔티티 속성과 쿼리를 검증한다.
            FestivalYearRepository repository = new JpaRepositoryFactory(entityManager)
                    .getRepository(FestivalYearRepository.class);

            assertThat(repository).isNotNull();
            assertThat(entityManager.getMetamodel().entity(FestivalYear.class).getName())
                    .isEqualTo("FestivalYear");
        }
    }
}
