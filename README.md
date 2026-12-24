# ヨーロッパ 歴史地図

ヨーロッパの地域の歴史を、時代ごとに色の変わる地図でたどる学習アプリです。`index.html` だけで動きます。

- 地域(10):フランス、ドイツ、イベリア、イタリア、ギリシャ、中央ヨーロッパ、ポーランド、ウクライナ、バルカン、北欧・バルト
- ほかの画面:年表でくらべる、今のヨーロッパ、地形

地図の色分けは、いまの県や州の境界をもとにした「おおよその範囲」です。

## 作り直しかた

1. `src/maps/ed/<地域>.mjs` に、場面・色分け・解説を書く。
2. Natural Earth の `ne_10m_admin_1_states_provinces.geojson` を `src/maps/` に置き、そこで `npm install` と `node mk.mjs <地域>` を実行する。
3. 公開中の euro2026 の `index.html` を `src/euro2026.html` に置き、`src/build.py` の `MADE` に地域を加えて `python3 src/build.py` を実行する。

ポーランド、ウクライナ、バルカン、北欧・バルトの文章は euro2026 から取りこんでいる。直すときは euro2026 の `index.html` を直し、`src/euro2026.html` に置き直してから作り直す。

地図データ:Natural Earth(パブリックドメイン)
