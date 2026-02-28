# MCP 服务器配置示例

## 常用 MCP 服务器

### 1. Filesystem - 文件系统访问
```bash
claude mcp add filesystem -s user -- npx -y @modelcontextprotocol/server-filesystem ~/Documents ~/Desktop
```

### 2. GitHub - GitHub API
```bash
claude mcp add github -s user -- npx -y @modelcontextprotocol/server-github
# 需要设置 GITHUB_TOKEN 环境变量
```

### 3. Puppeteer - 浏览器自动化
```bash
claude mcp add puppeteer -s user -- npx -y @modelcontextprotocol/server-puppeteer
```

### 4. PostgreSQL - 数据库
```bash
claude mcp add postgres -s user -- npx -y @modelcontextprotocol/server-postgres
```

### 5. Memory - 长期记忆
```bash
claude mcp add memory -s user -- npx -y @modelcontextprotocol/server-memory
```

## 配置文件位置

- **macOS/Linux**: `~/.claude.json`
- **Windows**: `%USERPROFILE%\.claude.json`

## 查看配置

```bash
claude mcp list           # 列出所有 MCP
claude mcp get <name>    # 查看具体配置
```
