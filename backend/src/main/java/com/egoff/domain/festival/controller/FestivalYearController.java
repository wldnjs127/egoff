package com.egoff.domain.festival.controller;

import com.egoff.domain.festival.dto.FestivalDetailResponse;
import com.egoff.domain.festival.dto.FestivalListResponse;
import com.egoff.domain.festival.service.FestivalYearService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/festivals")
public class FestivalYearController {

    private final FestivalYearService service;

    public FestivalYearController(FestivalYearService service) {
        this.service = service;
    }

    @GetMapping
    public List<FestivalListResponse> getFestivals() {
        return service.getFestivals();
    }

    @GetMapping("/{editionNumber}")
    public FestivalDetailResponse getFestival(@PathVariable("editionNumber") Integer editionNumber) {
        return service.getFestival(editionNumber);
    }
}
