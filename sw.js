// sw.js - 后台监听脚本
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

// 处理推送通知
self.addEventListener('push', (event) => {
    const data = event.data ? event.data.json() : { title: '新消息', body: '你收到了一条新消息' };
    event.waitUntil(
        self.registration.showNotification(data.title, {
            body: data.body,
            icon: data.icon || 'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Kitty',
            badge: 'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Badge'
        })
    );
});

// 监听通知点击：点击后打开应用
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.openWindow('/') 
    );
});
