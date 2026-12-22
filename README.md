# PiriMoney Android
Protótipo de roleta de pontos virtuais, sem valor monetário, sem depósitos, sem Pix e sem publicidade real. Pontos locais não são sacáveis.

## Android
O projeto em android/ usa Java, SDK 35, Gradle 8.9 e JDK 17. O workflow Android APK gera um APK de depuração na aba Actions.

## Backend
Importar o repositório na Vercel com Root Directory = backend. GET /api/status informa o modo de teste; /api/callback responde 503 enquanto a integração externa está desativada. Não enviar conversões reais para essa rota. Não incluir chaves no código público.
