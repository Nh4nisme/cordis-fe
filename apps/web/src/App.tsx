import { useState } from 'react';
import { Lock, User } from 'lucide-react';
import {
  Accordion,
  Button,
  Checkbox,
  CopyButton,
  ErrorState,
  FilterChip,
  Input,
  NotificationItem,
  OtpInput,
  PresenceDot,
  ThemeSwitch,
  Toast,
  TypingIndicator,
  type NotificationType,
} from '@/components/ui';
import { FIGMA_PALETTE } from '@/theme/tokens';

const INITIAL_NOTIFICATIONS: Array<{
  id: string;
  type: NotificationType;
  read: boolean;
  title: string;
  body: string;
  time: string;
}> = [
  {
    id: 'n1',
    type: 'mention',
    read: false,
    title: 'Bạn có hoạt động mới',
    body: 'Mở để xem chi tiết',
    time: '2 phút',
  },
  {
    id: 'n2',
    type: 'friend',
    read: false,
    title: 'Bạn có hoạt động mới',
    body: 'Mở để xem chi tiết',
    time: '2 phút',
  },
  {
    id: 'n3',
    type: 'call',
    read: false,
    title: 'Bạn có hoạt động mới',
    body: 'Mở để xem chi tiết',
    time: '2 phút',
  },
  {
    id: 'n4',
    type: 'system',
    read: false,
    title: 'Bạn có hoạt động mới',
    body: 'Mở để xem chi tiết',
    time: '2 phút',
  },
];

const FILTERS = ['Tất cả', 'Chưa đọc', 'Nhắc đến'] as const;

export default function App() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('Tất cả');
  const [otpCode, setOtpCode] = useState('24');
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [visibleToasts, setVisibleToasts] = useState({
    info: true,
    success: true,
    error: true,
  });

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: !item.read } : item)),
    );
  };

  const hasHiddenToast =
    !visibleToasts.info || !visibleToasts.success || !visibleToasts.error;

  return (
    <main className="mx-auto flex min-h-screen max-w-[1440px] flex-col gap-8 px-4 py-6 sm:px-8 sm:py-8">
      {/* Header matching Figma 04 / Design Components */}
      <header className="cordis-glass cordis-specular-rim flex flex-wrap items-center justify-between gap-4 rounded-[23px] border border-border px-6 py-5">
        <div>
          <p className="text-[11px] font-bold tracking-[0.11em] uppercase text-accent">
            CORDIS / DEV HANDOFF
          </p>
          <h1 className="mt-1 text-[26px] font-bold leading-[34px] tracking-tight text-ink sm:text-[32px] sm:leading-[45px]">
            Design Components
          </h1>
          <p className="text-[14px] leading-5 text-muted">
            Theme, chuyển động tương tác, thông báo, biểu mẫu và trạng thái lỗi dùng chung
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-selected px-4 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase text-accent">
            LIQUID GLASS / 01
          </span>
          <ThemeSwitch />
        </div>
      </header>

      {/* Light & Dark Palette Swatches */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div
          className="rounded-[17px] border p-4"
          style={{
            backgroundColor: FIGMA_PALETTE.light.surface,
            borderColor: FIGMA_PALETTE.light.border,
            color: FIGMA_PALETTE.light.ink,
          }}
        >
          <p
            className="text-[11px] font-bold tracking-[0.08em] uppercase"
            style={{ color: FIGMA_PALETTE.light.muted }}
          >
            LIGHT MODE
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { name: 'Lavender Mist', hex: FIGMA_PALETTE.light.canvas, border: true },
              { name: 'Midnight Ink', hex: FIGMA_PALETTE.light.ink },
              { name: 'Electric Violet', hex: FIGMA_PALETTE.light.focusRing },
              { name: 'Bubblegum', hex: FIGMA_PALETTE.light.pink },
            ].map((swatch) => (
              <div key={swatch.name}>
                <div
                  className="h-9 rounded-[10px]"
                  style={{
                    backgroundColor: swatch.hex,
                    border: swatch.border
                      ? `1px solid ${FIGMA_PALETTE.light.border}`
                      : undefined,
                  }}
                />
                <p className="mt-1.5 text-[12px] font-bold">{swatch.name}</p>
                <p
                  className="text-[11px] tabular-nums"
                  style={{ color: FIGMA_PALETTE.light.muted }}
                >
                  {swatch.hex}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-[17px] border p-4"
          style={{
            backgroundColor: FIGMA_PALETTE.dark.surface,
            borderColor: FIGMA_PALETTE.dark.border,
            color: FIGMA_PALETTE.dark.ink,
          }}
        >
          <p
            className="text-[11px] font-bold tracking-[0.08em] uppercase"
            style={{ color: FIGMA_PALETTE.dark.muted }}
          >
            DARK MODE
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { name: 'Night Violet', hex: FIGMA_PALETTE.dark.canvas, border: true },
              { name: 'Amethyst Shade', hex: FIGMA_PALETTE.dark.surface, border: true },
              { name: 'Ultra Violet', hex: FIGMA_PALETTE.dark.primary },
              { name: 'Orchid Pink', hex: FIGMA_PALETTE.dark.pink },
            ].map((swatch) => (
              <div key={swatch.name}>
                <div
                  className="h-9 rounded-[10px]"
                  style={{
                    backgroundColor: swatch.hex,
                    border: swatch.border
                      ? `1px solid ${FIGMA_PALETTE.dark.border}`
                      : undefined,
                  }}
                />
                <p className="mt-1.5 text-[12px] font-bold">{swatch.name}</p>
                <p
                  className="text-[11px] tabular-nums"
                  style={{ color: FIGMA_PALETTE.dark.muted }}
                >
                  {swatch.hex}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <p className="text-[12px] font-medium text-muted">
        Be Vietnam Pro · Title 32/45 Bold · Body 14/20 Regular · Meta 11/16 Medium | Spacing: 4 / 8 / 12 / 16 / 24 / 32 px | Radius: 12 / 16 / 24 px
      </p>

      {/* Main Grid: 01 Notification item + 02 Button + 03 Filter chip + 04 Toast */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* 01 / Notification item */}
        <section className="flex flex-col gap-3">
          <div>
            <h2 className="text-[22px] font-bold leading-[30px] tracking-tight text-ink">
              01 / Notification item
            </h2>
            <p className="text-[13px] text-muted">
              Type × Read state · Nhấn từng mục để chuyển trạng thái đã đọc.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-2.5">
              {notifications.map((item) => (
                <NotificationItem
                  key={item.id}
                  type={item.type}
                  read={item.read}
                  title={item.title}
                  body={item.body}
                  time={item.time}
                  onClick={() => markAsRead(item.id)}
                />
              ))}
            </div>
            <div className="flex flex-col gap-2.5">
              {INITIAL_NOTIFICATIONS.map((item) => (
                <NotificationItem
                  key={`${item.id}-read`}
                  type={item.type}
                  read
                  title={item.title}
                  body={item.body}
                  time={item.time}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 02 / Button + 03 / Filter chip + 04 / Toast */}
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-3">
            <div>
              <h2 className="text-[22px] font-bold leading-[30px] tracking-tight text-ink">
                02 / Button
              </h2>
              <p className="text-[13px] text-muted">
                Appearance × State · Hover nâng nhẹ, active nhấn lún, focus vòng ngoài và loading.
              </p>
            </div>
            <div className="grid grid-cols-2 justify-items-start gap-3 sm:grid-cols-4">
              <Button appearance="primary" sheen>
                Nhãn nút
              </Button>
              <Button
                appearance="primary"
                className="ring-[3px] ring-focus-ring"
              >
                Nhãn nút
              </Button>
              <Button appearance="primary" loading>
                Đang xử lý
              </Button>
              <Button appearance="primary" disabled>
                Nhãn nút
              </Button>

              <Button appearance="secondary">Nhãn nút</Button>
              <Button
                appearance="secondary"
                className="ring-[3px] ring-focus-ring"
              >
                Nhãn nút
              </Button>
              <Button appearance="secondary" size="sm">
                Nút nhỏ
              </Button>
              <Button appearance="secondary" disabled>
                Nhãn nút
              </Button>
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <div>
              <h2 className="text-[22px] font-bold leading-[30px] tracking-tight text-ink">
                03 / Filter chip
              </h2>
              <p className="text-[13px] text-muted">
                State = Selected hoặc Default; chọn một bộ lọc tại một thời điểm.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {FILTERS.map((label) => (
                <FilterChip
                  key={label}
                  selected={activeFilter === label}
                  onClick={() => setActiveFilter(label)}
                >
                  {label}
                </FilterChip>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[22px] font-bold leading-[30px] tracking-tight text-ink">
                  04 / Toast
                </h2>
                <p className="text-[13px] text-muted">
                  Tone = Info / Success / Error. Với lỗi cần xử lý, giữ toast tới khi đóng.
                </p>
              </div>
              {hasHiddenToast ? (
                <Button
                  appearance="secondary"
                  size="sm"
                  onClick={() =>
                    setVisibleToasts({ info: true, success: true, error: true })
                  }
                >
                  Hiện lại
                </Button>
              ) : null}
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {visibleToasts.info ? (
                <Toast
                  tone="info"
                  message="Nội dung thông báo"
                  onClose={() => setVisibleToasts((s) => ({ ...s, info: false }))}
                />
              ) : null}
              {visibleToasts.success ? (
                <Toast
                  tone="success"
                  message="Nội dung thông báo"
                  onClose={() => setVisibleToasts((s) => ({ ...s, success: false }))}
                />
              ) : null}
              {visibleToasts.error ? (
                <Toast
                  tone="error"
                  message="Nội dung thông báo"
                  onClose={() => setVisibleToasts((s) => ({ ...s, error: false }))}
                />
              ) : null}
            </div>
          </section>
        </div>
      </div>

      {/* Shared Form Controls: Input + Checkbox + OTP Input */}
      <section className="flex flex-col gap-6 rounded-[23px] border border-border bg-surface p-6 shadow-[var(--cordis-shadow-card)]">
        <div>
          <h2 className="text-[22px] font-bold leading-[30px] tracking-tight text-ink">
            Biểu mẫu dùng chung (Input · Checkbox · OTP)
          </h2>
          <p className="text-[13px] text-muted">
            Bám sát màn Đăng nhập, Đăng ký và Xác thực OTP trên Figma kèm đầy đủ hover, focus, active và thông báo lỗi.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Input
            label="Tên hiển thị"
            leadingIcon={<User />}
            placeholder="Nhập tên hiển thị"
          />
          <Input
            label="Số điện thoại"
            type="tel"
            prefix="+84"
            placeholder="Nhập số điện thoại"
          />
          <Input
            label="Mật khẩu"
            type="password"
            leadingIcon={<Lock />}
            showPasswordToggle
            placeholder="Nhập ít nhất 8 ký tự"
            helperText="Dùng từ 8 ký tự, có ít nhất một chữ cái và một chữ số."
          />
          <Input
            label="Trạng thái lỗi"
            type="tel"
            prefix="+84"
            defaultValue="0123"
            error="Số điện thoại không hợp lệ."
          />
        </div>

        <div className="grid grid-cols-1 gap-6 border-t border-border pt-5 md:grid-cols-2">
          <OtpInput
            label="Mã xác thực (6 chữ số)"
            value={otpCode}
            onChange={setOtpCode}
          />
          <div className="flex flex-col justify-center gap-3">
            <Checkbox
              checked={agreedTerms}
              onChange={(e) => setAgreedTerms(e.target.checked)}
              label="Tôi đồng ý với Điều khoản sử dụng và Chính sách quyền riêng tư."
            />
            <Checkbox
              disabled
              label="Tùy chọn đang khóa (Disabled)"
            />
          </div>
        </div>
      </section>

      {/* MotionSites-inspired Chat, AI & Settings Primitives */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="cordis-glass cordis-specular-rim flex flex-col gap-5 rounded-[23px] border border-border p-6">
          <div>
            <h2 className="text-[22px] font-bold leading-[30px] tracking-tight text-ink">
              Chat · AI · Trạng thái dùng chung
            </h2>
            <p className="text-[13px] text-muted">
              Chấm trạng thái, chỉ báo đang nhập, nút sao chép vẽ dấu tick và bề mặt kính lỏng có fallback.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <PresenceDot status="online" showLabel />
            <PresenceDot status="away" showLabel />
            <PresenceDot status="busy" showLabel />
            <PresenceDot status="offline" showLabel />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <TypingIndicator label="Cordis AI đang nhập..." />
            <CopyButton value="https://cordis.app/invite/4anhtai" />
            <CopyButton value="cordis-invite-code" iconOnly />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <h2 className="text-[22px] font-bold leading-[30px] tracking-tight text-ink">
              Accordion (Cài đặt & Danh mục)
            </h2>
            <p className="text-[13px] text-muted">
              Đóng/mở mượt bằng CSS Grid (0fr → 1fr), không giật chiều cao.
            </p>
          </div>
          <Accordion
            defaultOpenIds={['privacy']}
            items={[
              {
                id: 'privacy',
                title: 'Quyền riêng tư & bảo mật tài khoản',
                content:
                  'Quản lý thiết bị đang đăng nhập, xác thực hai lớp OTP và quyền tìm kiếm qua số điện thoại.',
              },
              {
                id: 'ai',
                title: 'Trợ lý Cordis AI trong nhóm chat',
                content:
                  'Gọi @AI để tóm tắt cuộc trò chuyện, đọc hình ảnh hoặc tìm kiếm thông tin mà vẫn giữ quyền xác nhận ở người dùng.',
              },
              {
                id: 'theme',
                title: 'Giao diện Sáng / Tối & giảm chuyển động',
                content:
                  'Tự động tôn trọng color-scheme hệ điều hành, prefers-reduced-motion và prefers-reduced-transparency.',
              },
            ]}
          />
        </div>
      </section>

      {/* 05 / Error state */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-[22px] font-bold leading-[30px] tracking-tight text-ink">
            05 / Error state
          </h2>
          <p className="text-[13px] text-muted">
            Code × Size · 404 dẫn về Tin nhắn; 500 cho phép thử lại và giữ nội dung đang soạn.
          </p>
        </div>
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
          <ErrorState code="404" size="mobile" />
          <ErrorState code="500" size="mobile" />
          <ErrorState code="404" size="desktop" />
          <ErrorState code="500" size="desktop" />
        </div>
      </section>
    </main>
  );
}
