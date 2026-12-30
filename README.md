# AWS Hands-on Portfolio

AWS認定（SAA / SOA）の知識を、実際に構築して検証した証跡として残すリポジトリ。
各構築はコンソールで作って理解し、Terraformで再現して削除まで確認する。

## 構築一覧

| # | 内容 | 状態 |
|---|------|------|
| Phase 0 | アカウント基盤（Paid移行、高度な機能、ルートMFA、SCP編集、CLI/Terraform、CloudTrail） | 完了 |
| Build 1 | S3 + CloudFront 静的サイト（HTTPS、OAC） | 完了 |
| Build 2 | VPC + ALB + EC2 | 未着手 |
| Build 3 | Lambda + API Gateway + DynamoDB CRUD API | 未着手 |
| Build 4 | CloudWatch + SNS + Systems Manager 監視・運用 | 未着手 |

## ルール

- リージョンは ap-northeast-1（東京）を基本とする
- 構築物は証跡（構成図、スクリーンショット、コスト）を残して削除する
- 認証情報、tfstate、秘密鍵はコミットしない
