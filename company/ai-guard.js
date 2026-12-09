// /ai/v1/chat/completions 的請求檢查：只放行指定模型、限制 max_tokens 與訊息數，通過才轉給 vLLM。
// 允許值由 nginx.conf 的 $ai_model、$ai_max_tokens、$ai_max_messages 設定。
const ALLOWED_KEYS = ['model', 'messages', 'stream', 'max_tokens', 'temperature', 'top_p']
const ALLOWED_ROLES = ['system', 'user', 'assistant']

function reject(r, status, message) {
  r.headersOut['Content-Type'] = 'application/json'
  r.return(status, JSON.stringify({ error: { message } }))
}

function isValidMessage(m) {
  return !!m && typeof m.content === 'string' && ALLOWED_ROLES.indexOf(m.role) !== -1
}

function validate(r, body) {
  const maxTokens = Number(r.variables.ai_max_tokens)
  const maxMessages = Number(r.variables.ai_max_messages)
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'body must be a JSON object'
  }
  const extra = Object.keys(body).filter(k => ALLOWED_KEYS.indexOf(k) === -1)
  if (extra.length) return 'unsupported fields: ' + extra.join(', ')
  if (body.model !== r.variables.ai_model) return 'model not allowed'
  if (!Number.isInteger(body.max_tokens) || body.max_tokens < 1 || body.max_tokens > maxTokens) {
    return 'max_tokens must be an integer between 1 and ' + maxTokens
  }
  if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > maxMessages) {
    return 'messages must contain 1 to ' + maxMessages + ' items'
  }
  if (!body.messages.every(isValidMessage)) {
    return 'each message needs a role (system/user/assistant) and string content'
  }
  return ''
}

function check(r) {
  if (r.requestText === undefined) {
    reject(r, 413, 'request body too large')
    return
  }
  let body
  try {
    body = JSON.parse(r.requestText)
  } catch (e) {
    reject(r, 400, 'invalid JSON')
    return
  }
  const error = validate(r, body)
  if (error) {
    reject(r, 400, error)
    return
  }
  r.internalRedirect('/_vllm')
}

export default { check }
