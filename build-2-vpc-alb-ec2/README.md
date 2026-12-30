# Build 2: VPC + ALB + EC2

## 構成

- VPC 10.0.0.0/16（東京）
- パブリックサブネット x2（2AZ）: ALB、NATゲートウェイ
- プライベートサブネット x1: EC2（t3.micro、Amazon Linux 2023）
- ルート: パブリックはIGWへ、プライベートはNATゲートウェイへ
- セキュリティグループ: ALBは80番を全体に公開、EC2はALBからの80番のみ許可（SSHなし）
- EC2はuser dataでApacheを導入し、ALBのDNS名で表示確認

## コスト

- NATゲートウェイとALBは時間課金。構築・確認・destroyを同日中に終える

## 実施結果（2026-12-30）

- Terraformで19リソース作成
- ALB経由で「Hello from private EC2 via ALB」の表示を確認
- 同日中にdestroyして課金を止める
