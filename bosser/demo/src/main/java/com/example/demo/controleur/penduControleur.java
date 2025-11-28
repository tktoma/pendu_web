package com.example.demo.controleur;

import com.example.demo.entities.pendu;
import com.example.demo.service.penduService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


import java.util.HashMap;
import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/pendu")
public class penduControleur {

    @Autowired
    private penduService penduService;

    @PostMapping("/save")
    @ResponseBody
    public pendu savePendu(@RequestParam("mot") String mot) {
        pendu newPendu = new pendu();
        newPendu.setMot(mot);
        // Le numéro sera automatiquement attribué dans le service
        return penduService.save(newPendu);
    }

    @PutMapping("/update/{numero}")
    public pendu updatePendu(@PathVariable int numero, @RequestParam("mot") String mot) {
        return penduService.findByNumeroMot(numero).map(existingPendu -> {
            existingPendu.setMot(mot);
            // On conserve le même numéro lors de la mise à jour
            return penduService.save(existingPendu);
        }).orElseThrow(() -> new RuntimeException("Mot non trouvé avec le numéro : " + numero));
    }

    @DeleteMapping("/delete/{numero}")
    public void deletePendu(@PathVariable int numero) {
        pendu penduASupprimer = penduService.findByNumeroMot(numero)
            .orElseThrow(() -> new RuntimeException("Aucun mot trouvé avec le numéro : " + numero));
        penduService.deleteById(penduASupprimer.getId());
    }

    @GetMapping("/all")
    public List<pendu> getAllPendu() {
        // Retourne la liste triée par numéro de mot
        return penduService.findAll();
    }


    @GetMapping("/get/{numero}")
    public pendu getPendu(@PathVariable int numero) {
        return penduService.findByNumeroMot(numero)
            .orElseThrow(() -> new RuntimeException("Aucun mot trouvé avec le numéro : " + numero));
    }

    @GetMapping("/random")
    public pendu getRandomPendu() {
        List<pendu> mots = penduService.findAll();
        if (mots.isEmpty()) {
            throw new RuntimeException("Aucun mot disponible");
        }
        int randomIndex = (int) (Math.random() * mots.size());
        return mots.get(randomIndex);
    }

    @PostMapping("/import")
    public Map<String, Object> importerMots(@RequestBody Map<String, List<String>> request) {
        List<String> mots = request.get("mots");
        if (mots == null || mots.isEmpty()) {
            throw new RuntimeException("Aucun mot à importer");
        }

        int nbMotsAjoutes = 0;
        for (String mot : mots) {
            try {
                // Vérifier si le mot existe déjà
                if (!penduService.existsByMot(mot)) {
                    pendu nouveauMot = new pendu();
                    nouveauMot.setMot(mot);
                    // Le numéro sera attribué automatiquement
                    penduService.save(nouveauMot);
                    nbMotsAjoutes++;
                }
            } catch (Exception e) {
                // En cas d'erreur, on continue avec les mots suivants
                System.err.println("Erreur lors de l'ajout du mot: " + mot + ", erreur: " + e.getMessage());
            }
        }

        Map<String, Object> response = new HashMap<>();
        response.put("nbMotsAjoutes", nbMotsAjoutes);
        response.put("nbMotsTotal", penduService.count());

        return response;
    }
}
