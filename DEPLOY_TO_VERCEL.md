# 任务指令：将 IELTS Flow Studio 公开部署到 GitHub + Vercel（多人免登录 · 各自专属口令云同步版）

请本地终端 AI 按本文件步骤，帮我一站式完成：
1. 将代码干净推送到我的公开 GitHub 仓库（不暴露任何真实邮箱/手机号）；
2. 部署到 Vercel 获得**免登录公开网址**，让朋友、考友和 GitHub 网友都能直接打开使用；
3. 为 Vercel 项目绑定免费 Postgres 数据库（Neon），开启 **「多人各自专属口令云同步」**（**不要**配置 `SYNC_PASSPHRASE`）；
4. 验证上线后的云同步接口正常，并引导我导入本机导出的进度备份 `ielts-flow-backup-2026-11-26.json`。

---

## 一、基础配置信息

- **目标公开仓库（GitHub）**：`https://github.com/sijin-study/ielts-flow-studio.git`（Public，分支：`main`）
- **Git 提交身份（严格使用 GitHub 隐私邮箱）**：
  - `user.name`: `sijin-study`
  - `user.email`: `292469337+sijin-study@users.noreply.github.com`
- **目标部署模式**：**公开免登录 + 多人各自专属口令独立云同步**
  - 任何人打开公开网址都能直接使用；
  - 每个人可自行设置 8 位以上专属同步口令（支持一键随机生成），后端自动用 `scrypt` 不可逆哈希隔离每个人的学习空间；
  - 同一人在 iPhone 和电脑输入相同口令即可自动双向合并同步；
  - **关键要求：不要设置 `SYNC_PASSPHRASE` 环境变量**（不设它才是多人开放模式；设了会锁成单人独占模式）。

---

## 二、请按顺序执行以下 4 个阶段

### 阶段 1：拉取最新代码并干净推送到 GitHub 公开仓库

1. 检查本地是否已有 `lovart/ielts-flow-studio` 仓库；如未克隆，先拉取到 `~/ielts-flow-studio`（如已存在则先 `git pull` 到最新 `main`）。
2. **重要隐私检查**：
   - 切勿把我的本地进度备份文件 `ielts-flow-backup-2026-11-26.json` 放进仓库或提交到 GitHub！
   - 使用 `--orphan` 创建单次干净提交，清除历史旧提交中的邮箱记录：

```bash
cd ~/ielts-flow-studio
git config user.name "sijin-study"
git config user.email "292469337+sijin-study@users.noreply.github.com"

# 创建干净的无历史单次提交
git checkout --orphan public-main
git add -A
git commit -m "Initial release: IELTS Flow Studio"

# 推送前核对提交邮箱必须是 noreply 隐私邮箱
git log -1 --format="%an <%ae>"

# 推送到公开 GitHub 仓库
git remote remove github 2>/dev/null || true
git remote add github https://github.com/sijin-study/ielts-flow-studio.git
git push -u github public-main:main
```

> 若推送触发 GitHub 登录授权，请引导我用 `sijin-study` 账号授权完成后再继续。

---

### 阶段 2：部署到 Vercel（获得免登录公开网址）

优先检查本机是否可用 Vercel CLI（`npx vercel --version`）：

- **如果可以用 Vercel CLI**：
  1. 引导我登录 Vercel（`npx vercel login`，用 `sijin-study` 的 GitHub 账号登录）。
  2. 在项目根目录执行 `npx vercel --prod` 绑定并部署生产环境（项目名：`ielts-flow-studio`，Framework：`Next.js`，全部使用默认构建配置）。
  3. 记录下生成的公开生产网址（例如 `https://ielts-flow-studio.vercel.app`）。
- **如果不用 CLI / 网页部署更方便**：
  直接让我点开下面的一键部署链接，用 `sijin-study` 登录并点击 **Deploy**：
  `https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsijin-study%2Fielts-flow-studio&project-name=ielts-flow-studio`

---

### 阶段 3：绑定免费 Postgres 数据库开启「多人专属口令云同步」

1. 在 Vercel 项目的 **Storage** 页面创建并绑定一个免费 **Neon Postgres** 数据库（选择连接到 `ielts-flow-studio` 项目的 Production / Preview 环境）。
   - 绑定后 Vercel 会自动写入 `DATABASE_URL` / `POSTGRES_URL`（无需手动建表，代码首次连接会自动创建 `user_study_state` 表）。
   - **确认没有设置 `SYNC_PASSPHRASE` 环境变量**（这样才能让朋友、考友和 GitHub 网友各自拥有独立专属口令）。
2. 绑定完成后，触发一次生产环境重新部署（CLI 执行 `npx vercel --prod`，或在 Vercel 网页 **Deployments → Redeploy**）。

---

### 阶段 4：自动验收云同步接口 + 恢复我的历史进度

1. 用 `curl` 检查新上线的公开网址（将 `<LIVE_URL>` 替换为实际 Vercel 网址）：

```bash
curl -s <LIVE_URL>/api/sync-config
```

   **预期返回必须满足**：
   ```json
   {
     "authMode": "passphrase",
     "cloudConfigured": true,
     "passphraseLocked": false,
     "minPassphraseLength": 8
   }
   ```
   - `authMode: "passphrase"`：已脱离 Cursor 登录限制；
   - `cloudConfigured: true`：Postgres 云同步已就绪；
   - `passphraseLocked: false`：已开启多人各自专属口令开放模式。

2. **验收通过后，请把最终公开网址发给我，并提醒我完成最后 30 秒的个人进度迁移**：
   1. 用电脑打开 `<LIVE_URL>`，点左上角黄色 **「口令同步」** 按钮 → 点「随机生成口令」或输入我自己设的 ≥8 位专属口令 → 复制保存好 → 点 **「绑定口令并立即同步」**。
   2. 在同一个弹窗里点 **「导入备份合并恢复」** → 选中我电脑上下载好的 **`ielts-flow-backup-2026-11-26.json`** → 我之前刷过的「一招吃透、777 听写、遗忘曲线复习表、每日打卡单」会立刻无损恢复并自动同步到云端！
   3. 在 **iPhone Safari** 打开同一个 `<LIVE_URL>`，点左上角 **「口令同步」** 输入同一个口令，即可与电脑实时同步（还可点 Safari 底部「分享 → 添加到主屏幕」变成手机桌面图标）。
   4. 以后直接把 `<LIVE_URL>` 分享给朋友或挂到 GitHub 仓库简介里，大家免登录打开就能刷，每人输自己的专属口令互不干扰。
