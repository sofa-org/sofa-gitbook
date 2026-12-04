---
description: "通用 dApp API 端點：交易通知、行權價與到期日、APY、錢包持倉與交易，以及 $RCH 空投歷史。"
---

# 通用介面

## 刪除 RFQ

刪除已上鏈的 RFQ

```http
POST rfq/remove
```

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| rfqId          | true         | number       | .       |

**請求範例**

```json
{  
"rfqId":123456  
}
```

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 表示返回結果正常   |
| message        | string       | 異常情況下返回的錯誤信息 |
| value          | object       | .                               |


## 交易通知

```http
POST rfq/trade
```

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| quotes | true | list[object] |   |
| \> rfqId | true | number |     |
| \> quoteId | true | number |     |
| \> txId | true | string | 交易哈希 |
| code | false | string | 邀請碼 |
| walletType | false | string | 錢包類型，如 MetaMask、OKX Wallet、Coinbase 等。 |

**請求範例**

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

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 表示返回結果正常   |
| message        | string       | 異常情況下返回的錯誤信息 |
| value          | object       | .                               |

## 行權價列表

```http
GET rfq/strike-list
```

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| indexPrice | true | number |  |
| forCcy | false | string | 對於 BTC-USDT 交易對，這裡輸入 BTC；如果未提供，將使用默認配置。 |
| domCcy | false | string | 對於 BTC-USDT 交易對，這裡輸入 USDT；如果未提供，默認為 USDT。 |


**請求範例**

```json
{  
"indexPrice": 3750.8,  
"forCcy": "WBTC"  
}
```

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| strikes | list[number] | 默認推薦的行權價列表 |

## 到期列表

```http
GET rfq/expiry-list
```

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| vault | true | string | 合約地址 |
| chainId | true | int | 鏈 ID |


**請求範例**

```json
{  
"vault": "XXXXXXXXXXXXXX",  
"chainId": 1  
}
```

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| timestamp | number | 基準開始時間的秒級時間戳 |
| expiries | list[number] | 支持的到期列表的秒級時間戳，例如，1672387200 |

## Aave apy

```http
GET rfq/aave-apy
```

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| chainId | true | number |     |
| ccy | true | string | USDT |

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | 鏈 ID |
| ccy | string | 存款貨幣 |
| avgApy | string | 過去 30 天在鏈上記錄的平均 APY |
| currentApy | string | 最新的 AAVE APY |
| apyUsed | string | SofaServer 實際用於估算未來利息收入的 APY |
| apyDefinition | string | 對應於 APY 的計算定義 |

**回應範例**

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

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| chainId | true | number |     |
| ccy | true | string | USDT |
| apyDefinition | false | string | 對應於 APY 的計算定義；默認為 AaveLendingApy |


**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | 鏈 ID |
| ccy | string | 存款貨幣 |
| avgApy | string | 過去 30 天在鏈上記錄的平均 APY |
| currentApy | string | 最新的 APY |
| apyUsed | string | SofaServer 實際用於估算未來利息收入的 APY |
| apyDefinition | string | 對應於 APY 的計算定義 |

**回應範例**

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

## 獲取錢包持倉

```http
POST /rfq/position-list
```

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | 合約地址集合；如果未提供，將查詢所有合約。 |
| claimed | false | boolean | 是否已贖回；如果未提供，將查詢所有狀態的持倉。 |
| expired | false | boolean | 是否已過期；如果未提供，將查詢所有狀態的持倉。 |
| concealed | false | boolean | 是否隱藏；如果未提供，將查詢所有狀態的持倉。 |
| positiveReturn | false | boolean | 贖回金額是否大於 0；如果未提供，將查詢所有持倉。 |
| positiveProfit | false | boolean | 回報是否超過本金；如果未提供，將查詢所有持倉。 |
| limit | false | Int | 查詢數量；默認為 100，最大為 300。 |
| startDateTime | false | number | 對應的秒級時間戳（包含），例如，1672387200。 |
| endDateTime | false | number | 對應的秒級時間戳（包含），例如，1672387200。 |
| orderBy | false | string | "createdAt" 或 "return"，排序方式："createdAt"（更新時間，默認）或 "return"（回報）。 |
| orderDirection | false | string | "desc" 或 "asc"，默認為 "desc"（降序）。 |
| wallet | false | string | 錢包地址（如果為空，將查詢所有錢包地址）。 |

注意：如果在指定的 `startDateTime` 和 `endDateTime` 內的結果數量超過 300，可以使用輪詢（此時 `orderBy` 必須設置為 `"createdAt"`）繼續查詢。第 n 次輪詢請求的 `endDateTime` 參數應設置為 (n-1) 次輪詢結果中最後一條記錄的 `createdAt`。獲取所有數據後，應根據 `id` 字段去重。

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 如下所示 |

物件

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string | 與持倉對應的產品 ID（與 The Graph 數據中的 `productId` 匹配）。此 ID 在鏈 + vault 維度內唯一，可用於查詢持倉餘額。 |
| positionId | string | 持倉 ID，在鏈維度內唯一。 |
| product | object | 產品信息。 |
| wallet | string | 錢包地址。 |
| createdAt | number | 對應的秒級時間戳，例如，1672387200。 |
| updatedAt | number | 對應的秒級時間戳，例如，1672387200。 |
| claimed | boolean | 持倉是否已贖回。 |
| takerAllocationRate | number | 根據計算時間，估算持有人可從投注池中獲得的比例。到期前，這是估算值。 |
| triggerTime | number | 對於 Rangebound，首次突破時間；對於非 Rangebound，結算時間，單位為秒。 |
| triggerPrice | number | 對於 Rangebound，首次突破價格；對於非 Rangebound，結算價格。 |
| feeRate | object | 費率。 |
| leverageInfo | object | 貸款信息（可選）。 |
| relevantDollarPrices | list[object] | RCH 價格轉換和空投計算所需的代幣價格。 |
| amounts | object | 計算的金額。 |
| apyInfo | object | 年化信息，適用於非 Surge 產品。 |
| oddsInfo | object | 賠率信息，適用於 Surge 產品。 |
| claimParams | object | 贖回參數信息。 |

**回應範例**

```json
{
    "value": [{
        ...
    }]
}
```

## 獲取錢包交易

```http
POST /rfq/transaction-list
```

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | 合約地址集合；如果未提供，將查詢所有合約。 |
| limit | false | Int | 查詢數量；默認為 100，最大為 300。 |
| startDateTime | false | number | 對應的秒級時間戳（包含），例如，1672387200。 |
| endDateTime | false | number | 對應的秒級時間戳（包含），例如，1672387200。 |
| orderDirection | false | string | "desc" 或 "asc"，默認為 "desc"（降序）。 |
| taker | false | string | Taker 錢包地址 |
| maker | false | string | Maker 錢包地址 |
| claimParams | false | object | 贖回參數，對應於 position-list 數據中的 claimParams 字段。 |
| hash | false | string | 交易哈希 |

注意：Taker、maker 和 claimParams 參數可用於聯合查詢以查找與持倉對應的交易記錄（一個持倉可能對應多筆交易）（並非所有參數都必需）。
如果在指定的 `startDateTime` 和 `endDateTime` 內的結果數量超過 300，可以使用輪詢（此時 `orderBy` 必須設置為 `"createdAt"`）繼續查詢。第 n 次輪詢請求的 `endDateTime` 參數應設置為 (n-1) 次輪詢結果中最後一條記錄的 `createdAt`。獲取所有數據後，應根據 `id` 字段去重。

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 如下所示 |

物件

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string |  |
| hash | string | 交易哈希 |
| takerWallet | string | taker 錢包地址。 |
| makerWallet | string | maker 錢包地址。 |
| product | object | 產品信息。 |
| createdAt | number | 對應的秒級時間戳，例如，1672387200。 |
| takerAllocationRate | number | 根據計算時間，估算持有人可從投注池中獲得的比例。到期前，這是估算值。 |
| triggerTime | number | 對於 Rangebound，首次突破時間；對於非 Rangebound，結算時間，單位為秒。 |
| triggerPrice | number | 對於 Rangebound，首次突破價格；對於非 Rangebound，結算價格。 |
| feeRate | object | 費率。 |
| leverageInfo | object | 貸款信息（可選）。 |
| relevantDollarPrices | list[object] | RCH 價格轉換和空投計算所需的代幣價格。 |
| amounts | object | 計算的金額。 |
| apyInfo | object | 年化信息，適用於非 Surge 產品。 |
| oddsInfo | object | 賠率信息，適用於 Surge 產品。 |

**回應範例**

```json
{
    "value": [{
        ...
    }]
}
```

## 隱藏虧損持倉

```http
POST rfq/position/conceal
```

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| chainId | true | int | 鏈 ID |
| positionIds | true | List[string] | positionId 列表，最多 20 個 |

**請求範例**

```json
{
    "positionIds": [
        "aaaa","bbbb"
    ],
    "chainId": 1
}
```

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 表示返回結果正常   |
| message        | string       | 異常情況下返回的錯誤信息 |
| value          | object       | .                               |


## 獲取待處理交易

這主要是為了解決底層持倉數據同步問題。這裡檢索到的數據可能會消失（由於區塊鏈分叉競爭）。

```http
POST rfq/transactions/pending
```

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | 合約地址集合；如果未提供，將查詢所有合約。 |
| taker | false | string | Taker 錢包地址 |
| maker | false | string | Maker 錢包地址 |

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 如下所示 |

物件

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string |  |
| hash | string | 交易哈希 |
| takerWallet | string | taker 錢包地址。 |
| makerWallet | string | maker 錢包地址。 |
| product | object | 產品信息。 |
| createdAt | number | 對應的秒級時間戳，例如，1672387200。 |
| takerAllocationRate | number | 根據計算時間，估算持有人可從投注池中獲得的比例。到期前，這是估算值。 |
| triggerTime | number | 對於 Rangebound，首次突破時間；對於非 Rangebound，結算時間，單位為秒。 |
| triggerPrice | number | 對於 Rangebound，首次突破價格；對於非 Rangebound，結算價格。 |
| feeRate | object | 費率。 |
| leverageInfo | object | 貸款信息（可選）。 |
| relevantDollarPrices | list[object] | RCH 價格轉換和空投計算所需的代幣價格。 |
| amounts | object | 計算的金額。 |
| apyInfo | object | 年化信息，適用於非 Surge 產品。 |
| oddsInfo | object | 賠率信息，適用於 Surge 產品。 |


## 獲取 RCH 空投歷史

```http
GET rfq/airdrop/history
```

**輸入參數**

| **欄位名稱** | **必需** | **類型** | **描述** |
| --- | --- | --- | --- |
| wallet | true | string | 錢包地址|
| startDateTime | true | number | 對應的秒級時間戳（包含），例如，1672387200。 |
| endDateTime | true | number | 對應的秒級時間戳（包含），例如，1672387200。 |
| orderBy | false | string | "dateTime" 或 "rch"，排序方式："dateTime"（空投時間，默認）或 "rch"（金額）。 |
| orderDirection | false | string | "desc" 或 "asc"，默認為 "desc"（降序）。 |

**回應參數**

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 如下所示 |

物件

| **欄位名稱** | **類型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| dateTime | long | 當前的秒級時間戳，例如，1672387200。 |
| wallet | string | 錢包地址 |
| volume | string | 交易量 |
| rch | string | 空投金額，原始值，需要除以 1e18 |
| merkleProof | string | Merkle 證明  |
