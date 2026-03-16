# Mini Calculator — React Hooks Assignment

## โครงสร้าง Component

```
App
└── CalculatorApp   (container — เป็นเจ้าของ state ทั้งหมด)
    ├── Display     (presentational — รับ value, expression ผ่าน props)
    └── Keypad      (presentational — รับ callback props ทั้งหมด)
        └── KeyButton  (reusable button — รับ label, onClick, variant)
```

## State ที่ใช้ใน CalculatorApp

| State | Type | ความหมาย |
|---|---|---|
| `display` | string | ค่าตัวเลขที่แสดงบนหน้าจอ |
| `acc` | number\|null | ตัวตั้ง (left operand) ที่รอคำนวณ |
| `pendingOp` | string\|null | operator ที่รอ (`+` `-` `*` `/`) |
| `waiting` | boolean | `true` = รอ operand ใหม่หลังกด operator หรือ `=` |
| `expression` | string | ข้อความแสดงใน expression bar ด้านบน |

## useEffect ที่ใช้

1. **Keyboard support** — map keydown (`0-9`, `+`, `-`, `*`, `/`, `Enter`, `Backspace`, `Escape`, `Delete`) ไปยัง handler ต่าง ๆ พร้อม cleanup `removeEventListener` เมื่อ unmount
2. **Document title sync** — อัปเดต `document.title` ให้แสดงค่าบน display พร้อม cleanup reset title เมื่อ unmount

## การติดตั้งและรัน

```bash
npm install
npm run dev
```

เปิดบราวเซอร์ที่ `http://localhost:5173`
