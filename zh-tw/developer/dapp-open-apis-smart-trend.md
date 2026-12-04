---
description: "智能趨勢產品的 dApp API 端點：推薦 RFQ 列表、報價查詢和獲勝概率。"
---

# 智能趨勢

## 推薦的智能趨勢 RFQ 列表查詢

```http
GET rfq/smart-trend/recommended-list
```

**輸入參數**

| **欄位名稱**       | **必需**  | **類型** | **描述**                                         |
| -------------------- | ------------- | -------- | ------------------------------------------------------------ |
| vault              | true          | string   | 合約信息                               |
| chainId            | true          | int      | 鏈 ID                    |

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 表示返回結果正常   |
| message        | string       | 異常情況下返回的錯誤信息 |
| value          | list[object] | 如下所示                                 |

物件

| **欄位名稱**               | **類型**     | **描述**                                                                                   |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                        | number       | RFQ ID                                                                                |
| chainId                      | int          | 鏈 ID                                                                                          |
| vault                        | string       | 合約地址                                                                                  |
| riskType                     | string       | 風險類型：PROTECTED, RISKY                                                                       |
| direction | string | BULLISH,BEARISH |   
| forCcy                       | string       | 標的貨幣                                                                               |
| domCcy                       | string       | 貨幣對                                                                                     |
| depositCcy                   | string       | 認購貨幣                                                                             |
| lowerBarrier                 | number       | 下限價格                                                                                       |
| upperBarrier                 | number       | 上限價格                                                                                       |
| depositAmount                | number       | RFQ 購買金額                                                                               |
| expiry                       | number         | 到期時間戳（例如，1672387200）                                                               |
| timestamp                    | number         | 當前定價的觸發時間；下一次觀察開始時間基於此邏輯計算 |
| feeRate             | object         | 交易和結算費率（可選）                        |
| leverageInfo             | object         | 貸款信息（可選）                        |
| relevantDollarPrices             | list[object]        | RCH 價格轉換和空投計算所需的代幣價格（可選）                       |
| amounts             | object         | 計算的金額（可選）                       |
| apyInfo             | object         | 年化信息，適用於非 Surge 產品（可選）                     |
| oddsInfo             | object         | 賠率信息，適用於 Surge 產品（可選）                    |
| quote                        | object       |                                                                                                   |
| \> anchorPrices               | list[string] | 20000000000, 30000000000                                                                          |
| \> makerCollateral            | string       | 做市商的抵押金額                                                                         |
| \> totalCollateral            | string       | 總抵押金額（Taker+Maker）                                                             |
| \> collateralAtRisk | string       | 保證時需要（可選）                                                           |
| \> makerBalanceThreshold | string       | 做市商餘額門檻                                                          |
| \> deadline                   | number         | 到期時間戳（例如，1672387200）                                                           |
| \> makerWallet                | string       | 做市商錢包（可選）                                                                     |
| \> signature                  | string       | 簽名（可選）                                                                          |

**請求範例**

```http
GET rfq/smart-trend/recommended-list?vault=xxxxxx
```

## 智能趨勢查詢

- 注意事項：
  - 請不要在純查詢請求中傳遞用戶的錢包地址。
  - 只有在訂閱時才應傳遞用戶的錢包地址。

```http
GET /rfq/smart-trend/quote
```

**輸入參數**

| **欄位名稱**     | **必需** | **類型** | **描述**                                                                                                        |
| ------------------ | ------------ | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| vault              | true         | string   | 合約信息                                                                                                   |
| chainId            | true         | int      | 鏈 ID                                                                                                               |
| expiry             | true         | number     | 到期日期的秒級時間戳，例如，1672387200                                                           |
| lowerBarrier       | true         | number   | 下限價格                                                                                                            |
| upperBarrier       | true         | number   | 上限價格                                                                                                            |
| depositAmount      | true         | number   | RFQ 購買金額                                                                                                    |
| inputApyDefinition | true         | string   | 底層代碼是 Enum，指示如何計算輸入的 APY：OptimusDefaultAPY, BinanceDntAPY, AaveLendingAPY |
| protectedApy       | false        | number   | 保證年收益率（RISKY 為空，protected 必填）                                                      |
| fundingApy         | false        | number   | AAVE 年收益率（RISKY 為空，protected 必填）                                                            |
| takerWallet        | false        | string   | 查詢者的錢包公鑰信息                                                                           |

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 表示返回結果正常   |
| message        | string       | 異常情況下返回的錯誤信息 |
| value          | object       | 如下所示                                 |

物件

| **欄位名稱**               | **類型**     | **描述**                                                                                   |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                        | number       | RFQ ID                                                                                |
| vault                        | string       | 合約地址                                                                                  |
| chainId                      | int          | 鏈 ID                                                                                          |
| riskType                     | string       | 風險類型：PROTECTED, RISKY                                                                       |
| direction                    | string       | BULLISH,BEARISH | 
| forCcy                       | string       | 標的貨幣                                                                               |
| domCcy                       | string       | 貨幣對                                                                                     |
| depositCcy                   | string       | 認購貨幣                                                                             |
| lowerBarrier                 | number       | 下限價格                                                                                       |
| upperBarrier                 | number       | 上限價格                                                                                       |
| depositAmount                | number       | RFQ 購買金額                                                                               |
| expiry                       | number         | 到期時間戳（例如，1672387200）                                                               |
| timestamp                    | number         | 當前定價的觸發時間；下一次觀察開始時間基於此邏輯計算 |
| feeRate             | object         | 交易和結算費率（可選）                        |
| leverageInfo             | object         | 貸款信息（可選）                        |
| relevantDollarPrices             | list[object]         | RCH 價格轉換和空投計算所需的代幣價格（可選）                       |
| amounts             | object         | 計算的金額（可選）                       |
| apyInfo             | object         | 年化信息，適用於非 Surge 產品（可選）                     |
| oddsInfo             | object         | 賠率信息，適用於 Surge 產品（可選）                    |
| quote                        | object       |                                                                                                   |
| \> quoteId               | number |                                                                           |
| \> anchorPrices               | list[string] | 20000000000, 30000000000                                                                          |
| \> makerCollateral            | string       | 做市商的抵押金額                                                                         |
| \> totalCollateral            | string       | 總抵押金額（Taker+Maker）                                                             |
| \> collateralAtRisk | string       | 保證時需要（可選）                                                           |
| \> makerBalanceThreshold | string       | 做市商餘額門檻                                                          |
| \> deadline                   | number         | 到期時間戳（例如，1672387200）                                                           |
| \> makerWallet                | string       | 做市商錢包（可選）                                                                     |
| \> signature                  | string       | 簽名（可選）                                                                          |

## 智能趨勢獲勝概率

在到期前保持在界限內的概率

```http
GET rfq/smart-trend/winning-probabilities
```

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| forCcy          | true         | string       | 標的貨幣      |
| expiry          | true         | number     | 到期日期的秒級時間戳，例如，1672387200 |
| lowerBarrier       | true         | number   | 下限價格 |
| upperBarrier       | true         | number   | 上限價格 |

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 表示返回結果正常   |
| message        | string       | 異常情況下返回的錯誤信息 |
| value          | list[object] | 如下所示                                 |

物件

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| spotPrice | number | 現貨價格 |
| timestamp | number |  |
| probabilities | object | 獲勝概率  |


**請求範例**

```http
GET rfq/smart-trend/winning-probabilities?forCcy=BTC&expiry=xxxx&lowerStrike=xxx&upperStrike=xxx
```

**回應**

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
