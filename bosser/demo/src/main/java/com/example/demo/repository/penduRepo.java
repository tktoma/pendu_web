package com.example.demo.repository;

import com.example.demo.entities.pendu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface penduRepo extends JpaRepository<pendu, Long> {


    // Find a pendu by its ID
    Optional<pendu> findById(Long id);

    // Check if a pendu exists by ID
    boolean existsById(Long id);

    // Save a pendu entity
    <S extends pendu> S save(S entity);

    // Find a pendu by its numeroMot
    Optional<pendu> findByNumeroMot(int numeroMot);

    // Delete a pendu by ID
    void deleteById(Long id);
    
    // Check if a word already exists (case-insensitive)
    boolean existsByMotIgnoreCase(String mot);

}
