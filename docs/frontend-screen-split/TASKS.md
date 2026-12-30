# 3IN1 – Kế hoạch công việc

Ứng dụng gom 3 lối vào (đọc tin, xem video, nghe nhạc) qua website. Có tài khoản đăng nhập bằng Gmail + mật khẩu.

## 1. Phạm vi

**Có làm**
- Màn hình: Trang chủ, Nền tảng, YouTube, BBC, Spotify, Đăng nhập, Tạo tài khoản.
- Tài khoản: đăng ký, đăng nhập, lưu nền tảng gần đây / yêu thích.

**Không làm (sản phẩm nhỏ)**
- Điều khoản sử dụng.
- Quên mật khẩu.
- Đăng nhập mạng xã hội (có thể thêm "Đăng nhập bằng Google" sau).

## 2. Cấu trúc thư mục

```
3in1/
├── TASKS.md
├── frontend/              # App Expo (React Native)
│   ├── assets/            # Logo, icon
│   └── src/
│       ├── app/           # Chỉ chứa route (Expo Router)
│       │   ├── (tabs)/index.tsx      # Trang chủ
│       │   ├── platforms/index.tsx   # Danh sách nền tảng
│       │   ├── youtube.tsx
│       │   ├── bbc.tsx
│       │   ├── spotify.tsx
│       │   ├── login.tsx
│       │   └── signup.tsx
│       ├── components/    # Header, Card, Button, Tile, FormField...
│       ├── data/          # platforms.ts (dữ liệu tĩnh)
│       ├── theme/         # colors.ts, spacing.ts
│       └── services/      # api.ts (gọi backend, làm ở giai đoạn 3)
└── backend/               # API + cơ sở dữ liệu
    ├── src/
    │   ├── routes/        # auth, me
    │   ├── services/      # Logic nghiệp vụ
    │   ├── models/        # User, Favorite, Recent
    │   └── middleware/    # Kiểm tra token, kiểm tra dữ liệu vào
    ├── tests/
    └── .env.example
```

## 3. Thứ tự thực hiện

```
Giai đoạn 0: Chốt quyết định
        ↓
Giai đoạn 1: Frontend (dữ liệu tĩnh)  ─┐  làm song song được
Giai đoạn 2: Backend (API)            ─┘
        ↓
Giai đoạn 3: Nối frontend với backend
        ↓
Giai đoạn 4: Kiểm thử và hoàn thiện
```

Giai đoạn 1 và 2 độc lập với nhau. Giai đoạn 3 chỉ bắt đầu khi cả hai xong.

---

## Giai đoạn 0 – Chốt quyết định

- [ ] Chọn công nghệ backend (gợi ý: ASP.NET Core nếu muốn dùng C#, hoặc Node.js + Express).
- [ ] Chọn cơ sở dữ liệu (gợi ý: SQLite cho bản thử, PostgreSQL khi chạy thật).
- [ ] Chốt dữ liệu cần lưu cho mỗi tài khoản: Gmail, tên hiển thị, mật khẩu (đã băm), danh sách gần đây, danh sách yêu thích.
- [ ] Chốt danh sách nền tảng ban đầu (BBC, YouTube, Spotify và các trang chỉ mở link).

---

## Giai đoạn 1 – Frontend (không cần backend)

Làm lần lượt từ trên xuống. Việc phía trước là nền cho việc phía sau.

### 1.1 Nền tảng dự án
- [x] Tạo dự án Expo trong `frontend/`, bật Expo Router. *(dùng sẵn dự án Expo trong `MyReactNativeApp/`)*
- [x] Tạo `theme/colors.ts` với bảng màu bên dưới.
- [x] Cài font (Figtree, Bricolage Grotesque).

### 1.2 Thành phần dùng chung
- [x] `Header` (kiểu logo 3IN1 + icon người, kiểu nút quay lại + tiêu đề).
- [x] `PlatformTile` (ô logo trắng bo góc, cỡ 48 / 64 / 76).
- [x] `CategoryCard` (thẻ kem ở trang chủ).
- [x] `PrimaryButton`, `OutlineButton`.
- [x] `FormField` (nhãn, ô nhập, thông báo lỗi) và ô mật khẩu có nút mắt.
- [x] `BottomNav` (Trang chủ, Nền tảng).

### 1.3 Dữ liệu tĩnh
- [x] `data/platforms.ts`: tên, nhóm, mô tả, đường dẫn, có màn hình chi tiết hay không.
- [x] Dữ liệu các bước hướng dẫn và đường tắt cho YouTube, BBC, Spotify.

### 1.4 Màn hình (theo thứ tự)
- [x] Màn hình chi tiết dùng chung một mẫu: YouTube, BBC, Spotify.
- [x] Danh sách nền tảng có bộ lọc theo nhóm.
- [x] Trang chủ: 3 thẻ lớn, mục "Mở gần đây" (tạm lưu trên máy), nút xem tất cả.
- [x] Màn hình Đăng nhập (Gmail + mật khẩu).
- [x] Màn hình Tạo tài khoản (tên hiển thị + Gmail + mật khẩu).
- [x] Icon người ở header dẫn tới Đăng nhập; hai màn Đăng nhập / Tạo tài khoản chuyển qua lại được.

### 1.5 Kiểm tra giao diện
- [x] Mỗi màn hình có route riêng và mở được.
- [x] Từ mọi màn hình quay lại được trang chủ.
- [ ] Màn hình nhỏ vẫn cuộn được, nút chính không bị che. *(đã áp dụng cấu trúc `ScrollView` + `flexGrow: 1` + `useSafeAreaInsets` + `KeyboardAvoidingView`, cần chạy kiểm tra trực quan trên web 360×640 / thiết bị thật)*
- [x] Vùng chạm tối thiểu 44–48 px.
- [x] Kiểm tra ô nhập: báo lỗi rõ, con trỏ nhảy tới ô lỗi.

---

## Giai đoạn 2 – Backend

### 2.1 Nền tảng
- [ ] Khởi tạo dự án trong `backend/`, file `.env.example`.
- [ ] Kết nối cơ sở dữ liệu, tạo bảng `users`, `favorites`, `recents`.
- [ ] Một tuyến kiểm tra sức khỏe `GET /health`.

### 2.2 Tài khoản
- [ ] `POST /auth/register`: kiểm tra Gmail hợp lệ, mật khẩu tối thiểu 8 ký tự, băm mật khẩu (bcrypt hoặc argon2), từ chối Gmail đã tồn tại.
- [ ] `POST /auth/login`: kiểm tra thông tin, trả về token.
- [ ] Middleware kiểm tra token cho các tuyến cần đăng nhập.
- [ ] `GET /me`: trả về tên hiển thị và Gmail.

### 2.3 Dữ liệu người dùng
- [ ] `GET /me/recents`, `POST /me/recents` (giữ tối đa 3 mục gần nhất).
- [ ] `GET /me/favorites`, `PUT /me/favorites` (lưu nền tảng yêu thích).

### 2.4 An toàn
- [ ] Không bao giờ lưu hay ghi log mật khẩu gốc.
- [ ] Giới hạn số lần đăng nhập sai trong một khoảng thời gian.
- [ ] Chỉ chạy qua HTTPS khi đưa lên mạng.
- [ ] Thông báo lỗi đăng nhập không tiết lộ Gmail có tồn tại hay không.

### 2.5 Kiểm thử
- [ ] Test đăng ký thành công, Gmail trùng, mật khẩu ngắn.
- [ ] Test đăng nhập đúng, sai mật khẩu, thiếu token.
- [ ] Test recents giữ đúng tối đa 3 mục.

### Bảng API (tóm tắt)

| Method | Đường dẫn | Cần đăng nhập | Mô tả |
|---|---|---|---|
| POST | `/auth/register` | Không | Tạo tài khoản |
| POST | `/auth/login` | Không | Đăng nhập, nhận token |
| GET | `/me` | Có | Thông tin tài khoản |
| GET | `/me/recents` | Có | Lấy mục mở gần đây |
| POST | `/me/recents` | Có | Ghi nhận một mục vừa mở |
| GET | `/me/favorites` | Có | Lấy nền tảng yêu thích |
| PUT | `/me/favorites` | Có | Cập nhật nền tảng yêu thích |

---

## Giai đoạn 3 – Nối frontend với backend

Chỉ làm khi giai đoạn 1 và 2 đã xong.

- [ ] `services/api.ts`: một nơi duy nhất cấu hình địa chỉ backend và gắn token.
- [ ] Nối màn Tạo tài khoản với `/auth/register`.
- [ ] Nối màn Đăng nhập với `/auth/login`.
- [ ] Lưu token an toàn trên máy (dùng SecureStore của Expo, không lưu ở nơi dễ đọc).
- [ ] Giữ trạng thái đăng nhập khi mở lại app; thêm nút Đăng xuất.
- [ ] Trang chủ: chuyển "Mở gần đây" từ lưu trên máy sang `/me/recents` khi đã đăng nhập.
- [ ] Xử lý lỗi mạng: hiện thông báo thân thiện và cho thử lại.
- [ ] Hiện trạng thái đang tải ở các nút gửi dữ liệu để người dùng không bấm hai lần.

---

## Giai đoạn 4 – Kiểm thử và hoàn thiện

- [ ] Chạy toàn bộ luồng: tạo tài khoản → đăng xuất → đăng nhập lại → mở YouTube → về trang chủ thấy mục gần đây.
- [ ] Thử khi mất mạng, khi backend lỗi, khi nhập sai nhiều lần.
- [ ] Kiểm tra trên điện thoại thật (Android) và màn hình nhỏ.
- [ ] Kiểm tra độ tương phản chữ và nhãn cho trình đọc màn hình.
- [ ] Ghi lại những điểm còn khác so với bản thiết kế và những việc chưa kiểm tra.

---

## Phụ lục – Bảng màu

| Tên | Mã hex | Dùng cho |
|---|---|---|
| bar | `#1A140F` | Thanh tiêu đề, thanh điều hướng, ô nhập |
| bg | `#332E41` | Nền màn hình |
| card | `#FFDBB8` | Thẻ kem |
| btn | `#FBB96C` | Nút chính, điểm nhấn |
| maroon | `#7A0C0C` | Chữ trên thẻ kem |
| ink | `#1A1008` | Chữ trên nút cam |
| text | `#F6EFE6` | Chữ chính |
| muted | `#C4BBD3` | Chữ phụ |
| error | `#FF9C8F` | Thông báo lỗi |
| spotify | `#1ED760` | Logo Spotify |

## Phụ lục – Chưa quyết định

- Công nghệ backend và cơ sở dữ liệu cụ thể.
- Có thêm "Đăng nhập bằng Google" hay không.
- Có cần tài khoản để dùng app, hay vẫn dùng được khi chưa đăng nhập (thiết kế hiện tại: dùng được, tài khoản chỉ để lưu dữ liệu).
