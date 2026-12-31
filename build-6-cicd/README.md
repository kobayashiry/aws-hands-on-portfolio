# Build 6: GitHub Actions CI/CD (OIDC)

## 構成

- IAM OIDCプロバイダー（token.actions.githubusercontent.com）
- GitHub Actions用IAMロール（信頼ポリシーでリポジトリとmainブランチに限定、読み取り専用）
- ワークフロー: push時にロールを引き受けて認証確認、全構築のfmt/validateを実行
- 長期アクセスキーは保存しない。一時認証情報のみ
