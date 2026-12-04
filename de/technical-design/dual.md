---
description: "Mit Dual-Currency-Produkten tätigt ein Nutzer eine Einzahlung, die je nach Abrechnungsstand des Marktes in einem von zwei Token zurückgezahlt wird, und verdient eine Prämie dafür…"
---

# Dual Currency

Mit Dual-Currency-Produkten tätigt ein Nutzer eine Einzahlung, die je nach Abrechnungsstand des Marktes in einem von zwei Token zurückgezahlt wird, und verdient eine Prämie dafür, dass er beide Ergebnisse akzeptiert. Sie eignen sich für Nutzer, die gerne einen Token zu einem niedrigeren Preis kaufen oder zu einem höheren Preis verkaufen und während des Wartens bezahlt werden möchten.

## Buy Low und Sell High

| **Richtung** | **Sie zahlen ein** | **Zielpreis** | **Wenn der Market Maker ausübt** | **Andernfalls** |
| ------------- | --------------- | ---------------- | --------------------------------- | ------------- |
| Buy Low | Den Quote-Token (zum Beispiel USDT oder crvUSD) | Unter dem aktuellen Preis | Sie erhalten den Basis-Token (zum Beispiel $RCH oder CRV), gekauft zum Zielpreis | Sie erhalten Ihre Einzahlung zurück |
| Sell High | Den Basis-Token (zum Beispiel $RCH oder CRV) | Über dem aktuellen Preis | Sie erhalten den Quote-Token, verkauft zum Zielpreis | Sie erhalten Ihre Einzahlung zurück |

In beiden Fällen dürfen Sie die Prämie behalten.

Dual-Currency-Vaults sind derzeit auf Ethereum für die Paare RCH/USDT und CRV/crvUSD live. Die Adressen sind unter [Bereitstellungsverträge](../developer/contracts.md) aufgeführt.

## Wie eine Position funktioniert

1. **Eröffnung.**  Der Nutzer wählt ein Ablaufdatum und einen Zielpreis und akzeptiert ein signiertes Angebot eines Market Makers. Die Einzahlung des Nutzers und die Prämie des Market Makers werden gemeinsam im Vault gesperrt, und der Nutzer erhält einen ERC-1155-Positionstoken über den Gesamtbetrag. Die Prämie wird somit im Voraus gezahlt und ist von Anfang an Teil der Position.
2. **Ablauf.**  Die Position läuft zum gewählten Ablaufzeitpunkt ab.
3. **Ausübungsfenster.**  Während **2 Stunden nach Ablauf** kann der Market Maker die Position ganz oder teilweise ausüben. Zur Ausübung zahlt der Market Maker den anderen Token zum Zielpreis und erhält den entsprechenden Betrag der gesperrten Einzahlung.
4. **Einlösung.**  Sobald das 2-Stunden-Fenster geschlossen ist, löst der Nutzer die Position ein. Die Auszahlung besteht aus dem nicht ausgeübten Teil im eingezahlten Token zuzüglich des ausgeübten Teils, umgerechnet zum Zielpreis. Wurde nur ein Teil eines Produkts ausgeübt, wird jeder Inhaber dieses Produkts im gleichen Verhältnis der beiden Token ausgezahlt.

Ob der Market Maker ausübt, ist die Entscheidung des Market Makers; der Vault liest für Dual-Currency-Produkte keinen Oracle-Preis aus. Zielpreis und Ablauf werden bei Eröffnung der Position festgelegt und können danach nicht mehr geändert werden.

## Rendite auf gesperrte Einzahlungen

Einzahlungen in USDT-, crvUSD- und $RCH-Vaults werden während der Sperrzeit jeweils in Aave, Curve Savings und $RCH-Staking angelegt. Diese Rendite wird als Protokollgebühr einbehalten, anstatt einen Abzug von der Auszahlung des Nutzers vorzunehmen. CRV-Einzahlungen werden als CRV gehalten, und auf die Auszahlung wird eine Gebühr erhoben. Einzelheiten finden Sie unter [Protokollgebühren](fees.md).

## $RCH-Airdrops

Dual-Currency-Trades verdienen $RCH-Airdrops. Die für Dual verwendete Prämiennäherung und das Vault-Gewicht sind unter [Tokenomics](../tokenomics/README.md) aufgeführt.

## Risiken

- **Umwandlungsrisiko.**  Wird die Position ausgeübt, erhalten Sie die Rückzahlung im anderen Token zum Zielpreis, selbst wenn sich der Markt bis dahin weit darüber hinaus bewegt hat.
- **Sperrfrist.**  Die Einzahlung kann nicht vor Ablauf zuzüglich des 2-stündigen Ausübungsfensters abgehoben werden.
- **Smart-Contract- und Integrationsrisiko.**  Einzahlungen hängen von den SOFA-Vault-Verträgen und, bei renditetragenden Vaults, von Aave, Curve oder $RCH-Staking ab.
