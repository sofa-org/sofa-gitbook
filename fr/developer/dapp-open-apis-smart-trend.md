---
description: "Points d'accès de l'API dApp pour les produits Smart Trend : liste de RFQ recommandés, demande de cotation et probabilité de gain."
---

# Smart Trend

## Demande de liste RFQ Smart Trend recommandée

```http
GET rfq/smart-trend/recommended-list
```

**Paramètres d'entrée**

| **Nom du champ**       | **Requis**  | **Type** | **Description**                                         |
| -------------------- | ------------- | -------- | ------------------------------------------------------------ |
| vault              | true          | string   | Informations sur le contrat |
| chainId            | true          | int      | ID de la chaîne |

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 indique que le résultat retourné est normal |
| message        | string       | Message d'erreur retourné en cas d'exception |
| value          | list[object] | Comme indiqué ci-dessous |

Objet

| **Nom du champ**               | **Type**     | **Description**                                                                                   |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                        | number       | ID RFQ |
| chainId                      | int          | ID de la chaîne |
| vault                        | string       | Adresse du contrat |
| riskType                     | string       | Type de risque : PROTECTED, RISKY |
| direction | string | BULLISH,BEARISH |
| forCcy                       | string       | Devise sous-jacente |
| domCcy                       | string       | Paire de devises |
| depositCcy                   | string       | Devise de souscription |
| lowerBarrier                 | number       | Prix inférieur |
| upperBarrier                 | number       | Prix supérieur |
| depositAmount                | number       | Montant d'achat RFQ |
| expiry                       | number         | Horodatage d'expiration (par exemple, 1672387200) |
| timestamp                    | number         | Heure de déclenchement du prix actuel ; le prochain temps de début d'observation est calculé sur cette logique |
| feeRate             | object         | Taux de frais de trading et de règlement (facultatif) |
| leverageInfo             | object         | Informations sur le prêt (facultatif) |
| relevantDollarPrices             | list[object]        | Prix des tokens requis pour la conversion de prix RCH et le calcul des airdrops (facultatif) |
| amounts             | object         | Montants calculés (facultatif) |
| apyInfo             | object         | Informations annualisées, disponibles pour les produits non-Surge (facultatif) |
| oddsInfo             | object         | Informations sur les cotes, disponibles pour les produits Surge (facultatif) |
| quote                        | object       |                                                                                                   |
| \> anchorPrices               | list[string] | 20000000000, 30000000000 |
| \> makerCollateral            | string       | Montant de la garantie du Maker |
| \> totalCollateral            | string       | Montant total de la garantie (Taker+Maker) |
| \> collateralAtRisk | string       | Requis lorsque garanti (optionnel) |
| \> makerBalanceThreshold | string       | Seuil de solde du maker |
| \> deadline                   | number         | Horodatage d'expiration (par exemple, 1672387200) |
| \> makerWallet                | string       | Portefeuille du Maker (optionnel) |
| \> signature                  | string       | Signature (optionnel) |

**Exemple de demande**

```http
GET rfq/smart-trend/recommended-list?vault=xxxxxx
```

## Demande de cotation Smart Trend

- Remarques :
  - Veuillez ne pas transmettre l'adresse du portefeuille de l'utilisateur lors d'une simple demande de cotation.
  - L'adresse du portefeuille d'un utilisateur ne doit être transmise qu'au moment de la souscription.

```http
GET /rfq/smart-trend/quote
```

**Paramètres d'entrée**

| **Nom du champ**     | **Requis** | **Type** | **Description**                                                                                                        |
| ------------------ | ------------ | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| vault              | true         | string   | Informations sur le contrat |
| chainId            | true         | int      | ID de la chaîne |
| expiry             | true         | number     | Horodatage en secondes pour la date d'expiration, par exemple, 1672387200 |
| lowerBarrier       | true         | number   | Prix inférieur |
| upperBarrier       | true         | number   | Prix supérieur |
| depositAmount      | true         | number   | Montant d'achat RFQ |
| inputApyDefinition | true         | string   | Le code sous-jacent est Enum indiquant comment le rendement annuel en pourcentage (APY) est calculé : OptimusDefaultAPY, BinanceDntAPY, AaveLendingAPY |
| protectedApy       | false        | number   | Rendement annuel garanti (vide pour RISKY, requis pour protégé) |
| fundingApy         | false        | number   | Rendement annuel AAVE (vide pour RISKY, requis pour protégé) |
| takerWallet        | false        | string   | Informations sur l'adresse publique du portefeuille de l'enquêteur |

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 indique que le résultat de retour est normal |
| message        | string       | Message d'erreur renvoyé en cas d'exception |
| value          | object       | Comme indiqué ci-dessous |

Objet

| **Nom du champ**               | **Type**     | **Description**                                                                                   |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                        | number       | ID de la RFQ |
| vault                        | string       | Adresse du contrat |
| chainId                      | int          | ID de la chaîne |
| riskType                     | string       | Type de risque : PROTECTED, RISKY |
| direction                    | string       | BULLISH,BEARISH |
| forCcy                       | string       | Devise sous-jacente |
| domCcy                       | string       | Paire de devises |
| depositCcy                   | string       | Devise d'abonnement |
| lowerBarrier                 | number       | Prix inférieur |
| upperBarrier                 | number       | Prix supérieur |
| depositAmount                | number       | Montant d'achat de la RFQ |
| expiry                       | number         | Horodatage d'expiration (par exemple, 1672387200) |
| timestamp                    | number         | Heure de déclenchement du prix actuel ; le prochain temps de début d'observation est calculé sur cette logique |
| feeRate             | object         | Taux de frais de trading et de règlement (optionnel) |
| leverageInfo             | object         | Informations sur le prêt (optionnel) |
| relevantDollarPrices             | list[object]         | Prix des jetons requis pour la conversion de prix RCH et le calcul des airdrops (optionnel) |
| amounts             | object         | Montants calculés (optionnel) |
| apyInfo             | object         | Informations annualisées, disponibles pour les produits non-Surge (optionnel) |
| oddsInfo             | object         | Informations sur les cotes, disponibles pour les produits Surge (optionnel) |
| quote                        | object       |                                                                                                   |
| \> quoteId               | number |                                                                           |
| \> anchorPrices               | list[string] | 20000000000, 30000000000 |
| \> makerCollateral            | string       | Montant de la garantie du maker |
| \> totalCollateral            | string       | Montant total de la garantie (Taker+Maker) |
| \> collateralAtRisk | string       | Requis lorsque garanti (optionnel) |
| \> makerBalanceThreshold | string       | Seuil de solde du maker |
| \> deadline                   | number         | Horodatage d'expiration (par exemple, 1672387200) |
| \> makerWallet                | string       | Portefeuille du maker (optionnel) |
| \> signature                  | string       | Signature (optionnel) |

## Probabilité de gain Smart Trend

Probabilité de rester dans les limites jusqu'à l'expiration

```http
GET rfq/smart-trend/winning-probabilities
```

**Paramètres d'Entrée**

| **Nom du Champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| forCcy          | true         | string       | Monnaie sous-jacente |
| expiry          | true         | number     | Horodatage de deuxième niveau pour la date d'expiration, par exemple, 1672387200 |
| lowerBarrier       | true         | number   | Prix inférieur |
| upperBarrier       | true         | number   | Prix supérieur |

**Paramètres de Réponse**

| **Nom du Champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 indique que le résultat retourné est normal |
| message        | string       | Message d'erreur retourné en cas d'exception |
| value          | list[object] | Comme indiqué ci-dessous |

Objet

| **Nom du Champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| spotPrice | number | Prix au comptant |
| timestamp | number |  |
| probabilities | object | Probabilité de gain |


**Exemple de Demande**

```http
GET rfq/smart-trend/winning-probabilities?forCcy=BTC&expiry=xxxx&lowerStrike=xxx&upperStrike=xxx
```

**Réponse**

```json
{
    "code":0,
    "message":"",
    "value": {
        "spotPrice": 62121,
        "timestamp": 1727080594,
        "probabilities": {
            "probDntStayInRange": null,
            "probBullTrendItmLowerStrike": 0.4,
            "probBullTrendItmUpperStrike": 0.4,
            "probBearTrendItmLowerStrike": 0.6,
            "probBearTrendItmUpperStrike": 0.6
        }
    }
}
```
