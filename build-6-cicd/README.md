# Build 6: GitHub Actions CI/CD (OIDC)

## 構成

- IAM OIDCプロバイダー（token.actions.githubusercontent.com）
- GitHub Actions用IAMロール（信頼ポリシーでリポジトリとmainブランチに限定、読み取り専用）
- ワークフロー: push時にロールを引き受けて認証確認、全構築のfmt/validateを実行
- 長期アクセスキーは保存しない。一時認証情報のみ

## 実施結果（2026-12-31）

- Terraformで3リソース作成（OIDCプロバイダー、ロール、ポリシー付与）
- 初回実行はsub形式の不一致で失敗。2026-07-15以降作成のリポジトリは
  ID付きimmutable形式のため、信頼ポリシーを修正して成功
- pushのたびにOIDC認証確認と全構築のfmt/validateが自動実行される
