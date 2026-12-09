import exampleData from 'simple-mind-map/example/exampleData'
import { isCompanyBuild } from './companyAi'

// 上游預設心智圖與新增節點的文字寫死簡體，公司版改用繁體
const ZH_TW_TEXT = {
  根节点: '根節點',
  二级节点: '二級節點',
  分支主题: '分支主題',
  概要: '摘要'
}

const translate = text => ZH_TW_TEXT[text] || text

const translateGeneralization = g =>
  Array.isArray(g)
    ? g.map(translateGeneralization)
    : { ...g, text: translate(g.text) }

const translateNode = node => ({
  ...node,
  data: {
    ...node.data,
    text: translate(node.data.text),
    ...(node.data.generalization
      ? { generalization: translateGeneralization(node.data.generalization) }
      : {})
  },
  children: (node.children || []).map(translateNode)
})

export const defaultMapData = isCompanyBuild
  ? { ...exampleData, root: translateNode(exampleData.root) }
  : exampleData

export const nodeTextOptions = isCompanyBuild
  ? {
      defaultInsertSecondLevelNodeText: ZH_TW_TEXT['二级节点'],
      defaultInsertBelowSecondLevelNodeText: ZH_TW_TEXT['分支主题'],
      defaultGeneralizationText: ZH_TW_TEXT['概要']
    }
  : {}
