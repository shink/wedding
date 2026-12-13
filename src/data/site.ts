// 站点全局配置：所有需要替换的文案与信息集中在这里，
// 换照片 / 改日期 / 改名字 / 改流程，只需改这一个文件。

export interface Person {
  zh: string
  en: string
  initial: string
}

export interface ScheduleItem {
  time: string
  title: string
  desc: string
}

export interface StoryItem {
  year: string
  title: string
  text: string
}

export interface MapConfig {
  amapKey: string
  securityJsCode: string
  lng: number
  lat: number
}

export interface Site {
  groom: Person
  bride: Person
  weddingTime: string
  venue: { name: string; address: string }
  map: MapConfig
  schedule: ScheduleItem[]
  story: StoryItem[]
}

export const site: Site = {
  groom: { zh: '吉元昊', en: 'YUANHAO', initial: 'J' },
  bride: { zh: '张潇丹', en: 'XIAODAN', initial: 'Z' },

  // 婚礼时间（ISO 格式，含时区）。当前 11:00 为占位，请改成实际仪式时间。
  weddingTime: '2027-01-23T11:00:00+08:00',

  // 场地信息
  venue: {
    name: '悦季花园酒店',
    address: '山东省滨州市博兴县兴博三路',
  },

  // 高德地图：Key 与安全密钥是前端 JS API 凭证（客户端可见，靠“域名白名单”保护）。
  // 本地从 .env.local 读取；GitHub Actions 构建时从 Secrets 注入（见 deploy.yml）。
  map: {
    amapKey: import.meta.env.VITE_AMAP_KEY ?? '',
    securityJsCode: import.meta.env.VITE_AMAP_SECURITY_JS_CODE ?? '',
    // 场地坐标（GCJ-02，已由新人确认）
    lng: 118.192802,
    lat: 37.143401,
  },

  // 婚礼当天流程（时间与项目均为占位，请按实际情况修改）
  schedule: [
    { time: '10:30', title: '宾客签到', desc: '欢迎茶歇，签到留影' },
    { time: '11:00', title: '结婚仪式', desc: '交换戒指、宣读誓言' },
    { time: '12:00', title: '合影留念', desc: '与亲友合影留念' },
    { time: '12:30', title: '婚宴午宴', desc: '正式用餐，敬酒答谢' },
  ],

  // 新人故事（文案为占位，可替换成真实经历；时间线已按实际情况设定）
  story: [
    { year: '2024', title: '初次相遇', text: '占位文案：工作后的一次机缘让我们相遇，彼此的世界从此多了一个人。' },
    { year: '2025', title: '相知相恋', text: '占位文案：从相识到相知，我们慢慢走进彼此的生活。' },
    { year: '2026', title: '求婚', text: '占位文案：一句“愿意嫁给我吗”，开启了人生的新篇章。' },
    { year: '2027', title: '结婚', text: '占位文案：我们结婚啦，未来想和你一起走下去。' },
  ],
}

// 根据 ISO 时间返回「2027年1月23日」和「星期六」
export function weddingDateParts(iso: string): { date: string; weekday: string } {
  const d = new Date(iso)
  const date = new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d)
  const weekday = new Intl.DateTimeFormat('zh-CN', { weekday: 'long' }).format(d)
  return { date, weekday }
}