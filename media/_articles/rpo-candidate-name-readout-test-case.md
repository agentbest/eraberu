---
title: "面接に使う候補者名の読み方が不明な場合｜ダミー案件を使った確認"
description: "面接に使う候補者名の読み方が不明な場合について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "面接に使う候補者名の読み方が不明な場合"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-candidate-name-readout-test-case"
related: ["rpo-candidate-name-readout-postmortem","rpo-candidate-name-readout-exceptions","rpo-candidate-name-readout-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「推測した呼び方が関係者に共有され訂正しにくくなる」という事態を避けるには、面接に使う候補者名の読み方が不明な場合における判断の前提を先にそろえます。通常の処理と、止めるケースを、実務で確認できる形にします。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>面接冒頭に呼び方を確認し必要な範囲で共有する</span></li>
    <li><strong>意図的に再現する例外</strong><span>推測した呼び方が関係者に共有され訂正しにくくなる</span></li>
    <li><strong>確認する合格条件</strong><span>面接官が本人の希望する呼び方を使える</span></li>
  </ul>
  <p><strong>具体例</strong> 読み仮名が空欄なら名寄せで補わず、「お名前の読み方を伺ってもよろしいですか」と聞く。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
