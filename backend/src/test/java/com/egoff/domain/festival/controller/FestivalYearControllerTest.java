package com.egoff.domain.festival.controller;

import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.egoff.domain.festival.dto.FestivalDetailResponse;
import com.egoff.domain.festival.dto.FestivalListResponse;
import com.egoff.domain.festival.service.FestivalYearService;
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

class FestivalYearControllerTest {
    private AnnotationConfigWebApplicationContext context;
    private FestivalYearService service;
    private MockMvc mvc;

    @BeforeEach
    void setUpMvcWithoutApplicationOrDatabase() throws IOException {
        context = new AnnotationConfigWebApplicationContext();
        context.setServletContext(new MockServletContext());
        context.getEnvironment().getPropertySources().addFirst(
                new ResourcePropertySource("classpath:application-dev.properties"));
        context.register(ApiTestConfiguration.class, CorsConfig.class);
        context.refresh();
        service = context.getBean(FestivalYearService.class);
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
        FestivalYearService service() {
            return mock(FestivalYearService.class);
        }

        @Bean
        FestivalYearController controller(FestivalYearService service) {
            return new FestivalYearController(service);
        }
    }

    @Test
    void listExposesOnlyPublicSummaryFields() throws Exception {
        when(service.getFestivals()).thenReturn(List.of(new FestivalListResponse(2, 2022, null)));
        mvc.perform(get("/api/festivals")).andExpect(status().isOk())
                .andExpect(jsonPath("$[0].editionNumber").value(2))
                .andExpect(jsonPath("$[0].year").value(2022))
                .andExpect(jsonPath("$[0].id").doesNotExist())
                .andExpect(jsonPath("$[0].createdAt").doesNotExist())
                .andExpect(jsonPath("$[0].updatedAt").doesNotExist());
    }

    @Test
    void detailAndMissingEditionUseExpectedHttpStatus() throws Exception {
        when(service.getFestival(2)).thenReturn(new FestivalDetailResponse(
                2, 2022, "테스트 전용", null, null, null, null, null, null));
        when(service.getFestival(99)).thenThrow(new ResponseStatusException(HttpStatus.NOT_FOUND));
        mvc.perform(get("/api/festivals/2")).andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("테스트 전용"))
                .andExpect(jsonPath("$.id").doesNotExist());
        mvc.perform(get("/api/festivals/99")).andExpect(status().isNotFound());
        mvc.perform(get("/api/festivals/invalid")).andExpect(status().isBadRequest());
    }

    @Test
    void corsAllowsLocalFrontendAndRejectsOtherOrigins() throws Exception {
        for (String origin : List.of("http://localhost:5173", "http://127.0.0.1:5173")) {
            mvc.perform(options("/api/festivals").header("Origin", origin)
                    .header("Access-Control-Request-Method", "GET"))
                    .andExpect(status().isOk())
                    .andExpect(header().string("Access-Control-Allow-Origin", origin));
        }
        mvc.perform(options("/api/festivals").header("Origin", "https://other.example.test")
                .header("Access-Control-Request-Method", "GET")).andExpect(status().isForbidden());
    }
}
