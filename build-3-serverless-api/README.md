# Build 3: Lambda + API Gateway + DynamoDB CRUD API

## 構成

- API Gateway HTTP API（東京）
  - POST /items、GET /items、GET /items/{id}、DELETE /items/{id}
- Lambda（Node.js 22、AWS SDK v3同梱）
- DynamoDB hands-on-items（オンデマンド、パーティションキー id）
- LambdaのIAMロールは対象テーブルへのCRUDのみ許可

## コスト

- すべて従量課金で、検証程度のリクエストではほぼ無料
- 認証なし公開APIのため、検証後にdestroyする

## 実施結果（2026-12-30）

- Terraformで13リソース作成
- POSTで作成、GET一覧・個別取得、DELETE後に一覧が空になるまで確認
- 認証なし公開APIのため検証後にdestroy

## 追加変更（2026-12-31）

- コード読解のうえ、PUT /items/{id}（更新）を自分で追加
- ルート追加とLambdaのPUT処理を書き、applyしてbefore→afterの更新を確認
- 検証後にdestroy
