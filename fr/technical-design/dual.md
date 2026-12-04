---
description: "Les produits Dual Currency permettent à un utilisateur d'effectuer un dépôt remboursé dans l'un de deux jetons, selon le niveau auquel le marché se règle, et de percevoir une prime pour…"
---

# Dual Currency

Les produits Dual Currency permettent à un utilisateur d'effectuer un dépôt remboursé dans l'un de deux jetons, selon le niveau auquel le marché se règle, et de percevoir une prime pour avoir accepté l'une ou l'autre issue. Ils conviennent aux utilisateurs qui sont prêts à acheter un jeton à un prix plus bas, ou à en vendre un à un prix plus élevé, et qui souhaitent être rémunérés pendant qu'ils attendent.

## Acheter bas et vendre haut

| **Direction** | **Vous déposez** | **Prix cible** | **Si le teneur de marché exerce** | **Sinon** |
| ------------- | --------------- | ---------------- | --------------------------------- | ------------- |
| Acheter bas | Le jeton de cotation (par exemple USDT ou crvUSD) | Inférieur au prix actuel | Vous recevez le jeton de base (par exemple $RCH ou CRV), acheté au prix cible | Vous récupérez votre dépôt |
| Vendre haut | Le jeton de base (par exemple $RCH ou CRV) | Supérieur au prix actuel | Vous recevez le jeton de cotation, vendu au prix cible | Vous récupérez votre dépôt |

Dans les deux cas, la prime vous reste acquise.

Les coffres Dual Currency sont actuellement actifs sur Ethereum pour les paires RCH/USDT et CRV/crvUSD. Les adresses sont répertoriées dans [Contrats de déploiement](../developer/contracts.md).

## Fonctionnement d'une position

1. **Ouverture.**  L'utilisateur choisit une échéance et un prix cible, puis accepte une cotation signée d'un teneur de marché. Le dépôt de l'utilisateur et la prime du teneur de marché sont verrouillés ensemble dans le coffre, et l'utilisateur reçoit un jeton de position ERC-1155 pour le montant combiné. La prime est donc payée d'avance et fait partie de la position dès le départ.
2. **Expiration.**  La position expire à l'heure d'échéance choisie.
3. **Fenêtre d'exercice.**  Pendant **2 heures après l'expiration**, le teneur de marché peut exercer tout ou partie de la position. Pour exercer, le teneur de marché paie l'autre jeton au prix cible et prend le montant correspondant du dépôt verrouillé.
4. **Remboursement.**  Une fois la fenêtre de 2 heures fermée, l'utilisateur demande le remboursement de la position. Le paiement correspond à la partie non exercée dans le jeton déposé, plus la partie exercée convertie au prix cible. Si seule une partie d'un produit a été exercée, chaque détenteur de ce produit est payé dans la même proportion des deux jetons.

La décision d'exercer appartient au teneur de marché ; le coffre ne lit aucun prix d'oracle pour les produits Dual Currency. Le prix cible et l'échéance sont fixés à l'ouverture de la position et ne peuvent plus être modifiés par la suite.

## Rendement des dépôts verrouillés

Les dépôts dans les coffres USDT, crvUSD et $RCH sont placés respectivement dans Aave, l'épargne Curve et le staking de $RCH pendant qu'ils sont verrouillés. Ce rendement est perçu en tant que frais de protocole, au lieu d'une déduction sur le paiement de l'utilisateur. Les dépôts en CRV sont conservés en CRV et des frais sont prélevés sur le paiement. Voir [Frais de protocole](fees.md) pour les détails.

## Airdrops de $RCH

Les trades Dual Currency donnent droit à des airdrops de $RCH. L'approximation de la prime et le poids de coffre utilisés pour Dual sont indiqués dans [Tokenomics](../tokenomics/README.md).

## Risques

- **Risque de conversion.**  Si la position est exercée, vous êtes remboursé dans l'autre jeton au prix cible, même si le marché a évolué bien au-delà de ce niveau entre-temps.
- **Blocage.**  Le dépôt ne peut pas être retiré avant l'expiration plus la fenêtre d'exercice de 2 heures.
- **Risque lié aux contrats intelligents et aux intégrations.**  Les dépôts reposent sur les contrats de coffre SOFA et, pour les coffres porteurs de rendement, sur Aave, Curve ou le staking de $RCH.
