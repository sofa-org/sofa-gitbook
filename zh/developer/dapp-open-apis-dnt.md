---
description: "DNT（区间）产品的 dApp API 接口：推荐 RFQ 列表、询价和胜率。"
---

# DNT

## 推荐的 DNT RFQ 列表查询

```http
GET /rfq/dnt/recommended-list
```

**输入参数**

| **字段名称**       | **必需**  | **类型** | **描述**                                                                                           |
| ------------------ | --------- | -------- | -------------------------------------------------------------------------------------------------- |
| vault              | true      | string   | 合约信息                                                                                           |
| chainId            | true      | int      | 链 ID                                                                                              |

**响应参数**

| **字段名称** | **类型**     | **描述**                                      |
| ------------ | ------------ | --------------------------------------------- |
| code         | int          | 0 表示返回结果正常                            |
| message      | string       | 异常情况下返回的错误信息                      |
| value        | list[object] | 如下所示                                      |

对象

| **字段名称**               | **类型**     | **描述**                                                                                             |
| -------------------------- | ------------ | ---------------------------------------------------------------------------------------------------- |
| rfqId                      | number       | RFQ ID                                                                                               |
| chainId                    | int          | 链 ID                                                                                                 |
| vault                      | string       | 合约地址                                                                                              |
| riskType                   | string       | 风险类型：PROTECTED, RISKY                                                                           |
| forCcy                     | string       | 标的货币                                                                                              |
| domCcy                     | string       | 货币对                                                                                                |
| depositCcy                 | string       | 认购货币                                                                                              |
| lowerBarrier               | number       | 下限价格                                                                                              |
| upperBarrier               | number       | 上限价格                                                                                              |
| depositAmount                | number       | RFQ 购买金额                                                                                     |
| expiry                       | number       | 到期时间戳（例如：1672387200）                                                                  |
| timestamp                    | number       | 当前定价的触发时间；下一个观察开始时间基于此逻辑计算                                           |
| observationStart             | number       | 基于时间戳估算的敲入/敲出观察开始时间                                                           |
| feeRate                      | object       | 交易和结算费率（可选）                                                                          |
| leverageInfo                 | object       | 贷款信息（可选）                                                                                |
| relevantDollarPrices         | list[object] | RCH 价格转换和空投计算所需的代币价格（可选）                                                    |
| amounts                      | object       | 计算金额（可选）                                                                                |
| apyInfo                      | object       | 年化信息，适用于非 Surge 产品（可选）                                                           |
| oddsInfo                     | object       | 几率信息，适用于 Surge 产品（可选）                                                             |
| quote                        | object       |                                                                                                 |
| \> anchorPrices              | list[string] | 20000000000, 30000000000                                                                        |
| \> makerCollateral           | string       | 制造商的抵押金额                                                                                |
| \> totalCollateral           | string       | 总抵押金额（接受者+制造商）                                                                     |
| \> collateralAtRisk          | string       | 保证时所需（可选）                                                                              |
| \> makerBalanceThreshold     | string       | 制造商余额阈值                                                                                  |
| \> deadline                  | number       | 到期时间戳（例如：1672387200）                                                                  |
| \> makerWallet               | string       | 制造商的钱包（可选）                                                                            |
| \> signature                 | string       | 签名（可选）                                                                                    |

**请求示例**

```http
GET rfq/dnt/recommended-list?vault=xxxxxx&chainId=1
```

**响应**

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

## DNT 询价

- 注意事项:
  - 请不要在纯询价请求中传递用户的钱包地址。
  - 只有在订阅时才应传递用户的钱包地址。

```http
GET /rfq/dnt/quote
```

**输入参数**

| **字段名称**       | **必需**     | **类型** | **描述**                                                                                                        |
| ------------------ | ------------ | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| vault              | true         | string   | 合约信息                                                                                                   |
| chainId            | true         | int      | 链 ID                                                                                                               |
| expiry             | true         | number     | 到期日期的秒级时间戳，例如：1672387200                                                           |
| lowerBarrier       | true         | number   | 下限价格                                                                                                            |
| upperBarrier       | true         | number   | 上限价格                                                                                                            |
| depositAmount      | true         | number   | RFQ 购买金额                                                                                                    |
| inputApyDefinition | true         | string   | 底层代码是枚举，指示输入 APY 的计算方式：OptimusDefaultAPY, BinanceDntAPY, AaveLendingAPY |
| protectedApy       | false        | number   | 保证年收益率（RISKY 为空，protected 必填）                                                      |
| fundingApy         | false        | number   | AAVE 年收益率（RISKY 为空，protected 必填）                                                            |
| takerWallet        | false        | string   | 询问者的钱包公钥地址信息                                                                           |

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 表示返回结果正常   |
| message        | string       | 异常情况下返回的错误信息 |
| value          | object       | 如下所示                                 |

对象

| **字段名称**               | **类型**     | **描述**                                                                                   |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                        | number       | RFQ ID                                                                                |
| vault                        | string       | 合约地址                                                                                  |
| chainId                      | int          | 链 ID                                                                                          |
| riskType                     | string       | 风险类型：PROTECTED, RISKY                                                                       |
| forCcy                       | string       | 标的货币                                                                               |
| domCcy                       | string       | 货币对                                                                                     |
| depositCcy                   | string       | 认购货币                                                                             |
| lowerBarrier                 | number       | 下限价格                                                                                       |
| upperBarrier                 | number       | 上限价格                                                                                       |
| depositAmount                | number       | RFQ 购买金额                                                                               |
| expiry                       | number         | 到期时间戳（例如：1672387200）                                                               |
| timestamp                    | number         | 当前定价的触发时间；下次观察开始时间基于此逻辑计算 |
| observationStart             | number         | 基于时间戳估算的敲入/敲出观察开始时间                        |
| feeRate             | object         | 交易和结算费率（可选）                        |
| leverageInfo             | object         | 贷款信息（可选）                        |
| relevantDollarPrices             | list[object]         | RCH 价格转换和空投计算所需的代币价格（可选）                       |
| amounts             | object         | 计算出的金额（可选）                       |
| apyInfo             | object         | 年化信息，适用于非 Surge 产品（可选）                     |
| oddsInfo             | object         | 概率信息，适用于 Surge 产品（可选）                    |
| quote                        | object       |                                                                                                   |
| \> quoteId               | number |                                                                           |
| \> anchorPrices               | list[string] | 20000000000, 30000000000                                                                          |
| \> makerCollateral            | string       | Maker 的抵押金额                                                                         |
| \> totalCollateral            | string       | 总抵押金额（Taker+Maker）                                                             |
| \> collateralAtRisk | string       | 在保证时需要（可选）                                                           |
| \> makerBalanceThreshold | string       | Maker 余额阈值                                                          |
| \> deadline                   | number         | 到期时间戳（例如，1672387200）                                                           |
| \> makerWallet                | string       | Maker 的钱包（可选）                                                                     |
| \> signature                  | string       | 签名（可选）                                                                          |

## DNT 获胜概率

在到期前保持在界限内的概率

```http
GET rfq/dnt/winning-probabilities
```

**输入参数**

| **字段名称** | **必需** | **类型** | **描述** |
| --- | --- | --- | --- |
| forCcy          | true         | string       | 标的货币      |
| expiry          | true         | number     | 到期日期的秒级时间戳，例如，1672387200 |
| lowerBarrier       | true         | number   | 下限价格 |
| upperBarrier       | true         | number   | 上限价格 |

**响应参数**

| **字段名称** | **类型**     | **描述**                                |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 表示返回结果正常   |
| message        | string       | 异常情况下返回的错误信息 |
| value          | list[object] | 如下所示                                 |

对象


| **字段名称**   | **类型**     | **描述**                        |
| -------------- | ------------ | --------------------------------|
| spotPrice      | number       | 现货价格                        |
| timestamp      | number       |                                |
| probabilities  | object       | 获胜概率                        |

**请求示例**

```http
GET rfq/dnt/winning-probabilities?forCcy=BTC&expiry=xxxx&lowerBarrier=xxx&upperBarrier=xxx
```

**响应**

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
