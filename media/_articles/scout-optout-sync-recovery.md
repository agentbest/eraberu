---
title: "連絡不要の返信を受けた後の送信停止｜対応漏れから復旧する手順"
description: "連絡不要の返信を受けた後の送信停止について、抜けた対応を特定して再開する復旧手順を整理します。"
pillar: "scout"
series: "運用・費用"
target: "連絡不要の返信を受けた後の送信停止"
reader: "company"
tags: ["運用設計","スカウト代行"]
slug: "scout-optout-sync-recovery"
related: ["scout-optout-sync-intake","scout-optout-sync-handover","scout-optout-sync-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

連絡不要の返信を受けた後の送信停止では、「別の求人担当が同じ候補者へ追送する」ことがあります。この記事では、抜けた対応を特定して再開する復旧手順を使って、発生前の準備と担当者が取る行動を整理します。

## 影響時間を切り分ける

まず「別の求人担当が同じ候補者へ追送する」状態がいつから起きたかを調べます。最終正常時点以降の記録を「停止の意思表示と該当する送信範囲」から取り出し、実行済み・未実行・結果不明に分けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜対応漏れからの復旧</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>影響の兆候</strong><span>別の求人担当が同じ候補者へ追送する</span></li>
    <li><strong>状況の照合</strong><span>停止の意思表示と該当する送信範囲</span></li>
    <li><strong>復旧した状態</strong><span>配信直前に停止対象を検索できる</span></li>
  </ol>
</figure>

## 再実行の前に照合する

結果不明のものは対象を確定するまで再実行を控えます。未実行のものは期限順に並べ、最も影響の大きい一件で「運用ルールに沿って停止を記録し配信対象を更新する」を行い、処理結果を確認してから範囲を広げます。

## 復旧後の記録を残す

「配信直前に停止対象を検索できる」ことを別の担当者が確認します。復旧した数、取り残した数、次回の検知方法を残し、必要な連絡があれば判明している影響と次の案内時点を伝えます。

関連する手順は[スカウト代行の実務記事](/media/hub/scout-unyo/)でも確認できます。
