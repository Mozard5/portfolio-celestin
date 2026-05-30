---
title: "Infrastructure Réseau d'Entreprise"
description: "Conception et simulation d'une infrastructure réseau complète pour une PME incluant VLAN, routage inter-VLAN, DHCP et sécurité périmétrique."
category: "network"
technologies:
  - "Cisco Packet Tracer"
  - "VLAN"
  - "OSPF"
  - "DHCP"
  - "ACL"
date: "2024-03"
githubUrl: "https://github.com/celestinsoumaoro/reseau-entreprise"
featured: true
---

## Contexte

Ce projet simule l'infrastructure réseau complète d'une PME avec 3 sites interconnectés. L'objectif est de concevoir une architecture robuste, sécurisée et évolutive.

## Architecture

- **Site principal** : Conakry (40 postes)
- **Site secondaire** : Kindia (15 postes)
- **Site distant** : Mamou (10 postes)

## Technologies utilisées

- Segmentation par VLAN (RH, Commercial, IT, Direction)
- Routage inter-VLAN avec routeurs Cisco 2911
- Protocole OSPF pour le routage dynamique entre sites
- Serveur DHCP centralisé
- Pare-feu et ACL pour la sécurité

## Résultats

Architecture fonctionnelle permettant d'isoler les flux entre départements tout en maintenant la connectivité inter-sites via des tunnels VPN sécurisés.
