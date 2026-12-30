# Build 1: S3 + CloudFront 静的サイト

## 構成

- S3バケット（東京、パブリックアクセス全ブロック、静的ウェブサイトホスティングは使わない）
- CloudFrontディストリビューション（既定ドメイン、既定証明書でHTTPS）
- オリジンアクセスはOAC（Origin Access Control）で、CloudFront経由のみ許可
- デフォルトルートオブジェクトは index.html

## 手順

1. コンソールで構築して動作確認
2. Terraformで再現し、destroyまで確認

## コスト

- S3保管・リクエスト、CloudFront転送とも微量。無料枠とクレジットの範囲

## 実施結果（2026-12-30）

- 東京コンソールが制限されていたため、コンソール構築を飛ばしてTerraformで作成
- CloudFrontドメイン: d2p37hg0ir1q7p.cloudfront.net
- 検証: CloudFront経由はHTTP/2 200、S3直接アクセスは403 Forbidden
- terraform destroy で6リソース削除まで確認
