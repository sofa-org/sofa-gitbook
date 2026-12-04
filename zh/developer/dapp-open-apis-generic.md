---
description: "通用 dApp API 接口：交易通知、行权价与到期日、APY、钱包头寸与交易记录，以及 $RCH 空投历史。"
---

# 通用接口

## 删除 RFQ

删除已上链的 RFQ

```http
POST rfq/remove
```

**输入参数**

| **字段名称** | **必需** | **类型** | **描述** |
| --- | --- | --- | --- |
| rfqId          | true         | number       | .       |

**请求示例**

```json
{  
"rfqId":123456  
}
```

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 表示返回结果正常   |
| message        | string       | 异常情况下返回的错误信息 |
| value          | object       | .                               |


## 交易通知

```http
POST rfq/trade
```

**输入参数**

| **字段名称** | **必需** | **类型** | **描述** |
| --- | --- | --- | --- |
| quotes | true | list[object] |   |
| \> rfqId | true | number |     |
| \> quoteId | true | number |     |
| \> txId | true | string | 交易哈希 |
| code | false | string | 邀请码 |
| walletType | false | string | 钱包类型，如 MetaMask、OKX Wallet、Coinbase 等 |

**请求示例**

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

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------- |
| code           | int          | 0 表示返回结果正常                       |
| message        | string       | 异常情况下返回的错误信息                 |
| value          | object       | .                                        |

## 行权价列表

```http
GET rfq/strike-list
```

**输入参数**

| **字段名称** | **必需** | **类型** | **描述** |
| --- | --- | --- | --- |
| indexPrice | true | number |  |
| forCcy | false | string | 对于 BTC-USDT 交易对，在此输入 BTC；如果未提供，将使用默认配置。 |
| domCcy | false | string | 对于 BTC-USDT 交易对，在此输入 USDT；如果未提供，默认为 USDT。 |

**请求示例**

```json
{  
"indexPrice": 3750.8,  
"forCcy": "WBTC"  
}
```

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| strikes | list[number] | 默认推荐行权价列表 |

## 到期列表

```http
GET rfq/expiry-list
```

**输入参数**

| **字段名称** | **必需** | **类型** | **描述** |
| --- | --- | --- | --- |
| vault | true | string | 合约地址 |
| chainId | true | int | 链 ID |

**请求示例**

```json
{  
"vault": "XXXXXXXXXXXXXX",  
"chainId": 1  
}
```

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| timestamp | number | 基线开始时间的秒级时间戳 |
| expiries | list[number] | 支持的到期列表，以秒级时间戳表示，例如：1672387200 |

## Aave 年化收益率

```http
GET rfq/aave-apy
```

**输入参数**

| **字段名称** | **必填** | **类型** | **描述** |
| --- | --- | --- | --- |
| chainId | 是 | number |     |
| ccy | 是 | string | USDT |

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | 链 ID |
| ccy | string | 存款货币 |
| avgApy | string | 过去 30 天链上记录的平均 APY |
| currentApy | string | 最新 AAVE APY |
| apyUsed | string | SofaServer 实际用于估算未来利息收入的 APY |
| apyDefinition | string | 对应于 APY 的计算定义 |

**响应示例**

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

**输入参数**


| **字段名称** | **必需** | **类型** | **描述** |
| --- | --- | --- | --- |
| chainId | true | number |     |
| ccy | true | string | USDT |
| apyDefinition | false | string | 与 APY 对应的计算定义；默认为 AaveLendingApy |

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| chainId | number | 链 ID |
| ccy | string | 存款货币 |
| avgApy | string | 过去 30 天链上记录的平均 APY |
| currentApy | string | 最新 APY |
| apyUsed | string | SofaServer 中实际用于估算未来利息收入的 APY |
| apyDefinition | string | 与 APY 对应的计算定义 |

**响应示例**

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

## 获取钱包头寸

```http
POST /rfq/position-list
```

**输入参数**

| **字段名称** | **必需** | **类型** | **描述** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | 合约地址集合；如果未提供，将查询所有合约。 |
| claimed | false | boolean | 是否已赎回；如果未提供，将查询所有状态的头寸。 |
| expired | false | boolean | 是否已过期；如果未提供，将查询所有状态的头寸。 |
| concealed | false | boolean | 是否隐藏；如果未提供，将查询所有状态的头寸。 |
| positiveReturn | false | boolean | 赎回金额是否大于 0；如果未提供，将查询所有头寸。 |
| positiveProfit | false | boolean | 收益是否超过本金；如果未提供，将查询所有头寸。 |
| limit | false | Int | 查询数量；默认为 100，最大为 300。 |
| startDateTime | false | number | 对应的时间戳（秒，包含），例如：1672387200。 |
| endDateTime | false | number | 对应的时间戳（秒，包含），例如：1672387200。 |
| orderBy | false | string | "createdAt" 或 "return"，排序方式："createdAt"（更新时间，默认）或 "return"（收益）。 |
| orderDirection | false | string | "desc" 或 "asc"，默认为 "desc"（降序）。 |
| wallet | false | string | 钱包地址（如果为空，将查询所有钱包地址）。 |

注意：如果在指定的 `startDateTime` 和 `endDateTime` 内结果数量超过 300，可以使用轮询（此时 `orderBy` 必须设置为 `"createdAt"`）继续查询。第 n 次轮询请求的 `endDateTime` 参数应设置为第(n-1)次轮询结果中最后一条记录的 `createdAt`。获取所有数据后，应根据 `id` 字段去重。

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 如下所示 |

对象

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string | 与头寸对应的产品 ID（与 The Graph 数据中的 `productId` 匹配）。此 ID 在链+保险库维度内是唯一的，可用于查询头寸余额。 |
| positionId | string | 头寸 ID，在链维度内是唯一的。 |
| product | object | 产品信息。 |
| wallet | string | 钱包地址。 |
| createdAt | number | 对应的时间戳（秒），例如：1672387200。 |
| updatedAt | number | 对应的时间戳（秒），例如：1672387200。 |
| claimed | boolean | 头寸是否已赎回。 |
| takerAllocationRate | number | 基于计算时间，估算所有者可从投注池中获取的比例。在到期前，这是一个估算值。 |
| triggerTime | number | 对于 Rangebound，为首次突破时间；对于非 Rangebound，为结算时间，单位为秒。 |
| triggerPrice | number | 对于 Rangebound，为首次突破价格；对于非 Rangebound，为结算价格。 |
| feeRate | object | 费率。 |
| leverageInfo | object | 贷款信息（可选）。 |
| relevantDollarPrices | list[object] | RCH 价格转换和空投计算所需的代币价格。 |
| amounts | object | 计算的金额。 |
| apyInfo | object | 年化信息，适用于非 Surge 产品。 |
| oddsInfo | object | 概率信息，适用于 Surge 产品。 |
| claimParams | object | 索赔参数信息。 |

**响应示例**

```json
{
    "value": [{
        ...
    }]
}
```

## 获取钱包交易

```http
POST /rfq/transaction-list
```

**输入参数**

| **字段名称** | **必需** | **类型** | **描述** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | 合约地址集合；如果未提供，将查询所有合约。 |
| limit | false | Int | 查询数量；默认为 100，最大为 300。 |
| startDateTime | false | number | 对应的时间戳（秒）（包含），例如：1672387200。 |
| endDateTime | false | number | 对应的时间戳（秒）（包含），例如：1672387200。 |
| orderDirection | false | string | "desc"或"asc"，默认为"desc"（降序）。 |
| taker | false | string | 接收方钱包地址 |
| maker | false | string | 发送方钱包地址 |
| claimParams | false | object | 赎回参数，对应 position-list 数据中的 claimParams 字段。 |
| hash | false | string | 交易哈希 |

注意：taker、maker 和 claimParams 参数可用于联合查询，以找到与某个仓位对应的交易记录（一个仓位可能对应多个交易）（并非所有参数都是必需的）。
如果在指定的`startDateTime`和`endDateTime`内结果数量超过 300，可以使用轮询（此时必须将`orderBy`设置为`"createdAt"`）继续查询。第 n 次轮询请求的`endDateTime`参数应设置为第(n-1)次轮询结果中最后一条记录的`createdAt`。获取所有数据后，应根据`id`字段去重。

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 如下所示 |

对象

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string |  |
| hash | string | 交易哈希 |
| takerWallet | string | 接受者钱包地址。 |
| makerWallet | string | 创建者钱包地址。 |
| product | object | 产品信息。 |
| createdAt | number | 对应的时间戳，以秒为单位，例如：1672387200。 |
| takerAllocationRate | number | 基于计算时间，估算所有者可以从投注池中获取的比例。在到期前，这是一个估算值。 |
| triggerTime | number | 对于 Rangebound，为首次突破时间；对于非 Rangebound，为结算时间，以秒为单位。 |
| triggerPrice | number | 对于 Rangebound，为首次突破价格；对于非 Rangebound，为结算价格。 |
| feeRate | object | 费率。 |
| leverageInfo | object | 贷款信息（可选）。 |
| relevantDollarPrices | list[object] | RCH 价格转换和空投计算所需的代币价格。 |
| amounts | object | 计算出的金额。 |
| apyInfo | object | 年化信息，适用于非 Surge 产品。 |
| oddsInfo | object | 赔率信息，适用于 Surge 产品。 |

**响应示例**

```json
{
    "value": [{
        ...
    }]
}
```

## 隐藏亏损头寸

```http
POST rfq/position/conceal
```

**输入参数**

| **字段名称** | **必填** | **类型** | **描述** |
| --- | --- | --- | --- |
| chainId | true | int | 链 ID |
| positionIds | true | List[string] | positionId 列表，最多 20 个 |

**请求示例**

```json
{
    "positionIds": [
        "aaaa","bbbb"
    ],
    "chainId": 1
}
```

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 表示返回结果正常   |
| message        | string       | 异常情况下返回的错误信息 |
| value          | object       | .                               |


## 获取待处理交易

这主要是为了解决底层仓位数据同步问题。此处获取的数据可能会消失（由于区块链分叉竞争）。

```http
POST rfq/transactions/pending
```

**输入参数**

| **字段名称** | **必需** | **类型** | **描述** |
| --- | --- | --- | --- |
| chainId | true | Int |  |
| vaults | false | list[string] | 合约地址集合；如果未提供，将查询所有合约。 |
| taker | false | string | 承接方钱包地址 |
| maker | false | string | 发起方钱包地址 |

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 如下所示 |

对象

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| id | string |  |
| hash | string | 交易哈希 |
| takerWallet | string | 承接方钱包地址。 |
| makerWallet | string | 发起方钱包地址。 |
| product | object | 产品信息。 |
| createdAt | number | 对应的时间戳（秒），例如：1672387200。 |
| takerAllocationRate | number | 基于计算时间，估算所有者可以从投注池中获得的比例。在到期前，这是一个估算值。 |
| triggerTime | number | 对于 Rangebound，首次突破时间；对于非 Rangebound，结算时间，以秒为单位。 |
| triggerPrice | number | 对于 Rangebound，首次突破价格；对于非 Rangebound，结算价格。 |
| feeRate | object | 费率。 |
| leverageInfo | object | 贷款信息（可选）。 |
| relevantDollarPrices | list[object] | RCH 价格转换和空投计算所需的代币价格。 |
| amounts | object | 计算的金额。 |
| apyInfo | object | 年化信息，适用于非 Surge 产品。 |
| oddsInfo | object | 赔率信息，适用于 Surge 产品。 |

## 获取 RCH 空投历史记录

```http
GET rfq/airdrop/history
```

**输入参数**

| **字段名称** | **必需** | **类型** | **描述** |
| --- | --- | --- | --- |
| wallet | true | string | 钱包地址 |
| startDateTime | true | number | 对应的时间戳（秒）（包含），例如：1672387200。 |
| endDateTime | true | number | 对应的时间戳（秒）（包含），例如：1672387200。 |
| orderBy | false | string | "dateTime" 或 "rch"，排序方式："dateTime"（空投时间，默认）或 "rch"（数量）。 |
| orderDirection | false | string | "desc" 或 "asc"，默认为 "desc"（降序）。 |

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code | number |  |
| message | string |  |
| value | list[object] | 如下所示 |

对象

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| dateTime | long | 当前时间戳（秒），例如：1672387200。 |
| wallet | string | 钱包地址 |
| volume | string | 交易量 |
| rch | string | 空投数量，原始值，需要除以 1e18 |
| merkleProof | string | Merkle 证明 |
