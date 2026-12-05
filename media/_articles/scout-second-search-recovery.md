---
title: "スカウト対象の再検索｜対応漏れから復旧する手順"
description: "スカウト対象の再検索について、抜けた対応を特定して再開する復旧手順を整理します。"
pillar: "scout"
series: "運用・費用"
target: "スカウト対象の再検索"
reader: "company"
tags: ["運用設計","スカウト代行"]
slug: "scout-second-search-recovery"
related: ["scout-second-search-intake","scout-second-search-handover","scout-second-search-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

スカウト対象の再検索では、「検索条件の変更で候補者の質が変わった理由が分からない」ことがあります。この記事では、抜けた対応を特定して再開する復旧手順を使って、発生前の準備と担当者が取る行動を整理します。

## 影響時間を切り分ける

まず「検索条件の変更で候補者の質が変わった理由が分からない」状態がいつから起きたかを調べます。最終正常時点以降の記録を「変更前後の条件と抽出日」から取り出し、実行済み・未実行・結果不明に分けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜対応漏れからの復旧</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>影響の兆候</strong><span>検索条件の変更で候補者の質が変わった理由が分からない</span></li>
    <li><strong>状況の照合</strong><span>変更前後の条件と抽出日</span></li>
    <li><strong>復旧した状態</strong><span>追加・除外の理由を条件単位で説明できる</span></li>
  </ol>
</figure>

## 再実行の前に照合する

結果不明のものは対象を確定するまで再実行を控えます。未実行のものは期限順に並べ、最も影響の大きい一件で「同じ日に条件を一つだけ変えて候補差分を見る」を行い、処理結果を確認してから範囲を広げます。

## 復旧後の記録を残す

「追加・除外の理由を条件単位で説明できる」ことを別の担当者が確認します。復旧した数、取り残した数、次回の検知方法を残し、必要な連絡があれば判明している影響と次の案内時点を伝えます。

関連する手順は[スカウト代行の実務記事](/media/hub/scout-unyo/)でも確認できます。
