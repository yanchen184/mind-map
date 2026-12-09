// 公司版 AI 設定，值來自 web/.env。未設定 VUE_APP_AI_PROXY_API 時為 null，維持上游行為。
const proxyApi = process.env.VUE_APP_AI_PROXY_API

export const managedAi = proxyApi
  ? {
      api: proxyApi,
      model: process.env.VUE_APP_AI_MODEL,
      label: process.env.VUE_APP_AI_MODEL_LABEL,
      maxTokens: Number(process.env.VUE_APP_AI_MAX_TOKENS) || 4096
    }
  : null

export const defaultLang = process.env.VUE_APP_DEFAULT_LANG || 'zh'

// 公司內網版：關掉會連到外部網站的入口（下載客戶端、GitHub、官網）
export const isCompanyBuild = process.env.VUE_APP_COMPANY_BUILD === 'true'
// 公司版頂部「回大廳」連結；未設定時不顯示
export const hubUrl = process.env.VUE_APP_HUB_URL || ''
