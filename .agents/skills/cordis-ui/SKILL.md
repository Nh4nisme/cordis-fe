---
name: cordis-ui
description: Quy tắc code giao diện Cordis theo từng nền tảng (iOS 26+ Liquid Glass, iOS cũ kính mờ, Android Soft UI, Web kính mờ kết hợp Soft UI). Dùng mỗi khi tạo hoặc sửa màn hình, component, style trong apps/mobile hoặc apps/web, hoặc khi code theo Figma, kể cả khi người dùng không nhắc đến nền tảng.
---

# Cordis UI

Một bố cục, một bộ màu, một bộ chữ. Chỉ **chất liệu bề mặt** thay đổi theo nền tảng, để sửa tính năng không phải sửa nhiều nơi.

Figma: https://www.figma.com/design/XOTpMjfKxueUnRRiQZ9jbv/Cordis

> **Lưu ý về scope (`AGENTS.md`)**: Nếu người dùng chỉ định `@mobile` hoặc `@web`, chỉ tạo/sửa file trong app tương ứng và **hỏi xác nhận trước** nếu cần tạo/sửa `packages/shared/src/theme.ts`.

## 1. Bảng chọn biến thể

| Nền tảng | Chất liệu | File |
|---|---|---|
| iOS 26+ | Liquid Glass (`expo-glass-effect`) | `apps/mobile/src/components/ui/*.ios.tsx` |
| iOS < 26 | Kính mờ (`expo-blur`) | nhánh dự phòng trong cùng file `.ios.tsx` |
| Android | Soft UI nổi/chìm, nền đặc, không blur | `apps/mobile/src/components/ui/*.tsx` |
| Web | Kính mờ cho khung, Soft UI cho ô nhập và nút | `apps/web/src/components/ui/*` |

## 2. Quy tắc bắt buộc

1. Màn hình chỉ viết **một lần**. Không tạo `Home.ios.tsx` hay `Home.android.tsx`; chỉ tách component bề mặt.
2. Màn hình không tự kiểm tra `Platform.OS` để đổi style. Dùng `Surface` và truyền `variant`.
3. Import không ghi đuôi nền tảng: `@/components/ui/Surface`.
4. File mặc định (`Surface.tsx`) luôn phải tồn tại bên cạnh `Surface.ios.tsx`.
5. `packages/shared` không chứa UI, không import `react-native` hay `expo-*`.
6. Web không import component của mobile và ngược lại.
7. Không trộn kính và nổi/chìm trên cùng một khối.
8. Không vẽ thanh trạng thái (giờ, wifi, pin) hay home indicator. Dùng safe area của hệ thống.
9. Tên app là **Cordis**. Một số frame Figma còn ghi "Zalo": đổi thành "Cordis" khi code.

## 3. API chung của Surface

```ts
export type SurfaceVariant =
  | 'bar'     // header, tab bar, thanh nhập tin
  | 'card'    // thẻ, popup
  | 'button'  // nút phụ, nút icon
  | 'field';  // ô nhập, ô tìm kiếm, chip đang chọn
```

| variant | iOS 26+ | iOS cũ | Android | Web |
|---|---|---|---|---|
| bar | Glass | Blur | Nổi | Kính mờ |
| card | Glass chỉ khi là popup/thẻ ghim, còn lại nền đặc | Blur tương tự | Nổi | Nổi nhẹ |
| button | Glass, `isInteractive` | Blur | Nổi, nhấn thì chìm | Nổi, có hover/focus |
| field | Nền mờ | Nền mờ | Chìm | Chìm |

Nút chính luôn là tím đặc, chữ trắng, trên mọi nền tảng.

Danh sách tin nhắn và bong bóng chat luôn **phẳng**. Không bọc kính hay bóng cho từng dòng.

## 4. Token

Giá trị màu dưới đây là **tạm tính theo giao diện**, vì chưa đọc được Figma variable nào. Đặt ở một chỗ (`packages/shared/src/theme.ts`, chỉ là object thuần) và không viết mã màu rải rác.

```ts
export const theme = {
  color: {
    primary: '#5B34C9',
    text: '#1E1633',
    textMuted: '#5F5873',
    surface: '#F1EEF8',
    shadow: 'rgba(91,52,201,0.18)',
    highlight: '#FFFFFF',
  },
  radius: { card: 24, pill: 999 },
  space: { xs: 4, sm: 8, md: 12, lg: 16 },
} as const;
```

- Padding trong thẻ tối thiểu 16; chip/nút tối thiểu 12 ngang, 8 dọc.
- Chữ tương phản tối thiểu 4.5:1.
- Mỗi màn có bản Sáng và Tối. Bản Tối cần bộ token riêng, không chỉ đảo màu.

## 5. Cách cài đặt

### iOS (`Surface.ios.tsx`)

```tsx
const [reduce, setReduce] = useState(false);
useEffect(() => {
  AccessibilityInfo.isReduceTransparencyEnabled().then(setReduce);
  const sub = AccessibilityInfo.addEventListener('reduceTransparencyChanged', setReduce);
  return () => sub.remove();
}, []);

if (reduce) return <View {...props} style={[solid, style]} />;
if (isLiquidGlassAvailable()) return <GlassView {...props} style={style} />;
return <BlurView intensity={40} {...props} style={[{ overflow: 'hidden' }, style]} />;
```

### Android (`Surface.tsx`)

```ts
const raised = { backgroundColor: theme.color.surface,
  boxShadow: '4px 4px 10px rgba(91,52,201,0.18), -4px -4px 10px #FFFFFF' };
const inset = { backgroundColor: theme.color.surface,
  boxShadow: 'inset 3px 3px 8px rgba(91,52,201,0.18)' };
```

`boxShadow` cần New Architecture; bóng chìm cần Android 10+. Trên máy cũ hơn, thêm viền 1px để vẫn phân biệt được khối.

### Web

```css
.bar   { background: rgb(255 255 255 / .6); backdrop-filter: blur(20px); }
.card  { box-shadow: 4px 4px 12px rgb(91 52 201 / .14); }
.field { box-shadow: inset 3px 3px 8px rgb(91 52 201 / .18); }
```

Bố cục desktop 3 cột: điều hướng, danh sách chat, khung chat. Mọi phần tử bấm được có `:hover` và `:focus-visible`.

## 6. Đọc Figma

- Frame đặt tên dạng `... Mobile · <Màn> · Sáng|Tối` và `... Web · <Màn> · Sáng|Tối`.
- Xem section `04 / Design Components · Dev handoff` trước khi tạo component mới.
- Figma quyết định bố cục và nội dung. Chất liệu bề mặt theo bảng ở mục 1.

## 7. Trước khi xong

- [ ] Màn hình không bị nhân đôi theo nền tảng.
- [ ] Đã thử trên nền tảng thuộc scope hiện tại (Android, iOS cũ/26+ nếu có máy, hoặc Web); nêu rõ nền tảng nào chưa thử.
- [ ] Bản Sáng và Tối đều đọc được.
- [ ] Không có mã màu viết rải rác, không còn chữ "Zalo".
