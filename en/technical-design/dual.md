---
description: "Dual Currency products let a user place a deposit that is repaid in one of two tokens, depending on where the market settles, and earn a premium for…"
---

# Dual Currency

Dual Currency products let a user place a deposit that is repaid in one of two tokens, depending on where the market settles, and earn a premium for accepting either outcome. They suit users who are happy to buy a token at a lower price, or sell one at a higher price, and want to be paid while they wait.

## Buy Low and Sell High

| **Direction** | **You Deposit** | **Target Price** | **If the Market Maker Exercises** | **Otherwise** |
| ------------- | --------------- | ---------------- | --------------------------------- | ------------- |
| Buy Low | The quote token (for example USDT or crvUSD) | Below the current price | You receive the base token (for example $RCH or CRV), bought at the target price | You get your deposit back |
| Sell High | The base token (for example $RCH or CRV) | Above the current price | You receive the quote token, sold at the target price | You get your deposit back |

In both cases the premium is yours to keep.

Dual Currency vaults are currently live on Ethereum for the RCH/USDT and CRV/crvUSD pairs. Addresses are listed under [Deployment Contracts](../developer/contracts.md).

## How a Position Works

1. **Open.**  The user picks an expiry and a target price and accepts a signed quote from a market maker. The user's deposit and the market maker's premium are locked in the vault together, and the user receives an ERC-1155 position token for the combined amount. The premium is therefore paid up front and is part of the position from the start.
2. **Expiry.**  The position expires at the chosen expiry time.
3. **Exercise window.**  For **2 hours after expiry**, the market maker may exercise all or part of the position. To exercise, the market maker pays the other token at the target price and takes the corresponding amount of the locked deposit.
4. **Redeem.**  Once the 2-hour window has closed, the user redeems the position. The payout is the unexercised part in the deposited token plus the exercised part converted at the target price. If only part of a product was exercised, every holder of that product is paid in the same proportion of the two tokens.

Whether the market maker exercises is the market maker's decision; the vault does not read an oracle price for Dual Currency products. The target price and expiry are fixed when the position is opened and cannot be changed afterwards.

## Yield on Locked Deposits

Deposits in USDT, crvUSD and $RCH vaults are placed in Aave, Curve savings and $RCH staking respectively while they are locked. That yield is collected as the protocol fee instead of a deduction from the user's payout. CRV deposits are held as CRV and are charged a fee on the payout. See [Protocol Fees](fees.md) for the details.

## $RCH Airdrops

Dual Currency trades earn $RCH airdrops. The premium approximation and vault weight used for Dual are listed under [Tokenomics](../tokenomics/README.md).

## Risks

- **Conversion risk.**  If the position is exercised, you are repaid in the other token at the target price, even if the market has moved well beyond it by then.
- **Lock-up.**  The deposit cannot be withdrawn before expiry plus the 2-hour exercise window.
- **Smart contract and integration risk.**  Deposits rely on the SOFA vault contracts and, for yield-bearing vaults, on Aave, Curve or $RCH staking.
