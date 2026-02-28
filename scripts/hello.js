#!/usr/bin/env node

/**
 * Claude Code Workspace 示例脚本
 * 用于测试环境配置是否正确
 */

function greet(name) {
  console.log(`Hello, ${name}! 👋`);
  console.log('Welcome to Claude Code Workspace 🚀');
}

const args = process.argv.slice(2);
const name = args[0] || 'World';

greet(name);

console.log('\n📋 环境信息:');
console.log(`   Node.js: ${process.version}`);
console.log(`   平台: ${process.platform}`);
console.log(`   架构: ${process.arch}`);
