# Claude Code 速查表

## 启动命令

```bash
claude              # 启动交互式对话
claude -p "任务"    # 执行单次任务
claude --continue   # 继续上次对话
```

## 斜杠命令

| 命令 | 说明 |
|------|------|
| `/help` | 显示帮助 |
| `/tools` | 列出可用工具 |
| `/mcp` | MCP 服务器管理 |
| `/commit` | 提交更改 |
| `/push` | 推送代码 |
| `/pull` | 拉取代码 |
| `/branch` | 创建分支 |
| `/reset` | 重置会话 |

## MCP 配置

```bash
claude mcp list              # 列出 MCP 服务器
claude mcp add <name>        # 添加 MCP 服务器
claude mcp remove <name>     # 移除 MCP 服务器
```

## 常用技巧

1. **代码审查**: 让 Claude 审查代码质量问题
2. **解释代码**: 让 Claude 解释复杂代码逻辑
3. **生成测试**: 让 Claude 生成单元测试
4. **重构代码**: 让 Claude 重构代码结构
5. **调试问题**: 让 Claude 帮助定位 Bug
