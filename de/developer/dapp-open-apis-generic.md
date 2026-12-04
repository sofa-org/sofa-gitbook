---
description: "Gemeinsame dApp-API-Endpunkte: Handelsbenachrichtigung, Strikes und Ablaufdaten, APY, Wallet-Positionen und -Transaktionen sowie $RCH-Airdrop-Verlauf."
---

# Generische Schnittstelle

## RFQ löschen

Löschen Sie das RFQ, das on-chain gegangen ist

```http
POST rfq/remove
```

**Eingabeparameter**

| **Feldname**   | **Erforderlich** | **Typ** | **Beschreibung** |
| --- | --- | --- | --- |
| rfqId          | true        | number       | .       |

**Beispielanfrage**

```json
{  
"rfqId":123456  
}
```

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 zeigt an, dass das Rückgabeergebnis normal ist   |
| message        | string       | Fehlermeldung, die im Falle einer Ausnahme zurückgegeben wird |
| value          | object       | .                               |


## Transaktionsbenachrichtigung

```http
POST rfq/trade
```

**Eingabeparameter**

| **Feldname** | **Erforderlich** | **Typ** | **Beschreibung** |
| --- | --- | --- | --- |
| quotes | true | list[object] |   |
| \> rfqId | true | number |     |
| \> quoteId | true | number |     |
| \> txId | true | string | Transaktions-Hash |
| code | false | string | Einladungscode |
| walletType | false | string | Wallet-Typ, wie MetaMask, OKX Wallet, Coinbase usw. |

**Beispielanfrage**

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

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 zeigt an, dass das Rückgabeergebnis normal ist   |
| message        | string       | Fehlermeldung, die im Falle einer Ausnahme zurückgegeben wird |
| value          | object       | .                               |

## Strike-Liste

```http
GET rfq/strike-list
```

**Eingabeparameter**

| **Feldname** | **Erforderlich** | **Typ** | **Beschreibung** |
| --- | --- | --- | --- |
| indexPrice | true | number |  |
| forCcy | false | string | Für das Handelspaar BTC-USDT geben Sie hier BTC ein; wenn nicht angegeben, wird die Standardkonfiguration verwendet. |
| domCcy | false | string | Für das Handelspaar BTC-USDT geben Sie hier USDT ein; wenn nicht angegeben, wird standardmäßig USDT verwendet. |


**Beispielanfrage**

```json
{  
"indexPrice": 3750.8,  
"forCcy": "WBTC"  
}
```

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| strikes | list[number] | Standardempfohlene Liste der Ausübungspreise |

## Ablauf-Liste

```http
GET rfq/expiry-list
```

**Eingabeparameter**

| **Feldname** | **Erforderlich** | **Typ** | **Beschreibung** |
| --- | --- | --- | --- |
| vault | true | string | Vertragsadresse |
| chainId | true | int | Chain-ID |


**Beispielanfrage**

```json
{  
"vault": "XXXXXXXXXXXXXX",  
"chainId": 1  
}
```

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| timestamp | number | Basisstartzeit als Zeitstempel in Sekunden |
| expiries | list[number] | Unterstützte Ablauf-Liste als Zeitstempel in Sekunden, z.B. 1672387200 |

## Aave apy

```http
GET rfq/aave-apy
```

**Eingabeparameter**

| **Feldname** | **Erforderlich** | **Typ** | **Beschreibung** |
| --- | --- | --- | --- |
| chainId | true | number |     |
| ccy | true | string | USDT |

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | Chain-ID |
| ccy | string | Einzahlungswährung |
| avgApy | string | Durchschnittlicher APY, der in den letzten 30 Tagen on-chain aufgezeichnet wurde |
| currentApy | string | Aktueller AAVE APY |
| apyUsed | string | Der tatsächlich in SofaServer verwendete APY zur Schätzung zukünftiger Zinseinnahmen |
| apyDefinition | string | Berechnungsdefinition, die dem APY entspricht |

**Beispielantwort**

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

**Eingabeparameter**

| **Feldname** | **Erforderlich** | **Typ** | **Beschreibung** |
| --- | --- | --- | --- |
| chainId | true | number |     |
| ccy | true | string | USDT |
| apyDefinition | false | string | Berechnungsdefinition entsprechend dem APY; standardmäßig AaveLendingApy |


**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | Chain-ID |
| ccy | string | Einzahlungswährung |
| avgApy | string | Durchschnittlicher APY, der in den letzten 30 Tagen on-chain aufgezeichnet wurde |
| currentApy | string | Aktueller APY |
| apyUsed | string | Der tatsächlich in SofaServer verwendete APY zur Schätzung zukünftiger Zinserträge |
| apyDefinition | string | Berechnungsdefinition entsprechend dem APY |

**Beispielantwort**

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

## Wallet-Positionen abrufen

```http
POST /rfq/position-list
```

**Eingabeparameter**

| **Feldname** | **Erforderlich** | **Typ** | **Beschreibung** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | Menge von Vertragsadressen; wenn nicht angegeben, werden alle Verträge abgefragt. |
| claimed | false | boolean | Ob es eingelöst wurde; wenn nicht angegeben, werden Positionen aller Status abgefragt. |
| expired | false | boolean | Ob es abgelaufen ist; wenn nicht angegeben, werden Positionen aller Status abgefragt. |
| concealed | false | boolean | Ob es verborgen ist; wenn nicht angegeben, werden Positionen aller Status abgefragt. |
| positiveReturn | false | boolean | Ob der Einlösungsbetrag größer als 0 ist; wenn nicht angegeben, werden alle Positionen abgefragt. |
| positiveProfit | false | boolean | Ob die Rendite das Kapital übersteigt; wenn nicht angegeben, werden alle Positionen abgefragt. |
| limit | false | Int | Anzahl der Abfragen; standardmäßig 100, maximal 300. |
| startDateTime | false | number | Entsprechender Zeitstempel in Sekunden (einschließlich), z.B. 1672387200. |
| endDateTime | false | number | Entsprechender Zeitstempel in Sekunden (einschließlich), z.B. 1672387200. |
| orderBy | false | string | "createdAt" oder "return", Sortiermethode: "createdAt" (Aktualisierungszeit, Standard) oder "return" (Renditen). |
| orderDirection | false | string | "desc" oder "asc", standardmäßig "desc" (absteigende Reihenfolge). |
| wallet | false | string | Wallet-Adresse (wenn leer, werden alle Wallet-Adressen abgefragt). |

Hinweis: Wenn die Anzahl der Ergebnisse 300 innerhalb des angegebenen `startDateTime` und `endDateTime` überschreitet, kann Polling verwendet werden (in diesem Fall muss `orderBy` auf `"createdAt"` gesetzt werden), um die Abfrage fortzusetzen. Der `endDateTime`-Parameter für die n-te Polling-Anfrage sollte auf den `createdAt` des letzten Datensatzes aus dem (n-1)-ten Polling-Ergebnis gesetzt werden. Nach dem Abrufen aller Daten sollten Duplikate basierend auf dem `id`-Feld entfernt werden.

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | Wie unten gezeigt |

Objekt

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string | Produkt-ID, die der Position entspricht (entspricht `productId` in den Graph-Daten). Diese ID ist innerhalb der Kette + Vault-Dimension einzigartig und kann verwendet werden, um Positionssalden abzufragen. |
| positionId | string | Positions-ID, die innerhalb der Ketten-Dimension einzigartig ist. |
| product | object | Produktinformationen. |
| wallet | string | Wallet-Adresse. |
| createdAt | number | Entsprechender Zeitstempel in Sekunden, z.B. 1672387200. |
| updatedAt | number | Entsprechender Zeitstempel in Sekunden, z.B. 1672387200. |
| claimed | boolean | Ob die Position eingelöst wurde. |
| takerAllocationRate | number | Schätzt basierend auf der Berechnungszeit den Anteil, den der Eigentümer aus dem Wettpool entnehmen kann. Vor Ablauf ist dies ein geschätzter Wert. |
| triggerTime | number | Für Rangebound die erste Ausbruchzeit; für nicht-Rangebound die Abrechnungszeit in Sekunden. |
| triggerPrice | number | Für Rangebound der erste Ausbruchspreis; für nicht-Rangebound der Abrechnungspreis. |
| feeRate | object | Gebührenrate. |
| leverageInfo | object | Kreditinformationen (optional). |
| relevantDollarPrices | list[object] | Tokenpreise, die für die RCH-Preisumrechnung und die Airdrop-Berechnung erforderlich sind. |
| amounts | object | Berechnete Beträge. |
| apyInfo | object | Annualisierte Informationen, verfügbar für Nicht-Surge-Produkte. |
| oddsInfo | object | Quoteninformationen, verfügbar für Surge-Produkte. |
| claimParams | object | Informationen zu den Anspruchsparametern. |

**Antwortbeispiel**

```json
{
    "value": [{
        ...
    }]
}
```

## Wallet-Transaktionen abrufen

```http
POST /rfq/transaction-list
```

**Eingabeparameter**

| **Feldname** | **Erforderlich** | **Typ** | **Beschreibung** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | Menge von Vertragsadressen; wenn nicht angegeben, werden alle Verträge abgefragt. |
| limit | false | Int | Anzahl der Abfragen; Standardwert ist 100, maximal 300. |
| startDateTime | false | number | Entsprechender Zeitstempel in Sekunden (einschließlich), z.B. 1672387200. |
| endDateTime | false | number | Entsprechender Zeitstempel in Sekunden (einschließlich), z.B. 1672387200. |
| orderDirection | false | string | "desc" oder "asc", Standardwert ist "desc" (absteigende Reihenfolge). |
| taker | false | string | Taker-Wallet-Adresse |
| maker | false | string | Maker-Wallet-Adresse |
| claimParams | false | object | Die Einlösungsparameter, die dem Feld claimParams in den Positionsdaten entsprechen. |
| hash | false | string | Transaktionshash |

Hinweis: Die Parameter Taker, Maker und claimParams können für eine gemeinsame Abfrage verwendet werden, um die Handelsaufzeichnungen zu finden, die einer Position entsprechen (eine Position kann mehreren Trades entsprechen) (nicht alle Parameter sind erforderlich).
Wenn die Anzahl der Ergebnisse 300 innerhalb des angegebenen `startDateTime` und `endDateTime` überschreitet, kann Polling verwendet werden (in diesem Fall muss `orderBy` auf `"createdAt"` gesetzt werden), um die Abfrage fortzusetzen. Der `endDateTime`-Parameter für die n-te Polling-Anfrage sollte auf das `createdAt` des letzten Datensatzes aus dem (n-1)-ten Polling-Ergebnis gesetzt werden. Nach dem Abrufen aller Daten sollten Duplikate basierend auf dem `id`-Feld entfernt werden.

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | Wie unten gezeigt |

Objekt

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string |  |
| hash | string | Transaktionshash |
| takerWallet | string | Adresse der Taker-Wallet. |
| makerWallet | string | Adresse der Maker-Wallet. |
| product | object | Produktinformationen. |
| createdAt | number | Entsprechender Zeitstempel in Sekunden, z.B. 1672387200. |
| takerAllocationRate | number | Schätzt basierend auf der Berechnungszeit den Anteil, den der Eigentümer aus dem Wettpool entnehmen kann. Vor Ablauf ist dies ein geschätzter Wert. |
| triggerTime | number | Für Rangebound die erste Ausbruchszeit; für nicht-Rangebound die Abrechnungszeit, in Sekunden. |
| triggerPrice | number | Für Rangebound der erste Ausbruchspreis; für nicht-Rangebound der Abrechnungspreis. |
| feeRate | object | Gebührenrate. |
| leverageInfo | object | Kreditinformationen (optional). |
| relevantDollarPrices | list[object] | Tokenpreise, die für die RCH-Preisumrechnung und die Airdrop-Berechnung erforderlich sind. |
| amounts | object | Berechnete Beträge. |
| apyInfo | object | Annualisierte Informationen, verfügbar für nicht-Surge-Produkte. |
| oddsInfo | object | Quoteninformationen, verfügbar für Surge-Produkte. |

**Beispielantwort**

```json
{
    "value": [{
        ...
    }]
}
```

## Verlustpositionen verbergen

```http
POST rfq/position/conceal
```

**Eingabeparameter**

| **Feldname**   | **Erforderlich** | **Typ** | **Beschreibung**                |
| --------------- | ---------------- | ------- | ------------------------------- |
| chainId        | true             | int     | Chain-ID                        |
| positionIds     | true             | List[string] | Liste der positionIds, bis zu 20 |

**Beispielanfrage**

```json
{
    "positionIds": [
        "aaaa","bbbb"
    ],
    "chainId": 1
}
```

**Antwortparameter**

| **Feldname**   | **Typ**        | **Beschreibung**                                |
| --------------- | -------------- | ---------------------------------------------- |
| code            | int            | 0 zeigt an, dass das Rückgabeergebnis normal ist |
| message         | string         | Fehlermeldung, die im Falle einer Ausnahme zurückgegeben wird |
| value           | object         | .                               |


## Ausstehende Transaktionen abrufen

Dies dient hauptsächlich der Behebung des Problems der Synchronisierung der zugrunde liegenden Positionsdaten. Die hier abgerufenen Daten können verschwinden (aufgrund konkurrierender Blockchain-Forks).

```http
POST rfq/transactions/pending
```

**Eingabeparameter**

| **Feldname** | **Erforderlich** | **Typ** | **Beschreibung** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | Menge von Vertragsadressen; wenn nicht angegeben, werden alle Verträge abgefragt. |
| taker | false | string | Taker-Wallet-Adresse |
| maker | false | string | Maker-Wallet-Adresse |

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | Wie unten gezeigt |

Objekt

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string |  |
| hash | string | Transaktionshash |
| takerWallet | string | Taker-Wallet-Adresse. |
| makerWallet | string | Maker-Wallet-Adresse. |
| product | object | Produktinformationen. |
| createdAt | number | Entsprechender Zeitstempel in Sekunden, z.B. 1672387200. |
| takerAllocationRate | number | Schätzt basierend auf der Berechnungszeit den Anteil, den der Eigentümer aus dem Wettpool entnehmen kann. Vor Ablauf ist dies ein geschätzter Wert. |
| triggerTime | number | Für Rangebound die erste Ausbruchzeit; für nicht-Rangebound die Abrechnungszeit in Sekunden. |
| triggerPrice | number | Für Rangebound der erste Ausbruchspreis; für nicht-Rangebound der Abrechnungspreis. |
| feeRate | object | Gebührenrate. |
| leverageInfo | object | Kreditinformationen (optional). |
| relevantDollarPrices | list[object] | Tokenpreise, die für die RCH-Preisumrechnung und die Airdrop-Berechnung erforderlich sind. |
| amounts | object | Berechnete Beträge. |
| apyInfo | object | Annualisierte Informationen, verfügbar für nicht-Surge-Produkte. |
| oddsInfo | object | Quoteninformationen, verfügbar für Surge-Produkte. |


## RCH Airdrop-Historie abrufen

```http
GET rfq/airdrop/history
```

**Eingabeparameter**

| **Feldname** | **Erforderlich** | **Typ** | **Beschreibung** |
| --- | --- | --- | --- |
| wallet | true | string | Wallet-Adresse |
| startDateTime | true | number | Entsprechender Zeitstempel in Sekunden (einschließlich), z.B. 1672387200. |
| endDateTime | true | number | Entsprechender Zeitstempel in Sekunden (einschließlich), z.B. 1672387200. |
| orderBy | false | string | "dateTime" oder "rch", Sortiermethode: "dateTime" (Airdrop-Zeit, Standard) oder "rch" (Betrag). |
| orderDirection | false | string | "desc" oder "asc", standardmäßig "desc" (absteigende Reihenfolge). |

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | Wie unten gezeigt |

Objekt

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| dateTime | long | Der aktuelle Zeitstempel in Sekunden, zum Beispiel 1672387200. |
| wallet | string | Wallet-Adresse |
| volume | string | Handelsvolumen |
| rch | string | Airdrop-Betrag, der Rohwert, muss durch 1e18 geteilt werden |
| merkleProof | string | Merkle-Beweis  |
