package com.example.demo.service;

import com.example.demo.entities.pendu;
import com.example.demo.repository.penduRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
public class penduService {

    private final penduRepo penduRepository;

    @Autowired
    public penduService(penduRepo penduRepository) {
        this.penduRepository = penduRepository;
    }

    @Transactional
    public void deleteById(Long id) {
        // Récupérer le numéro du mot à supprimer
        pendu motASupprimer = penduRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Mot non trouvé avec l'id : " + id));
        int numeroASupprimer = motASupprimer.getNumeroMot();

        // Supprimer le mot
        penduRepository.deleteById(id);

        // Mettre à jour les numéros des mots suivants
        List<pendu> motsSuivants = penduRepository.findAll().stream()
            .filter(m -> m.getNumeroMot() > numeroASupprimer)
            .sorted(Comparator.comparingInt(pendu::getNumeroMot))
            .collect(Collectors.toList());

        for (pendu mot : motsSuivants) {
            mot.setNumeroMot(mot.getNumeroMot() - 1);
            penduRepository.save(mot);
        }
    }

    public pendu save(pendu pendu) {
        if (pendu.getNumeroMot() == 0) {
            // Si c'est un nouveau mot, on lui attribue le prochain numéro disponible
            Integer maxNumero = penduRepository.findAll().stream()
                .mapToInt(p -> p.getNumeroMot())
                .max()
                .orElse(0);
            pendu.setNumeroMot(maxNumero + 1);
        }
        return penduRepository.save(pendu);
    }

    public Optional<pendu> findById(Long id) {
        return penduRepository.findById(id);
    }

    public Optional<pendu> findByNumeroMot(int numeroMot) {
        return penduRepository.findByNumeroMot(numeroMot);
    }

    public List<pendu> findAll() {
        return penduRepository.findAll();
    }

    public boolean existsByMot(String mot) {
        return penduRepository.existsByMotIgnoreCase(mot);
    }

    public long count() {
        return penduRepository.count();
    }
}
