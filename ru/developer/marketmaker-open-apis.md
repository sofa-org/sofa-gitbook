---
description: "Наша RFQ-платформа требует подписи партнера для одобрения запросов, после чего следует процедура проверки."
---

# Открытые API для маркетмейкеров

## Спецификация

### Префикс

1. Для обеспечения безопасности транзакций используйте HTTPS для передачи данных.
2. Форматом обмена данными является JSON.
3. Повсеместно применяется кодировка символов UTF-8.
4. Алгоритм подписи интерфейса использует HMAC-SHA256.
5. Используется временная метка UNIX в миллисекундах, представляющая количество миллисекунд с 1 января 1970 года, 0:00:00.

### Параметры

#### Запрос

| имя           | тип    | примечание                                              |
| ------------- | ------ | ------------------------------------------------------- |
| H-Request-Id  | string | [Header]ID запроса, уникальный                          |
| H-Api-Key     | string | [Header]API-ключ                                        |
| H-Timestamp   | long   | [Header]Действительная временная метка, например, 1672387200000 |
| H-Nonce       | string | [Header]Случайная строка                                |
| Authorization | string | [Header]Подпись, например: [mm_id]-hmac-sha256 подпись |

#### Ответ

| имя     | тип     | примечание         |
| ------- | ------- | ------------------ |
| code    | integer | [Body]Код ошибки   |
| message | string  | [Body]Причина ошибки |
| value   | T       | [Body]Результат    |

### Генерация подписи

Наша RFQ-платформа требует подписи партнера для одобрения запросов, после чего следует процедура проверки. Неудачная проверка приведет к отклонению запроса платформой с ответом `401` Unauthorized.

#### Формирование строки подписи:

Строка подписи состоит из пяти строк, каждая из которых представляет параметр. Каждая строка заканчивается точкой с запятой, включая последнюю строку. Действительная временная метка и nonce запроса берутся из параметров `H-Timestamp` и `H-Nonce` в заголовке соответственно.

```text
Timestamp;NonceStr;HTTP_METHOD();URI();RequestBody;
```

#### Вычисление подписи

Используйте `SecretKey` для шифрования `StringToSign` с помощью `HMAC-SHA256`.

```text
StringToSign = Timestamp + ";" + NonceStr + ";" + UPPERCASE(HTTP_METHOD()) + ";" + URI() + ";" + RequestBody + ";";
Signature = BASE64_STRING( HMAC-SHA256( BASE64_DECODE(SecretKey), StringToSign ) );
```

#### Установка HTTP-заголовков

Запрос передает подпись через заголовок `HTTP Authorization`. `Authorization header` состоит из двух частей: **тип аутентификации** и **информация о подписи**.

```http
Authorization: AuthenticationType SignatureInformation
```

1. Тип аутентификации: `[mm_id]-hmac-sha256`
2. Информация о подписи: `Signature`

```http
Authorization: [mm_id]-hmac-sha256 Signature
```

_Примечание:_

- Метод запроса должен быть написан ЗАГЛАВНЫМИ буквами.
- `RequestBody`, используемое для подписи, должно соответствовать содержимому тела запроса.
- Для запросов GET и DELETE `URI` должен включать параметры запроса (например, /api/v1/result?orderId=123).
  - Если тело запроса отсутствует (что обычно для запросов GET), тело запроса должно быть пустой строкой ("").
- Действительная временная метка (H-Timestamp) определяется запрашивающей стороной; запросы, вышедшие за пределы действительной временной метки, будут отклонены сервером RFQ.

## RFQ

### Предоставление котировки DNT RFQ

```http
GET rfq/dnt/quote
```

**Параметры**

| имя                     | обязательно | тип    | описание                                                          |
| ----------------------- | -------- | ------ | ----------------------------------------------------------------- |
| vault                   | true     | string | Адрес хранилища                                                   |
| chainId                 | true     | int    | ID сети                                                           |
| expiry                  | true     | long   | Время истечения, временная метка в секундах, например, 1672387200 |
| lowerBarrier            | true     | number | Нижний барьер                                                     |
| upperBarrier            | true     | number | Верхний барьер                                                    |
| depositAmount           | true     | number | Депозит                                                           |
| premiumAmount           | true     | number | Премия                                                            |
| protectedFundingAmount  | false    | number | Защищенные проценты (null при RISKY)                            |
| deadline                | true     | long   | Крайний срок котировки, например, 1672387200                     |
| takerWallet             | false    | string | Адрес кошелька тейкера                                            |
| anchorPricesDecimal     | true     | long   |                                                                   |
| makerCollateralDecimal  | true     | long   |                                                                   |
| collateralAtRiskDecimal | true     | long   |                                                                   |
| totalCollateralDecimal  | true     | long   |                                                                   |
| underlyingPair          | true     | string | Базовая пара, например BTC-USDT                                   |
| trackingSource          | true     | string | Источники данных, используемые для отслеживания стоимости базового актива, например DERIBIT |
| depositCoin             | true     | string | Валюта / монета премии, уплаченной для подписки на DNT            |
| tradingFeeRate          | true     | number |                                                                   |
| settlementFeeRate       | true     | number |                                                                   |
| riskType                | true     | string | Тип: PROTECTED, RISKY                                            |

**Ответ**

| имя                        | тип          | описание                           |
| -------------------------- | ------------ | ---------------------------------- |
| timestamp                  | long         | Временная метка котировки          |
| vault                      | string       |                                    |
| chainId                    | int          |                                    |
| expiry                     | long         | Временная метка истечения, например, 1672387200 |
| anchorPrices               | list[string] | 20000000000,30000000000            |
| makerCollateral            | string       |                                    |
| totalCollateral            | string       |                                    |
| collateralAtRisk           | string       | E18                                |
| makerBalanceThreshold      | string       |                                    |
| deadline                   | long         | Временная метка крайнего срока котировки |
| makerWallet                | string       |                                    |
| signature                  | string       | .                                   |

Примечание:

1. $$collateralAtRisk - makerCollateral ==  premiumAmount$$
2. $$totalCollateral - makerCollateral == depositAmount$$

**Примеры**

URL запроса

```http
rfq/dnt/quote
```

Параметры

```json
{
    "rfqId":1233992,
    "apy":0.25,
    "tenor":7.9,
    "fundingAmount":0.01,
    "depositAmount":1,
    "premiumCoin":"BTC",
    "premiumAmount":0.05,
    "bookingQuantity":1,
    "totalAmount":0.05,
    "payoff":1,
    "deadline":1672279892000,
    "signature":"dsdkksdsksdk"
}
```
### Предоставление котировки Bull/Bear Trend RFQ

```http
GET rfq/smart-trend/quote
```

**Параметры**

| имя                     | обязательно | тип    | описание                                                          |
| ----------------------- | -------- | ------ | ----------------------------------------------------------------- |
| vault                   | true     | string | Адрес хранилища                                                   |
| chainId                 | true     | int    | ID сети                                                           |
| expiry                  | true     | long   | Время истечения, временная метка в секундах, например, 1672387200 |
| direction               | true     | string | BULLISH / BEARISH                                                 |
| lowerStrike             | true     | number | Нижний барьер                                                     |
| upperStrike             | true     | number | Верхний барьер                                                    |
| depositAmount           | true     | number | Депозит                                                           |
| premiumAmount           | true     | number | Премия                                                            |
| protectedFundingAmount  | false    | number | Защищенные проценты (null при RISKY)                            |
| deadline                | true     | long   | Крайний срок котировки, например, 1672387200                     |
| takerWallet             | false    | string | Адрес кошелька тейкера                                            |
| anchorPricesDecimal     | true     | long   |                                                                   |
| makerCollateralDecimal  | true     | long   |                                                                   |
| collateralAtRiskDecimal | true     | long   |                                                                   |
| totalCollateralDecimal  | true     | long   |                                                                   |
| underlyingPair          | true     | string | Базовая пара, например BTC-USDT                                   |
| trackingSource          | true     | string | Источники данных, используемые для отслеживания стоимости базового актива, например DERIBIT |
| tradingFeeRate          | true     | number |                                                                   |
| settlementFeeRate       | true     | number |                                                                   |
| depositCoin             | true     | string | Валюта / монета премии, уплаченной для подписки на Smart Trend    |
| riskType                | true     | string | Тип: PROTECTED, RISKY                                            |

**Ответ**

| имя              | тип          | описание                           |
| ---------------- | ------------ | ---------------------------------- |
| timestamp        | long         | Временная метка котировки          |
| vault            | string       |                                    |
| chainId          | int          |                                    |
| expiry           | long         | Временная метка истечения, например, 1672387200 |
| anchorPrices     | list[string] | 20000000000,30000000000            |
| makerCollateral  | string       |                                    |
| totalCollateral  | string       |                                    |
| collateralAtRisk | string       | E18                                |
| deadline         | long         | Временная метка крайнего срока котировки |
| makerWallet      | string       |                                    |
| signature        | string       | .                                   |

Примечание:

- $$PremiumAmount = BookingQuantity * UnitQuotePrice$$
- $$MaxPayoutAmount = BookingQuantity * (upperStrike - lowerStrike)$$
- $$MinAPYAmount == projectedFundingAmount - premiumAmount$$
- $$MaxAPYAmount == MinAPYAmount + MaxPayoutAmount$$
- $$makerCollateral = MaxPayoutAmount - premiumAmount$$
- $$collateralAtRisk = MaxPayoutAmount$$
- $$totalCollateral = depositAmount + makerCollateral$$
- $$anchorPrices = [lowerStrike, upperStrike]$$

### Предоставление котировки Dual RFQ

```http
GET rfq/dual/quote
```

**Параметры**

| имя                     | обязательно | тип    | описание                                                          |
| ----------------------- | -------- | ------ | ----------------------------------------------------------------- |
| vault                   | true     | string | Адрес хранилища                                                   |
| chainId                 | true     | int    | ID сети                                                           |
| expiry                  | true     | long   | Время истечения, временная метка в секундах, например, 1672387200 |
| strike                  | true     | number | Цена страйка                                                      |
| type                    | true     | string | CALL или PUT                                                      |
| depositAmount           | true     | number | Депозит                                                           |
| deadline                | true     | long   | Крайний срок котировки, например, 1672387200                     |
| refDateTime             | true     | long   | текущее время запроса                                             |
| takerWallet             | false    | string | Адрес кошелька тейкера                                            |
| anchorPriceDecimal      | true     | long   |                                                                   |
| makerCollateralDecimal  | true     | long   |                                                                   |
| totalCollateralDecimal  | true     | long   |                                                                   |
| underlyingPair          | true     | string | Базовая пара, например BTC-USDT                                   |
| trackingSource          | true     | string | Источники данных, используемые для отслеживания стоимости базового актива, например DERIBIT |
| depositCoin             | true     | string | Валюта / монета премии, уплаченной для подписки на Dual           |
| depositCoinTokenAddress | true     | string |                                                                   |
| depositCoinTokenDecimal | true     | long   |                                                                   |
| tradingFeeRate          | true     | number | .                                                                  |

**Ответ**

| имя              | тип          | описание                           |
| ---------------- | ------------ | ---------------------------------- |
| timestamp        | long         | Временная метка котировки          |
| vault            | string       |                                    |
| chainId          | int          |                                    |
| expiry           | long         | Временная метка истечения, например, 1672387200 |
| anchorPrice      | string       | 20000000000                        |
| makerCollateral  | string       |                                    |
| totalCollateral  | string       |                                    |
| deadline         | long         | Временная метка крайнего срока котировки |
| makerWallet      | string       |                                    |
| signature        | string       | .                                   |

## Приложение

| Код  | Сообщение                                                        |
| ---- | ---------------------------------------------------------------- |
| 1000 | системная ошибка.                                                |
| 2001 | ошибка подписи.                                                  |
| 2002 | ошибка параметра.                                                |
| 3001 | Запрашиваемая информация не существует.                          |
| 3002 | Сумма депозита находится вне _depositRange_.                     |
| 3003 | Достигнут максимальный лимит подписок.                           |
| 3004 | Подписка не удалась из-за слишком большой разницы в premiumAmount. |
| 3005 | Котировка не удалась.                                            |
| 3006 | Сервис временно не предоставляется.                              |
| 3007 | Превышен лимит частоты запросов API. Попробуйте замедлиться.     |
| 3100 | Не удалось создать ордер.                                        |

**Необходимые функции**：

- $$premiumAmount = collateralAtRisk - makerCollateral$$
- $$depositAmount = totalCollateral - makerCollateral$$
- $$bookingQuantity = collateralAtRisk$$
- $$projectedFundingAmount = projectedFundingAPY * (expDateTime - refDateTime) / 365$$
- $$Tenor = (expDateTime - refDateTime) / 365$$
- $$APYInRange = (projectedFundingAmount - premiumAmount + bookingQuantity) / tenor = makerCollateral / tenor$$
- $$APY-Protected = (projectedFundingAmount - premiumAmount) / tenor$$
