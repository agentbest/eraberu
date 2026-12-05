---
title: "一つの募集を複数求人へ分けるときの移行｜対応漏れから復旧する手順"
description: "一つの募集を複数求人へ分けるときの移行について、抜けた対応を特定して再開する復旧手順を整理します。"
pillar: "rpo"
series: "業務別"
target: "一つの募集を複数求人へ分けるときの移行"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-requisition-split-recovery"
related: ["rpo-requisition-split-intake","rpo-requisition-split-handover","rpo-requisition-split-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

一つの募集を複数求人へ分けるときの移行では、「旧求人の応募者が新旧両方の選考に入る」ことがあります。この記事では、抜けた対応を特定して再開する復旧手順を使って、発生前の準備と担当者が取る行動を整理します。

## 影響時間を切り分ける

まず「旧求人の応募者が新旧両方の選考に入る」状態がいつから起きたかを調べます。最終正常時点以降の記録を「旧求人IDと応募時の職務内容」から取り出し、実行済み・未実行・結果不明に分けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜対応漏れからの復旧</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>影響の兆候</strong><span>旧求人の応募者が新旧両方の選考に入る</span></li>
    <li><strong>状況の照合</strong><span>旧求人IDと応募時の職務内容</span></li>
    <li><strong>復旧した状態</strong><span>旧求人側の未移行候補者を一覧で確認できる</span></li>
  </ol>
</figure>

## 再実行の前に照合する

結果不明のものは対象を確定するまで再実行を控えます。未実行のものは期限順に並べ、最も影響の大きい一件で「移行先を候補者単位で割り当てる」を行い、処理結果を確認してから範囲を広げます。

## 復旧後の記録を残す

「旧求人側の未移行候補者を一覧で確認できる」ことを別の担当者が確認します。復旧した数、取り残した数、次回の検知方法を残し、必要な連絡があれば判明している影響と次の案内時点を伝えます。

関連する手順は[採用代行の実務記事](/media/hub/rpo-gyomu/)でも確認できます。
