---
description: "Эндпоинты API dApp для продуктов DNT (Rangebound): список рекомендуемых RFQ, запрос котировки и вероятность выигрыша."
---

# DNT

## Запрос списка рекомендуемых DNT RFQ

```http
GET /rfq/dnt/recommended-list
```

**Входные параметры**

| **Имя поля**         | **Обязательно** | **Тип**  | **Описание**                                                                                              |
| -------------------- | ------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| vault              | true          | string   | Информация о контракте                                                                                                 |
| chainId            | true          | int      | ID сети                                                                                                                |

**Параметры ответа**

| **Имя поля**   | **Тип**      | **Описание**                                   |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 указывает на то, что возвращаемый результат нормален |
| message        | string       | Сообщение об ошибке, возвращаемое в случае исключения |
| value          | list[object] | Как показано ниже                                            |

Объект

| **Имя поля**                 | **Тип**      | **Описание**                                                                                      |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                        | number       | ID RFQ                                                                                |
| chainId                      | int          | ID сети                                                                                           |
| vault                        | string       | Адрес контракта                                                                                   |
| riskType                     | string       | Тип риска: PROTECTED, RISKY                                                                       |
| forCcy                       | string       | Базовая валюта                                                                                    |
| domCcy                       | string       | Валютная пара                                                                                     |
| depositCcy                   | string       | Валюта подписки                                                                                   |
| lowerBarrier                 | number       | Нижняя цена                                                                                       |
| upperBarrier                 | number       | Верхняя цена                                                                                      |
| depositAmount                | number       | Сумма покупки RFQ                                                                                 |
| expiry                       | number         | Временная метка истечения (например, 1672387200)                                                  |
| timestamp                    | number         | Время срабатывания текущего ценообразования; время начала следующего наблюдения рассчитывается на основе этой логики |
| observationStart             | number         | Расчетное время начала наблюдения за knock-in/knock-out на основе временной метки                 |
| feeRate             | object         | ставка торговой комиссии и комиссии за расчет (необязательно)     |
| leverageInfo             | object         | Информация о займе (необязательно)                 |
| relevantDollarPrices             | list[object]         | Цена токена, необходимая для пересчета цены RCH и расчета аирдропа (необязательно)                     |
| amounts             | object         | Рассчитанные суммы (необязательно)                  |
| apyInfo             | object         | Информация о годовой доходности, доступна для продуктов, отличных от Surge (необязательно) |
| oddsInfo             | object         | Информация о коэффициентах, доступна для продуктов Surge (необязательно)     |
| quote                        | object       |                                                                                                   |
| \> anchorPrices               | list[string] | 20000000000, 30000000000                                                                          |
| \> makerCollateral            | string       | Сумма обеспечения мейкера                                                                         |
| \> totalCollateral            | string       | Общая сумма обеспечения (Taker+Maker)                                                             |
| \> collateralAtRisk | string       | Обязательно при гарантии (необязательно)                                                      |
| \> makerBalanceThreshold | string       | порог баланса мейкера                                                            |
| \> deadline                   | number         | Временная метка истечения (например, 1672387200)                                                  |
| \> makerWallet                | string       | Кошелек мейкера (необязательно)                                                               |
| \> signature                  | string       | Подпись (необязательно)                                                                       |

**Пример запроса**

```http
GET rfq/dnt/recommended-list?vault=xxxxxx&chainId=1
```

**Ответ**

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

## Запрос DNT

- Примечания:
  - Пожалуйста, не передавайте адрес кошелька пользователя при чистом запросе котировки.
  - Адрес кошелька пользователя следует передавать только при подписке.

```http
GET /rfq/dnt/quote
```

**Входные параметры**

| **Имя поля**       | **Обязательно** | **Тип**  | **Описание**                                                                                                           |
| ------------------ | ------------ | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| vault              | true         | string   | Информация о контракте                                                                                                 |
| chainId            | true         | int      | ID сети                                                                                                                |
| expiry             | true         | number     | Временная метка даты истечения в секундах, например, 1672387200                                                        |
| lowerBarrier       | true         | number   | Нижняя цена                                                                                                            |
| upperBarrier       | true         | number   | Верхняя цена                                                                                                           |
| depositAmount      | true         | number   | Сумма покупки RFQ                                                                                                      |
| inputApyDefinition | true         | string   | Базовый код — это Enum, указывающий, как рассчитывается входной APY: OptimusDefaultAPY, BinanceDntAPY, AaveLendingAPY    |
| protectedApy       | false        | number   | Гарантированная годовая доходность (пусто для RISKY, обязательно для protected)                                        |
| fundingApy         | false        | number   | Годовая доходность AAVE (пусто для RISKY, обязательно для protected)                                                   |
| takerWallet        | false        | string   | Информация о публичном адресе кошелька запрашивающего                                                                  |

**Параметры ответа**

| **Имя поля**   | **Тип**      | **Описание**                                   |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 указывает на то, что возвращаемый результат нормален |
| message        | string       | Сообщение об ошибке, возвращаемое в случае исключения |
| value          | object       | Как показано ниже                              |

Объект

| **Имя поля**                 | **Тип**      | **Описание**                                                                                      |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| rfqId                        | number       | ID RFQ                                                                                |
| vault                        | string       | Адрес контракта                                                                                   |
| chainId                      | int          | ID сети                                                                                           |
| riskType                     | string       | Тип риска: PROTECTED, RISKY                                                                       |
| forCcy                       | string       | Базовая валюта                                                                                    |
| domCcy                       | string       | Валютная пара                                                                                     |
| depositCcy                   | string       | Валюта подписки                                                                                   |
| lowerBarrier                 | number       | Нижняя цена                                                                                       |
| upperBarrier                 | number       | Верхняя цена                                                                                      |
| depositAmount                | number       | Сумма покупки RFQ                                                                                 |
| expiry                       | number         | Временная метка истечения (например, 1672387200)                                                  |
| timestamp                    | number         | Время срабатывания текущего ценообразования; время начала следующего наблюдения рассчитывается на основе этой логики |
| observationStart             | number         | Расчетное время начала наблюдения за knock-in/knock-out на основе временной метки                 |
| feeRate             | object         | ставка торговой комиссии и комиссии за расчет (необязательно)     |
| leverageInfo             | object         | Информация о займе (необязательно)                 |
| relevantDollarPrices             | list[object]         | Цена токена, необходимая для пересчета цены RCH и расчета аирдропа (необязательно)                     |
| amounts             | object         | Рассчитанные суммы (необязательно)                  |
| apyInfo             | object         | Информация о годовой доходности, доступна для продуктов, отличных от Surge (необязательно) |
| oddsInfo             | object         | Информация о коэффициентах, доступна для продуктов Surge (необязательно)     |
| quote                        | object       |                                                                                                   |
| \> quoteId               | number |                                                                           |
| \> anchorPrices               | list[string] | 20000000000, 30000000000                                                                          |
| \> makerCollateral            | string       | Сумма обеспечения мейкера                                                                         |
| \> totalCollateral            | string       | Общая сумма обеспечения (Taker+Maker)                                                             |
| \> collateralAtRisk | string       | Обязательно при гарантии (необязательно)                                                      |
| \> makerBalanceThreshold | string       | порог баланса мейкера                                                            |
| \> deadline                   | number         | Временная метка истечения (например, 1672387200)                                                  |
| \> makerWallet                | string       | Кошелек мейкера (необязательно)                                                               |
| \> signature                  | string       | Подпись (необязательно)                                                                       |

## Вероятность выигрыша DNT

Вероятность остаться в пределах границ до истечения

```http
GET rfq/dnt/winning-probabilities
```

**Входные параметры**

| **Имя поля**   | **Обязательно** | **Тип**  | **Описание**    |
| --- | --- | --- | --- |
| forCcy          | true         | string       | Базовая валюта           |
| expiry          | true         | number     | Временная метка даты истечения в секундах, например, 1672387200 |
| lowerBarrier       | true         | number   | Нижняя цена |
| upperBarrier       | true         | number   | Верхняя цена |

**Параметры ответа**

| **Имя поля**   | **Тип**      | **Описание**                                   |
| -------------- | ------------ | ---------------------------------------------- |
| code           | int          | 0 указывает на то, что возвращаемый результат нормален |
| message        | string       | Сообщение об ошибке, возвращаемое в случае исключения |
| value          | list[object] | Как показано ниже                              |

Объект

| **Имя поля**   | **Тип**      | **Описание**                                   |
| -------------- | ------------ | ---------------------------------------------- |
| spotPrice | number | Спотовая цена |
| timestamp | number |  |
| probabilities | object | Вероятность выигрыша |

**Пример запроса**

```http
GET rfq/dnt/winning-probabilities?forCcy=BTC&expiry=xxxx&lowerBarrier=xxx&upperBarrier=xxx
```

**Ответ**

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
