# Build 4: CloudWatch + SNS + Systems Manager 監視・運用

## 構成

- Lambda hands-on-monitored（Node.js 22）
  - SSM Parameter Store /hands-on/app/message から設定値を読む
  - fail: true で呼ぶと意図的にエラーを発生させる
- CloudWatchアラーム: Lambda Errors >= 1（5分）でALARM
- SNSトピック hands-on-alerts からメール通知
- CloudWatch Logs保持期間7日

## 検証

1. 通常呼び出しで設定値が返ること
2. fail: true でエラーにし、アラーム発火とメール受信を確認
3. 検証後にdestroy

## 実施結果（2026-12-30）

- Terraformで9リソース作成、SNSメール購読を承認
- 通常呼び出しでSSMパラメータ値の取得を確認
- 意図的エラーでCloudWatchアラームがALARMになり、SNSメールが到着
- 検証後にdestroy
