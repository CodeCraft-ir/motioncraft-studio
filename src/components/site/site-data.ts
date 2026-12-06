export const WHATSAPP_NUMBER = "989964393903";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("سلام مرتضی، از طریق سایت پیام می‌دم.")}`;
export const EMAIL = "Smortezanoori@gmail.com";
export const PHONES = [
  { tel: "09964393903", label: "0996 439 3903" },
  { tel: "09050915858", label: "0905 091 5858" },
] as const;

export const NAV = [
  { id: "about", label: "درباره من" },
  { id: "experience", label: "سوابق" },
  { id: "projects", label: "پروژه‌ها" },
  { id: "stack", label: "پشته فنی" },
  { id: "process", label: "روش کار" },
  { id: "contact", label: "تماس" },
] as const;

export const EXPERIENCE = [
  { title: "مهندسی بک‌اند و معماری API", desc: "۱۲+ سال تجربه با C# / ASP.NET Core، PHP / Laravel و Python / FastAPI" },
  { title: "توسعه مدرن فرانت‌اند", desc: "۵ سال تجربه عملی در React.js، Next.js و Tailwind CSS" },
  { title: "علم داده، وب‌خزانی و OSINT", desc: "تحلیل اکتشافی داده، پایش ردپای دیجیتال و تحلیل جایگاه برند" },
  { title: "معماری داده و یکپارچه‌سازی", desc: "طراحی ساختار داده، SQL و اتصال سرویس‌های هوش مصنوعی" },
] as const;

export const PROJECTS = [
  { name: "Karban.ir", desc: "پلتفرم تخصصی صنعت ساختمان", url: "https://karban.ir" },
  { name: "Qomif.ir", desc: "کارخانه نوآوری و تور مجازی", url: "https://qomif.ir" },
  { name: "CodeCraft.ir", desc: "آکادمی آموزش برنامه‌نویسی", url: "https://codecraft.ir" },
  { name: "NahanCafe.ir", desc: "هویت دیجیتال کافه‌گالری", url: "https://nahancafe.ir" },
] as const;

export const STACK = [
  { group: "بک‌اند، API و پایگاه داده", items: ["ASP.NET Core", "Laravel", "FastAPI", "SQL Server", "MySQL"] },
  { group: "فرانت‌اند و رابط کاربری", items: ["React.js", "Next.js", "Tailwind CSS"] },
  { group: "داده، OSINT و زیرساخت", items: ["Web Crawling", "AI API", "VPS / Liara"] },
] as const;

export const STEPS = [
  { title: "تحلیل نیازمندی و معماری داده", desc: "بررسی دقیق اهداف محصول، طراحی ساختار بهینه پایگاه داده در SQL Server یا MySQL و تدوین نقشه راه فنی پیش از شروع کدنویسی." },
  { title: "توسعه بک‌اند و RESTful API", desc: "پیاده‌سازی منطق سمت سرور با ASP.NET Core، Laravel یا FastAPI، طراحی APIهای استاندارد و اتصال امن به سرویس‌های بیرونی." },
  { title: "رابط کاربری واکنش‌گرا", desc: "ساخت تجربه کاربری سریع، تمیز و مقیاس‌پذیر با React.js، Next.js و Tailwind CSS و اتصال یکپارچه به لایه API." },
  { title: "علم داده، وب‌خزانی و OSINT", desc: "گردآوری نظام‌مند داده با Python، یکپارچه‌سازی مدل‌های هوش مصنوعی و تحلیل ردپای دیجیتال و جایگاه برند در منابع باز." },
  { title: "کیفیت کد، تست و استقرار", desc: "بازبینی خوانایی و نگهداشت‌پذیری کد، عیب‌یابی دقیق و استقرار پایدار روی VPS و زیرساخت ابری Liara." },
] as const;

export const FA_DIGITS = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)] ?? d);
