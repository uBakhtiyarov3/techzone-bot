from datetime import datetime, timedelta, timezone
from html import escape

# O'zbekiston vaqti (UTC+5, yozgi vaqt yo'q)
TZ = timezone(timedelta(hours=5))

STATUSES = ["new", "accepted", "packing", "shipping", "delivered"]
STATUS_LABELS = {
    "new": "🕐 Yangi (tasdiqlanmagan)",
    "accepted": "✅ Qabul qilindi",
    "packing": "📦 Yig'ilmoqda",
    "shipping": "🚚 Yo'lda",
    "delivered": "🎉 Yetkazildi",
    "cancelled": "❌ Bekor qilindi",
    "returned": "↩️ Qaytarildi",
}
# Chat faqat shu holatlarda ochiq; yopilgan buyurtmada faqat "muammo haqida xabar berish" qoladi
CLOSED_STATUSES = ("delivered", "cancelled", "returned")
# Xodim bosadigan "keyingi qadam" tugmalari
NEXT_STATUS = {
    "new": ("accepted", "✅ Qabul qilish"),
    "accepted": ("packing", "📦 Yig'ishni boshlash"),
    "packing": ("shipping", "🚚 Yo'lga chiqarish"),
    "shipping": ("delivered", "🎉 Yetkazildi"),
}
# Olib ketish (pickup) uchun boshqacha nomlar
PICKUP_LABELS = {"shipping": "🛍 Tayyor — olib ketishni kutmoqda", "delivered": "🎉 Mijozga topshirildi"}
PICKUP_NEXT = {
    "packing": ("shipping", "🛍 Tayyor (olib ketishga)"),
    "shipping": ("delivered", "🎉 Topshirildi"),
}
ACTIVE_STATUSES = ("new", "accepted", "packing", "shipping")
TYPE_LABELS = {"delivery": "🚚 Yetkazib berish", "pickup": "🏬 Olib ketish"}
PAYMENT_LABELS = {"cash": "💵 Naqd", "card": "💳 Karta"}
PAY_STATUS_LABELS = {"await": "⏳ chek kutilmoqda", "review": "🧾 chek tekshirilmoqda", "paid": "✅ to'landi",
                     "rejected": "❌ chek rad etildi"}


def payment_text(order: dict) -> str:
    base = PAYMENT_LABELS.get(order["payment_method"], order["payment_method"])
    st = PAY_STATUS_LABELS.get(order.get("pay_status") or "")
    return f"{base} · {st}" if st else base


def status_label(status: str, order_type: str = "delivery") -> str:
    if order_type == "pickup" and status in PICKUP_LABELS:
        return PICKUP_LABELS[status]
    return STATUS_LABELS.get(status, status)


def next_status(status: str, order_type: str = "delivery") -> tuple[str, str] | None:
    if order_type == "pickup" and status in PICKUP_NEXT:
        return PICKUP_NEXT[status]
    return NEXT_STATUS.get(status)


def now() -> datetime:
    return datetime.now(TZ)


def now_str() -> str:
    return now().strftime("%Y-%m-%d %H:%M:%S")


def money(amount: int | float) -> str:
    return f"{int(amount):,}".replace(",", " ") + " so'm"


def phone_fmt(phone: str) -> str:
    """+998901234567 -> +998 90 123 45 67"""
    d = "".join(ch for ch in str(phone or "") if ch.isdigit())
    if len(d) == 12 and d.startswith("998"):
        return f"+998 {d[3:5]} {d[5:8]} {d[8:10]} {d[10:12]}"
    return str(phone or "")


def h(text) -> str:
    return escape(str(text or ""), quote=False)


def item_title(it: dict) -> str:
    """Buyurtma pozitsiyasi: «iPhone 15 (Qora, 256 GB)»."""
    return it["name"] + (f" ({it['variant']})" if it.get("variant") else "")


def fee_label(fee: int) -> str:
    from .regions import fee_label as _fl

    return _fl(fee)


def format_order(order: dict, items: list[dict], for_staff: bool = True) -> str:
    otype = order.get("order_type") or "delivery"
    lines = [
        f"<b>🧾 Buyurtma</b> <code>{order['code']}</code> · {TYPE_LABELS[otype]}",
        f"Holati: <b>{status_label(order['status'], otype)}</b>",
        "",
    ]
    for it in items:
        serial = f" · IMEI/SN: <code>{h(it['serial'])}</code>" if it.get("serial") else ""
        lines.append(f"• {h(item_title(it))} × {it['qty']} = {money(it['price'] * it['qty'])}{serial}")
    lines.append("")
    lines.append(f"Mahsulotlar: {money(order['subtotal'])}")
    if order.get("discount"):
        lines.append(f"🎁 Promo-kod {h(order.get('promo_code'))}: −{money(order['discount'])}")
    elif order.get("promo_code"):
        lines.append(f"🎁 Promo-kod {h(order['promo_code'])}: bepul yetkazish")
    if otype == "delivery":
        lines.append(f"Yetkazish ({h(order.get('region_name') or '')}): "
                     f"{fee_label(order['delivery_fee'])}")
    lines.append(f"<b>Jami: {money(order['total'])}</b>")
    lines.append(f"To'lov: {payment_text(order)}")
    lines.append("")
    lines.append(f"👤 {h(order['customer_name'])}" + (" 🇷🇺" if order.get("lang") == "ru" else ""))
    lines.append(f"📞 {h(phone_fmt(order['phone']))}")
    if otype == "delivery":
        lines.append(f"📍 {h(order.get('region_name') or '')}, {h(order['address'])}")
    if order.get("comment"):
        lines.append(f"💬 <b>Izoh:</b> {h(order['comment'])}")
    if order.get("cancel_reason"):
        lines.append(f"Bekor qilish sababi: {h(order['cancel_reason'])}")
    lines.append(f"🕒 {order['created_at'][:16]}")
    if for_staff and order.get("staff_name"):
        lines.append(f"👷 Mas'ul: {h(order['staff_name'])}")
    return "\n".join(lines)
