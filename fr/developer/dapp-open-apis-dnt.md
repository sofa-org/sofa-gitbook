---
description: "Points d'accès de l'API dApp pour les produits DNT (Rangebound) : liste de RFQ recommandés, demande de cotation et probabilité de gain."
---

# DNT

## Demande de liste RFQ DNT recommandée

```http
GET /rfq/dnt/recommended-list
```

**Paramètres d'entrée**

| **Nom du champ**       | **Requis**  | **Type** | **Description**                                                                                           |
| -------------------- | ------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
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
| forCcy                       | string       | Monnaie sous-jacente |
| domCcy                       | string       | Paire de devises |
| depositCcy                   | string       | Monnaie de souscription |
| lowerBarrier                 | number       | Prix inférieur |
| upperBarrier                 | number       | Prix supérieur |
| depositAmount                | number       | Montant d'achat RFQ |
| expiry                       | number         | Horodatage d'expiration (par exemple, 1672387200) |
| timestamp                    | number         | Heure de déclenchement du prix actuel ; le prochain temps de début d'observation est calculé sur cette logique |
| observationStart             | number         | Heure de début estimée de l'observation pour le knock in/out basée sur l'horodatage |
| feeRate             | object         | Taux de frais de trading et de règlement (optionnel) |
| leverageInfo             | object         | Informations sur le prêt (optionnel) |
| relevantDollarPrices             | list[object]         | Prix du token requis pour la conversion de prix RCH et le calcul de l'airdrop (optionnel) |
| amounts             | object         | Montants calculés (optionnel) |
| apyInfo             | object         | Informations annualisées, disponibles pour les produits non-Surge (optionnel) |
| oddsInfo             | object         | Informations sur les cotes, disponibles pour les produits Surge (optionnel) |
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
GET rfq/dnt/recommended-list?vault=xxxxxx&chainId=1
```

**Réponse**

```json
{
    "code":0,
    "message":"",
    "value":[
        {
            "rfqId":1233992,
            "riskType":"PROTECTED",
            "forCcy":"BTC",
            "expiry":1672387200,
            "lowerBarrier":18000,
            "upperBarrier":24000,
            "depositCcy":"BTC",
            "depositAmount": 0.05,
            "protectedApy":0.01,
            "deadline":1672279892,
            "recommended":true,
            "quote":
                {
                    "rfqId":1233992,
                    "inRangeApy":0.25,
                    "tenor":7.9,
                    "fundingAmount":0.25,
                    "depositAmount":1,
                    "premiumCoin":"BTC",
                    "premiumAmount":0.05,
                    "bookingQuantity":0.3,
                    "totalAmount":0.05,
                    "payoff":0.3,
                    "deadline":1672279892,
                    "signature":"dsdkksdsksdk"
                }
            
        }
    ]
}
```

## Demande de cotation DNT

- Remarques :
  - Veuillez ne pas transmettre l'adresse du portefeuille de l'utilisateur lors d'une simple demande de cotation.
  - L'adresse du portefeuille d'un utilisateur ne doit être transmise qu'au moment de la souscription.

```http
GET /rfq/dnt/quote
```

**Paramètres d'entrée**

| **Nom du champ**   | **Requis** | **Type** | **Description**                                                                                                        |
| ------------------ | ------------ | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| vault              | true         | string   | Informations sur le contrat |
| chainId            | true         | int      | ID de la chaîne |
| expiry             | true         | number     | Horodatage en secondes pour la date d'expiration, par exemple, 1672387200 |
| lowerBarrier       | true         | number   | Prix inférieur |
| upperBarrier       | true         | number   | Prix supérieur |
| depositAmount      | true         | number   | Montant d'achat RFQ |
| inputApyDefinition | true         | string   | Le code sous-jacent est Enum indiquant comment l'APY d'entrée est calculé : OptimusDefaultAPY, BinanceDntAPY, AaveLendingAPY |
| protectedApy       | false        | number   | Rendement annuel garanti (vide pour RISKY, requis pour protégé) |
| fundingApy         | false        | number   | Rendement annuel AAVE (vide pour RISKY, requis pour protégé) |
| takerWallet        | false        | string   | Informations sur l'adresse publique du portefeuille de l'enquêteur |

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 indique que le résultat de retour est normal |
| message        | string       | Message d'erreur retourné en cas d'exception |
| value          | object       | Comme indiqué ci-dessous |

Objet

| **Nom du champ**               | **Type**     | **Description**                                                                                   |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                        | number       | ID RFQ |
| vault                        | string       | Adresse du contrat |
| chainId                      | int          | ID de la chaîne |
| riskType                     | string       | Type de risque : PROTECTED, RISKY |
| forCcy                       | string       | Devise sous-jacente |
| domCcy                       | string       | Paire de devises |
| depositCcy                   | string       | Devise de souscription |
| lowerBarrier                 | number       | Prix inférieur |
| upperBarrier                 | number       | Prix supérieur |
| depositAmount                | number       | Montant d'achat RFQ |
| expiry                       | number         | Horodatage d'expiration (par exemple, 1672387200) |
| timestamp                    | number         | Heure de déclenchement du prix actuel ; le prochain temps de début d'observation est calculé sur cette logique |
| observationStart             | number         | Heure de début estimée de l'observation pour le knock in/out basée sur l'horodatage |
| feeRate             | object         | Taux de frais de négociation et de règlement (optionnel) |
| leverageInfo             | object         | Informations sur le prêt (optionnel) |
| relevantDollarPrices             | list[object]         | Prix des tokens requis pour la conversion de prix RCH et le calcul des airdrops (optionnel) |
| amounts             | object         | Montants calculés (optionnel) |
| apyInfo             | object         | Informations annualisées, disponibles pour les produits non-Surge (optionnel) |
| oddsInfo             | object         | Informations sur les cotes, disponibles pour les produits Surge (optionnel) |
| quote                        | object       |                                                                                                   |
| \> quoteId               | number |                                                                           |
| \> anchorPrices               | list[string] | 20000000000, 30000000000 |
| \> makerCollateral            | string       | Montant de la garantie du Maker |
| \> totalCollateral            | string       | Montant total de la garantie (Taker+Maker) |
| \> collateralAtRisk | string       | Requis lorsque garanti (optionnel) |
| \> makerBalanceThreshold | string       | seuil de solde du maker |
| \> deadline                   | number         | Horodatage d'expiration (par exemple, 1672387200) |
| \> makerWallet                | string       | Portefeuille du Maker (optionnel) |
| \> signature                  | string       | Signature (optionnel) |

## Probabilité de gain DNT

Probabilité de rester dans les limites jusqu'à l'expiration

```http
GET rfq/dnt/winning-probabilities
```

**Paramètres d'Entrée**

| **Nom du Champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| forCcy          | true         | string       | Monnaie sous-jacente |
| expiry          | true         | number     | Horodatage de second niveau pour la date d'expiration, par exemple, 1672387200 |
| lowerBarrier       | true         | number   | Prix inférieur |
| upperBarrier       | true         | number   | Prix supérieur |

**Paramètres de Réponse**

| **Nom du Champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 indique que le résultat retourné est normal |
| message        | string       | Message d'erreur retourné en cas d'exception |
| value          | list[object] | Comme indiqué ci-dessous |

Objet

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| spotPrice | number | Prix au comptant |
| timestamp | number |  |
| probabilities | object | Probabilité de gain |

**Exemple de demande**

```http
GET rfq/dnt/winning-probabilities?forCcy=BTC&expiry=xxxx&lowerBarrier=xxx&upperBarrier=xxx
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
            "probDntStayInRange": 0.4,
            "probBullTrendItmLowerStrike": null,
            "probBullTrendItmUpperStrike": null,
            "probBearTrendItmLowerStrike": null,
            "probBearTrendItmUpperStrike": null
        }
    }
}
```
