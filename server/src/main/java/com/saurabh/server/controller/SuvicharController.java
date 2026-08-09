package com.saurabh.server.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.saurabh.server.entity.Suvichar;
import com.saurabh.server.service.SuvicharService;

@RestController
@RequestMapping("/api/suvichars")
//@CrossOrigin(origins = "http://localhost:4200")
@CrossOrigin(origins = "https://mood-swing-inky.vercel.app")
public class SuvicharController {
	private final SuvicharService suvicharService;
	public SuvicharController(SuvicharService suvicharService) {
		this.suvicharService = suvicharService;
	}
	
	//create
	@PostMapping
	public Suvichar createSuvichar(@RequestBody Suvichar suvichar) {
		return suvicharService.createSuvichar(suvichar);
	}
	
	@GetMapping
	public List<Suvichar> getAllSuvichars() {
		return suvicharService.getAllSuvichars();
	}
	
	@PutMapping("/{id}")
	public Suvichar updateSuvichar(@PathVariable Long id, @RequestBody Suvichar suvichar) {
		return suvicharService.updateSuvichar(id, suvichar);
	}
	@DeleteMapping("/{id}")
	public Suvichar deleteSuvichar(@PathVariable Long id) {
		return suvicharService.deleteSuvichar(id);
	}
}
