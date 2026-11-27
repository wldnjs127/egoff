package com.egoff.domain.content.controller;

import com.egoff.domain.content.dto.ContentResponse;
import com.egoff.domain.content.service.ContentService;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/contents")
@CrossOrigin(origins = {"${FRONTEND_ORIGIN:http://localhost:5173}", "http://127.0.0.1:5173"})
public class ContentController {
    private final ContentService service;
    public ContentController(ContentService service) { this.service = service; }
    @GetMapping
    public List<ContentResponse> getContents(@RequestParam(name = "category", required = false) String category) {
        return service.getContents(category);
    }
    @GetMapping("/{id}")
    public ContentResponse getContent(@PathVariable("id") Long id) { return service.getContent(id); }
}
