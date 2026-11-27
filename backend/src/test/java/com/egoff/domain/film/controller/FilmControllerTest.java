package com.egoff.domain.film.controller;

import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.egoff.domain.film.dto.FilmDetailResponse;
import com.egoff.domain.film.dto.FilmListResponse;
import com.egoff.domain.film.service.FilmService;
import com.egoff.global.config.CorsConfig;
import java.util.List;
import java.io.IOException;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.Bean;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.core.io.support.ResourcePropertySource;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockServletContext;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.support.AnnotationConfigWebApplicationContext;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.server.ResponseStatusException;

class FilmControllerTest {
    private AnnotationConfigWebApplicationContext context;
    private FilmService service;
    private MockMvc mvc;

    @BeforeEach
    void setUpMvcWithoutApplicationOrDatabase() throws IOException {
        context = new AnnotationConfigWebApplicationContext();
        context.setServletContext(new MockServletContext());
        context.getEnvironment().getPropertySources().addFirst(
                new ResourcePropertySource("classpath:application-dev.properties"));
        context.register(ApiTestConfiguration.class, CorsConfig.class);
        context.refresh();
        service = context.getBean(FilmService.class);
        mvc = MockMvcBuilders.webAppContextSetup(context).build();
    }

    @AfterEach
    void closeContext() {
        context.close();
    }

    @TestConfiguration
    @EnableWebMvc
    static class ApiTestConfiguration {
        @Bean
        FilmService service() {
            return mock(FilmService.class);
        }

        @Bean
        FilmController controller(FilmService service) {
            return new FilmController(service);
        }
    }

    @Test
    void emptyListsAndEditionParameterAreSuccessful() throws Exception {
        when(service.getFilms(null)).thenReturn(List.of());
        when(service.getFilms(6)).thenReturn(List.of(new FilmListResponse(10L, 6, "테스트 전용", null, null, null, null, null)));
        mvc.perform(get("/api/films")).andExpect(status().isOk()).andExpect(jsonPath("$.length()").value(0));
        mvc.perform(get("/api/films").param("editionNumber", "6")).andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(10)).andExpect(jsonPath("$[0].editionNumber").value(6))
                .andExpect(jsonPath("$[0].createdAt").doesNotExist()).andExpect(jsonPath("$[0].festivalYear").doesNotExist());
        mvc.perform(get("/api/films").param("editionNumber", "invalid")).andExpect(status().isBadRequest());
    }

    @Test
    void detailHandlesNullableFieldsAnd404() throws Exception {
        when(service.getFilm(10L)).thenReturn(new FilmDetailResponse(10L, 6, "테스트 전용", null, null, null, null, null, null, null, null, java.util.List.of()));
        when(service.getFilm(99L)).thenThrow(new ResponseStatusException(HttpStatus.NOT_FOUND));
        mvc.perform(get("/api/films/10")).andExpect(status().isOk()).andExpect(jsonPath("$.id").value(10));
        mvc.perform(get("/api/films/99")).andExpect(status().isNotFound());
        mvc.perform(get("/api/films/invalid")).andExpect(status().isBadRequest());
    }

    @Test
    void corsUsesExistingLocalFrontendPolicy() throws Exception {
        mvc.perform(options("/api/films").header("Origin", "http://localhost:5173")
                .header("Access-Control-Request-Method", "GET")).andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:5173"));
        mvc.perform(options("/api/films").header("Origin", "https://other.example.test")
                .header("Access-Control-Request-Method", "GET")).andExpect(status().isForbidden());
    }
}
