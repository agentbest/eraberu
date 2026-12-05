---
title: "採用カレンダー連携が止まったときの運用｜対応漏れから復旧する手順"
description: "採用カレンダー連携が止まったときの運用について、抜けた対応を特定して再開する復旧手順を整理します。"
pillar: "rpo"
series: "業務別"
target: "採用カレンダー連携が止まったときの運用"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-calendar-disconnect-recovery"
related: ["rpo-calendar-disconnect-intake","rpo-calendar-disconnect-handover","rpo-calendar-disconnect-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

採用カレンダー連携が止まったときの運用では、「空いていない枠が候補日時として案内される」ことがあります。この記事では、抜けた対応を特定して再開する復旧手順を使って、発生前の準備と担当者が取る行動を整理します。

## 影響時間を切り分ける

まず「空いていない枠が候補日時として案内される」状態がいつから起きたかを調べます。最終正常時点以降の記録を「最終同期時刻と直近の面接予定」から取り出し、実行済み・未実行・結果不明に分けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜対応漏れからの復旧</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>影響の兆候</strong><span>空いていない枠が候補日時として案内される</span></li>
    <li><strong>状況の照合</strong><span>最終同期時刻と直近の面接予定</span></li>
    <li><strong>復旧した状態</strong><span>手動運用への切り替え対象を全員が把握している</span></li>
  </ol>
</figure>

## 再実行の前に照合する

結果不明のものは対象を確定するまで再実行を控えます。未実行のものは期限順に並べ、最も影響の大きい一件で「新規案内を止めて予定を担当者と照合する」を行い、処理結果を確認してから範囲を広げます。

## 復旧後の記録を残す

「手動運用への切り替え対象を全員が把握している」ことを別の担当者が確認します。復旧した数、取り残した数、次回の検知方法を残し、必要な連絡があれば判明している影響と次の案内時点を伝えます。

関連する手順は[採用代行の実務記事](/media/hub/rpo-gyomu/)でも確認できます。
