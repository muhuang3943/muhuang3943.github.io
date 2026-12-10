# 游戏网站说明（给 Claude 看的）

- 这是使用者的小游戏网站，用 GitHub Pages 发布：https://muhuang3943.github.io/
- 每个游戏放一个资料夹，例如 `bunny/index.html` → https://muhuang3943.github.io/bunny/
- 新游戏做好后，要在根目录 `index.html` 的游戏列表里加一张卡片。
- 每个游戏的想法清单放在该资料夹的 `IDEAS.md`，使用者改需求时同步更新。
- 使用者说中文，网站、游戏和回复一律用繁体字（台湾用语），全站字体统一用 fonts/huninn.woff2（粉圆体子集，只含用到的字）；新增文字后要重新用 pyftsubset 从 Huninn 完整字体产生子集，否则新字会变别的字体。不懂程序：回复要简单、直接给结果，不要叫使用者自己测试或上传。
- 改完直接 commit 并 push 到 main，然后给网址（需要时附二维码）。GitHub Pages 约 1–5 分钟生效。
- 不要在游戏或 commit 里放使用者的真实姓名或 email。
- 联机游戏用 PeerJS（unpkg.com/peerjs@1.5.4）手机直连 + 4 位房间号，见 `bunny/index.html` 的 p2pRoom。
- 只想到想法、还没说"请帮我制作"时，只记录到 IDEAS.md，不要动手做。
