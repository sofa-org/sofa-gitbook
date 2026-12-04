# Tokenomics

SOFA.org has meticulously designed a dual-token model to operate ecosystem tokenomics. The protocol's native utility token is called $RCH, while the governance token is appropriately named $SOFA.

Let’s explore the vibrant ecosystem of SOFA.org, powered by $RCH and $SOFA tokens.

## 🤝 **Meet $RCH: The Utility Token**

$RCH is SOFA’s main token, and you can’t just buy it early or get it from the developers. To earn $RCH, you have to use SOFA.org’s services or join later referral programs. This ensures that only active users benefit, avoiding quick, harmful sell-offs seen in other projects. Each day, **users who transact on SOFA.org get $RCH based on their activity.** Not even the project developers have any ownership of $RCH on day 1 - how fair is THAT? This fair launch method ensures long-term success and benefits for the true users of the platform.

**Total Supply:** Capped at 37,000,000 $RCH.

**Pre-Minted Supply:** 67% (25 million) locked in a Uniswap liquidity pool with ETH.

**Airdrop Supply:** 33% released to users on a set schedule.

**Revenue Usage:** All SOFA protocol revenue buys and burns $RCH from Uniswap.

**Deflationary Mechanism:** Increased transactions lead to more $RCH burns, reducing supply and increasing value.

**Long-Term Value:** $RCH price rises with protocol usage, benefiting active users and holders.

At project launch, **67% of $RCH (25 million tokens) is pre-minted and placed into Uniswap's V3 pool on Ethereum along with ~725 ETH** (~$2.7M) as the initial liquidity pool

Please note, **this initial liquidity is not owned by anyone**. After depositing into the LP,** the corresponding Uniswap LP tokens are promptly destroyed, ensuring that the token’s initial liquidity pool can never be withdrawn.**

This ensures that the $RCH float available will eventually be far less than what was originally locked into the LP, **thereby setting an effective floor on the value of $RCH at its initial price.**

### 🪂 Did Someone Say Airdrops?!?!

Furthermore, **the remaining 33% (12 million tokens) of $RCH will be airdropped to ecosystem users** according to a predetermined release schedule.

Initially, **12,500 of $RCH tokens will be airdropped daily over the first 180 days.** After which, the airdropped amounts will decrease by an incremental 20% every 180 days ad infinitum.

| **Days after Launch** | **Daily Airdrop** |
| --------------------- | ----------------- |
| 0                     | 12,500            |
| 180                   | 10,000            |
| 360                   | 8,000             |
| 540                   | 6,400             |
| 720                   | 5,120             |
| 900                   | 4,096             |
| 1080                  | 3,276.8           |

### 📝Other $RCH Notes

**Positive Reflexivity: **More transactions increase $RCH price, making airdrops more valuable and encouraging more transactions.

**Self-Correcting Mechanism: **If $RCH price drops, more tokens get burned, stabilizing the price until transactions pick up again.

**No Exit Dumps: **$RCH's fair launch prevents sudden large sell-offs since no one gets $RCH at launch.

**Future Growth: **New DeFi projects can join the SOFA.org ecosystem as partners.

## Acquiring $RCH Tokens & Airdrop Math

**The best way to obtain $RCH is to transact** and execute transactions with the SOFA ecosystem.  A set amount of $RCH will be airdropped daily to our protocol users, with **received rewards to be split pro-rata based on the user's transaction volumes on the day**.

> 💰 RCH = (User Executed Premium (on the day) * [Vault Weight] * [Sell Retention Multiplier]) / Total Vault Weighted Premium Handled by SOFA (on the day) * 95% (dApp Access)

> 💰 Total Vault Weighted Premium = (Total Earn Premium * Earn Weight) + (Total Surge Premium * Surge Weight)

### Option Premium Approximation

_Please be sure to read the [protocol fees section](../technical-design/fees.md) for more information on premium calculations._

For **Earn based products**, given that the option premium will be funded by the deposit interest savings from Aave, only a **small portion of the user's deposit total will be considered 'premium'** for airdrop calculations. On the contrary, the **entire purchase amount from Surge products** will be eligible for consideration, as it will be fully deployed to underlying option strategies.  An _approximate_ premium estimate is as follows:

| **Protocol**            | **Premium (Approximation)**                                                           | **Comment**                                                                                                    |
|-------------------------|---------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------|
| Earn                    | (Aave’s Savings Rate – Product Base Yield) * Maturity (in Days) / 365 * Deposit Value | SOFA uses only a portion of Aave’s interest income to risk as option premium to maintain a minimum base return |
| Surge                   | The Entire Purchased Amount                                                           | The entire purchase is spent as an option premium to speculate on high upsides.                                |
| Automator               | Min(takerCollateral, makerCollateral) of mintProducts                                 | takerCollateral = totalCollateral - makerCollateral                                                            |
| Dual(CRV)               | makerCollateral                                                                       |                                                                                                                |
| Dual(RCH, USDT, crvUSD) | Yields from RCH Staking, AAVE, crvSUD Staking / tradingFeeRate                        |                                                                                                                |

Moreover, as an attempt to incentivize activities across both protocols, we have included a **Vault Weight** at the end of the formula:

Before 2025/02/18 8:00 UTC, they are set to **15** for Earn, **15** for Leverage Earn, **1** for Surge, **2** for RCH Surge and **2** for Automator. 

2025/02/18 8:00 UTC - 2025/04/07 8:00 UTC, they are set to **min(days to expiry, 20)** for Earn, **min(days to expiry, 20)** for Leverage Earn, **1** for Surge, **2** for RCH Surge and **abs(0.5 - takerCollateral / (takerCollateral + makerCollateral)) / 0.5 * 4** for Automator.

After that, they are set to **min(days to expiry, 20)** for Earn, **min(days to expiry, 20)** for Leverage Earn, **1** for Surge, **2** for RCH Surge, **abs(0.5 - takerCollateral / (takerCollateral + makerCollateral)) / 0.5 * 2** for Automator and **2** for Dual.


**25%** of the weighted volume from Automator Surge trades is credited to the RCH Deployer for RCH burning purposes.  Finally, **5%** of each trade's weighted volume is credited to the referring [dApp broker](../README.md) and the remaining **95%** to the trader; a trade made without a referrer keeps 100%.

Weighted volume is counted on Ethereum, Arbitrum, BNB Chain and Polygon.  Trades on Sei are not included under the current rules.

### Sell Retention Multiplier

Wallets that hold on to the $RCH they were airdropped earn a higher weight.  After the vault weights and splits above are applied, each wallet's weighted volume for the day is multiplied by:

> 💰 Multiplier = 1 + Retained Ratio

> 💰 Retained Ratio = max(0, ($RCH airdropped in the last 15 days − $RCH sold in the last 15 days) / $RCH airdropped in the last 15 days)

- A wallet that sold none of its recent airdrops gets a multiplier of **2**; a wallet that sold all of them gets **1**.  Wallets with no airdrops in the window are treated as fully retained (**2**).
- The 15-day window ends at 16:00 UTC on the day the batch closes and does not include the airdrop of that day.
- **What counts as a sale:** $RCH sent out of the wallet that reaches one of the two $RCH liquidity pools, directly or through intermediate addresses, within the window:
  - Uniswap V3 RCH/WETH pool: `0xc39e83fe4e412a885c0577c08eb53bdb6548004a`
  - Curve RCH/crvUSD pool: `0x017433c8be1ce841d2d1b9bffd577a6b74cf302c`
- **What does not count:** $RCH deposited into SOFA $RCH vaults (Surge, SOFA Earn and Dual), into $RCH staking, or burned.
- The same multiplier is applied to each depositor's share of an Automator's weighted volume.

**Rule history** (dates are airdrop batch dates; a batch covers the 24 hours starting 08:00 UTC on that date):

| **Batch Date** | **Rule** |
| -------------- | -------- |
| 2025-04-24 to 2025-12-17 | One protocol-wide factor applied equally to every wallet, which leaves each wallet's share unchanged |
| 2025-12-18 to 2026-06-16 | Earlier bonus rules; the per-wallet multiplier was not yet in effect |
| From 2026-06-17 | Per-wallet multiplier as described above |
| From late July 2026 | Per-wallet multiplier also applied to Automator depositors |

As SOFA grows and additional protocols come in, you can appreciate how important this variable will be in driving TVL, and this is going to be one of the vital parameters that can be voted on by our $SOFA governance token holders.

_Note: The system captures daily snapshots. $RCH tokens are available for claim every day at UTC 08:00 following the execution of your trade._

### SOFA Earn

- SOFA Earn enjoys the same airdrop weighting as other Earn products. 

- Additionally, all RCH deposited into SOFA Earn will receive a 5% APR deposit reward. 

- Each transaction in the associated Vault (Mint/Burn/Harvest) triggers interest settlement, resulting in compounding rewards, so the yield exceeds 5%. 

- SOFA Earn rewards will be distributed daily through airdrops.

- The interest is funded from the daily airdrop schedule: **2,000 $RCH per day** is set aside for SOFA Earn interest, and the rest of the day's scheduled airdrop is split pro-rata by weighted volume.

## 🤝 **Meet $SOFA: The Governance Token**

The **$SOFA token is the governance token of the SOFA.org ecosystem**. As a decentralized, non-profit, open-source technology organization, all decisions within the SOFA.org ecosystem are determined by votes from $SOFA token holders. **As a pure governance token, $SOFA does not participate in any profit sharing within the ecosystem.**

## 🎤 The Voice of the Community

**Subject Matters Pertaining to Governance Votes:**

1. Types of financial products to be onboarded
2. Determination of the eligible basket of supported collateral (USDT etc.)
3. Admission of new partner protocols into the SOFA.org ecosystem
4. Distribution mix % of daily $RCH airdrops between the various on-boarded products
5. Distribution mix % of daily $RCH airdrops amongst ecosystem protocols
6. Pace of $RCH airdrops
7. And other decisions to come as the ecosystem matures

