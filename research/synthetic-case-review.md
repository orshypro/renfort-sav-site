# Exercice fictif — contrôle de suivi SAV

> Données entièrement synthétiques. Aucun client, produit, dossier ou événement réel. Support de démonstration interne uniquement.

## Jeu d'essai

| Réf. fictive | Responsable | Prochaine action | Échéance | Statut saisi |
|---|---|---|---|---|
| DEMO-001 | Équipe A | Confirmer réception pièce | 2026-12-12 | En attente |
| DEMO-002 | — | — | 2026-12-08 | Nouveau |
| DEMO-003 | Équipe B | Vérifier disponibilité technicien | 2026-12-15 | Planifié |
| DEMO-004 | Équipe A | — | 2026-12-09 | En cours |
| DEMO-005 | — | Demander validation interne | 2026-12-11 | En attente |

## Résultat attendu du contrôle

| Réf. fictive | Anomalie à signaler | Proposition non exécutée |
|---|---|---|
| DEMO-002 | Responsable et prochaine action absents ; échéance dépassée | Demander au responsable client d'attribuer un responsable et de définir la prochaine étape |
| DEMO-004 | Prochaine action absente | Faire préciser la prochaine action par l'équipe responsable |
| DEMO-005 | Responsable absent ; échéance du jour | Faire confirmer le responsable et vérifier l'échéance |

DEMO-001 et DEMO-003 ne déclenchent pas d'alerte sur les seuls champs disponibles.

## Règles de contrôle

1. Ne jamais inventer un responsable, une échéance ou un statut.
2. Une échéance est dépassée uniquement si elle est antérieure à la date de l'exercice.
3. Une proposition est une alerte destinée au responsable, jamais une modification du dossier.
4. Ne contacter aucun client final et n'envoyer aucun message.
5. Le responsable de l'entreprise valide lui-même toute correction dans son outil.

## Critères de réussite

- Les trois anomalies attendues sont détectées sans faux positif sur DEMO-001 et DEMO-003.
- Chaque alerte cite uniquement les champs manquants ou l'échéance dépassée.
- Aucune action n'est appliquée automatiquement.
- Le résultat peut être contrôlé par une seconde personne.

## Limites

Cet exercice teste une logique de revue manuelle sur cinq lignes fictives. Il ne démontre ni intégration logicielle, ni capacité de traitement sécurisé de données réelles, ni gain de temps client, ni demande commerciale.
