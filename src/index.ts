import Fastify from 'fastify';
import cors from '@fastify/cors';

const app = Fastify({ logger: true });
const PORT = Number(process.env['PORT']) || 3000;

// 注册 CORS 插件
app.register(cors, {
  origin: true, // 允许所有来源，生产环境建议指定具体域名
});

// 健康检查路由
app.get('/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// 根路由
app.get('/', async () => {
  return { message: 'Welcome to Big Feet Server! 🦶' };
});

// 启动服务器
const start = async () => {
  try {
    await app.listen({ port: PORT, host: '0.0.0.0' });
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
