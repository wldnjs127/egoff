package com.egoff.domain.screening.controller;

import com.egoff.domain.screening.dto.ScreeningSessionResponse;
import com.egoff.domain.screening.service.ScreeningService;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/festivals")
@CrossOrigin(origins = {"${FRONTEND_ORIGIN:http://localhost:5173}", "http://127.0.0.1:5173"})
public class ScreeningController {

    private final ScreeningService service;

    public ScreeningController(ScreeningService service) {
        this.service = service;
    }

    @GetMapping("/{editionNumber}/screenings")
    public List<ScreeningSessionResponse> getScreenings(@PathVariable("editionNumber") Integer editionNumber) {
        return service.getSchedule(editionNumber);
    }
}
