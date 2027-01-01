# Cordis Frontend (`cordis-fe`)

Web (React + Vite) và mobile (React Native + Expo) trong một repo, quản lý bằng pnpm workspace.

```
cordis-fe/
├── apps/
│   ├── web/                 # React + Vite + TypeScript
│   └── mobile/              # Expo (React Native)
├── packages/
│   └── shared/              # type, gọi API dùng chung (không chứa UI)
│       ├── package.json
│       └── src/index.ts
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
└── .gitignore
```

## 1. Cài đặt cần có

- Node.js LTS (cả team dùng **cùng một major version**, kiểm tra bằng `node -v`)
- Git
- pnpm: `npm install -g pnpm` (kiểm tra bằng `pnpm -v`)
- Expo Go trên điện thoại
- AWS CLI (chỉ người phụ trách deploy)

## 2. Thành viên mới: lấy code về và chạy

> Làm phần này nếu repo đã có sẵn. **Không** cần làm phần 3.

```bash
git clone https://github.com/<username>/cordis-fe.git
cd cordis-fe
pnpm install
```

Tạo 2 file `.env` (không commit):

`apps/web/.env`

```
VITE_API_URL=http://localhost:3000
```

`apps/mobile/.env` (thay bằng IP LAN của máy chạy backend, xem bằng `ipconfig`)

```
EXPO_PUBLIC_API_URL=http://192.168.1.10:3000
```

Chạy, mỗi lệnh một terminal, đứng ở thư mục gốc:

```bash
pnpm web       # mở http://localhost:5173
pnpm mobile    # quét mã QR bằng Expo Go (cùng Wi-Fi)
```

Hiện chưa có backend nên gọi API sẽ lỗi.

## 3. Tạo project từ đầu (chỉ làm một lần, để tham khảo)

### 3.1. Khung thư mục

```bash
mkdir cordis-fe
cd cordis-fe
git init
mkdir apps
mkdir packages
mkdir packages\shared
mkdir packages\shared\src
```

(Lệnh trên dùng cho Windows. macOS/Linux đổi `\` thành `/`.)

### 3.2. File ở thư mục gốc

`pnpm-workspace.yaml`

```yaml
packages:
  - "apps/*"
  - "packages/*"
nodeLinker: hoisted
```

`package.json`

```json
{
  "name": "cordis-fe",
  "private": true,
  "scripts": {
    "web": "pnpm --filter web dev",
    "mobile": "pnpm --filter mobile start",
    "build:web": "pnpm --filter web build"
  }
}
```

`.gitignore`

```
node_modules
dist
.expo
.env
.env.*
!.env.example
```

### 3.3. Tạo web và mobile

```bash
cd apps
pnpm create vite@latest web --template react-ts
pnpm create expo-app@latest mobile
cd ..
```

Nếu được hỏi cài và chạy luôn thì chọn **No**. Xóa `.git`, `node_modules`, `pnpm-lock.yaml`, `pnpm-workspace.yaml` nếu có trong `apps/web` hoặc `apps/mobile`.

### 3.4. Package dùng chung

`packages/shared/package.json` (nhớ lưu file, để trống sẽ lỗi)

```json
{
  "name": "@cordis/shared",
  "version": "1.0.0",
  "private": true,
  "main": "src/index.ts",
  "types": "src/index.ts"
}
```

`packages/shared/src/index.ts`

```ts
export function createApi(baseUrl: string) {
  return {
    health: async () => {
      const res = await fetch(`${baseUrl}/health`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.text();
    },
  };
}
```

Nối vào 2 app (chạy ở thư mục gốc):

```bash
pnpm --filter web add "@cordis/shared@workspace:*"
pnpm --filter mobile add "@cordis/shared@workspace:*"
pnpm install
```

Cách dùng:

```ts
import { createApi } from '@cordis/shared';

const api = createApi(import.meta.env.VITE_API_URL);            // web
// const api = createApi(process.env.EXPO_PUBLIC_API_URL!);     // mobile
```

## 4. Quy ước làm việc

- Luôn dùng `pnpm`, không dùng `npm install` hay `yarn` trong repo.
- Commit `pnpm-lock.yaml`. Không commit `.env`.
- Không để secret trong biến `VITE_` hoặc `EXPO_PUBLIC_` vì người dùng đọc được.
- Mỗi tính năng làm trên một nhánh riêng rồi tạo Pull Request vào `main`.

Cài thư viện (đứng ở thư mục gốc):

```bash
pnpm --filter web add <tên-gói>
pnpm --filter mobile exec expo install <tên-gói>
```

## 5. Deploy web lên AWS

Chuẩn bị một lần:

1. Tạo S3 bucket, giữ **Block all public access**.
2. Tạo CloudFront trỏ vào bucket, bật Origin Access Control.
3. Đặt Default root object là `index.html`.
4. Cho lỗi 403 và 404 trả về `/index.html` với status 200.

Mỗi lần deploy:

```bash
pnpm build:web
aws login
aws s3 sync apps/web/dist s3://<tên-bucket> --delete
aws cloudfront create-invalidation --distribution-id <ID> --paths "/*"
```

Khi có backend: đặt `VITE_API_URL` là địa chỉ HTTPS thật trước khi build, và bật CORS cho domain CloudFront.

## 6. Lỗi thường gặp

| Lỗi | Cách xử lý |
|---|---|
| `Failed to parse ... package.json: EOF` | File `package.json` đó đang trống, dán nội dung và lưu lại |
| Cảnh báo `store ... is not used` | Project khác ổ đĩa với store, bỏ qua được |
| `Issues with peer dependencies` | Xem bằng `pnpm peers check`, app chạy được thì tạm bỏ qua |
| `Invalid hook call` | Kiểm tra version `react` giữa web và mobile |
| Điện thoại không gọi được API | Dùng IP LAN thay cho `localhost`, kiểm tra Wi-Fi và firewall |
