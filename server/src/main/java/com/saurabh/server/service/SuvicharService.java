package com.saurabh.server.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.saurabh.server.entity.Suvichar;
import com.saurabh.server.repository.SuvicharRepo;

@Service
public class SuvicharService {
	
	private final SuvicharRepo suvicharRepo;
	public SuvicharService(SuvicharRepo suvicharRepo) {
		this.suvicharRepo = suvicharRepo;
	}
	
	public Suvichar createSuvichar(Suvichar suvichar) {
		return suvicharRepo.save(suvichar);
	}
	
	public List<Suvichar> getAllSuvichars() {
		return suvicharRepo.findAll();
	}
	
	public Suvichar updateSuvichar(Long id, Suvichar suvichar) {
		Suvichar existing = suvicharRepo.findById(id).orElseThrow(() -> new RuntimeException("suvichar not found"));
		existing.setText(suvichar.getText());
		existing.setAuthor(suvichar.getAuthor());
		
		return suvicharRepo.save(existing);
	}
	
	public Suvichar deleteSuvichar(Long id) {
		Suvichar existing = suvicharRepo.findById(id).orElseThrow(() -> new RuntimeException("suvichar not found with this id"));
		suvicharRepo.deleteById(id);
		return existing;
	}
	
	
	
	
}
