import en from './en_us'
import zh from './zh_cn'
import zhtw from './zh_tw'
import vi from './vi_vn'
import elementEn from 'element-ui/lib/locale/lang/en'
import elementZh from 'element-ui/lib/locale/lang/zh-CN'
import elementZhtw from 'element-ui/lib/locale/lang/zh-TW'
import elementVi from 'element-ui/lib/locale/lang/vi'

// 合併 Element UI 內建文字（確定、取消等），讓元件跟著介面語言切換
export default {
  zh: { ...elementZh, ...zh },
  zhtw: { ...elementZhtw, ...zhtw },
  en: { ...elementEn, ...en },
  vi: { ...elementVi, ...vi }
}
