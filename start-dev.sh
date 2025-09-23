#!/bin/bash

# 启动后端服务
echo "🚀 启动后端服务..."
cd "$(dirname "$0")"
pnpm start:dev &
BACKEND_PID=$!

# 启动前端服务
echo "🌐 启动前端服务..."
cd frontend
pnpm dev &
FRONTEND_PID=$!

echo "✅ 后端服务 PID: $BACKEND_PID"
echo "✅ 前端服务 PID: $FRONTEND_PID"
echo "📋 后端API: http://localhost:3000"
echo "📋 前端应用: http://localhost:8000"
echo ""
echo "按 Ctrl+C 停止所有服务"

# 等待并捕获退出信号
trap 'kill $BACKEND_PID $FRONTEND_PID' EXIT

wait