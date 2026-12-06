# Fable 5 快切像素复刻

<p align="center">
  <img src="screenshots/01-frame.jpg" width="32%" alt="快切像素序列帧 1">
  <img src="screenshots/02-frame.jpg" width="32%" alt="快切像素序列帧 2">
  <img src="screenshots/03-frame.jpg" width="32%" alt="快切像素序列帧 3">
</p>

参考「Claude Fable 5 发布」演示片的拼贴快切像素风格，复刻一段快切像素动画。

## 运行

```bash
python -m http.server 8080
```

打开 `http://127.0.0.1:8080/`；Windows 可运行 `启动预览.cmd`。

## 目录

| 路径 | 内容 |
|---|---|
| `index.html` | 预览入口 |
| `src/` | 播放与合成逻辑 |
| `assets/` | 像素帧与小素材 |
| `src_from_user/` | 用户提供的参考素材与 Multiplane 示例 |
| `cues.json` / `shots.json` / `segments.json` | 快切时间轴数据 |
| `项目总结.md` | 制作过程与结论 |

## 未包含

- `out/`：合成产物。
- `node_modules/`：依赖。

## 📥 成片下载

成片已发布到 [Release v1.0.0](https://github.com/che1008611/fable5-pixel/releases/tag/v1.0.0)。
## 许可证

代码与文档采用 MIT License，见 `LICENSE`。参考片与原始素材版权归原作者。