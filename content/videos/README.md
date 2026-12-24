# 视频库

每支片子的文案、封面和发布状态都在这里，成片在 Cloudflare R2。全部片子和当前状态见 [INDEX.md](INDEX.md)。

## 目录

```text
content/videos/
  categories.yaml        # 六条线，也是官网的分类和顺序
  INDEX.md, index.json   # 自动生成，不手工改
  <分类>/<片子>/
    meta.yaml            # 录制时的产品版本、配音方式，以及每种语言的标题、简介、状态和地址
    zh-Hans/
      narration.md       # 旁白和字幕文字，一行一幕
      posts.md           # 各平台的发布文案
      captions.srt       # 可选，平台需要单独上传字幕时放
      poster.jpg         # 封面，上传成片时生成
    en/                  # 英文版，文件相同
```

中文和英文是同一支片子的两个版本，状态各记各的：中文已发布、英文还在制作，是正常情况。还没开始做的语言不写进 `meta.yaml`，片单里显示「未开始」。

## 状态

| 状态 | `status` | 意思 |
| --- | --- | --- |
| 制作中 | `production` | 在写或在录 |
| 待审 | `review` | 成片了，等审片 |
| 已通过 | `approved` | 可以上传 |
| 已发布 | `published` | 成片在 R2，官网可以显示。由上传脚本填写 |
| 已下架 | `retired` | 官网不再显示 |

- 没通过的片子传不上去，所以外面拿不到地址。
- 下架只是让官网不再显示。要让旧地址也打不开，还要在 Cloudflare 删掉文件并清除缓存。
- 发到视频号、YouTube 等平台后，把地址写进该语言的 `links`，例如 `links: { youtube: https://youtu.be/… }`。
- 有 AI 配音的片子（`voice: ai`），发布时要勾选平台的 AI 内容声明。

## 发布一支片子

1. 审片通过后，把 `status` 改成 `approved`。
2. 上传：

   ```bash
   npm install
   npm run videos:release -- discount-approval zh-Hans /path/to/film.mp4
   ```

   脚本把原片传到 R2，不重新压缩，然后核对线上文件的大小，生成封面，填好地址和日期，并更新片单。加 `--dry-run` 可以先看结果、不上传。封面默认取第 1 秒，用 `--poster-at 12` 换一帧，或用 `--poster 图片` 指定。
3. 把这次改动提成 PR。合并后，在 `www.objectos.ai` 运行 `node scripts/sync-videos.mjs ../marketing`，官网的视频页就会显示它。

上传需要环境变量 `R2_ACCOUNT_ID`、`R2_BUCKET`、`R2_ACCESS_KEY_ID`、`R2_SECRET_ACCESS_KEY`。它们只放在运行环境里，不进仓库。

手工改过 `meta.yaml` 后，运行 `npm run videos:index` 更新片单。
