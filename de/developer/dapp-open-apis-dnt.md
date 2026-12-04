---
description: "dApp-API-Endpunkte für DNT-Produkte (Rangebound): empfohlene RFQ-Liste, Angebotsanfrage und Gewinnwahrscheinlichkeit."
---

# DNT

## Empfohlene DNT RFQ-Liste Anfrage

```http
GET /rfq/dnt/recommended-list
```

**Eingabeparameter**

| **Feldname**       | **Erforderlich**  | **Typ** | **Beschreibung**                                                                                           |
| -------------------| ------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| vault              | true          | string   | Vertragsinformationen                                                                                                   |
| chainId            | true          | int      | Chain-ID                                                                                                               |

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------| ------------ | ---------------------------------------------- |
| code         | int          | 0 zeigt an, dass das Rückgabeergebnis normal ist   |
| message      | string       | Fehlermeldung, die im Falle einer Ausnahme zurückgegeben wird |
| value        | list[object] | Wie unten gezeigt                                               |

Objekt

| **Feldname**               | **Typ**     | **Beschreibung**                                                                                   |
| ---------------------------| ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                      | number       | RFQ-ID                                                                                |
| chainId                    | int          | Chain-ID                                                                                          |
| vault                      | string       | Vertragsadresse                                                                                  |
| riskType                   | string       | Risikotyp: PROTECTED, RISKY                                                                       |
| forCcy                     | string       | Basiswährung                                                                               |
| domCcy                     | string       | Währungspaar                                                                                     |
| depositCcy                 | string       | Zeichnungswährung                                                                             |
| lowerBarrier               | number       | Unterer Preis                                                                                      |
| upperBarrier               | number       | Oberer Preis                                                                                      |
| depositAmount                | number       | RFQ-Kaufbetrag                                                                                   |
| expiry                       | number         | Ablaufzeitstempel (z. B. 1672387200)                                                             |
| timestamp                    | number         | Auslösezeitpunkt der aktuellen Preisgestaltung; die nächste Beobachtungsstartzeit wird basierend auf dieser Logik berechnet |
| observationStart             | number         | Geschätzte Startzeit der Beobachtung für Knock-In/Out basierend auf dem Zeitstempel              |
| feeRate                      | object         | Handels- und Abwicklungsgebührensatz (optional)                                                  |
| leverageInfo                 | object         | Kreditinformationen (optional)                                                                    |
| relevantDollarPrices         | list[object]   | Tokenpreis, der für die RCH-Preisumrechnung und Airdrop-Berechnung erforderlich ist (optional)   |
| amounts                      | object         | Berechnete Beträge (optional)                                                                     |
| apyInfo                     | object         | Annualisierte Informationen, verfügbar für Nicht-Surge-Produkte (optional)                       |
| oddsInfo                     | object         | Quoteninformationen, verfügbar für Surge-Produkte (optional)                                     |
| quote                        | object       |                                                                                                   |
| \> anchorPrices              | list[string] | 20000000000, 30000000000                                                                          |
| \> makerCollateral           | string       | Sicherheiten des Makers                                                                           |
| \> totalCollateral           | string       | Gesamte Sicherheiten (Taker+Maker)                                                                |
| \> collateralAtRisk          | string       | Erforderlich, wenn garantiert (optional)                                                          |
| \> makerBalanceThreshold      | string       | Maker-Balance-Schwelle                                                                            |
| \> deadline                   | number         | Ablaufzeitstempel (z. B. 1672387200)                                                             |
| \> makerWallet                | string       | Wallet des Makers (optional)                                                                      |
| \> signature                  | string       | Signatur (optional)                                                                              |

**Anforderungsbeispiel**

```http
GET rfq/dnt/recommended-list?vault=xxxxxx&chainId=1
```

**Antwort**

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

## DNT Anfrage

- Hinweise:
  - Bitte geben Sie die Wallet-Adresse des Benutzers bei einer reinen Anfrage nicht weiter.
  - Die Wallet-Adresse eines Benutzers sollte nur bei einer Zeichnung weitergegeben werden.

```http
GET /rfq/dnt/quote
```

**Eingabeparameter**

| **Feldname**       | **Erforderlich** | **Typ**   | **Beschreibung**                                                                                                        |
| ------------------ | ---------------- | --------- | ---------------------------------------------------------------------------------------------------------------------- |
| vault              | true         | string   | Vertragsinformationen                                                                                                   |
| chainId            | true         | int      | Chain-ID                                                                                                               |
| expiry             | true         | number   | Zeitstempel in Sekunden für das Ablaufdatum, z.B. 1672387200                                                           |
| lowerBarrier       | true         | number   | Untere Preisgrenze                                                                                                            |
| upperBarrier       | true         | number   | Obere Preisgrenze                                                                                                            |
| depositAmount      | true         | number   | RFQ-Kaufbetrag                                                                                                    |
| inputApyDefinition | true         | string   | Der zugrunde liegende Code ist Enum, das angibt, wie der Eingabe-APY berechnet wird: OptimusDefaultAPY, BinanceDntAPY, AaveLendingAPY |
| protectedApy       | false        | number   | Garantierte jährliche Rendite (leer für RISKY, erforderlich für geschützt)                                                      |
| fundingApy         | false        | number   | AAVE-Jahresrendite (leer für RISKY, erforderlich für geschützt)                                                            |
| takerWallet        | false        | string   | Öffentliche Adressinformationen der Wallet des Anfragenden                                                                           |

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 zeigt an, dass das Rückgabeergebnis normal ist   |
| message        | string       | Fehlermeldung, die im Falle einer Ausnahme zurückgegeben wird |
| value          | object       | Wie unten gezeigt                                 |

Objekt

| **Feldname**               | **Typ**     | **Beschreibung**                                                                                   |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                        | number       | RFQ-ID                                                                                |
| vault                        | string       | Vertragsadresse                                                                                  |
| chainId                      | int          | Chain-ID                                                                                          |
| riskType                     | string       | Risikotyp: PROTECTED, RISKY                                                                       |
| forCcy                       | string       | Basiswährung                                                                               |
| domCcy                       | string       | Währungspaar                                                                                     |
| depositCcy                   | string       | Zeichnungswährung                                                                             |
| lowerBarrier                 | number       | Untere Preisgrenze                                                                                       |
| upperBarrier                 | number       | Obere Preisgrenze                                                                                       |
| depositAmount                | number       | RFQ-Kaufbetrag                                                                               |
| expiry                       | number         | Ablaufzeitstempel (z.B. 1672387200)                                                               |
| timestamp                    | number         | Auslösezeitpunkt der aktuellen Preisgestaltung; die nächste Beobachtungsstartzeit wird basierend auf dieser Logik berechnet |
| observationStart             | number         | Geschätzter Startzeitpunkt der Beobachtung für das Ein- und Ausknocken basierend auf dem Zeitstempel                        |
| feeRate                      | object         | Handels- und Abwicklungsgebührensatz (optional)                        |
| leverageInfo                 | object         | Kreditinformationen (optional)                        |
| relevantDollarPrices         | list[object]   | Tokenpreis, der für die RCH-Preiskonvertierung und Airdrop-Berechnung erforderlich ist (optional)                       |
| amounts                      | object         | Berechnete Beträge (optional)                       |
| apyInfo             | object         | Annualisierte Informationen, verfügbar für Nicht-Surge-Produkte (optional)                     |
| oddsInfo             | object         | Quoteninformationen, verfügbar für Surge-Produkte (optional)                    |
| quote                        | object       |                                                                                                   |
| \> quoteId               | number |                                                                           |
| \> anchorPrices               | list[string] | 20000000000, 30000000000                                                                          |
| \> makerCollateral            | string       | Betrag der Sicherheiten des Makers                                                                         |
| \> totalCollateral            | string       | Gesamter Sicherheitenbetrag (Taker+Maker)                                                             |
| \> collateralAtRisk | string       | Erforderlich, wenn garantiert (optional)                                                           |
| \> makerBalanceThreshold | string       | Maker-Balance-Schwelle                                                          |
| \> deadline                   | number         | Ablaufzeitstempel (z.B. 1672387200)                                                           |
| \> makerWallet                | string       | Wallet des Makers (optional)                                                                     |
| \> signature                  | string       | Signatur (optional)                                                                             |

## DNT Gewinnwahrscheinlichkeit

Wahrscheinlichkeit, innerhalb der Grenzen bis zum Ablauf zu bleiben

```http
GET rfq/dnt/winning-probabilities
```

**Eingabeparameter**

| **Feldname** | **Erforderlich** | **Typ** | **Beschreibung** |
| --- | --- | --- | --- |
| forCcy          | true         | string       | Basiswährung      |
| expiry          | true         | number     | Zeitstempel in Sekunden für das Ablaufdatum, z.B. 1672387200 |
| lowerBarrier       | true         | number   | Untere Preisgrenze |
| upperBarrier       | true         | number   | Obere Preisgrenze |

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 zeigt an, dass das Rückgabeergebnis normal ist   |
| message        | string       | Fehlermeldung, die im Falle einer Ausnahme zurückgegeben wird |
| value          | list[object] | Wie unten gezeigt                                 |

Objekt

| **Feldname**      | **Typ**     | **Beschreibung**                                |
| ------------------ | ------------ | ---------------------------------------------- |
| spotPrice          | number      | Spotpreis                                      |
| timestamp          | number      |                                                |
| probabilities      | object      | Gewinnwahrscheinlichkeit                        |

**Anforderungsbeispiel**

```http
GET rfq/dnt/winning-probabilities?forCcy=BTC&expiry=xxxx&lowerBarrier=xxx&upperBarrier=xxx
```

**Antwort**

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
