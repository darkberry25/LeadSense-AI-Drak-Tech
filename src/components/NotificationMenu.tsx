import { useEffect, useMemo, useState } from 'react';
import { Bell, Check, ChevronDown } from 'lucide-react';
import { fetchNotifications } from '../api/api';
import { NotificationItem } from '../types';

export default function NotificationMenu() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const unreadCount = useMemo(
    () => notifications.filter((notification) => !notification.read).length,
    [notifications],
  );

  useEffect(() => {
    const loadNotifications = () => {
      fetchNotifications().then(setNotifications).catch(() => setNotifications([]));
    };

    loadNotifications();
    const intervalId = window.setInterval(loadNotifications, 10000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((value) => !value)}
        className="relative rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-sm text-slate-200 transition hover:bg-white/5"
      >
        <Bell className="mr-2 inline-block h-4 w-4" /> Notifications
        {unreadCount > 0 && (
          <span className="absolute -right-2 top-0 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-danger text-[10px] font-semibold text-slate-950">
            {unreadCount}
          </span>
        )}
        <ChevronDown className="ml-2 inline-block h-4 w-4" />
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-3 w-[340px] rounded-3xl border border-white/10 bg-surface2 p-4 shadow-glow">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Recent notifications</h3>
            <span className="text-xs text-muted">Auto-refresh every 10s</span>
          </div>
          <div className="space-y-3">
            {notifications.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-surface px-4 py-5 text-sm text-slate-300">No notifications yet.</div>
            ) : (
              notifications.map((notification) => (
                <div key={notification.id} className="rounded-3xl border border-white/10 bg-surface px-4 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-white">{notification.title}</p>
                      <p className="mt-1 text-sm text-slate-400">{notification.message}</p>
                    </div>
                    <Check className={`h-4 w-4 ${notification.read ? 'text-slate-500' : 'text-success'}`} />
                  </div>
                  <p className="mt-3 text-xs text-muted">{new Date(notification.createdAt).toLocaleString()}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
