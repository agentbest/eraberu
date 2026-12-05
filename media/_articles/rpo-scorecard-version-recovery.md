---
title: "面接評価票を途中で改訂するときの管理｜対応漏れから復旧する手順"
description: "面接評価票を途中で改訂するときの管理について、抜けた対応を特定して再開する復旧手順を整理します。"
pillar: "rpo"
series: "業務別"
target: "面接評価票を途中で改訂するときの管理"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-scorecard-version-recovery"
related: ["rpo-scorecard-version-intake","rpo-scorecard-version-handover","rpo-scorecard-version-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

面接評価票を途中で改訂するときの管理では、「同じ選考段階で異なる基準の評価が混在する」ことがあります。この記事では、抜けた対応を特定して再開する復旧手順を使って、発生前の準備と担当者が取る行動を整理します。

## 影響時間を切り分ける

まず「同じ選考段階で異なる基準の評価が混在する」状態がいつから起きたかを調べます。最終正常時点以降の記録を「評価票の版と対象の選考段階」から取り出し、実行済み・未実行・結果不明に分けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜対応漏れからの復旧</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>影響の兆候</strong><span>同じ選考段階で異なる基準の評価が混在する</span></li>
    <li><strong>状況の照合</strong><span>評価票の版と対象の選考段階</span></li>
    <li><strong>復旧した状態</strong><span>どの評価票で判断したかを候補者ごとに追える</span></li>
  </ol>
</figure>

## 再実行の前に照合する

結果不明のものは対象を確定するまで再実行を控えます。未実行のものは期限順に並べ、最も影響の大きい一件で「切り替え日と旧版で扱う選考を決める」を行い、処理結果を確認してから範囲を広げます。

## 復旧後の記録を残す

「どの評価票で判断したかを候補者ごとに追える」ことを別の担当者が確認します。復旧した数、取り残した数、次回の検知方法を残し、必要な連絡があれば判明している影響と次の案内時点を伝えます。

関連する手順は[採用代行の実務記事](/media/hub/rpo-gyomu/)でも確認できます。
