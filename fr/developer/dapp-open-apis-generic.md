---
description: "Points d'accès partagés de l'API dApp : notification de trade, prix d'exercice et échéances, APY, positions et transactions du portefeuille, et historique des airdrops de ."
---

# Interface générique

## Supprimer RFQ

Supprimez le RFQ qui a été enregistré sur la chaîne

```http
POST rfq/remove
```

**Paramètres d'entrée**

| **Nom du champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| rfqId          | true         | number       | . |

**Exemple de demande**

```json
{  
"rfqId":123456  
}
```

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 indique que le résultat de retour est normal |
| message        | string       | Message d'erreur retourné en cas d'exception |
| value          | object       | . |


## Notification de transaction

```http
POST rfq/trade
```

**Paramètres d'entrée**

| **Nom du champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| quotes | true | list[object] |   |
| \> rfqId | true | number |     |
| \> quoteId | true | number |     |
| \> txId | true | string | Hachage de la transaction |
| code | false | string | Code d'invitation |
| walletType | false | string | Type de portefeuille, tel que MetaMask, OKX Wallet, Coinbase, etc. |

**Exemple de demande**

```json
{
    "quotes": [
        {
            "rfqId": 123456,
            "quoteId": 333,
            "txId": "adsswe"
        }
    ],
    "code": "adsswe"
}
```

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 indique que le résultat de retour est normal |
| message        | string       | Message d'erreur retourné en cas d'exception |
| value          | object       | . |

## Liste des strikes

```http
GET rfq/strike-list
```

**Paramètres d'entrée**

| **Nom du champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| indexPrice | true | number |  |
| forCcy | false | string | Pour la paire de trading BTC-USDT, entrez BTC ici ; si non fourni, la configuration par défaut sera utilisée. |
| domCcy | false | string | Pour la paire de trading BTC-USDT, entrez USDT ici ; si non fourni, cela par défaut à USDT. |


**Exemple de demande**

```json
{  
"indexPrice": 3750.8,  
"forCcy": "WBTC"  
}
```

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| strikes | list[number] | Liste de prix d'exercice recommandée par défaut |

## Liste des expirations

```http
GET rfq/expiry-list
```

**Paramètres d'entrée**

| **Nom du champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| vault | true | string | Adresse du contrat |
| chainId | true | int | ID de la chaîne |


**Exemple de requête**

```json
{  
"vault": "XXXXXXXXXXXXXX",  
"chainId": 1  
}
```

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| timestamp | number | Heure de début de référence en secondes timestamp |
| expiries | list[number] | Liste des expirations prises en charge en secondes timestamp, par exemple, 1672387200 |

## Aave apy

```http
GET rfq/aave-apy
```

**Paramètres d'entrée**

| **Nom du champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| chainId | true | number |     |
| ccy | true | string | USDT |

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | ID de la chaîne |
| ccy | string | Devise de dépôt |
| avgApy | string | APY moyen enregistré sur la chaîne au cours des 30 derniers jours |
| currentApy | string | Dernier APY AAVE |
| apyUsed | string | L'APY réellement utilisé dans SofaServer pour estimer les revenus d'intérêts futurs |
| apyDefinition | string | Définition de calcul correspondant à l'APY |

**Exemple de réponse**

```json
{  
"chainId": 1,  
"ccy":"USDT",  
"avgApy":"0.23442",  
"currentApy":"0.23442",  
"apyUsed":"0.23442",  
"apyDefinition":"AAVE_LENDING_APY"  
}
```

## Apy

```http
GET rfq/apy
```

**Paramètres d'entrée**

| **Nom du champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| chainId | true | number |     |
| ccy | true | string | USDT |
| apyDefinition | false | string | Définition du calcul correspondant à l'APY ; par défaut AaveLendingApy |


**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | ID de la chaîne |
| ccy | string | Devise de dépôt |
| avgApy | string | APY moyen enregistré sur la chaîne au cours des 30 derniers jours |
| currentApy | string | Dernier APY |
| apyUsed | string | L'APY effectivement utilisé dans SofaServer pour estimer les revenus d'intérêts futurs |
| apyDefinition | string | Définition du calcul correspondant à l'APY |

**Exemple de réponse**

```json
{  
"chainId": 1,  
"ccy":"USDT",  
"avgApy":"0.23442",  
"currentApy":"0.23442",  
"apyUsed":"0.23442",  
"apyDefinition":"AAVE_LENDING_APY"  
}
```

## Obtenir les positions de portefeuille

```http
POST /rfq/position-list
```

**Paramètres d'entrée**

| **Nom du champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | Ensemble d'adresses de contrats ; si non fourni, tous les contrats seront interrogés. |
| claimed | false | boolean | Indique s'il a été échangé ; si non fourni, les positions de tous les statuts seront interrogées. |
| expired | false | boolean | Indique s'il a expiré ; si non fourni, les positions de tous les statuts seront interrogées. |
| concealed | false | boolean | Indique s'il est caché ; si non fourni, les positions de tous les statuts seront interrogées. |
| positiveReturn | false | boolean | Indique si le montant de rachat est supérieur à 0 ; si non fourni, toutes les positions seront interrogées. |
| positiveProfit | false | boolean | Indique si le retour dépasse le principal ; si non fourni, toutes les positions seront interrogées. |
| limit | false | Int | Nombre de requêtes ; par défaut 100, maximum 300. |
| startDateTime | false | number | Horodatage correspondant en secondes (inclus), par exemple, 1672387200. |
| endDateTime | false | number | Horodatage correspondant en secondes (inclus), par exemple, 1672387200. |
| orderBy | false | string | "createdAt" ou "return", méthode de tri : "createdAt" (heure de mise à jour, par défaut) ou "return" (retours). |
| orderDirection | false | string | "desc" ou "asc", par défaut "desc" (ordre décroissant). |
| wallet | false | string | Adresse de portefeuille (si vide, toutes les adresses de portefeuille sont interrogées). |

Note : Si le nombre de résultats dépasse 300 dans la plage de `startDateTime` et `endDateTime` spécifiée, le polling peut être utilisé (dans ce cas, `orderBy` doit être défini sur `"createdAt"`) pour continuer à interroger. Le paramètre `endDateTime` pour la n-ième requête de polling doit être défini sur le `createdAt` du dernier enregistrement du résultat de polling (n-1). Après avoir récupéré toutes les données, les doublons doivent être supprimés en fonction du champ `id`.

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | Comme indiqué ci-dessous |

Objet

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string | ID du produit correspondant à la position (correspond à `productId` dans les données de The Graph). Cet ID est unique dans la dimension chaîne + coffre et peut être utilisé pour interroger les soldes de position. |
| positionId | string | ID de la position, qui est unique dans la dimension chaîne. |
| product | object | Informations sur le produit. |
| wallet | string | Adresse de portefeuille. |
| createdAt | number | Horodatage correspondant en secondes, par exemple, 1672387200. |
| updatedAt | number | Horodatage correspondant en secondes, par exemple, 1672387200. |
| claimed | boolean | Indique si la position a été échangée. |
| takerAllocationRate | number | Basé sur le temps de calcul, estime la proportion que le propriétaire peut prendre du pool de paris. Avant l'expiration, il s'agit d'une valeur estimée. |
| triggerTime | number | Pour Rangebound, le premier temps de rupture ; pour non-Rangebound, le temps de règlement, en secondes. |
| triggerPrice | number | Pour Rangebound, le premier prix de rupture ; pour non-Rangebound, le prix de règlement. |
| feeRate | object | Taux de frais. |
| leverageInfo | object | Informations sur le prêt (facultatif). |
| relevantDollarPrices | list[object] | Prix des tokens requis pour la conversion de prix RCH et le calcul de l'airdrop. |
| amounts | object | Montants calculés. |
| apyInfo | object | Informations annualisées, disponibles pour les produits non-Surge. |
| oddsInfo | object | Informations sur les cotes, disponibles pour les produits Surge. |
| claimParams | object | Informations sur les paramètres de réclamation. |

**Exemple de réponse**

```json
{
    "value": [{
        ...
    }]
}
```

## Obtenir les transactions de portefeuille

```http
POST /rfq/transaction-list
```

**Paramètres d'entrée**

| **Nom du champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | Ensemble d'adresses de contrat ; si non fourni, tous les contrats seront interrogés. |
| limit | false | Int | Nombre de requêtes ; par défaut 100, maximum 300. |
| startDateTime | false | number | Horodatage correspondant en secondes (inclus), par exemple, 1672387200. |
| endDateTime | false | number | Horodatage correspondant en secondes (inclus), par exemple, 1672387200. |
| orderDirection | false | string | "desc" ou "asc", par défaut "desc" (ordre décroissant). |
| taker | false | string | Adresse du portefeuille du preneur |
| maker | false | string | Adresse du portefeuille du créateur |
| claimParams | false | object | Les paramètres de rachat, correspondant au champ claimParams dans les données de la liste de positions. |
| hash | false | string | Hash de la transaction |

Remarque : Les paramètres taker, maker et claimParams peuvent être utilisés pour une requête conjointe afin de trouver les enregistrements de trade correspondants à une position (une position peut correspondre à plusieurs trades) (tous les paramètres ne sont pas requis).
Si le nombre de résultats dépasse 300 dans la plage de `startDateTime` et `endDateTime` spécifiée, le polling peut être utilisé (dans ce cas, `orderBy` doit être défini sur `"createdAt"`) pour continuer à interroger. Le paramètre `endDateTime` pour la n-ième requête de polling doit être défini sur le `createdAt` du dernier enregistrement du résultat de polling (n-1). Après avoir récupéré toutes les données, les doublons doivent être supprimés en fonction du champ `id`.

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | Comme indiqué ci-dessous |

Objet

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string |  |
| hash | string | Hash de la transaction |
| takerWallet | string | Adresse du portefeuille du preneur. |
| makerWallet | string | Adresse du portefeuille du créateur. |
| product | object | Informations sur le produit. |
| createdAt | number | Horodatage correspondant en secondes, par exemple, 1672387200. |
| takerAllocationRate | number | En fonction du temps de calcul, estime la proportion que le propriétaire peut prendre du pool de paris. Avant l'expiration, il s'agit d'une valeur estimée. |
| triggerTime | number | Pour Rangebound, le premier moment de rupture ; pour non-Rangebound, le moment de règlement, en secondes. |
| triggerPrice | number | Pour Rangebound, le premier prix de rupture ; pour non-Rangebound, le prix de règlement. |
| feeRate | object | Taux de frais. |
| leverageInfo | object | Informations sur le prêt (optionnel). |
| relevantDollarPrices | list[object] | Prix des tokens nécessaires pour la conversion de prix RCH et le calcul des airdrops. |
| amounts | object | Montants calculés. |
| apyInfo | object | Informations annualisées, disponibles pour les produits non-Surge. |
| oddsInfo | object | Informations sur les cotes, disponibles pour les produits Surge. |

**Exemple de réponse**

```json
{
    "value": [{
        ...
    }]
}
```

## Masquer les positions de perte

```http
POST rfq/position/conceal
```

**Paramètres d'entrée**

| **Nom du champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| chainId | true | int | ID de la chaîne |
| positionIds | true | List[string] | liste des positionId, jusqu'à 20 |

**Exemple de requête**

```json
{
    "positionIds": [
        "aaaa","bbbb"
    ],
    "chainId": 1
}
```

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 indique que le résultat retourné est normal |
| message        | string       | Message d'erreur retourné en cas d'exception |
| value          | object       | . |


## Obtenir les transactions en attente

Ceci vise principalement à résoudre le problème de synchronisation des données de position sous-jacentes. Les données récupérées ici peuvent disparaître (en raison de la concurrence des forks de blockchain).

```http
POST rfq/transactions/pending
```

**Paramètres d'entrée**

| **Nom du champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | Ensemble d'adresses de contrats ; si non fourni, tous les contrats seront interrogés. |
| taker | false | string | Adresse du portefeuille du preneur |
| maker | false | string | Adresse du portefeuille du créateur |

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | Comme indiqué ci-dessous |

Objet

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string |  |
| hash | string | Hash de la transaction |
| takerWallet | string | adresse du portefeuille du preneur. |
| makerWallet | string | adresse du portefeuille du créateur. |
| product | object | Informations sur le produit. |
| createdAt | number | Horodatage correspondant en secondes, par exemple, 1672387200. |
| takerAllocationRate | number | En fonction du temps de calcul, estime la proportion que le propriétaire peut prendre du pool de paris. Avant l'expiration, il s'agit d'une valeur estimée. |
| triggerTime | number | Pour Rangebound, le premier temps de rupture ; pour non-Rangebound, le temps de règlement, en secondes. |
| triggerPrice | number | Pour Rangebound, le premier prix de rupture ; pour non-Rangebound, le prix de règlement. |
| feeRate | object | Taux de frais. |
| leverageInfo | object | Informations sur le prêt (facultatif). |
| relevantDollarPrices | list[object] | Prix des tokens nécessaires pour la conversion de prix RCH et le calcul des airdrops. |
| amounts | object | Montants calculés. |
| apyInfo | object | Informations annualisées, disponibles pour les produits non-Surge. |
| oddsInfo | object | Informations sur les cotes, disponibles pour les produits Surge. |


## Obtenir l'historique des airdrops RCH

```http
GET rfq/airdrop/history
```

**Paramètres d'entrée**

| **Nom du champ** | **Requis** | **Type** | **Description** |
| --- | --- | --- | --- |
| wallet | true | string | Adresse du portefeuille |
| startDateTime | true | number | Horodatage correspondant en secondes (inclus), par exemple, 1672387200. |
| endDateTime | true | number | Horodatage correspondant en secondes (inclus), par exemple, 1672387200. |
| orderBy | false | string | "dateTime" ou "rch", méthode de tri : "dateTime" (temps d'airdrop, par défaut) ou "rch" (montant). |
| orderDirection | false | string | "desc" ou "asc", par défaut "desc" (ordre décroissant). |

**Paramètres de réponse**

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | Comme indiqué ci-dessous |

Objet

| **Nom du champ** | **Type**     | **Description**                                |
| -------------- | ------------ | ---------------------------------------------- |
| dateTime | long | L'horodatage actuel en secondes, par exemple, 1672387200. |
| wallet | string | Adresse du portefeuille |
| volume | string | volume de trading |
| rch | string | Montant de l'airdrop, la valeur brute, doit être divisée par 1e18 |
| merkleProof | string | Preuve de Merkle |
