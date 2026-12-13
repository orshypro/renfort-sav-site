# Renfort SAV — matrice de validation terrain

> Document de recherche interne. Il ne décrit pas une prestation disponible et n'autorise aucun contact. Ne saisir aucune donnée personnelle, aucun identifiant de dossier client, aucune pièce jointe ni aucun secret.

## Hypothèse à tester

Une petite entreprise pourrait vouloir déléguer une tâche administrative répétitive de suivi SAV dans ses outils actuels : repérer les dossiers sans responsable ou sans prochaine action, préparer une liste d'anomalies et laisser le responsable interne valider chaque suite.

Cette hypothèse n'est pas validée. Renfort SAV ne doit pas être présenté comme un logiciel supplémentaire ni comme un service déjà opérationnel.

## Guide d'entretien — 15 minutes

1. Décrire le dernier dossier SAV traité (sans nom, référence ni donnée personnelle).
2. Reconstituer les étapes réellement effectuées et les outils utilisés.
3. Identifier une ressaisie, attente, information manquante ou tâche de suivi répétée.
4. Quantifier fréquence et temps passé ; noter comment l'estimation est obtenue.
5. Vérifier si une fonction existante du logiciel pourrait déjà résoudre ce point.
6. Identifier ce qui pourrait être préparé par un renfort administratif sans décision technique, garantie, remboursement, délai ou contact client final.
7. Demander quelles données et quels accès seraient refusés ; privilégier un test fictif ou anonymisé.
8. Ne présenter aucune offre ni prix avant d'avoir compris le problème. Un intérêt poli n'est pas une intention d'achat.

## Matrice comparative — trois entretiens

| Critère | SAV-01 | SAV-02 | SAV-03 |
| --- | --- | --- | --- |
| Volume hebdomadaire (tranche) | À mesurer | À mesurer | À mesurer |
| Tâche précise observée | À mesurer | À mesurer | À mesurer |
| Fréquence hebdomadaire | À mesurer | À mesurer | À mesurer |
| Temps par occurrence et méthode d'estimation | À mesurer | À mesurer | À mesurer |
| Contournement manuel récurrent | À mesurer | À mesurer | À mesurer |
| Fonction équivalente testée dans l'outil actuel | À mesurer | À mesurer | À mesurer |
| Limite non couverte démontrée | À mesurer | À mesurer | À mesurer |
| Tâche délégable sans décision métier | À mesurer | À mesurer | À mesurer |
| Décideur demande à évaluer un pilote payant | Oui / Non | Oui / Non | Oui / Non |
| Contraintes de confidentialité identifiées | À mesurer | À mesurer | À mesurer |

## Règle de décision

- Continuer uniquement si au moins deux entreprises sur trois décrivent indépendamment la même tâche administrative, la quantifient et démontrent que leur outil actuel ne la couvre pas correctement.
- Signal commercial supplémentaire obligatoire : au moins un décideur demande explicitement à évaluer un pilote payant. Une simple curiosité ou une conversation acceptée ne compte pas.
- Abandonner ou reformuler si les problèmes sont différents, déjà couverts par l'outil, non quantifiés ou impossibles à déléguer avec un accès minimal.

## Garde-fous

- Aucun e-mail, appel, formulaire, rendez-vous ou message sans approbation explicite du porteur pour l'action ou le lot.
- Aucun contact avec les clients finaux ; aucun envoi ni modification dans le système du client.
- Aucun accès Gmail, CRM ou compte métier dans la phase de découverte.
- Aucun dossier réel ou donnée personnelle dans le prototype ; utiliser uniquement des exemples fictifs.
- Aucun pilote réel, prix, promesse de délai ou engagement avant immatriculation, vérification du cadre applicable, habilitations, confidentialité, coûts et capacité opérationnelle.

## État au 10 décembre 2026

Aucun entretien ni besoin solvable confirmé. La matrice est un outil de collecte future, pas une preuve de demande. Prochaine étape : obtenir l'approbation explicite d'un lot d'entretiens avant tout contact, puis remplir les trois colonnes uniquement avec des faits anonymisés.

## Mise à jour — 11 décembre 2026

Un exercice complémentaire entièrement fictif a été ajouté dans [research/synthetic-case-review.md](./synthetic-case-review.md), commit `5998738cd97ad0068820dff3bfa74e2391f84c16`. Il comporte cinq dossiers synthétiques, trois anomalies attendues et deux cas sans alerte. Le fichier a été relu sur GitHub après création. Il sert à vérifier la cohérence du protocole sans données personnelles ni action automatique.

Statut inchangé : aucune validation terrain, aucune intention d'achat, aucune capacité de traitement de dossiers réels. Prochaine amélioration utile : convertir ces règles en test déterministe automatisé, puis demander l'approbation d'un lot de trois entretiens avant tout contact.

## Revue de statut — 13 décembre 2026

- Relecture de `main/index.html` : la page publique conserve `noindex,nofollow`, le bandeau « phase d'étude » et l'indication explicite qu'aucune prestation n'est commercialisée. Elle ne doit pas être utilisée comme page de vente ni comme preuve d'un service disponible.
- Relecture de cette matrice et du script `research/check-synthetic-cases.mjs` sur la branche de recherche : les trois entretiens restent entièrement vierges. Le script est un exercice déterministe daté du 11 décembre 2026, sur cinq dossiers fictifs ; il n'est ni un test de dossiers réels ni une capacité de production.
- Aucun entretien, contact, rendez-vous, problème client quantifié ou intérêt pour un pilote payant n'a été vérifié au 13 décembre.
- Décision : conserver le gel du développement produit. Ne pas ajouter de backend, intégration ou automatisation avant un lot d'entretiens explicitement approuvé et des preuves de demande selon la règle de décision ci-dessus.
- Prochaine étape : obtenir l'approbation explicite d'un lot précis de trois entretiens ; ensuite seulement, qualifier les entreprises, vérifier leurs outils actuels et remplir la matrice avec des faits anonymisés.