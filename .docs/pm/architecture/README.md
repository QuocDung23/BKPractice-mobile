# Kiến trúc BKPractice mobile

Status: Accepted  
Date: 2026-12-09

Ứng dụng tổ chức mã theo nghiệp vụ. Mỗi module trong `domain` gom model, quy tắc,
use case và repository của nghiệp vụ đó. `lib` cung cấp hạ tầng và tiện ích dùng
chung cho các module.
Giữ tên số nhiều `components`, `stores`, `hooks` theo cấu trúc hiện có.
Chỉ tạo thư mục khi có mã nguồn thực sự cần đặt vào đó.

## Sơ đồ thư mục

```text
src/
├── app/          Route mỏng và layout điều hướng của Expo Router
├── components/   UI màn hình theo module và thành phần dùng chung
├── domain/       Model, quy tắc, use case và repository theo nghiệp vụ
├── stores/       Trạng thái client dùng chung
├── hooks/        Kết nối giao diện với nghiệp vụ
├── lib/          HTTP client, bộ đọc response, theme và tiện ích dùng chung
└── assets/       Tài nguyên tĩnh
```

## Trách nhiệm của từng thư mục

| Thư mục | Chứa gì | Ranh giới |
| --- | --- | --- |
| `src/app/` | Các file route khai báo điểm vào điều hướng, nhận route params khi cần và render component gốc của module. File `_layout.tsx` cấu hình navigator và ghép các thành phần bao quanh route. | Không chứa UI màn hình, style, state hiển thị hay component con của màn hình. Giữ route mỏng; chỉ chuyển dữ liệu điều hướng cần thiết xuống component gốc. |
| `src/components/` | Toàn bộ UI màn hình, style và component con, nhóm theo `src/components/<module>/`. Mỗi module có component gốc cho từng màn hình của mình. UI dùng chung đặt trong `src/components/ui/`; thành phần điều hướng dùng chung đặt trong `src/components/navigation/`. | Nhận dữ liệu và hành động qua props hoặc hooks; không trực tiếp gọi API dữ liệu hay chứa quy tắc nghiệp vụ. Không tạo thêm thư mục `screens/`. |
| `src/domain/` | Model, quy tắc, use case, interface và implementation repository theo nghiệp vụ. Module auth cũng sở hữu cấu hình xác thực, Microsoft PKCE, bộ lưu phiên và cache hồ sơ. | Model và use case thuần TypeScript. Repository và mã tích hợp của module có thể dùng hạ tầng trong `lib` hoặc API nền tảng cần thiết. Module nghiệp vụ độc lập với UI, hooks và stores. |
| `src/stores/` | Trạng thái client cần chia sẻ giữa nhiều màn hình, như phiên đăng nhập, tùy chọn và bản nháp. | State chỉ dùng trong một component ở lại component; dữ liệu server thuộc query cache khi ứng dụng dùng query cache. |
| `src/hooks/` | Hành vi màn hình gồm gọi use case hoặc repository qua module nghiệp vụ, quản lý query và trạng thái tải hoặc lỗi. | Không chứa quy tắc nghiệp vụ và không phụ thuộc trực tiếp vào chi tiết HTTP hoặc lưu trữ. |
| `src/lib/` | `http/` chứa HTTP client, cấu hình API và xử lý lỗi HTTP. `learning/` cung cấp bộ đọc response dùng chung. Theme, spring và tiện ích lấy chữ viết tắt của hồ sơ cũng nằm ở đây. | Module nghiệp vụ sở hữu endpoint và logic chuyển response thành model. Tiện ích dùng chung chỉ import kiểu hoặc định nghĩa nghiệp vụ cần thiết. |
| `src/assets/` | Tài nguyên tĩnh dùng trong ứng dụng. | Được UI tham chiếu khi hiển thị. |

Mã theo một nghiệp vụ được nhóm bên trong các thư mục tương ứng khi cần. Ví dụ, UI
đăng nhập thuộc `src/components/auth/`, UI khóa học thuộc `src/components/courses/`.
Component gốc của màn hình và các component con cùng nằm trong thư mục module; chỉ
đưa component hoặc hook vào vùng dùng chung khi có nơi thứ hai cần sử dụng.

Các repository hiện nằm trong `domain/auth/`, `domain/courses/`, `domain/home/`,
`domain/problems/`, `domain/quiz/`, `domain/ranking/` và `domain/submissions/`.

## Chiều phụ thuộc

Mũi tên thể hiện chiều import giữa các thành phần chính.

```mermaid
flowchart LR
    app["app · route và navigator"] --> components["components · UI theo module"]
    components --> hooks["hooks · hành vi màn hình"]
    components --> stores["stores · trạng thái client"]
    components --> contracts["domain · model và interface"]
    components --> lib["lib · hạ tầng và tiện ích dùng chung"]
    hooks --> stores
    hooks --> features["domain · use case và repository"]
    hooks --> lib
    stores --> contracts
    features --> contracts
    features --> lib
    lib --> contracts
```

Đường import từ `lib` tới `domain` đi vào file định nghĩa gốc. Ví dụ, HTTP client
và bộ đọc response dùng `AuthFailure` từ `domain/auth/types`. Đi qua
`domain/auth/index.ts` ở đây sẽ kéo theo các repository mà HTTP client phục vụ và
tạo vòng import. Hooks có thể lấy repository qua `index.ts` của module nghiệp vụ.

## Luồng dữ liệu

Ví dụ khi màn hình khóa học tải danh sách khóa học đã xuất bản:

```mermaid
sequenceDiagram
    participant UI as components/courses
    participant Hook as hooks/courses
    participant Repo as domain/courses
    participant Lib as lib/learning và lib/http
    participant Server as API
    UI->>Hook: Dùng usePublishedCourses
    Hook->>Repo: Gọi courseRepository.list
    Repo->>Lib: Gửi request với hàm đọc dữ liệu khóa học
    Lib->>Server: Gửi request HTTP
    Server-->>Lib: Trả response
    Lib-->>Repo: Trả dữ liệu đã đọc
    Repo-->>Hook: Trả trang PublishedCourse
    Hook-->>UI: Cập nhật dữ liệu và trạng thái
```

HTTP client xử lý lỗi HTTP. Repository định nghĩa cách đọc dữ liệu riêng của
nghiệp vụ bằng các hàm dùng chung trong `lib/learning`. Hook quản lý query cache
và chuyển kết quả thành trạng thái hiển thị.

## Quy tắc áp dụng

- Dùng Expo Router cho điều hướng. Mỗi route nằm ở `app` và render component gốc
  trong `components/<module>`; UI và style của màn hình nằm trong module đó. Tách
  component con khi phần UI có trách nhiệm riêng hoặc cần dùng lại. Đặt
  repository và tích hợp riêng của nghiệp vụ trong module tương ứng ở `domain/`.
  Giữ HTTP client và các tiện ích dùng chung ở `lib/`.
- Dùng store cho state client dùng chung. Không sao chép dữ liệu server từ query
  cache vào store chỉ để hiển thị.
- Chọn công cụ theo nhu cầu của tính năng đã được duyệt. Sơ đồ này xác định
  trách nhiệm và chiều phụ thuộc, không buộc cài thêm thư viện hay tạo thư mục trước khi có mã cần đặt vào đó.
