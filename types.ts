
export interface MaterialPart {
  id: string;
  name: string;      // 零件名稱 (例如：天蓋)
  specs: string;     // 零件規格 (例如：0.7*530*958.5)
  baseQty: number;   // 單個型號需要的零件基準數量
}

export interface ProductModel {
  id: string;
  modelName: string; // 型號名稱 (例如：3尺2抽矮櫃(900*450*740))
  parts: MaterialPart[];
}

export interface CustomOrder {
  id: string;
  category: string;
  length: string;
  depth: string;
  price: string;
  timestamp: string;
}

export enum TabType {
  MATERIAL = 'MATERIAL',
  CUSTOM = 'CUSTOM'
}
