package com.saurabh.server.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.saurabh.server.entity.Suvichar;

public interface SuvicharRepo extends JpaRepository<Suvichar, Long>{
	
}


//save()          → CREATE / UPDATE
//findAll()       → READ all
//findById()      → READ one
//deleteById()    → DELETE