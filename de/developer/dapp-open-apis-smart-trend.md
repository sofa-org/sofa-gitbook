---
description: "dApp-API-Endpunkte für Smart-Trend-Produkte: empfohlene RFQ-Liste, Angebotsanfrage und Gewinnwahrscheinlichkeit."
---

# Smart Trend

## Empfohlene Smart Trend RFQ-Liste Anfrage

```http
GET rfq/smart-trend/recommended-list
```

**Eingabeparameter**

| **Feldname**       | **Erforderlich**  | **Typ** | **Beschreibung**                                         |
| ------------------ | ----------------- | -------- | -------------------------------------------------------- |
| vault              | true              | string   | Vertragsinformationen                                     |
| chainId            | true              | int      | Chain-ID                                                |

**Antwortparameter**

| **Feldname** | **Typ**     | **Beschreibung**                                |
| ------------ | ------------ | ---------------------------------------------- |
| code         | int          | 0 zeigt an, dass das Rückgabeergebnis normal ist   |
| message      | string       | Fehlermeldung, die im Falle einer Ausnahme zurückgegeben wird |
| value        | list[object] | Wie unten gezeigt                                 |

Objekt

| **Feldname**               | **Typ**     | **Beschreibung**                                                                                   |
| -------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                      | number       | RFQ-ID                                                                                             |
| chainId                    | int          | Chain-ID                                                                                          |
| vault                      | string       | Vertragsadresse                                                                                    |
| riskType                   | string       | Risikotyp: PROTECTED, RISKY                                                                        |
| direction                  | string       | BULLISH,BEARISH                                                                                   |   
| forCcy                     | string       | Basiswährung                                                                                       |
| domCcy                     | string       | Währungspaar                                                                                       |
| depositCcy                 | string       | Zeichnungswährung                                                                                 |
| lowerBarrier               | number       | Unterer Preis                                                                                       |
| upperBarrier               | number       | Oberer Preis                                                                                       |
| depositAmount              | number       | RFQ-Kaufbetrag                                                                                     |
| expiry                     | number       | Ablaufzeitstempel (z.B. 1672387200)                                                               |
| timestamp                  | number       | Auslösezeitpunkt der aktuellen Preisgestaltung; die nächste Beobachtungsstartzeit wird basierend auf dieser Logik berechnet |
| feeRate                    | object       | Handels- und Abwicklungsgebührensatz (optional)                                                  |
| leverageInfo               | object       | Kreditinformationen (optional)                                                                     |
| relevantDollarPrices       | list[object] | Tokenpreis, der für die RCH-Preisumrechnung und Airdrop-Berechnung erforderlich ist (optional)   |
| amounts                    | object       | Berechnete Beträge (optional)                                                                      |
| apyInfo                   | object       | Annualisierte Informationen, verfügbar für Nicht-Surge-Produkte (optional)                       |
| oddsInfo                   | object       | Quoteninformationen, verfügbar für Surge-Produkte (optional)                                     |
| quote                      | object       |                                                                                                   |
| \> anchorPrices            | list[string] | 20000000000, 30000000000                                                                          |
| \> makerCollateral            | string       | Betrag der Sicherheiten des Makers                                                                         |
| \> totalCollateral            | string       | Gesamter Sicherheitenbetrag (Taker+Maker)                                                             |
| \> collateralAtRisk | string       | Erforderlich, wenn garantiert (optional)                                                           |
| \> makerBalanceThreshold | string       | Schwelle für das Maker-Guthaben                                                          |
| \> deadline                   | number         | Ablaufzeitstempel (z. B. 1672387200)                                                           |
| \> makerWallet                | string       | Wallet des Makers (optional)                                                                     |
| \> signature                  | string       | Signatur (optional)                                                                             |

**Anfragebeispiel**

```http
GET rfq/smart-trend/recommended-list?vault=xxxxxx
```

## Smart Trend Anfrage

- Hinweise:
  - Bitte geben Sie die Wallet-Adresse des Benutzers bei einer reinen Anfrage nicht weiter.
  - Die Wallet-Adresse eines Benutzers sollte nur bei einer Zeichnung übermittelt werden.

```http
GET /rfq/smart-trend/quote
```

**Eingabeparameter**

| **Feldname**       | **Erforderlich** | **Typ**   | **Beschreibung**                                                                                                        |
| ------------------ | ---------------- | --------- | ---------------------------------------------------------------------------------------------------------------------- |
| vault              | true             | string    | Vertragsinformationen                                                                                                   |
| chainId            | true             | int       | Chain-ID                                                                                                               |
| expiry             | true             | number    | Zeitstempel in Sekunden für das Ablaufdatum, z. B. 1672387200                                                           |
| lowerBarrier       | true             | number    | Untere Preisgrenze                                                                                                     |
| upperBarrier       | true             | number    | Obere Preisgrenze                                                                                                     |
| depositAmount      | true             | number    | RFQ-Kaufbetrag                                                                                                        |
| inputApyDefinition | true             | string    | Der zugrunde liegende Code ist Enum, der angibt, wie der Eingabe-APY berechnet wird: OptimusDefaultAPY, BinanceDntAPY, AaveLendingAPY |
| protectedApy       | false            | number    | Garantierte jährliche Rendite (leer für RISKY, erforderlich für protected)                                                      |
| fundingApy         | false            | number    | AAVE jährliche Rendite (leer für RISKY, erforderlich für protected)                                                            |
| takerWallet        | false            | string    | Öffentliche Adressinformationen der Wallet des Anfragenden                                                                           |

**Antwortparameter**

| **Feldname**                | **Typ**      | **Beschreibung**                                 |
| --------------------------- | ------------ | ------------------------------------------------ |
| code                        | int          | 0 zeigt an, dass das Rückgabeergebnis normal ist  |
| message                     | string       | Fehlermeldung, die im Falle einer Ausnahme zurückgegeben wird |
| value                       | object       | Wie unten gezeigt                                 |

Objekt

| **Feldname**                | **Typ**      | **Beschreibung**                                                                                   |
| --------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                       | number       | RFQ-ID                                                                                             |
| vault                       | string       | Vertragsadresse                                                                                   |
| chainId                     | int          | Chain-ID                                                                                           |
| riskType                    | string       | Risikotyp: PROTECTED, RISKY                                                                        |
| direction                   | string       | BULLISH,BEARISH                                                                                   | 
| forCcy                      | string       | Basiswährung                                                                                       |
| domCcy                      | string       | Währungspaar                                                                                       |
| depositCcy                  | string       | Zeichnungswährung                                                                                 |
| lowerBarrier                | number       | Untere Preisgrenze                                                                                 |
| upperBarrier                | number       | Obere Preisgrenze                                                                                 |
| depositAmount               | number       | RFQ-Kaufbetrag                                                                                     |
| expiry                      | number       | Ablaufzeitstempel (z. B. 1672387200)                                                              |
| timestamp                   | number       | Auslösezeitpunkt der aktuellen Preisgestaltung; der nächste Beobachtungsbeginn wird basierend auf dieser Logik berechnet |
| feeRate                     | object       | Handels- und Abwicklungsgebührensatz (optional)                                                  |
| leverageInfo                | object       | Kreditinformationen (optional)                                                                     |
| relevantDollarPrices        | list[object] | Tokenpreis, der für die RCH-Preiskonversion und die Airdrop-Berechnung erforderlich ist (optional) |
| amounts                     | object       | Berechnete Beträge (optional)                                                                      |
| apyInfo                     | object       | Annualisierte Informationen, verfügbar für Nicht-Surge-Produkte (optional)                       |
| oddsInfo                    | object       | Quoteninformationen, verfügbar für Surge-Produkte (optional)                                     |
| quote                       | object       |                                                                                                   |
| \> quoteId                 | number       |                                                                                                   |
| \> anchorPrices            | list[string] | 20000000000, 30000000000                                                                          |
| \> makerCollateral          | string       | Betrag der Maker-Sicherheit                                                                         |
| \> totalCollateral          | string       | Gesamtbetrag der Sicherheit (Taker + Maker)                                                       |
| \> collateralAtRisk        | string       | Erforderlich, wenn garantiert (optional)                                                          |
| \> makerBalanceThreshold    | string       | Maker-Balance-Schwelle                                                                             |
| \> deadline                 | number       | Ablaufzeitstempel (z. B. 1672387200)                                                              |
| \> makerWallet              | string       | Wallet des Makers (optional)                                                                       |
| \> signature                | string       | Signatur (optional)                                                                               |

## Smart Trend Gewinnwahrscheinlichkeit

Wahrscheinlichkeit, innerhalb der Grenzen bis zum Ablauf zu bleiben

```http
GET rfq/smart-trend/winning-probabilities
```

**Eingabeparameter**

| **Feldname**   | **Erforderlich** | **Typ**   | **Beschreibung**                       |
| --------------- | ---------------- | --------- | -------------------------------------- |
| forCcy         | true             | string    | Basiswährung                           |
| expiry         | true             | number    | Zeitstempel in Sekunden für das Ablaufdatum, z.B. 1672387200 |
| lowerBarrier    | true             | number    | Untere Preisgrenze                     |
| upperBarrier    | true             | number    | Obere Preisgrenze                      |

**Antwortparameter**

| **Feldname**   | **Typ**         | **Beschreibung**                                |
| --------------- | --------------- | ------------------------------------------------ |
| code            | int             | 0 zeigt an, dass das Rückgabeergebnis normal ist |
| message         | string          | Fehlermeldung, die im Falle einer Ausnahme zurückgegeben wird |
| value           | list[object]    | Wie unten gezeigt                             |

Objekt

| **Feldname**   | **Typ**         | **Beschreibung**                                |
| --------------- | --------------- | ------------------------------------------------ |
| spotPrice       | number          | Spotpreis                                      |
| timestamp       | number          |                                                  |
| probabilities   | object          | Gewinnwahrscheinlichkeit                        |


**Beispielanfrage**

```http
GET rfq/smart-trend/winning-probabilities?forCcy=BTC&expiry=xxxx&lowerStrike=xxx&upperStrike=xxx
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
            "probDntStayInRange": null,
            "probBullTrendItmLowerStrike": 0.4,
            "probBullTrendItmUpperStrike": 0.4,
            "probBearTrendItmLowerStrike": 0.6,
            "probBearTrendItmUpperStrike": 0.6
        }
    }
}
```
