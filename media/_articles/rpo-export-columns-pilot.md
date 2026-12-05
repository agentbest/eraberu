---
title: "代行先との採用データ受け渡し項目｜少数件で試す手順"
description: "代行先との採用データ受け渡し項目について、運用開始前の試行と合格条件を整理します。"
pillar: "rpo"
series: "業務別"
target: "代行先との採用データ受け渡し項目"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-export-columns-pilot"
related: ["rpo-export-columns-intake","rpo-export-columns-handover","rpo-export-columns-metrics"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

代行先との採用データ受け渡し項目では、「列名の違いで日付や選考状況が別項目に入る」ことがあります。この記事では、運用開始前の試行と合格条件を使って、発生前の準備と担当者が取る行動を整理します。

## 試す件数よりケースを選ぶ

問題なく進む例、情報が欠けた例、直前に変更が入った例を一件ずつ用意します。「項目定義と検証用のダミーデータ」はテスト用に作り、実在の候補者や依頼先に通知が飛ばない経路で試します。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜試行から本番までの流れ</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>テスト用に用意</strong><span>項目定義と検証用のダミーデータ</span></li>
    <li><strong>試行で実施</strong><span>入出力の対応表を作り試験用データで照合する</span></li>
    <li><strong>本番前の確認</strong><span>実データを渡す前に列単位の確認が済む</span></li>
  </ol>
</figure>

## 試行の記録を残す

各ケースで「入出力の対応表を作り試験用データで照合する」を実施し、期待した結果と実際の結果を並べます。手順を聞かなければ進めなかった箇所も未合格とし、記録した担当者以外にもう一度試してもらいます。

## 本番へ進める条件

「実データを渡す前に列単位の確認が済む」ことを承認者と確認します。一部のケースだけが通った場合は処理範囲を通った条件に限り、残りは原因と再試行日を決めます。

関連する手順は[採用代行の実務記事](/media/hub/rpo-gyomu/)でも確認できます。
