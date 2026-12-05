---
title: "月をまたぐスカウト返信の評価｜対応漏れから復旧する手順"
description: "月をまたぐスカウト返信の評価について、抜けた対応を特定して再開する復旧手順を整理します。"
pillar: "scout"
series: "運用・費用"
target: "月をまたぐスカウト返信の評価"
reader: "company"
tags: ["運用設計","スカウト代行"]
slug: "scout-reply-cohort-recovery"
related: ["scout-reply-cohort-intake","scout-reply-cohort-handover","scout-reply-cohort-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

月をまたぐスカウト返信の評価では、「月末発送分の返信が翌月に偏り月別比較が歪む」ことがあります。この記事では、抜けた対応を特定して再開する復旧手順を使って、発生前の準備と担当者が取る行動を整理します。

## 影響時間を切り分ける

まず「月末発送分の返信が翌月に偏り月別比較が歪む」状態がいつから起きたかを調べます。最終正常時点以降の記録を「送信日・返信日・観測終了日」から取り出し、実行済み・未実行・結果不明に分けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜対応漏れからの復旧</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>影響の兆候</strong><span>月末発送分の返信が翌月に偏り月別比較が歪む</span></li>
    <li><strong>状況の照合</strong><span>送信日・返信日・観測終了日</span></li>
    <li><strong>復旧した状態</strong><span>集計対象と観測中の配信を区別できる</span></li>
  </ol>
</figure>

## 再実行の前に照合する

結果不明のものは対象を確定するまで再実行を控えます。未実行のものは期限順に並べ、最も影響の大きい一件で「送信日から同じ観測期間で配信群を比較する」を行い、処理結果を確認してから範囲を広げます。

## 復旧後の記録を残す

「集計対象と観測中の配信を区別できる」ことを別の担当者が確認します。復旧した数、取り残した数、次回の検知方法を残し、必要な連絡があれば判明している影響と次の案内時点を伝えます。

関連する手順は[スカウト代行の実務記事](/media/hub/scout-unyo/)でも確認できます。
