# 喜人解压接词 Windows 桌面版

本项目在保留原有网页游戏、16 组题目音频、角色图片和交互逻辑的基础上，使用 Electron 封装为 Windows 桌面应用。

## 普通玩家

安装 GitHub Actions 构建出来的「喜人解压接词 Setup」安装程序，按安装向导完成安装。安装程序会创建桌面快捷方式和开始菜单入口。安装后可离线运行，游戏题目、图片和音频均随应用打包。

## 开发者本地构建

需要安装 Node.js 20 或更高版本。

```bash
npm install
npm start
npm run dist:win
```

Windows 安装包输出到 `release/` 目录。

## 通过 GitHub 构建

进入仓库的「操作」页面，选择「Build Windows desktop installer」，点击「运行工作流」。构建成功后，在该次运行页面底部的「构建产物」中下载「喜人解压接词-Windows-安装包」。

注意：GitHub Actions 构建出的安装包暂时作为工作流产物保存 30 天，不会自动发布为公开 Release。
