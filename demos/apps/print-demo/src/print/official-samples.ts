/**
 * 打印平台 demos/apps/vue3 官方示例模板的本地副本。
 * 抽取来源：demos/apps/vue3/src/templates.js 的 SAMPLES；抽取日期：2026-12-26（示例数据已脱敏）。
 * 运行时不依赖打印平台仓库；不要手工修改本文件内容。
 */
import type { PrintBusinessField, TemplateData, MultiPageTemplateData } from '@worm-print-platform/canvas/vue3'

export interface OfficialSample {
  id: string
  name: string
  fields: PrintBusinessField[]
  data: Record<string, unknown>
  template: TemplateData | MultiPageTemplateData
}

export const OFFICIAL_SAMPLES: Record<string, OfficialSample> = {
  "express": {
    "id": "express-waybill",
    "name": "快递电子面单",
    "fields": [
      {
        "id": "ew-1",
        "fieldKey": "express",
        "fieldLabel": "快递公司",
        "fieldType": "string",
        "sortOrder": 1
      },
      {
        "id": "ew-2",
        "fieldKey": "express.company",
        "fieldLabel": "公司名称",
        "fieldType": "string",
        "sortOrder": 2
      },
      {
        "id": "ew-3",
        "fieldKey": "express.product",
        "fieldLabel": "产品类型",
        "fieldType": "string",
        "sortOrder": 3
      },
      {
        "id": "ew-4",
        "fieldKey": "express.hotline",
        "fieldLabel": "客服热线",
        "fieldType": "string",
        "sortOrder": 4
      },
      {
        "id": "ew-5",
        "fieldKey": "waybill",
        "fieldLabel": "运单信息",
        "fieldType": "string",
        "sortOrder": 5
      },
      {
        "id": "ew-6",
        "fieldKey": "waybill.no",
        "fieldLabel": "运单号",
        "fieldType": "string",
        "sortOrder": 6
      },
      {
        "id": "ew-7",
        "fieldKey": "waybill.qrcode",
        "fieldLabel": "查件二维码",
        "fieldType": "string",
        "sortOrder": 7
      },
      {
        "id": "ew-8",
        "fieldKey": "waybill.goodsName",
        "fieldLabel": "托寄物",
        "fieldType": "string",
        "sortOrder": 8
      },
      {
        "id": "ew-9",
        "fieldKey": "waybill.weight",
        "fieldLabel": "重量（kg）",
        "fieldType": "number",
        "sortOrder": 9
      },
      {
        "id": "ew-10",
        "fieldKey": "waybill.count",
        "fieldLabel": "件数",
        "fieldType": "number",
        "sortOrder": 10
      },
      {
        "id": "ew-11",
        "fieldKey": "waybill.remark",
        "fieldLabel": "备注",
        "fieldType": "string",
        "sortOrder": 11
      },
      {
        "id": "ew-12",
        "fieldKey": "waybill.printedAt",
        "fieldLabel": "打印时间",
        "fieldType": "string",
        "sortOrder": 12
      },
      {
        "id": "ew-13",
        "fieldKey": "waybill.destCode",
        "fieldLabel": "目的地代码",
        "fieldType": "string",
        "sortOrder": 13
      },
      {
        "id": "ew-14",
        "fieldKey": "sender",
        "fieldLabel": "寄件方",
        "fieldType": "string",
        "sortOrder": 14
      },
      {
        "id": "ew-15",
        "fieldKey": "sender.name",
        "fieldLabel": "寄件人",
        "fieldType": "string",
        "sortOrder": 15
      },
      {
        "id": "ew-16",
        "fieldKey": "sender.phone",
        "fieldLabel": "寄件电话",
        "fieldType": "string",
        "sortOrder": 16
      },
      {
        "id": "ew-17",
        "fieldKey": "sender.province",
        "fieldLabel": "寄件省份",
        "fieldType": "string",
        "sortOrder": 17
      },
      {
        "id": "ew-18",
        "fieldKey": "sender.city",
        "fieldLabel": "寄件城市",
        "fieldType": "string",
        "sortOrder": 18
      },
      {
        "id": "ew-19",
        "fieldKey": "sender.address",
        "fieldLabel": "寄件地址",
        "fieldType": "string",
        "sortOrder": 19
      },
      {
        "id": "ew-20",
        "fieldKey": "receiver",
        "fieldLabel": "收件方",
        "fieldType": "string",
        "sortOrder": 20
      },
      {
        "id": "ew-21",
        "fieldKey": "receiver.name",
        "fieldLabel": "收件人",
        "fieldType": "string",
        "sortOrder": 21
      },
      {
        "id": "ew-22",
        "fieldKey": "receiver.phone",
        "fieldLabel": "收件电话",
        "fieldType": "string",
        "sortOrder": 22
      },
      {
        "id": "ew-23",
        "fieldKey": "receiver.province",
        "fieldLabel": "收件省份",
        "fieldType": "string",
        "sortOrder": 23
      },
      {
        "id": "ew-24",
        "fieldKey": "receiver.city",
        "fieldLabel": "收件城市",
        "fieldType": "string",
        "sortOrder": 24
      },
      {
        "id": "ew-25",
        "fieldKey": "receiver.district",
        "fieldLabel": "收件区县",
        "fieldType": "string",
        "sortOrder": 25
      },
      {
        "id": "ew-26",
        "fieldKey": "receiver.address",
        "fieldLabel": "收件地址",
        "fieldType": "string",
        "sortOrder": 26
      }
    ],
    "data": {
      "express": {
        "company": "示例机构（虚构）",
        "product": "标准快递",
        "hotline": "000-00000000"
      },
      "waybill": {
        "no": "示例运单号-0013",
        "qrcode": "FAKE-QR-CODE-0000",
        "goodsName": "数码配件",
        "weight": 1.2,
        "count": 2,
        "remark": "示例备注（虚构）",
        "printedAt": "XXXX-XX-XX XX:XX",
        "destCode": "示例分拣码-0014"
      },
      "sender": {
        "name": "某先生",
        "phone": "000-00000000",
        "province": "示例省",
        "city": "示例市",
        "address": "示例地址（虚构）"
      },
      "receiver": {
        "name": "某先生",
        "phone": "000-00000000",
        "province": "示例省",
        "city": "示例市",
        "district": "示例区",
        "address": "示例地址（虚构）"
      }
    },
    "template": {
      "unit": "mm",
      "paperSize": "CUSTOM",
      "orientation": "portrait",
      "customWidth": 100,
      "customHeight": 150,
      "margins": {
        "top": 5,
        "right": 5,
        "bottom": 5,
        "left": 5
      },
      "header": {
        "height": 0,
        "elements": []
      },
      "footer": {
        "height": 0,
        "elements": []
      },
      "watermark": {},
      "elements": [
        {
          "id": "ew-1",
          "type": "text",
          "options": {
            "left": 0,
            "top": 0,
            "width": 60,
            "height": 6,
            "formatter": "{express.company}",
            "fontSize": 13,
            "fontWeight": "bold",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-2",
          "type": "text",
          "options": {
            "left": 60,
            "top": 0,
            "width": 30,
            "height": 6,
            "formatter": "{express.product}",
            "fontSize": 10,
            "textAlign": "right",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-3",
          "type": "barcode",
          "options": {
            "left": 0,
            "top": 6.5,
            "width": 90,
            "height": 13,
            "barHeight": 13,
            "formatter": "{waybill.no}",
            "barcodeType": "code128",
            "barWidth": 2,
            "printerDpi": 203,
            "hideTitle": false
          },
          "printElementType": {
            "type": "barcode",
            "title": "条形码"
          }
        },
        {
          "id": "ew-4",
          "type": "text",
          "options": {
            "left": 0,
            "top": 21,
            "width": 90,
            "height": 4.5,
            "formatter": "收件人   {receiver.name}   {receiver.phone}",
            "fontSize": 11,
            "fontWeight": "bold",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-5",
          "type": "longText",
          "options": {
            "left": 0,
            "top": 25.5,
            "width": 90,
            "height": 10,
            "formatter": "{receiver.province}{receiver.city}{receiver.district}{receiver.address}",
            "fontSize": 9,
            "lineHeight": 13
          },
          "printElementType": {
            "type": "longText",
            "title": "长文"
          }
        },
        {
          "id": "ew-6",
          "type": "hline",
          "options": {
            "left": 0,
            "top": 36,
            "width": 90,
            "height": 0.2,
            "borderWidth": 0.4,
            "borderColor": "#bbbbbb"
          },
          "printElementType": {
            "type": "hline",
            "title": "横线"
          }
        },
        {
          "id": "ew-7",
          "type": "text",
          "options": {
            "left": 0,
            "top": 37,
            "width": 90,
            "height": 4,
            "formatter": "寄件人   {sender.name}   {sender.phone}",
            "fontSize": 9,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-8",
          "type": "longText",
          "options": {
            "left": 0,
            "top": 41,
            "width": 90,
            "height": 8,
            "formatter": "{sender.province}{sender.city}{sender.address}",
            "fontSize": 8,
            "color": "#444444",
            "lineHeight": 12
          },
          "printElementType": {
            "type": "longText",
            "title": "长文"
          }
        },
        {
          "id": "ew-9",
          "type": "hline",
          "options": {
            "left": 0,
            "top": 50,
            "width": 90,
            "height": 0.2,
            "borderWidth": 0.4,
            "borderColor": "#bbbbbb"
          },
          "printElementType": {
            "type": "hline",
            "title": "横线"
          }
        },
        {
          "id": "ew-10",
          "type": "qrcode",
          "options": {
            "left": 0,
            "top": 52,
            "width": 24,
            "height": 18,
            "formatter": "{waybill.qrcode}",
            "qrCodeLevel": "M"
          },
          "printElementType": {
            "type": "qrcode",
            "title": "二维码"
          }
        },
        {
          "id": "ew-11",
          "type": "text",
          "options": {
            "left": 27,
            "top": 52,
            "width": 63,
            "height": 4.5,
            "formatter": "托寄物：{waybill.goodsName}",
            "fontSize": 9,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-12",
          "type": "text",
          "options": {
            "left": 27,
            "top": 56.5,
            "width": 63,
            "height": 4.5,
            "formatter": "重量：{waybill.weight} kg   件数：{waybill.count}",
            "fontSize": 9,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-13",
          "type": "text",
          "options": {
            "left": 27,
            "top": 61,
            "width": 63,
            "height": 4.5,
            "formatter": "备注：{waybill.remark}",
            "fontSize": 9,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-14",
          "type": "text",
          "options": {
            "left": 27,
            "top": 65.5,
            "width": 63,
            "height": 4.5,
            "formatter": "签收人：____________",
            "fontSize": 9,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-15",
          "type": "hline",
          "options": {
            "left": 0,
            "top": 71,
            "width": 90,
            "height": 0.2,
            "borderWidth": 0.4,
            "borderColor": "#dddddd"
          },
          "printElementType": {
            "type": "hline",
            "title": "横线"
          }
        },
        {
          "id": "ew-16",
          "type": "text",
          "options": {
            "left": 0,
            "top": 72,
            "width": 90,
            "height": 4,
            "formatter": "打印时间：{waybill.printedAt}",
            "fontSize": 8,
            "color": "#666666",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-17",
          "type": "text",
          "options": {
            "left": 0,
            "top": 76,
            "width": 90,
            "height": 4,
            "formatter": "客服热线：{express.hotline}",
            "fontSize": 8,
            "color": "#666666",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-18",
          "type": "text",
          "options": {
            "left": 0,
            "top": 82,
            "width": 90,
            "height": 16,
            "formatter": "{waybill.destCode}",
            "fontSize": 22,
            "fontWeight": "bold",
            "textAlign": "center",
            "verticalAlign": "middle",
            "borderWidth": 0.6,
            "borderColor": "#333333"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-19",
          "type": "text",
          "options": {
            "left": 0,
            "top": 99,
            "width": 90,
            "height": 4,
            "formatter": "收件人存根联   {express.company}",
            "fontSize": 7.5,
            "color": "#999999",
            "textAlign": "center",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-20",
          "type": "hline",
          "options": {
            "left": 0,
            "top": 108,
            "width": 90,
            "height": 0.2,
            "borderWidth": 0.4,
            "borderColor": "#dddddd"
          },
          "printElementType": {
            "type": "hline",
            "title": "横线"
          }
        },
        {
          "id": "ew-21",
          "type": "text",
          "options": {
            "left": 0,
            "top": 110,
            "width": 90,
            "height": 6,
            "formatter": "签收时间：______年____月____日",
            "fontSize": 9,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-22",
          "type": "text",
          "options": {
            "left": 0,
            "top": 117,
            "width": 90,
            "height": 6,
            "formatter": "派件员：__________     收件人签收：__________",
            "fontSize": 9,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "ew-23",
          "type": "text",
          "options": {
            "left": 0,
            "top": 126,
            "width": 90,
            "height": 5,
            "formatter": "本联为收件人存根，请核对包裹完好后再签收",
            "fontSize": 8,
            "color": "#999999",
            "textAlign": "center",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        }
      ]
    }
  },
  "label": {
    "id": "weight-label",
    "name": "称签打印",
    "fields": [
      {
        "id": "wl-1",
        "fieldKey": "shop",
        "fieldLabel": "门店信息",
        "fieldType": "string",
        "sortOrder": 1
      },
      {
        "id": "wl-2",
        "fieldKey": "shop.name",
        "fieldLabel": "门店名称",
        "fieldType": "string",
        "sortOrder": 2
      },
      {
        "id": "wl-3",
        "fieldKey": "shop.code",
        "fieldLabel": "门店编码",
        "fieldType": "string",
        "sortOrder": 3
      },
      {
        "id": "wl-4",
        "fieldKey": "product",
        "fieldLabel": "商品信息",
        "fieldType": "string",
        "sortOrder": 4
      },
      {
        "id": "wl-5",
        "fieldKey": "product.name",
        "fieldLabel": "商品名称",
        "fieldType": "string",
        "sortOrder": 5
      },
      {
        "id": "wl-6",
        "fieldKey": "product.unitPrice",
        "fieldLabel": "单价（元/500g）",
        "fieldType": "number",
        "sortOrder": 6
      },
      {
        "id": "wl-7",
        "fieldKey": "product.weight",
        "fieldLabel": "净重（kg）",
        "fieldType": "number",
        "sortOrder": 7
      },
      {
        "id": "wl-8",
        "fieldKey": "product.amount",
        "fieldLabel": "应付金额",
        "fieldType": "number",
        "sortOrder": 8
      },
      {
        "id": "wl-9",
        "fieldKey": "product.barcode",
        "fieldLabel": "商品条码",
        "fieldType": "string",
        "sortOrder": 9
      },
      {
        "id": "wl-10",
        "fieldKey": "product.packedAt",
        "fieldLabel": "包装日期",
        "fieldType": "date",
        "sortOrder": 10
      },
      {
        "id": "wl-11",
        "fieldKey": "product.expireAt",
        "fieldLabel": "保质期至",
        "fieldType": "date",
        "sortOrder": 11
      },
      {
        "id": "wl-12",
        "fieldKey": "product.traceCode",
        "fieldLabel": "追溯码",
        "fieldType": "string",
        "sortOrder": 12
      }
    ],
    "data": {
      "shop": {
        "name": "示例机构（虚构）",
        "code": "示例门店号-0020"
      },
      "product": {
        "name": "散装五常稻花香米",
        "unitPrice": 6.8,
        "weight": 2.35,
        "amount": 15.98,
        "barcode": "0000000000000",
        "packedAt": "XXXX-XX-XX",
        "expireAt": "XXXX-XX-XX",
        "traceCode": "示例追溯码-0021"
      }
    },
    "template": {
      "unit": "mm",
      "paperSize": "LABEL_60X40",
      "orientation": "portrait",
      "margins": {
        "top": 2,
        "right": 2,
        "bottom": 2,
        "left": 2
      },
      "header": {
        "height": 0,
        "elements": []
      },
      "footer": {
        "height": 0,
        "elements": []
      },
      "watermark": {},
      "elements": [
        {
          "id": "wt-1",
          "type": "text",
          "options": {
            "left": 0,
            "top": 0,
            "width": 56,
            "height": 4.2,
            "formatter": "{shop.name}",
            "fontSize": 8,
            "textAlign": "center",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "wt-2",
          "type": "text",
          "options": {
            "left": 0,
            "top": 4.2,
            "width": 56,
            "height": 5.4,
            "formatter": "{product.name}",
            "fontSize": 11,
            "fontWeight": "bold",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "wt-3",
          "type": "text",
          "options": {
            "left": 0,
            "top": 9.6,
            "width": 56,
            "height": 3.9,
            "formatter": "单价 ¥{MONEY(product.unitPrice)} 元/500g",
            "fontSize": 8,
            "color": "#444444"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "wt-4",
          "type": "text",
          "options": {
            "left": 0,
            "top": 13.5,
            "width": 28,
            "height": 4.8,
            "groupId": "wt-weight-price",
            "formatter": "净重 {product.weight} kg",
            "fontSize": 9,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "wt-5",
          "type": "text",
          "options": {
            "left": 28,
            "top": 13.5,
            "width": 28,
            "height": 4.8,
            "groupId": "wt-weight-price",
            "formatter": "¥{MONEY(product.amount)}",
            "fontSize": 12,
            "fontWeight": "bold",
            "color": "#c8211e",
            "textAlign": "right",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "wt-6",
          "type": "hline",
          "options": {
            "left": 0,
            "top": 18.8,
            "width": 56,
            "height": 0.2,
            "borderWidth": 0.4,
            "borderColor": "#9a9a9a"
          },
          "printElementType": {
            "type": "hline",
            "title": "横线"
          }
        },
        {
          "id": "wt-7",
          "type": "barcode",
          "options": {
            "left": 0,
            "top": 19.3,
            "width": 56,
            "height": 7.7,
            "barHeight": 7.7,
            "formatter": "{product.barcode}",
            "barcodeType": "code128",
            "barWidth": 2,
            "printerDpi": 203,
            "hideTitle": false
          },
          "printElementType": {
            "type": "barcode",
            "title": "条形码"
          }
        },
        {
          "id": "wt-8",
          "type": "text",
          "options": {
            "left": 0,
            "top": 27.3,
            "width": 56,
            "height": 3.1,
            "formatter": "包装 {product.packedAt}  保质至 {product.expireAt}",
            "fontSize": 6.5
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "wt-9",
          "type": "text",
          "options": {
            "left": 0,
            "top": 30.4,
            "width": 56,
            "height": 3.2,
            "formatter": "门店 {shop.code}  追溯码 {product.traceCode}",
            "fontSize": 6.5
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        }
      ]
    }
  },
  "receipt": {
    "id": "thermal-receipt",
    "name": "零售小票",
    "fields": [
      {
        "id": "tr-1",
        "fieldKey": "store",
        "fieldLabel": "门店信息",
        "fieldType": "string",
        "sortOrder": 1
      },
      {
        "id": "tr-2",
        "fieldKey": "store.name",
        "fieldLabel": "门店名称",
        "fieldType": "string",
        "sortOrder": 2
      },
      {
        "id": "tr-3",
        "fieldKey": "store.address",
        "fieldLabel": "门店地址",
        "fieldType": "string",
        "sortOrder": 3
      },
      {
        "id": "tr-4",
        "fieldKey": "store.tel",
        "fieldLabel": "门店电话",
        "fieldType": "string",
        "sortOrder": 4
      },
      {
        "id": "tr-5",
        "fieldKey": "order",
        "fieldLabel": "订单信息",
        "fieldType": "string",
        "sortOrder": 5
      },
      {
        "id": "tr-6",
        "fieldKey": "order.no",
        "fieldLabel": "小票号",
        "fieldType": "string",
        "sortOrder": 6
      },
      {
        "id": "tr-7",
        "fieldKey": "order.time",
        "fieldLabel": "交易时间",
        "fieldType": "string",
        "sortOrder": 7
      },
      {
        "id": "tr-8",
        "fieldKey": "order.cashier",
        "fieldLabel": "收银员",
        "fieldType": "string",
        "sortOrder": 8
      },
      {
        "id": "tr-9",
        "fieldKey": "order.payMethod",
        "fieldLabel": "支付方式",
        "fieldType": "string",
        "sortOrder": 9
      },
      {
        "id": "tr-10",
        "fieldKey": "order.paid",
        "fieldLabel": "实付金额",
        "fieldType": "number",
        "sortOrder": 10
      },
      {
        "id": "tr-11",
        "fieldKey": "order.change",
        "fieldLabel": "找零",
        "fieldType": "number",
        "sortOrder": 11
      },
      {
        "id": "tr-12",
        "fieldKey": "order.memberNo",
        "fieldLabel": "会员卡号",
        "fieldType": "string",
        "sortOrder": 12
      },
      {
        "id": "tr-13",
        "fieldKey": "order.points",
        "fieldLabel": "本次积分",
        "fieldType": "number",
        "sortOrder": 13
      },
      {
        "id": "tr-14",
        "fieldKey": "order.total",
        "fieldLabel": "合计金额",
        "fieldType": "number",
        "sortOrder": 14
      },
      {
        "id": "tr-15",
        "fieldKey": "order.qrcode",
        "fieldLabel": "电子发票二维码",
        "fieldType": "string",
        "sortOrder": 15
      },
      {
        "id": "tr-16",
        "fieldKey": "items",
        "fieldLabel": "商品明细",
        "fieldType": "list",
        "sortOrder": 16
      },
      {
        "id": "tr-17",
        "fieldKey": "items.name",
        "fieldLabel": "商品名称",
        "fieldType": "string",
        "sortOrder": 17
      },
      {
        "id": "tr-18",
        "fieldKey": "items.qty",
        "fieldLabel": "数量",
        "fieldType": "number",
        "sortOrder": 18
      },
      {
        "id": "tr-19",
        "fieldKey": "items.price",
        "fieldLabel": "单价",
        "fieldType": "number",
        "sortOrder": 19
      },
      {
        "id": "tr-20",
        "fieldKey": "items.amount",
        "fieldLabel": "金额",
        "fieldType": "number",
        "sortOrder": 20
      }
    ],
    "data": {
      "store": {
        "name": "示例机构（虚构）",
        "address": "示例地址（虚构）",
        "tel": "000-00000000"
      },
      "order": {
        "no": "示例订单号-0049",
        "time": "XXXX-XX-XX XX:XX:XX",
        "cashier": "某先生",
        "payMethod": "示例支付方式",
        "paid": null,
        "change": null,
        "memberNo": "0000 0000 0000",
        "points": null,
        "total": null,
        "qrcode": "FAKE-QR-CODE-0000"
      },
      "items": [
        {
          "name": "饮用天然水 550ml",
          "qty": null,
          "price": null,
          "amount": null
        },
        {
          "name": "红烧牛肉面 桶装",
          "qty": null,
          "price": null,
          "amount": null
        },
        {
          "name": "常温酸奶 205g",
          "qty": null,
          "price": null,
          "amount": null
        },
        {
          "name": "卤香鸡蛋",
          "qty": null,
          "price": null,
          "amount": null
        },
        {
          "name": "辣味豆干 108g",
          "qty": null,
          "price": null,
          "amount": null
        },
        {
          "name": "抽取式面巾纸",
          "qty": null,
          "price": null,
          "amount": null
        }
      ]
    },
    "template": {
      "unit": "mm",
      "paperSize": "THERMAL_80",
      "orientation": "portrait",
      "margins": {
        "top": 3,
        "right": 2,
        "bottom": 3,
        "left": 2
      },
      "header": {
        "height": 0,
        "elements": []
      },
      "footer": {
        "height": 0,
        "elements": []
      },
      "watermark": {},
      "elements": [
        {
          "id": "rc-1",
          "type": "text",
          "options": {
            "left": 0,
            "top": 0,
            "width": 76,
            "height": 6,
            "formatter": "{store.name}",
            "fontSize": 14,
            "fontWeight": "bold",
            "textAlign": "center",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "rc-2",
          "type": "text",
          "options": {
            "left": 0,
            "top": 6,
            "width": 76,
            "height": 4,
            "formatter": "{store.address}",
            "fontSize": 8,
            "textAlign": "center",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "rc-3",
          "type": "text",
          "options": {
            "left": 0,
            "top": 10,
            "width": 76,
            "height": 4,
            "formatter": "服务热线：{store.tel}",
            "fontSize": 8,
            "textAlign": "center",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "rc-4",
          "type": "hline",
          "options": {
            "left": 0,
            "top": 14.5,
            "width": 76,
            "height": 0.2,
            "borderWidth": 0.4,
            "borderColor": "#999999"
          },
          "printElementType": {
            "type": "hline",
            "title": "横线"
          }
        },
        {
          "id": "rc-5",
          "type": "text",
          "options": {
            "left": 0,
            "top": 15.5,
            "width": 44,
            "height": 4,
            "formatter": "单号：{order.no}",
            "fontSize": 8,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "rc-6",
          "type": "text",
          "options": {
            "left": 44,
            "top": 15.5,
            "width": 32,
            "height": 4,
            "formatter": "收银员：{order.cashier}",
            "fontSize": 8,
            "textAlign": "right",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "rc-7",
          "type": "text",
          "options": {
            "left": 0,
            "top": 19.5,
            "width": 76,
            "height": 4,
            "formatter": "交易时间：{order.time}",
            "fontSize": 8,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "rc-8",
          "type": "hline",
          "options": {
            "left": 0,
            "top": 24,
            "width": 76,
            "height": 0.2,
            "borderWidth": 0.4,
            "borderColor": "#999999"
          },
          "printElementType": {
            "type": "hline",
            "title": "横线"
          }
        },
        {
          "id": "rc-12",
          "type": "table",
          "options": {
            "left": 0,
            "top": 25.5,
            "width": 76,
            "height": 45,
            "dataSource": "items",
            "tableColWidths": [
              38,
              12,
              13,
              13
            ],
            "tableDefaultFontSize": 8,
            "tableDefaultPadding": 0.8,
            "tablePagination": {
              "enabled": true
            },
            "tableRows": [
              {
                "id": "row-rc-9",
                "type": "header",
                "height": 6,
                "cells": [
                  {
                    "id": "cell-rc-9-1",
                    "formatter": "商品",
                    "align": "left",
                    "fontWeight": "bold"
                  },
                  {
                    "id": "cell-rc-9-2",
                    "formatter": "数量",
                    "align": "right",
                    "fontWeight": "bold"
                  },
                  {
                    "id": "cell-rc-9-3",
                    "formatter": "单价",
                    "align": "right",
                    "fontWeight": "bold"
                  },
                  {
                    "id": "cell-rc-9-4",
                    "formatter": "金额",
                    "align": "right",
                    "fontWeight": "bold"
                  }
                ]
              },
              {
                "id": "row-rc-10",
                "type": "data",
                "height": 5.5,
                "cells": [
                  {
                    "id": "cell-rc-10-1",
                    "formatter": "{items.name}",
                    "align": "left"
                  },
                  {
                    "id": "cell-rc-10-2",
                    "formatter": "{items.qty}",
                    "align": "right"
                  },
                  {
                    "id": "cell-rc-10-3",
                    "formatter": "{MONEY(items.price)}",
                    "align": "right"
                  },
                  {
                    "id": "cell-rc-10-4",
                    "formatter": "{MONEY(items.amount)}",
                    "align": "right"
                  }
                ]
              },
              {
                "id": "row-rc-11",
                "type": "summary",
                "height": 6,
                "cells": [
                  {
                    "id": "cell-rc-11-1",
                    "formatter": "合计",
                    "align": "left",
                    "fontWeight": "bold"
                  },
                  {
                    "id": "cell-rc-11-2",
                    "formatter": "{SUM(items.qty)}",
                    "align": "right",
                    "fontWeight": "bold"
                  },
                  {
                    "id": "cell-rc-11-3",
                    "formatter": "",
                    "align": "right"
                  },
                  {
                    "id": "cell-rc-11-4",
                    "formatter": "{MONEY(SUM(items.amount))}",
                    "align": "right",
                    "fontWeight": "bold"
                  }
                ]
              }
            ]
          },
          "printElementType": {
            "type": "table",
            "title": "表格"
          }
        },
        {
          "id": "rc-13",
          "type": "text",
          "options": {
            "left": 0,
            "top": 72.5,
            "width": 76,
            "height": 4,
            "formatter": "支付方式：{order.payMethod}",
            "fontSize": 8.5,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "rc-14",
          "type": "text",
          "options": {
            "left": 0,
            "top": 76.5,
            "width": 76,
            "height": 4,
            "formatter": "实付：¥{MONEY(order.paid)}    找零：¥{MONEY(order.change)}",
            "fontSize": 8.5,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "rc-15",
          "type": "text",
          "options": {
            "left": 0,
            "top": 80.5,
            "width": 76,
            "height": 4,
            "formatter": "会员卡号：{order.memberNo}    本次积分：{order.points}",
            "fontSize": 8,
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "rc-16",
          "type": "hline",
          "options": {
            "left": 0,
            "top": 85,
            "width": 76,
            "height": 0.2,
            "borderWidth": 0.4,
            "borderColor": "#999999"
          },
          "printElementType": {
            "type": "hline",
            "title": "横线"
          }
        },
        {
          "id": "rc-17",
          "type": "qrcode",
          "options": {
            "left": 26,
            "top": 86.5,
            "width": 24,
            "height": 24,
            "formatter": "{order.qrcode}",
            "qrCodeLevel": "M"
          },
          "printElementType": {
            "type": "qrcode",
            "title": "二维码"
          }
        },
        {
          "id": "rc-18",
          "type": "text",
          "options": {
            "left": 0,
            "top": 111.5,
            "width": 76,
            "height": 5,
            "formatter": "谢谢惠顾，欢迎下次光临！",
            "fontSize": 10,
            "fontWeight": "bold",
            "textAlign": "center",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "rc-19",
          "type": "text",
          "options": {
            "left": 0,
            "top": 116.5,
            "width": 76,
            "height": 4,
            "formatter": "小票号 {order.no}   {order.time}",
            "fontSize": 7.5,
            "color": "#666666",
            "textAlign": "center",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        },
        {
          "id": "rc-20",
          "type": "text",
          "options": {
            "left": 0,
            "top": 120.5,
            "width": 76,
            "height": 4,
            "formatter": "凭此小票 7 日内可办理退换货",
            "fontSize": 7,
            "color": "#999999",
            "textAlign": "center",
            "verticalAlign": "middle"
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        }
      ]
    }
  },
  "invoice": {
    "id": "payment-request",
    "name": "付款申请单",
    "fields": [
      {
        "id": "pr-1",
        "fieldKey": "applicationNo",
        "fieldLabel": "单据编号",
        "fieldType": "string",
        "sortOrder": 1
      },
      {
        "id": "pr-2",
        "fieldKey": "department",
        "fieldLabel": "申请部门",
        "fieldType": "string",
        "sortOrder": 2
      },
      {
        "id": "pr-3",
        "fieldKey": "applyDate",
        "fieldLabel": "申请日期",
        "fieldType": "date",
        "sortOrder": 3
      },
      {
        "id": "pr-4",
        "fieldKey": "applicant",
        "fieldLabel": "经办人",
        "fieldType": "string",
        "sortOrder": 4
      },
      {
        "id": "pr-5",
        "fieldKey": "attachmentCount",
        "fieldLabel": "附件数量",
        "fieldType": "number",
        "sortOrder": 5
      },
      {
        "id": "pr-6",
        "fieldKey": "payeeName",
        "fieldLabel": "收款单位",
        "fieldType": "string",
        "sortOrder": 6
      },
      {
        "id": "pr-7",
        "fieldKey": "bankName",
        "fieldLabel": "开户银行",
        "fieldType": "string",
        "sortOrder": 7
      },
      {
        "id": "pr-8",
        "fieldKey": "bankAccount",
        "fieldLabel": "开户账号",
        "fieldType": "string",
        "sortOrder": 8
      },
      {
        "id": "pr-9",
        "fieldKey": "taxNumber",
        "fieldLabel": "税号",
        "fieldType": "string",
        "sortOrder": 9
      },
      {
        "id": "pr-10",
        "fieldKey": "projectName",
        "fieldLabel": "项目名称",
        "fieldType": "string",
        "sortOrder": 10
      },
      {
        "id": "pr-11",
        "fieldKey": "contractNo",
        "fieldLabel": "合同号",
        "fieldType": "string",
        "sortOrder": 11
      },
      {
        "id": "pr-12",
        "fieldKey": "contractTotal",
        "fieldLabel": "合同总金额",
        "fieldType": "number",
        "sortOrder": 12
      },
      {
        "id": "pr-13",
        "fieldKey": "paidTotal",
        "fieldLabel": "累计已支付金额",
        "fieldType": "number",
        "sortOrder": 13
      },
      {
        "id": "pr-14",
        "fieldKey": "items",
        "fieldLabel": "付款项目明细",
        "fieldType": "list",
        "sortOrder": 14
      },
      {
        "id": "pr-15",
        "fieldKey": "items.category",
        "fieldLabel": "费用类别",
        "fieldType": "string",
        "sortOrder": 15
      },
      {
        "id": "pr-16",
        "fieldKey": "items.summary",
        "fieldLabel": "付款项目摘要",
        "fieldType": "string",
        "sortOrder": 16
      },
      {
        "id": "pr-17",
        "fieldKey": "items.qty",
        "fieldLabel": "数量",
        "fieldType": "number",
        "sortOrder": 17
      },
      {
        "id": "pr-18",
        "fieldKey": "items.price",
        "fieldLabel": "单价",
        "fieldType": "number",
        "sortOrder": 18
      },
      {
        "id": "pr-19",
        "fieldKey": "items.amount",
        "fieldLabel": "付款金额",
        "fieldType": "number",
        "sortOrder": 19
      },
      {
        "id": "pr-20",
        "fieldKey": "items.paymentMethod",
        "fieldLabel": "付款方式",
        "fieldType": "string",
        "sortOrder": 20
      },
      {
        "id": "pr-21",
        "fieldKey": "items.remark",
        "fieldLabel": "备注",
        "fieldType": "string",
        "sortOrder": 21
      }
    ],
    "data": {
      "applicationNo": "FK-20261105-001",
      "department": "供应链管理部",
      "applyDate": "2026-11-05",
      "applicant": "王威",
      "attachmentCount": 12,
      "payeeName": "上海示例供应链有限公司",
      "bankName": "中国建设银行上海示例支行",
      "bankAccount": "31050123456789012345",
      "taxNumber": "91310115MA1K4XXXXX",
      "projectName": "华东仓储中心设备采购项目",
      "contractNo": "HT-CG-2026-1105",
      "contractTotal": 198000,
      "paidTotal": 100338.75,
      "items": [
        {
          "category": "设备采购",
          "summary": "重型货架首期款",
          "qty": 4,
          "price": 3200,
          "amount": 12800,
          "paymentMethod": "电汇",
          "remark": "合同首期款"
        },
        {
          "category": "设备采购",
          "summary": "重型货架二期款",
          "qty": 4,
          "price": 3200,
          "amount": 12800,
          "paymentMethod": "电汇",
          "remark": "合同首期款"
        },
        {
          "category": "设备采购",
          "summary": "输送线配件采购",
          "qty": 2,
          "price": 4300,
          "amount": 8600,
          "paymentMethod": "电汇",
          "remark": "预付款"
        },
        {
          "category": "设备采购",
          "summary": "输送线配件采购",
          "qty": 2,
          "price": 4300,
          "amount": 8600,
          "paymentMethod": "支票",
          "remark": "货到付款"
        },
        {
          "category": "设备采购",
          "summary": "仓储笼采购款",
          "qty": 20,
          "price": 340,
          "amount": 6800,
          "paymentMethod": "支票",
          "remark": "货到付款"
        },
        {
          "category": "维保物料",
          "summary": "叉车配件采购款",
          "qty": 10,
          "price": 930,
          "amount": 9300,
          "paymentMethod": "现金",
          "remark": "备用金"
        },
        {
          "category": "维保物料",
          "summary": "叉车配件采购款",
          "qty": 10,
          "price": 930,
          "amount": 9300,
          "paymentMethod": "现金",
          "remark": "备用金"
        },
        {
          "category": "费用报销",
          "summary": "现场安装差旅费",
          "qty": 2,
          "price": 1240,
          "amount": 2480,
          "paymentMethod": "电汇",
          "remark": "差旅报销单"
        },
        {
          "category": "费用报销",
          "summary": "打包机设备验收款",
          "qty": 2,
          "price": 10000,
          "amount": 20000,
          "paymentMethod": "电汇",
          "remark": "验收款"
        },
        {
          "category": "费用报销",
          "summary": "打包机设备验收款",
          "qty": 2,
          "price": 10000,
          "amount": 20000,
          "paymentMethod": "承兑",
          "remark": "六个月"
        }
      ]
    },
    "template": {
      "unit": "mm",
      "paperSize": "CUSTOM",
      "orientation": "landscape",
      "margins": {
        "top": 10,
        "right": 10,
        "bottom": 10,
        "left": 10
      },
      "header": {
        "height": 16,
        "elements": [
          {
            "id": "application-no",
            "type": "text",
            "options": {
              "left": 0,
              "top": 0,
              "width": 70,
              "height": 8,
              "formatter": "单据编号：{applicationNo}",
              "fontSize": 9,
              "verticalAlign": "middle"
            },
            "printElementType": {
              "type": "text",
              "title": "文本"
            }
          },
          {
            "id": "title",
            "type": "text",
            "options": {
              "left": 0,
              "top": 0,
              "width": 220,
              "height": 8,
              "formatter": "付款申请单",
              "fontSize": 16,
              "fontWeight": "bold",
              "textAlign": "center",
              "verticalAlign": "middle"
            },
            "printElementType": {
              "type": "text",
              "title": "文本"
            }
          },
          {
            "id": "page-number",
            "type": "text",
            "options": {
              "left": 170,
              "top": 0,
              "width": 50,
              "height": 8,
              "formatter": "第 {pageIndex} 页 / 共 {totalPages} 页",
              "fontSize": 9,
              "textAlign": "right",
              "verticalAlign": "middle"
            },
            "printElementType": {
              "type": "text",
              "title": "文本"
            }
          },
          {
            "id": "department",
            "type": "text",
            "options": {
              "left": 0,
              "top": 8,
              "width": 110,
              "height": 8,
              "formatter": "申请部门：{department}",
              "fontSize": 10,
              "verticalAlign": "middle"
            },
            "printElementType": {
              "type": "text",
              "title": "文本"
            }
          },
          {
            "id": "apply-date",
            "type": "text",
            "options": {
              "left": 110,
              "top": 8,
              "width": 110,
              "height": 8,
              "formatter": "申请日期：{applyDate}",
              "fontSize": 10,
              "textAlign": "right",
              "verticalAlign": "middle"
            },
            "printElementType": {
              "type": "text",
              "title": "文本"
            }
          }
        ]
      },
      "footer": {
        "height": 16,
        "elements": [
          {
            "id": "leader",
            "type": "text",
            "options": {
              "left": 0,
              "top": 4,
              "width": 55,
              "height": 8,
              "formatter": "领导批示：",
              "fontSize": 9,
              "fontWeight": "bold",
              "verticalAlign": "middle"
            },
            "printElementType": {
              "type": "text",
              "title": "文本"
            }
          },
          {
            "id": "finance",
            "type": "text",
            "options": {
              "left": 55,
              "top": 4,
              "width": 55,
              "height": 8,
              "formatter": "财务负责人：",
              "fontSize": 9,
              "fontWeight": "bold",
              "verticalAlign": "middle"
            },
            "printElementType": {
              "type": "text",
              "title": "文本"
            }
          },
          {
            "id": "manager",
            "type": "text",
            "options": {
              "left": 110,
              "top": 4,
              "width": 55,
              "height": 8,
              "formatter": "部门负责人：",
              "fontSize": 9,
              "fontWeight": "bold",
              "verticalAlign": "middle"
            },
            "printElementType": {
              "type": "text",
              "title": "文本"
            }
          },
          {
            "id": "applicant",
            "type": "text",
            "options": {
              "left": 165,
              "top": 4,
              "width": 55,
              "height": 8,
              "formatter": "经办人：{applicant}",
              "fontSize": 9,
              "fontWeight": "bold",
              "verticalAlign": "middle"
            },
            "printElementType": {
              "type": "text",
              "title": "文本"
            }
          }
        ]
      },
      "elements": [
        {
          "id": "payment-table",
          "type": "table",
          "options": {
            "left": 0,
            "top": 0,
            "width": 212,
            "height": 54,
            "dataSource": "items",
            "tableDefaultFontSize": 9,
            "tableDefaultPadding": 1,
            "tableDefaultColor": "#333333",
            "tableColWidths": [
              22,
              29,
              29,
              26,
              26,
              28,
              24,
              28
            ],
            "tableRows": [
              {
                "id": "r1",
                "type": "header",
                "height": 7,
                "cells": [
                  {
                    "id": "c1",
                    "formatter": "收款单位",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c2",
                    "formatter": "{payeeName}",
                    "colspan": 3,
                    "valign": "middle",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c3",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c4",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c5",
                    "formatter": "项目名称",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c6",
                    "formatter": "{projectName}",
                    "colspan": 3,
                    "valign": "middle",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c7",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c8",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  }
                ],
                "repeatOnPage": true
              },
              {
                "id": "r2",
                "type": "header",
                "height": 7,
                "cells": [
                  {
                    "id": "c9",
                    "formatter": "开户银行",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c10",
                    "formatter": "{bankName}",
                    "colspan": 3,
                    "valign": "middle",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c11",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c12",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c13",
                    "formatter": "合同号",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c14",
                    "formatter": "{contractNo}",
                    "colspan": 3,
                    "valign": "middle",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c15",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c16",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  }
                ],
                "repeatOnPage": true
              },
              {
                "id": "r3",
                "type": "header",
                "height": 7,
                "cells": [
                  {
                    "id": "c17",
                    "formatter": "开户账号",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c18",
                    "formatter": "{bankAccount}",
                    "colspan": 3,
                    "valign": "middle",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c19",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c20",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c21",
                    "formatter": "合同总金额",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c22",
                    "formatter": "{MONEY(contractTotal)}",
                    "colspan": 3,
                    "valign": "middle",
                    "align": "right",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c23",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c24",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  }
                ],
                "repeatOnPage": true
              },
              {
                "id": "r4",
                "type": "header",
                "height": 7,
                "cells": [
                  {
                    "id": "c25",
                    "formatter": "税号",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c26",
                    "formatter": "{taxNumber}",
                    "colspan": 3,
                    "valign": "middle",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c27",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c28",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c29",
                    "formatter": "累计已支付金额",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c30",
                    "formatter": "{MONEY(paidTotal)}",
                    "colspan": 3,
                    "valign": "middle",
                    "align": "right",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c31",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c32",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  }
                ],
                "repeatOnPage": true
              },
              {
                "id": "r5",
                "type": "header",
                "height": 8,
                "cells": [
                  {
                    "id": "c33",
                    "formatter": "费用类别",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "backgroundColor": "#f2f2f2",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c34",
                    "formatter": "付款项目摘要",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "backgroundColor": "#f2f2f2",
                    "colspan": 2,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c35",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c36",
                    "formatter": "数量",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "backgroundColor": "#f2f2f2",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c37",
                    "formatter": "单价",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "backgroundColor": "#f2f2f2",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c38",
                    "formatter": "付款金额",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "backgroundColor": "#f2f2f2",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c39",
                    "formatter": "付款方式",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "backgroundColor": "#f2f2f2",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c40",
                    "formatter": "备注",
                    "align": "center",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "backgroundColor": "#f2f2f2",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  }
                ],
                "repeatOnPage": true
              },
              {
                "id": "r6",
                "type": "data",
                "height": 10,
                "cells": [
                  {
                    "id": "c41",
                    "formatter": "{category}",
                    "align": "center",
                    "valign": "middle",
                    "mergeSameValue": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c42",
                    "formatter": "{summary}",
                    "colspan": 2,
                    "valign": "middle",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c43",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c44",
                    "formatter": "{qty}",
                    "align": "center",
                    "valign": "middle",
                    "mergeSameValue": true,
                    "mergeSameValueMode": "hideDuplicate",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c45",
                    "formatter": "{MONEY(price)}",
                    "align": "right",
                    "valign": "middle",
                    "mergeSameValue": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c46",
                    "formatter": "{MONEY(amount)}",
                    "align": "right",
                    "valign": "middle",
                    "mergeSameValue": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c47",
                    "formatter": "{paymentMethod}",
                    "align": "center",
                    "valign": "middle",
                    "mergeSameValue": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c48",
                    "formatter": "{remark}",
                    "align": "center",
                    "valign": "middle",
                    "mergeSameValue": true,
                    "mergeSameValueMode": "hideDuplicate",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  }
                ]
              },
              {
                "id": "r7",
                "type": "subtotal",
                "height": 8,
                "cells": [
                  {
                    "id": "c49",
                    "formatter": "合计金额（本页）",
                    "colspan": 5,
                    "align": "right",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "backgroundColor": "#fafafa",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c50",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c51",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c52",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c53",
                    "merged": true,
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c54",
                    "formatter": "{MONEY(SUM(amount))}",
                    "align": "right",
                    "valign": "middle",
                    "fontWeight": "bold",
                    "backgroundColor": "#fafafa",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c55",
                    "formatter": "",
                    "backgroundColor": "#fafafa",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  },
                  {
                    "id": "c56",
                    "formatter": "",
                    "backgroundColor": "#fafafa",
                    "borders": {
                      "top": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "right": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "bottom": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      },
                      "left": {
                        "width": 0.75,
                        "style": "solid",
                        "color": "#333333"
                      }
                    }
                  }
                ]
              }
            ],
            "tablePagination": {
              "enabled": true
            }
          },
          "printElementType": {
            "type": "table",
            "title": "表格"
          }
        },
        {
          "id": "attachments",
          "type": "text",
          "options": {
            "left": 177.5,
            "top": 41.5,
            "width": 80,
            "height": 5,
            "formatter": "附件单据：{attachmentCount} 张",
            "fontSize": 10,
            "textAlign": "center",
            "verticalAlign": "middle",
            "textFit": "shrink",
            "rotate": 90,
            "fixed": true,
            "pagination": {
              "pageable": false,
              "keepWithNext": false
            }
          },
          "printElementType": {
            "type": "text",
            "title": "文本"
          }
        }
      ],
      "customWidth": 140,
      "customHeight": 240,
      "name": "付款申请单（明细分页与付款方式合并）"
    }
  },
  "healthReport": {
    "id": "health-report",
    "name": "健康体检报告",
    "fields": [
      {
        "id": "hr-1",
        "fieldKey": "report",
        "fieldLabel": "报告信息",
        "fieldType": "string",
        "sortOrder": 1
      },
      {
        "id": "hr-2",
        "fieldKey": "report.org",
        "fieldLabel": "体检机构",
        "fieldType": "string",
        "sortOrder": 2
      },
      {
        "id": "hr-3",
        "fieldKey": "report.no",
        "fieldLabel": "报告编号",
        "fieldType": "string",
        "sortOrder": 3
      },
      {
        "id": "hr-4",
        "fieldKey": "report.name",
        "fieldLabel": "受检人",
        "fieldType": "string",
        "sortOrder": 4
      },
      {
        "id": "hr-5",
        "fieldKey": "report.sex",
        "fieldLabel": "性别",
        "fieldType": "string",
        "sortOrder": 5
      },
      {
        "id": "hr-6",
        "fieldKey": "report.age",
        "fieldLabel": "年龄",
        "fieldType": "string",
        "sortOrder": 6
      },
      {
        "id": "hr-7",
        "fieldKey": "report.examDate",
        "fieldLabel": "体检日期",
        "fieldType": "date",
        "sortOrder": 7
      },
      {
        "id": "hr-8",
        "fieldKey": "report.package",
        "fieldLabel": "体检套餐",
        "fieldType": "string",
        "sortOrder": 8
      },
      {
        "id": "hr-9",
        "fieldKey": "report.doctor",
        "fieldLabel": "总检医师",
        "fieldType": "string",
        "sortOrder": 9
      },
      {
        "id": "hr-10",
        "fieldKey": "report.reviewer",
        "fieldLabel": "审核医师",
        "fieldType": "string",
        "sortOrder": 10
      },
      {
        "id": "hr-11",
        "fieldKey": "summary",
        "fieldLabel": "总检结论",
        "fieldType": "string",
        "sortOrder": 11
      },
      {
        "id": "hr-12",
        "fieldKey": "summary.abnormalCount",
        "fieldLabel": "异常项数",
        "fieldType": "number",
        "sortOrder": 12
      },
      {
        "id": "hr-13",
        "fieldKey": "summary.conclusion",
        "fieldLabel": "结论正文",
        "fieldType": "string",
        "sortOrder": 13
      },
      {
        "id": "hr-14",
        "fieldKey": "summary.advice",
        "fieldLabel": "健康建议",
        "fieldType": "string",
        "sortOrder": 14
      },
      {
        "id": "hr-15",
        "fieldKey": "vitals",
        "fieldLabel": "一般检查",
        "fieldType": "list",
        "sortOrder": 15
      },
      {
        "id": "hr-16",
        "fieldKey": "clinical",
        "fieldLabel": "科室检查",
        "fieldType": "list",
        "sortOrder": 16
      },
      {
        "id": "hr-17",
        "fieldKey": "blood",
        "fieldLabel": "血常规",
        "fieldType": "list",
        "sortOrder": 17
      },
      {
        "id": "hr-18",
        "fieldKey": "blood.item",
        "fieldLabel": "血常规项目",
        "fieldType": "string",
        "sortOrder": 18
      },
      {
        "id": "hr-19",
        "fieldKey": "blood.result",
        "fieldLabel": "血常规结果",
        "fieldType": "string",
        "sortOrder": 19
      },
      {
        "id": "hr-20",
        "fieldKey": "blood.ref",
        "fieldLabel": "血常规参考区间",
        "fieldType": "string",
        "sortOrder": 20
      },
      {
        "id": "hr-21",
        "fieldKey": "chemistry",
        "fieldLabel": "生化检验",
        "fieldType": "list",
        "sortOrder": 21
      },
      {
        "id": "hr-22",
        "fieldKey": "urine",
        "fieldLabel": "尿常规",
        "fieldType": "list",
        "sortOrder": 22
      },
      {
        "id": "hr-23",
        "fieldKey": "imaging",
        "fieldLabel": "影像与心电",
        "fieldType": "list",
        "sortOrder": 23
      },
      {
        "id": "hr-24",
        "fieldKey": "abnormals",
        "fieldLabel": "异常指标汇总",
        "fieldType": "list",
        "sortOrder": 24
      },
      {
        "id": "hr-25",
        "fieldKey": "trends",
        "fieldLabel": "历年趋势",
        "fieldType": "list",
        "sortOrder": 25
      },
      {
        "id": "hr-26",
        "fieldKey": "wbc",
        "fieldLabel": "白细胞分类",
        "fieldType": "list",
        "sortOrder": 26
      },
      {
        "id": "hr-27",
        "fieldKey": "report.title",
        "fieldLabel": "报告标题",
        "fieldType": "string",
        "sortOrder": 27
      },
      {
        "id": "hr-28",
        "fieldKey": "report.date",
        "fieldLabel": "报告日期",
        "fieldType": "date",
        "sortOrder": 28
      },
      {
        "id": "hr-29",
        "fieldKey": "report.phone",
        "fieldLabel": "联系电话",
        "fieldType": "string",
        "sortOrder": 29
      },
      {
        "id": "hr-30",
        "fieldKey": "report.verifyUrl",
        "fieldLabel": "报告验证链接",
        "fieldType": "string",
        "sortOrder": 30
      },
      {
        "id": "hr-31",
        "fieldKey": "vitals.seq",
        "fieldLabel": "序号",
        "fieldType": "number",
        "sortOrder": 31
      },
      {
        "id": "hr-32",
        "fieldKey": "vitals.item",
        "fieldLabel": "检查项目",
        "fieldType": "string",
        "sortOrder": 32
      },
      {
        "id": "hr-33",
        "fieldKey": "vitals.result",
        "fieldLabel": "检查结果",
        "fieldType": "string",
        "sortOrder": 33
      },
      {
        "id": "hr-34",
        "fieldKey": "vitals.unit",
        "fieldLabel": "单位",
        "fieldType": "string",
        "sortOrder": 34
      },
      {
        "id": "hr-35",
        "fieldKey": "vitals.ref",
        "fieldLabel": "参考区间",
        "fieldType": "string",
        "sortOrder": 35
      },
      {
        "id": "hr-36",
        "fieldKey": "vitals.flag",
        "fieldLabel": "异常标记",
        "fieldType": "string",
        "sortOrder": 36
      },
      {
        "id": "hr-37",
        "fieldKey": "clinical.dept",
        "fieldLabel": "检查科室",
        "fieldType": "string",
        "sortOrder": 37
      },
      {
        "id": "hr-38",
        "fieldKey": "clinical.item",
        "fieldLabel": "检查项目",
        "fieldType": "string",
        "sortOrder": 38
      },
      {
        "id": "hr-39",
        "fieldKey": "clinical.result",
        "fieldLabel": "检查结果",
        "fieldType": "string",
        "sortOrder": 39
      },
      {
        "id": "hr-40",
        "fieldKey": "clinical.desc",
        "fieldLabel": "检查描述",
        "fieldType": "string",
        "sortOrder": 40
      },
      {
        "id": "hr-41",
        "fieldKey": "blood.seq",
        "fieldLabel": "序号",
        "fieldType": "number",
        "sortOrder": 41
      },
      {
        "id": "hr-42",
        "fieldKey": "blood.unit",
        "fieldLabel": "单位",
        "fieldType": "string",
        "sortOrder": 42
      },
      {
        "id": "hr-43",
        "fieldKey": "blood.flag",
        "fieldLabel": "异常标记",
        "fieldType": "string",
        "sortOrder": 43
      },
      {
        "id": "hr-44",
        "fieldKey": "chemistry.seq",
        "fieldLabel": "序号",
        "fieldType": "number",
        "sortOrder": 44
      },
      {
        "id": "hr-45",
        "fieldKey": "chemistry.item",
        "fieldLabel": "检验项目",
        "fieldType": "string",
        "sortOrder": 45
      },
      {
        "id": "hr-46",
        "fieldKey": "chemistry.result",
        "fieldLabel": "检验结果",
        "fieldType": "string",
        "sortOrder": 46
      },
      {
        "id": "hr-47",
        "fieldKey": "chemistry.unit",
        "fieldLabel": "单位",
        "fieldType": "string",
        "sortOrder": 47
      },
      {
        "id": "hr-48",
        "fieldKey": "chemistry.ref",
        "fieldLabel": "参考区间",
        "fieldType": "string",
        "sortOrder": 48
      },
      {
        "id": "hr-49",
        "fieldKey": "chemistry.flag",
        "fieldLabel": "异常标记",
        "fieldType": "string",
        "sortOrder": 49
      },
      {
        "id": "hr-50",
        "fieldKey": "urine.seq",
        "fieldLabel": "序号",
        "fieldType": "number",
        "sortOrder": 50
      },
      {
        "id": "hr-51",
        "fieldKey": "urine.item",
        "fieldLabel": "检验项目",
        "fieldType": "string",
        "sortOrder": 51
      },
      {
        "id": "hr-52",
        "fieldKey": "urine.result",
        "fieldLabel": "检验结果",
        "fieldType": "string",
        "sortOrder": 52
      },
      {
        "id": "hr-53",
        "fieldKey": "urine.unit",
        "fieldLabel": "单位",
        "fieldType": "string",
        "sortOrder": 53
      },
      {
        "id": "hr-54",
        "fieldKey": "urine.ref",
        "fieldLabel": "参考区间",
        "fieldType": "string",
        "sortOrder": 54
      },
      {
        "id": "hr-55",
        "fieldKey": "urine.flag",
        "fieldLabel": "异常标记",
        "fieldType": "string",
        "sortOrder": 55
      },
      {
        "id": "hr-56",
        "fieldKey": "imaging.dept",
        "fieldLabel": "检查科室",
        "fieldType": "string",
        "sortOrder": 56
      },
      {
        "id": "hr-57",
        "fieldKey": "imaging.item",
        "fieldLabel": "检查项目",
        "fieldType": "string",
        "sortOrder": 57
      },
      {
        "id": "hr-58",
        "fieldKey": "imaging.result",
        "fieldLabel": "检查结果",
        "fieldType": "string",
        "sortOrder": 58
      },
      {
        "id": "hr-59",
        "fieldKey": "imaging.desc",
        "fieldLabel": "检查描述",
        "fieldType": "string",
        "sortOrder": 59
      },
      {
        "id": "hr-60",
        "fieldKey": "abnormals.dept",
        "fieldLabel": "异常来源",
        "fieldType": "string",
        "sortOrder": 60
      },
      {
        "id": "hr-61",
        "fieldKey": "abnormals.item",
        "fieldLabel": "异常项目",
        "fieldType": "string",
        "sortOrder": 61
      },
      {
        "id": "hr-62",
        "fieldKey": "abnormals.result",
        "fieldLabel": "异常结果",
        "fieldType": "string",
        "sortOrder": 62
      },
      {
        "id": "hr-63",
        "fieldKey": "abnormals.ref",
        "fieldLabel": "参考区间",
        "fieldType": "string",
        "sortOrder": 63
      },
      {
        "id": "hr-64",
        "fieldKey": "abnormals.advice",
        "fieldLabel": "处理建议",
        "fieldType": "string",
        "sortOrder": 64
      },
      {
        "id": "hr-65",
        "fieldKey": "trends.year",
        "fieldLabel": "年份",
        "fieldType": "string",
        "sortOrder": 65
      },
      {
        "id": "hr-66",
        "fieldKey": "trends.ldl",
        "fieldLabel": "低密度脂蛋白",
        "fieldType": "number",
        "sortOrder": 66
      },
      {
        "id": "hr-67",
        "fieldKey": "trends.glucose",
        "fieldLabel": "空腹血糖",
        "fieldType": "number",
        "sortOrder": 67
      },
      {
        "id": "hr-68",
        "fieldKey": "wbc.name",
        "fieldLabel": "白细胞分类",
        "fieldType": "string",
        "sortOrder": 68
      },
      {
        "id": "hr-69",
        "fieldKey": "wbc.value",
        "fieldLabel": "分类占比",
        "fieldType": "number",
        "sortOrder": 69
      }
    ],
    "data": {
      "report": {
        "org": "示例体检中心（虚构）",
        "title": "健康体检报告",
        "no": "TJ-20261105-0011",
        "date": "2026-11-06",
        "examDate": "2026-11-05",
        "name": "某先生",
        "sex": "男",
        "age": "42 岁",
        "phone": "138-0000-0000",
        "package": "企业年度健康体检套餐",
        "doctor": "李医生（虚构）",
        "reviewer": "周医生（虚构）",
        "verifyUrl": "TJ-20261105-VERIFY-0011"
      },
      "summary": {
        "abnormalCount": 5,
        "conclusion": "本次体检共检出 5 项异常：超重（BMI 27.4 kg/m²）、总胆固醇升高（6.28 mmol/L）、甘油三酯升高（2.35 mmol/L）、低密度脂蛋白胆固醇升高（4.12 mmol/L）、空腹血糖升高（7.26 mmol/L）。血常规、尿常规、肝肾功能及影像检查未见明显异常。",
        "advice": "建议控制饮食总热量，减少高脂、高糖及精制碳水摄入，增加蔬菜与膳食纤维；\n每周保持至少 150 分钟中等强度有氧运动，循序渐进减轻体重；\n1 个月内复查血脂、空腹血糖及糖化血红蛋白；\n如出现胸闷、多饮多尿、体重明显下降等不适，请及时至内分泌科或心内科就诊。"
      },
      "vitals": [
        {
          "seq": 1,
          "item": "身高",
          "result": "175",
          "unit": "cm",
          "ref": "—",
          "flag": ""
        },
        {
          "seq": 2,
          "item": "体重",
          "result": "84.0",
          "unit": "kg",
          "ref": "—",
          "flag": ""
        },
        {
          "seq": 3,
          "item": "体重指数 BMI",
          "result": "27.4",
          "unit": "kg/m²",
          "ref": "18.5-23.9",
          "flag": "↑"
        },
        {
          "seq": 4,
          "item": "收缩压",
          "result": "138",
          "unit": "mmHg",
          "ref": "90-139",
          "flag": ""
        },
        {
          "seq": 5,
          "item": "舒张压",
          "result": "88",
          "unit": "mmHg",
          "ref": "60-89",
          "flag": ""
        },
        {
          "seq": 6,
          "item": "脉搏",
          "result": "76",
          "unit": "次/分",
          "ref": "60-100",
          "flag": ""
        }
      ],
      "clinical": [
        {
          "dept": "内科",
          "item": "心肺听诊",
          "result": "未见异常",
          "desc": "双肺呼吸音清，未闻及干湿性啰音；心律齐，各瓣膜听诊区未闻及病理性杂音。"
        },
        {
          "dept": "外科",
          "item": "腹部触诊",
          "result": "未见异常",
          "desc": "腹平软，无压痛及反跳痛，肝脾肋下未触及。"
        },
        {
          "dept": "外科",
          "item": "甲状腺",
          "result": "未见异常",
          "desc": "甲状腺未触及肿大，双侧对称，未闻及血管杂音。"
        },
        {
          "dept": "眼科",
          "item": "眼底检查",
          "result": "未见异常",
          "desc": "双眼视盘边界清，视网膜血管走行正常，未见出血及渗出。"
        },
        {
          "dept": "耳鼻喉科",
          "item": "常规检查",
          "result": "未见异常",
          "desc": "外耳道通畅，鼓膜完整；鼻腔黏膜光滑，咽部无充血。"
        }
      ],
      "blood": [
        {
          "seq": 1,
          "item": "白细胞计数 WBC",
          "result": "6.20",
          "unit": "10⁹/L",
          "ref": "3.5-9.5",
          "flag": ""
        },
        {
          "seq": 2,
          "item": "红细胞计数 RBC",
          "result": "4.82",
          "unit": "10¹²/L",
          "ref": "4.3-5.8",
          "flag": ""
        },
        {
          "seq": 3,
          "item": "血红蛋白 HGB",
          "result": "148",
          "unit": "g/L",
          "ref": "130-175",
          "flag": ""
        },
        {
          "seq": 4,
          "item": "血小板计数 PLT",
          "result": "226",
          "unit": "10⁹/L",
          "ref": "125-350",
          "flag": ""
        },
        {
          "seq": 5,
          "item": "中性粒细胞百分比",
          "result": "62.0",
          "unit": "%",
          "ref": "40-75",
          "flag": ""
        },
        {
          "seq": 6,
          "item": "淋巴细胞百分比",
          "result": "28.5",
          "unit": "%",
          "ref": "20-50",
          "flag": ""
        },
        {
          "seq": 7,
          "item": "单核细胞百分比",
          "result": "6.2",
          "unit": "%",
          "ref": "3-10",
          "flag": ""
        },
        {
          "seq": 8,
          "item": "嗜酸性粒细胞百分比",
          "result": "2.4",
          "unit": "%",
          "ref": "0.4-8.0",
          "flag": ""
        },
        {
          "seq": 9,
          "item": "嗜碱性粒细胞百分比",
          "result": "0.9",
          "unit": "%",
          "ref": "0-1.0",
          "flag": ""
        }
      ],
      "chemistry": [
        {
          "seq": 1,
          "item": "总胆固醇 TC",
          "result": "6.28",
          "unit": "mmol/L",
          "ref": "< 5.20",
          "flag": "↑"
        },
        {
          "seq": 2,
          "item": "甘油三酯 TG",
          "result": "2.35",
          "unit": "mmol/L",
          "ref": "< 1.70",
          "flag": "↑"
        },
        {
          "seq": 3,
          "item": "低密度脂蛋白 LDL-C",
          "result": "4.12",
          "unit": "mmol/L",
          "ref": "< 3.40",
          "flag": "↑"
        },
        {
          "seq": 4,
          "item": "高密度脂蛋白 HDL-C",
          "result": "1.18",
          "unit": "mmol/L",
          "ref": "> 1.00",
          "flag": ""
        },
        {
          "seq": 5,
          "item": "空腹血糖 GLU",
          "result": "7.26",
          "unit": "mmol/L",
          "ref": "3.9-6.1",
          "flag": "↑"
        },
        {
          "seq": 6,
          "item": "糖化血红蛋白 HbA1c",
          "result": "5.8",
          "unit": "%",
          "ref": "4.0-6.0",
          "flag": ""
        },
        {
          "seq": 7,
          "item": "丙氨酸氨基转移酶 ALT",
          "result": "28",
          "unit": "U/L",
          "ref": "9-50",
          "flag": ""
        },
        {
          "seq": 8,
          "item": "天门冬氨酸氨基转移酶 AST",
          "result": "24",
          "unit": "U/L",
          "ref": "15-40",
          "flag": ""
        },
        {
          "seq": 9,
          "item": "血清肌酐 CREA",
          "result": "82",
          "unit": "μmol/L",
          "ref": "57-97",
          "flag": ""
        },
        {
          "seq": 10,
          "item": "尿酸 UA",
          "result": "398",
          "unit": "μmol/L",
          "ref": "208-428",
          "flag": ""
        },
        {
          "seq": 11,
          "item": "尿素 UREA",
          "result": "5.6",
          "unit": "mmol/L",
          "ref": "3.1-8.0",
          "flag": ""
        }
      ],
      "urine": [
        {
          "seq": 1,
          "item": "尿蛋白 PRO",
          "result": "阴性",
          "unit": "—",
          "ref": "阴性",
          "flag": ""
        },
        {
          "seq": 2,
          "item": "尿葡萄糖 GLU",
          "result": "阴性",
          "unit": "—",
          "ref": "阴性",
          "flag": ""
        },
        {
          "seq": 3,
          "item": "尿潜血 BLD",
          "result": "阴性",
          "unit": "—",
          "ref": "阴性",
          "flag": ""
        },
        {
          "seq": 4,
          "item": "尿酮体 KET",
          "result": "阴性",
          "unit": "—",
          "ref": "阴性",
          "flag": ""
        },
        {
          "seq": 5,
          "item": "尿比重 SG",
          "result": "1.018",
          "unit": "—",
          "ref": "1.003-1.030",
          "flag": ""
        },
        {
          "seq": 6,
          "item": "酸碱度 pH",
          "result": "5.6",
          "unit": "—",
          "ref": "4.5-8.0",
          "flag": ""
        },
        {
          "seq": 7,
          "item": "尿白细胞 LEU",
          "result": "阴性",
          "unit": "—",
          "ref": "阴性",
          "flag": ""
        }
      ],
      "imaging": [
        {
          "dept": "放射科",
          "item": "胸部正位片",
          "result": "未见异常",
          "desc": "两肺纹理清晰，未见实质性病变；心影大小形态正常；双侧膈面光滑，肋膈角锐利。"
        },
        {
          "dept": "超声科",
          "item": "腹部彩超",
          "result": "未见异常",
          "desc": "肝、胆、胰、脾、双肾大小形态正常，实质回声均匀，未见占位性病变。"
        },
        {
          "dept": "超声科",
          "item": "甲状腺彩超",
          "result": "未见异常",
          "desc": "甲状腺大小形态正常，实质回声均匀，未见结节。"
        },
        {
          "dept": "心电科",
          "item": "常规心电图",
          "result": "窦性心律",
          "desc": "心率 76 次/分，窦性心律，各导联未见明显 ST-T 改变。"
        }
      ],
      "abnormals": [
        {
          "dept": "生化检验",
          "item": "总胆固醇 TC",
          "result": "6.28 mmol/L ↑",
          "ref": "< 5.20 mmol/L",
          "advice": "控制高胆固醇食物摄入，1 个月后复查血脂。"
        },
        {
          "dept": "生化检验",
          "item": "低密度脂蛋白 LDL-C",
          "result": "4.12 mmol/L ↑",
          "ref": "< 3.40 mmol/L",
          "advice": "减少饱和脂肪摄入，必要时心内科评估调脂治疗。"
        },
        {
          "dept": "生化检验",
          "item": "甘油三酯 TG",
          "result": "2.35 mmol/L ↑",
          "ref": "< 1.70 mmol/L",
          "advice": "限酒、控制精制糖与油脂摄入，规律有氧运动。"
        },
        {
          "dept": "生化检验",
          "item": "空腹血糖 GLU",
          "result": "7.26 mmol/L ↑",
          "ref": "3.9-6.1 mmol/L",
          "advice": "复查空腹血糖及糖化血红蛋白，必要时内分泌科就诊。"
        },
        {
          "dept": "一般检查",
          "item": "体重指数 BMI",
          "result": "27.4 kg/m² ↑",
          "ref": "18.5-23.9 kg/m²",
          "advice": "控制总热量，增加运动，目标 3-6 个月减重 5%-10%。"
        }
      ],
      "trends": [
        {
          "year": "2022",
          "ldl": 3.45,
          "glucose": 5.72
        },
        {
          "year": "2023",
          "ldl": 3.78,
          "glucose": 5.91
        },
        {
          "year": "2024",
          "ldl": 3.95,
          "glucose": 6.35
        },
        {
          "year": "2025",
          "ldl": 4.08,
          "glucose": 6.88
        },
        {
          "year": "2026",
          "ldl": 4.12,
          "glucose": 7.26
        }
      ],
      "wbc": [
        {
          "name": "中性粒",
          "value": 62
        },
        {
          "name": "淋巴",
          "value": 28.5
        },
        {
          "name": "单核",
          "value": 6.2
        },
        {
          "name": "嗜酸",
          "value": 2.4
        },
        {
          "name": "嗜碱",
          "value": 0.9
        }
      ]
    },
    "template": {
      "version": 1,
      "plugins": [
        {
          "id": "@worm-print-platform/echarts",
          "version": "2"
        }
      ],
      "pages": [
        {
          "unit": "mm",
          "paperSize": "A4",
          "orientation": "portrait",
          "name": "封面与总检结论",
          "margins": {
            "top": 10,
            "right": 10,
            "bottom": 10,
            "left": 10
          },
          "header": {
            "height": 14,
            "elements": [
              {
                "id": "hr-17",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 120,
                  "height": 5,
                  "formatter": "{report.org}",
                  "fontSize": 8.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-18",
                "type": "text",
                "options": {
                  "left": 120,
                  "top": 0,
                  "width": 70,
                  "height": 5,
                  "formatter": "{report.no} · {report.name}",
                  "fontSize": 8.5,
                  "color": "#6b7c8f",
                  "textAlign": "right",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-19",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 5,
                  "width": 190,
                  "height": 8,
                  "formatter": "{report.title}",
                  "fontSize": 15,
                  "fontWeight": "bold",
                  "letterSpacing": 3,
                  "textAlign": "center",
                  "verticalAlign": "middle",
                  "color": "#26364a"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-20",
                "type": "hline",
                "options": {
                  "left": 0,
                  "top": 13,
                  "width": 190,
                  "height": 1,
                  "borderWidth": 0.8,
                  "borderColor": "#26364a"
                },
                "printElementType": {
                  "type": "hline",
                  "title": "横线"
                }
              }
            ]
          },
          "footer": {
            "height": 18,
            "elements": [
              {
                "id": "hr-21",
                "type": "hline",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 190,
                  "height": 1,
                  "borderWidth": 0.6,
                  "borderColor": "#dfe6ee"
                },
                "printElementType": {
                  "type": "hline",
                  "title": "横线"
                }
              },
              {
                "id": "hr-22",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 2,
                  "width": 150,
                  "height": 5,
                  "formatter": "本报告仅供健康参考，不作为临床诊断依据；如有不适请及时就医。",
                  "fontSize": 7.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-23",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 8,
                  "width": 150,
                  "height": 5,
                  "formatter": "体检日期：{report.examDate}　总检医师：{report.doctor}　审核：{report.reviewer}",
                  "fontSize": 7.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-24",
                "type": "text",
                "options": {
                  "left": 110,
                  "top": 12,
                  "width": 50,
                  "height": 5,
                  "formatter": "第 {pageIndex} 页 / 共 {totalPages} 页",
                  "fontSize": 8,
                  "color": "#26364a",
                  "textAlign": "right",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-25",
                "type": "qrcode",
                "options": {
                  "left": 168,
                  "top": 1,
                  "width": 16,
                  "height": 16,
                  "formatter": "{report.verifyUrl}"
                },
                "printElementType": {
                  "type": "qrcode",
                  "title": "二维码"
                }
              }
            ]
          },
          "watermark": {},
          "elements": [
            {
              "id": "hr-1",
              "type": "text",
              "options": {
                "left": 0,
                "top": 0,
                "width": 190,
                "height": 7,
                "formatter": "一、受检人信息",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-6",
              "type": "table",
              "options": {
                "left": 0,
                "top": 8,
                "width": 190,
                "height": 32,
                "tableColWidths": [
                  24,
                  71,
                  24,
                  71
                ],
                "tableDefaultFontSize": 9,
                "tableDefaultPadding": 1,
                "tablePagination": {
                  "enabled": false
                },
                "tableRows": [
                  {
                    "id": "row-hr-2",
                    "type": "header",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-2-1",
                        "formatter": "姓名",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-2-2",
                        "formatter": "{report.name}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-2-3",
                        "formatter": "性别",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-2-4",
                        "formatter": "{report.sex}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      }
                    ]
                  },
                  {
                    "id": "row-hr-3",
                    "type": "header",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-3-1",
                        "formatter": "年龄",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-3-2",
                        "formatter": "{report.age}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-3-3",
                        "formatter": "体检日期",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-3-4",
                        "formatter": "{report.examDate}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      }
                    ]
                  },
                  {
                    "id": "row-hr-4",
                    "type": "header",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-4-1",
                        "formatter": "报告编号",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-4-2",
                        "formatter": "{report.no}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-4-3",
                        "formatter": "联系电话",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-4-4",
                        "formatter": "{report.phone}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      }
                    ]
                  },
                  {
                    "id": "row-hr-5",
                    "type": "header",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-5-1",
                        "formatter": "体检套餐",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-5-2",
                        "formatter": "{report.package}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-5-3",
                        "formatter": "总检医师",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-5-4",
                        "formatter": "{report.doctor}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      }
                    ]
                  }
                ]
              },
              "printElementType": {
                "type": "table",
                "title": "表格"
              }
            },
            {
              "id": "hr-7",
              "type": "text",
              "options": {
                "left": 0,
                "top": 44,
                "width": 190,
                "height": 7,
                "formatter": "二、总检结论",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-8",
              "type": "longText",
              "options": {
                "left": 0,
                "top": 52,
                "width": 190,
                "height": 46,
                "formatter": "{summary.conclusion}",
                "fontSize": 9,
                "lineHeight": 14,
                "color": "#26364a",
                "keepLineBreaks": true,
                "wordWrap": true,
                "borderWidth": 0.5,
                "borderColor": "#dfe6ee",
                "contentPaddingLeft": 2
              },
              "printElementType": {
                "type": "longText",
                "title": "长文"
              }
            },
            {
              "id": "hr-9",
              "type": "text",
              "options": {
                "left": 0,
                "top": 102,
                "width": 190,
                "height": 7,
                "formatter": "三、健康建议",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-10",
              "type": "longText",
              "options": {
                "left": 0,
                "top": 110,
                "width": 190,
                "height": 34,
                "formatter": "{summary.advice}",
                "fontSize": 9,
                "lineHeight": 14,
                "color": "#26364a",
                "keepLineBreaks": true,
                "wordWrap": true,
                "borderWidth": 0.5,
                "borderColor": "#dfe6ee",
                "contentPaddingLeft": 2
              },
              "printElementType": {
                "type": "longText",
                "title": "长文"
              }
            },
            {
              "id": "hr-11",
              "type": "text",
              "options": {
                "left": 0,
                "top": 148,
                "width": 190,
                "height": 7,
                "formatter": "四、异常指标汇总（共 {summary.abnormalCount} 项）",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-15",
              "type": "table",
              "options": {
                "left": 0,
                "top": 156,
                "width": 190,
                "height": 23,
                "dataSource": "abnormals",
                "tableColWidths": [
                  22,
                  50,
                  34,
                  30,
                  54
                ],
                "tableDefaultFontSize": 8.5,
                "tableDefaultPadding": 1,
                "tablePagination": {
                  "enabled": true
                },
                "tableRows": [
                  {
                    "id": "row-hr-12",
                    "type": "header",
                    "height": 8,
                    "repeatOnPage": true,
                    "cells": [
                      {
                        "id": "cell-hr-12-1",
                        "formatter": "科室",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-12-2",
                        "formatter": "异常项目",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-12-3",
                        "formatter": "本次结果",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-12-4",
                        "formatter": "参考区间",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-12-5",
                        "formatter": "处理建议",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      }
                    ]
                  },
                  {
                    "id": "row-hr-13",
                    "type": "data",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-13-1",
                        "formatter": "{abnormals.dept}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-13-2",
                        "formatter": "{abnormals.item}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-13-3",
                        "formatter": "{abnormals.result}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "color": "#d0453b",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "cell-hr-13-4",
                        "formatter": "{abnormals.ref}",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-13-5",
                        "formatter": "{abnormals.advice}",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1
                      }
                    ]
                  },
                  {
                    "id": "row-hr-14",
                    "type": "summary",
                    "height": 7,
                    "cells": [
                      {
                        "id": "cell-hr-14-1",
                        "formatter": "合计：{summary.abnormalCount} 项异常，详见各专项页",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "colspan": 5,
                        "fontWeight": "bold"
                      },
                      {
                        "id": "cell-hr-14-2",
                        "merged": true
                      },
                      {
                        "id": "cell-hr-14-3",
                        "merged": true
                      },
                      {
                        "id": "cell-hr-14-4",
                        "merged": true
                      },
                      {
                        "id": "cell-hr-14-5",
                        "merged": true
                      }
                    ]
                  }
                ]
              },
              "printElementType": {
                "type": "table",
                "title": "表格"
              }
            },
            {
              "id": "hr-16",
              "type": "text",
              "options": {
                "left": 0,
                "top": 183,
                "width": 190,
                "height": 6,
                "formatter": "总检医师：{report.doctor}　　审核医师：{report.reviewer}　　报告日期：{report.date}",
                "fontSize": 9,
                "color": "#26364a",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            }
          ]
        },
        {
          "unit": "mm",
          "paperSize": "A4",
          "orientation": "portrait",
          "name": "一般检查",
          "margins": {
            "top": 10,
            "right": 10,
            "bottom": 10,
            "left": 10
          },
          "header": {
            "height": 14,
            "elements": [
              {
                "id": "hr-38",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 120,
                  "height": 5,
                  "formatter": "{report.org}",
                  "fontSize": 8.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-39",
                "type": "text",
                "options": {
                  "left": 120,
                  "top": 0,
                  "width": 70,
                  "height": 5,
                  "formatter": "{report.no} · {report.name}",
                  "fontSize": 8.5,
                  "color": "#6b7c8f",
                  "textAlign": "right",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-40",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 5,
                  "width": 190,
                  "height": 8,
                  "formatter": "{report.title}",
                  "fontSize": 15,
                  "fontWeight": "bold",
                  "letterSpacing": 3,
                  "textAlign": "center",
                  "verticalAlign": "middle",
                  "color": "#26364a"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-41",
                "type": "hline",
                "options": {
                  "left": 0,
                  "top": 13,
                  "width": 190,
                  "height": 1,
                  "borderWidth": 0.8,
                  "borderColor": "#26364a"
                },
                "printElementType": {
                  "type": "hline",
                  "title": "横线"
                }
              }
            ]
          },
          "footer": {
            "height": 18,
            "elements": [
              {
                "id": "hr-42",
                "type": "hline",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 190,
                  "height": 1,
                  "borderWidth": 0.6,
                  "borderColor": "#dfe6ee"
                },
                "printElementType": {
                  "type": "hline",
                  "title": "横线"
                }
              },
              {
                "id": "hr-43",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 2,
                  "width": 150,
                  "height": 5,
                  "formatter": "本报告仅供健康参考，不作为临床诊断依据；如有不适请及时就医。",
                  "fontSize": 7.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-44",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 8,
                  "width": 150,
                  "height": 5,
                  "formatter": "体检日期：{report.examDate}　总检医师：{report.doctor}　审核：{report.reviewer}",
                  "fontSize": 7.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-45",
                "type": "text",
                "options": {
                  "left": 110,
                  "top": 12,
                  "width": 50,
                  "height": 5,
                  "formatter": "第 {pageIndex} 页 / 共 {totalPages} 页",
                  "fontSize": 8,
                  "color": "#26364a",
                  "textAlign": "right",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-46",
                "type": "qrcode",
                "options": {
                  "left": 168,
                  "top": 1,
                  "width": 16,
                  "height": 16,
                  "formatter": "{report.verifyUrl}"
                },
                "printElementType": {
                  "type": "qrcode",
                  "title": "二维码"
                }
              }
            ]
          },
          "watermark": {},
          "elements": [
            {
              "id": "hr-26",
              "type": "text",
              "options": {
                "left": 0,
                "top": 0,
                "width": 190,
                "height": 7,
                "formatter": "一、一般检查 / 体格测量",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-29",
              "type": "table",
              "options": {
                "left": 0,
                "top": 8,
                "width": 190,
                "height": 16,
                "dataSource": "vitals",
                "tableColWidths": [
                  16,
                  52,
                  30,
                  26,
                  44,
                  22
                ],
                "tableDefaultFontSize": 8.5,
                "tableDefaultPadding": 1,
                "tablePagination": {
                  "enabled": true
                },
                "tableRows": [
                  {
                    "id": "row-hr-27",
                    "type": "header",
                    "height": 8,
                    "repeatOnPage": true,
                    "cells": [
                      {
                        "id": "cell-hr-27-1",
                        "formatter": "序号",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-27-2",
                        "formatter": "检查项目",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-27-3",
                        "formatter": "结果",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-27-4",
                        "formatter": "单位",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-27-5",
                        "formatter": "参考区间",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-27-6",
                        "formatter": "提示",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      }
                    ]
                  },
                  {
                    "id": "row-hr-28",
                    "type": "data",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-28-1",
                        "formatter": "{vitals.seq}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-28-2",
                        "formatter": "{vitals.item}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-28-3",
                        "formatter": "{vitals.result}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "right"
                      },
                      {
                        "id": "cell-hr-28-4",
                        "formatter": "{vitals.unit}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-28-5",
                        "formatter": "{vitals.ref}",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-28-6",
                        "formatter": "{vitals.flag}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "center",
                        "color": "#d0453b",
                        "fontWeight": "bold"
                      }
                    ]
                  }
                ]
              },
              "printElementType": {
                "type": "table",
                "title": "表格"
              }
            },
            {
              "id": "hr-30",
              "type": "text",
              "options": {
                "left": 0,
                "top": 28,
                "width": 190,
                "height": 7,
                "formatter": "二、主要指标与参考区间对照",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-31",
              "type": "image",
              "options": {
                "left": 0,
                "top": 36,
                "width": 190,
                "height": 46.7,
                "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%20700%20172%22%20preserveAspectRatio%3D%22none%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22700%22%20height%3D%22172%22%20fill%3D%22%23ffffff%22%2F%3E%3Ctext%20x%3D%228%22%20y%3D%2214%22%20font-size%3D%2211%22%20fill%3D%22%236b7c8f%22%3E%E7%81%B0%E5%B8%A6%E4%B8%BA%E5%8F%82%E8%80%83%E5%8C%BA%E9%97%B4%EF%BC%8C%E5%9C%86%E7%82%B9%E4%B8%BA%E6%9C%AC%E6%AC%A1%E6%B5%8B%E9%87%8F%E5%80%BC%3C%2Ftext%3E%3Ctext%20x%3D%228%22%20y%3D%2244%22%20font-size%3D%2212%22%20fill%3D%22%2326364a%22%3E%E4%BD%93%E9%87%8D%E6%8C%87%E6%95%B0%20BMI%3C%2Ftext%3E%3Cline%20x1%3D%22150%22%20y1%3D%2238%22%20x2%3D%22640%22%20y2%3D%2238%22%20stroke%3D%22%23dfe6ee%22%20stroke-width%3D%2210%22%2F%3E%3Cline%20x1%3D%22280.6195965417868%22%20y1%3D%2238%22%20x2%3D%22471.25360230547557%22%20y2%3D%2238%22%20stroke%3D%22%23e9eff6%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22594.8126801152739%22%20cy%3D%2238%22%20r%3D%228%22%20fill%3D%22%23d0453b%22%2F%3E%3Ctext%20x%3D%22650%22%20y%3D%2243%22%20font-size%3D%2211%22%20fill%3D%22%23d0453b%22%3E27.4%20%E2%86%91%3C%2Ftext%3E%3Ctext%20x%3D%228%22%20y%3D%2290%22%20font-size%3D%2212%22%20fill%3D%22%2326364a%22%3E%E6%94%B6%E7%BC%A9%E5%8E%8B%20mmHg%3C%2Ftext%3E%3Cline%20x1%3D%22150%22%20y1%3D%2284%22%20x2%3D%22640%22%20y2%3D%2284%22%20stroke%3D%22%23dfe6ee%22%20stroke-width%3D%2210%22%2F%3E%3Cline%20x1%3D%22243.03797468354432%22%20y1%3D%2284%22%20x2%3D%22496.3080168776372%22%20y2%3D%2284%22%20stroke%3D%22%23e9eff6%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22491.1392405063292%22%20cy%3D%2284%22%20r%3D%228%22%20fill%3D%22%232e8b6b%22%2F%3E%3Ctext%20x%3D%22650%22%20y%3D%2289%22%20font-size%3D%2211%22%20fill%3D%22%232e8b6b%22%3E138%3C%2Ftext%3E%3Ctext%20x%3D%228%22%20y%3D%22136%22%20font-size%3D%2212%22%20fill%3D%22%2326364a%22%3E%E6%80%BB%E8%83%86%E5%9B%BA%E9%86%87%20mmol%2FL%3C%2Ftext%3E%3Cline%20x1%3D%22150%22%20y1%3D%22130%22%20x2%3D%22640%22%20y2%3D%22130%22%20stroke%3D%22%23dfe6ee%22%20stroke-width%3D%2210%22%2F%3E%3Cline%20x1%3D%22231.31691648822266%22%20y1%3D%22130%22%20x2%3D%22504.1220556745182%22%20y2%3D%22130%22%20stroke%3D%22%23e9eff6%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22648.3940042826554%22%20cy%3D%22130%22%20r%3D%228%22%20fill%3D%22%23d0453b%22%2F%3E%3Ctext%20x%3D%22650%22%20y%3D%22135%22%20font-size%3D%2211%22%20fill%3D%22%23d0453b%22%3E6.28%20%E2%86%91%3C%2Ftext%3E%3C%2Fsvg%3E",
                "borderWidth": 0.5,
                "borderColor": "#dfe6ee"
              },
              "printElementType": {
                "type": "image",
                "title": "图片"
              }
            },
            {
              "id": "hr-32",
              "type": "text",
              "options": {
                "left": 0,
                "top": 86,
                "width": 190,
                "height": 7,
                "formatter": "三、科室检查记录",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-35",
              "type": "table",
              "options": {
                "left": 0,
                "top": 94,
                "width": 190,
                "height": 16,
                "dataSource": "clinical",
                "tableColWidths": [
                  24,
                  36,
                  28,
                  102
                ],
                "tableDefaultFontSize": 8.5,
                "tableDefaultPadding": 1,
                "tablePagination": {
                  "enabled": true
                },
                "tableRows": [
                  {
                    "id": "row-hr-33",
                    "type": "header",
                    "height": 8,
                    "repeatOnPage": true,
                    "cells": [
                      {
                        "id": "cell-hr-33-1",
                        "formatter": "科室",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-33-2",
                        "formatter": "检查项目",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-33-3",
                        "formatter": "结果",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-33-4",
                        "formatter": "检查所见",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      }
                    ]
                  },
                  {
                    "id": "row-hr-34",
                    "type": "data",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-34-1",
                        "formatter": "{clinical.dept}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-34-2",
                        "formatter": "{clinical.item}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-34-3",
                        "formatter": "{clinical.result}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-34-4",
                        "formatter": "{clinical.desc}",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1
                      }
                    ]
                  }
                ]
              },
              "printElementType": {
                "type": "table",
                "title": "表格"
              }
            },
            {
              "id": "hr-36",
              "type": "text",
              "options": {
                "left": 0,
                "top": 114,
                "width": 190,
                "height": 7,
                "formatter": "四、一般检查小结",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-37",
              "type": "longText",
              "options": {
                "left": 0,
                "top": 122,
                "width": 190,
                "height": 24,
                "formatter": "示例健康小结（虚构）",
                "fontSize": 9,
                "lineHeight": 14,
                "color": "#26364a",
                "keepLineBreaks": true,
                "wordWrap": true,
                "borderWidth": 0.5,
                "borderColor": "#dfe6ee",
                "contentPaddingLeft": 2
              },
              "printElementType": {
                "type": "longText",
                "title": "长文"
              }
            }
          ]
        },
        {
          "unit": "mm",
          "paperSize": "A4",
          "orientation": "portrait",
          "name": "血常规",
          "margins": {
            "top": 10,
            "right": 10,
            "bottom": 10,
            "left": 10
          },
          "header": {
            "height": 14,
            "elements": [
              {
                "id": "hr-57",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 120,
                  "height": 5,
                  "formatter": "{report.org}",
                  "fontSize": 8.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-58",
                "type": "text",
                "options": {
                  "left": 120,
                  "top": 0,
                  "width": 70,
                  "height": 5,
                  "formatter": "{report.no} · {report.name}",
                  "fontSize": 8.5,
                  "color": "#6b7c8f",
                  "textAlign": "right",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-59",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 5,
                  "width": 190,
                  "height": 8,
                  "formatter": "{report.title}",
                  "fontSize": 15,
                  "fontWeight": "bold",
                  "letterSpacing": 3,
                  "textAlign": "center",
                  "verticalAlign": "middle",
                  "color": "#26364a"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-60",
                "type": "hline",
                "options": {
                  "left": 0,
                  "top": 13,
                  "width": 190,
                  "height": 1,
                  "borderWidth": 0.8,
                  "borderColor": "#26364a"
                },
                "printElementType": {
                  "type": "hline",
                  "title": "横线"
                }
              }
            ]
          },
          "footer": {
            "height": 18,
            "elements": [
              {
                "id": "hr-61",
                "type": "hline",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 190,
                  "height": 1,
                  "borderWidth": 0.6,
                  "borderColor": "#dfe6ee"
                },
                "printElementType": {
                  "type": "hline",
                  "title": "横线"
                }
              },
              {
                "id": "hr-62",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 2,
                  "width": 150,
                  "height": 5,
                  "formatter": "本报告仅供健康参考，不作为临床诊断依据；如有不适请及时就医。",
                  "fontSize": 7.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-63",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 8,
                  "width": 150,
                  "height": 5,
                  "formatter": "体检日期：{report.examDate}　总检医师：{report.doctor}　审核：{report.reviewer}",
                  "fontSize": 7.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-64",
                "type": "text",
                "options": {
                  "left": 110,
                  "top": 12,
                  "width": 50,
                  "height": 5,
                  "formatter": "第 {pageIndex} 页 / 共 {totalPages} 页",
                  "fontSize": 8,
                  "color": "#26364a",
                  "textAlign": "right",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-65",
                "type": "qrcode",
                "options": {
                  "left": 168,
                  "top": 1,
                  "width": 16,
                  "height": 16,
                  "formatter": "{report.verifyUrl}"
                },
                "printElementType": {
                  "type": "qrcode",
                  "title": "二维码"
                }
              }
            ]
          },
          "watermark": {},
          "elements": [
            {
              "id": "hr-47",
              "type": "text",
              "options": {
                "left": 0,
                "top": 0,
                "width": 190,
                "height": 7,
                "formatter": "一、血常规（五分类）",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-51",
              "type": "table",
              "options": {
                "left": 0,
                "top": 8,
                "width": 190,
                "height": 24,
                "dataSource": "blood",
                "tableColWidths": [
                  16,
                  54,
                  28,
                  22,
                  42,
                  28
                ],
                "tableDefaultFontSize": 8.5,
                "tableDefaultPadding": 1,
                "tablePagination": {
                  "enabled": true
                },
                "tableRows": [
                  {
                    "id": "row-hr-48",
                    "type": "header",
                    "height": 8,
                    "repeatOnPage": true,
                    "cells": [
                      {
                        "id": "cell-hr-48-1",
                        "formatter": "序号",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5,
                        "rowspan": 2
                      },
                      {
                        "id": "cell-hr-48-2",
                        "formatter": "检验项目",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5,
                        "rowspan": 2
                      },
                      {
                        "id": "cell-hr-48-3",
                        "formatter": "检验结果",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5,
                        "colspan": 2
                      },
                      {
                        "id": "cell-hr-48-4",
                        "merged": true
                      },
                      {
                        "id": "cell-hr-48-5",
                        "formatter": "参考与判定",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5,
                        "colspan": 2
                      },
                      {
                        "id": "cell-hr-48-6",
                        "merged": true
                      }
                    ]
                  },
                  {
                    "id": "row-hr-49",
                    "type": "header",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-49-1",
                        "merged": true
                      },
                      {
                        "id": "cell-hr-49-2",
                        "merged": true
                      },
                      {
                        "id": "cell-hr-49-3",
                        "formatter": "结果",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-49-4",
                        "formatter": "单位",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-49-5",
                        "formatter": "参考区间",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-49-6",
                        "formatter": "提示",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      }
                    ]
                  },
                  {
                    "id": "row-hr-50",
                    "type": "data",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-50-1",
                        "formatter": "{blood.seq}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-50-2",
                        "formatter": "{blood.item}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-50-3",
                        "formatter": "{blood.result}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "right",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "cell-hr-50-4",
                        "formatter": "{blood.unit}",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-50-5",
                        "formatter": "{blood.ref}",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-50-6",
                        "formatter": "{blood.flag}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "center",
                        "color": "#d0453b",
                        "fontWeight": "bold"
                      }
                    ]
                  }
                ]
              },
              "printElementType": {
                "type": "table",
                "title": "表格"
              }
            },
            {
              "id": "hr-52",
              "type": "text",
              "options": {
                "left": 0,
                "top": 36,
                "width": 190,
                "height": 7,
                "formatter": "二、白细胞分类占比",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-53",
              "type": "barChart",
              "options": {
                "left": 0,
                "top": 44,
                "width": 190,
                "height": 53.2,
                "chartOption": {
                  "title": {
                    "text": "白细胞分类（%）",
                    "left": "center",
                    "textStyle": {
                      "fontSize": 12,
                      "color": "#26364a"
                    }
                  },
                  "grid": {
                    "left": "8%",
                    "right": "8%",
                    "bottom": "12%",
                    "top": "22%",
                    "containLabel": true
                  },
                  "xAxis": {
                    "type": "category",
                    "data": [
                      "$data"
                    ]
                  },
                  "yAxis": {
                    "type": "value",
                    "max": 100
                  },
                  "series": [
                    {
                      "type": "bar",
                      "name": "占比",
                      "data": [
                        "$data"
                      ],
                      "barWidth": "46%",
                      "itemStyle": {
                        "color": "#2f6fb5"
                      }
                    }
                  ]
                },
                "chartDataSource": "wbc",
                "chartCategoryField": "name",
                "chartValueFields": [
                  "value"
                ]
              },
              "printElementType": {
                "type": "barChart",
                "title": "柱状图"
              }
            },
            {
              "id": "hr-54",
              "type": "text",
              "options": {
                "left": 0,
                "top": 100,
                "width": 190,
                "height": 7,
                "formatter": "三、检验意见",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-55",
              "type": "longText",
              "options": {
                "left": 0,
                "top": 108,
                "width": 190,
                "height": 24,
                "formatter": "示例检验意见（虚构）",
                "fontSize": 9,
                "lineHeight": 14,
                "color": "#26364a",
                "keepLineBreaks": true,
                "wordWrap": true,
                "borderWidth": 0.5,
                "borderColor": "#dfe6ee",
                "contentPaddingLeft": 2
              },
              "printElementType": {
                "type": "longText",
                "title": "长文"
              }
            },
            {
              "id": "hr-56",
              "type": "text",
              "options": {
                "left": 0,
                "top": 136,
                "width": 190,
                "height": 6,
                "formatter": "标本类型：示例标本　　采集时间：{report.examDate} XX:XX",
                "fontSize": 8,
                "color": "#6b7c8f",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            }
          ]
        },
        {
          "unit": "mm",
          "paperSize": "A4",
          "orientation": "portrait",
          "name": "生化检验",
          "margins": {
            "top": 10,
            "right": 10,
            "bottom": 10,
            "left": 10
          },
          "header": {
            "height": 14,
            "elements": [
              {
                "id": "hr-75",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 120,
                  "height": 5,
                  "formatter": "{report.org}",
                  "fontSize": 8.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-76",
                "type": "text",
                "options": {
                  "left": 120,
                  "top": 0,
                  "width": 70,
                  "height": 5,
                  "formatter": "{report.no} · {report.name}",
                  "fontSize": 8.5,
                  "color": "#6b7c8f",
                  "textAlign": "right",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-77",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 5,
                  "width": 190,
                  "height": 8,
                  "formatter": "{report.title}",
                  "fontSize": 15,
                  "fontWeight": "bold",
                  "letterSpacing": 3,
                  "textAlign": "center",
                  "verticalAlign": "middle",
                  "color": "#26364a"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-78",
                "type": "hline",
                "options": {
                  "left": 0,
                  "top": 13,
                  "width": 190,
                  "height": 1,
                  "borderWidth": 0.8,
                  "borderColor": "#26364a"
                },
                "printElementType": {
                  "type": "hline",
                  "title": "横线"
                }
              }
            ]
          },
          "footer": {
            "height": 18,
            "elements": [
              {
                "id": "hr-79",
                "type": "hline",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 190,
                  "height": 1,
                  "borderWidth": 0.6,
                  "borderColor": "#dfe6ee"
                },
                "printElementType": {
                  "type": "hline",
                  "title": "横线"
                }
              },
              {
                "id": "hr-80",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 2,
                  "width": 150,
                  "height": 5,
                  "formatter": "本报告仅供健康参考，不作为临床诊断依据；如有不适请及时就医。",
                  "fontSize": 7.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-81",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 8,
                  "width": 150,
                  "height": 5,
                  "formatter": "体检日期：{report.examDate}　总检医师：{report.doctor}　审核：{report.reviewer}",
                  "fontSize": 7.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-82",
                "type": "text",
                "options": {
                  "left": 110,
                  "top": 12,
                  "width": 50,
                  "height": 5,
                  "formatter": "第 {pageIndex} 页 / 共 {totalPages} 页",
                  "fontSize": 8,
                  "color": "#26364a",
                  "textAlign": "right",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-83",
                "type": "qrcode",
                "options": {
                  "left": 168,
                  "top": 1,
                  "width": 16,
                  "height": 16,
                  "formatter": "{report.verifyUrl}"
                },
                "printElementType": {
                  "type": "qrcode",
                  "title": "二维码"
                }
              }
            ]
          },
          "watermark": {},
          "elements": [
            {
              "id": "hr-66",
              "type": "text",
              "options": {
                "left": 0,
                "top": 0,
                "width": 190,
                "height": 7,
                "formatter": "一、生化检验（血脂 / 糖代谢 / 肝肾功能）",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-70",
              "type": "table",
              "options": {
                "left": 0,
                "top": 8,
                "width": 190,
                "height": 23,
                "dataSource": "chemistry",
                "tableColWidths": [
                  16,
                  58,
                  28,
                  24,
                  42,
                  22
                ],
                "tableDefaultFontSize": 8.5,
                "tableDefaultPadding": 1,
                "tablePagination": {
                  "enabled": true
                },
                "tableRows": [
                  {
                    "id": "row-hr-67",
                    "type": "header",
                    "height": 8,
                    "repeatOnPage": true,
                    "cells": [
                      {
                        "id": "cell-hr-67-1",
                        "formatter": "序号",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-67-2",
                        "formatter": "检验项目",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-67-3",
                        "formatter": "结果",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-67-4",
                        "formatter": "单位",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-67-5",
                        "formatter": "参考区间",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-67-6",
                        "formatter": "提示",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      }
                    ]
                  },
                  {
                    "id": "row-hr-68",
                    "type": "data",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-68-1",
                        "formatter": "{chemistry.seq}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-68-2",
                        "formatter": "{chemistry.item}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-68-3",
                        "formatter": "{chemistry.result}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "right",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "cell-hr-68-4",
                        "formatter": "{chemistry.unit}",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-68-5",
                        "formatter": "{chemistry.ref}",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-68-6",
                        "formatter": "{chemistry.flag}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "center",
                        "color": "#d0453b",
                        "fontWeight": "bold"
                      }
                    ]
                  },
                  {
                    "id": "row-hr-69",
                    "type": "summary",
                    "height": 7,
                    "cells": [
                      {
                        "id": "cell-hr-69-1",
                        "formatter": "注：H 表示高于参考区间；肝肾功能各项本次均在正常范围。",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1,
                        "colspan": 6,
                        "color": "#6b7c8f"
                      },
                      {
                        "id": "cell-hr-69-2",
                        "merged": true
                      },
                      {
                        "id": "cell-hr-69-3",
                        "merged": true
                      },
                      {
                        "id": "cell-hr-69-4",
                        "merged": true
                      },
                      {
                        "id": "cell-hr-69-5",
                        "merged": true
                      },
                      {
                        "id": "cell-hr-69-6",
                        "merged": true
                      }
                    ]
                  }
                ]
              },
              "printElementType": {
                "type": "table",
                "title": "表格"
              }
            },
            {
              "id": "hr-71",
              "type": "text",
              "options": {
                "left": 0,
                "top": 35,
                "width": 190,
                "height": 7,
                "formatter": "二、历年血脂与血糖趋势",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-72",
              "type": "lineChart",
              "options": {
                "left": 0,
                "top": 43,
                "width": 190,
                "height": 58.6,
                "chartOption": {
                  "title": {
                    "text": "LDL-C 与空腹血糖趋势",
                    "left": "center",
                    "textStyle": {
                      "fontSize": 12,
                      "color": "#26364a"
                    }
                  },
                  "tooltip": {
                    "trigger": "axis"
                  },
                  "legend": {
                    "data": [
                      "LDL-C",
                      "空腹血糖"
                    ],
                    "bottom": 0,
                    "textStyle": {
                      "fontSize": 10
                    }
                  },
                  "grid": {
                    "left": "8%",
                    "right": "8%",
                    "bottom": "18%",
                    "top": "22%",
                    "containLabel": true
                  },
                  "xAxis": {
                    "type": "category",
                    "data": [
                      "$data"
                    ]
                  },
                  "yAxis": {
                    "type": "value"
                  },
                  "series": [
                    {
                      "type": "line",
                      "name": "LDL-C",
                      "data": [
                        "$data"
                      ],
                      "smooth": true,
                      "lineStyle": {
                        "width": 2
                      },
                      "itemStyle": {
                        "color": "#2f6fb5"
                      }
                    },
                    {
                      "type": "line",
                      "name": "空腹血糖",
                      "data": [
                        "$data"
                      ],
                      "smooth": true,
                      "lineStyle": {
                        "width": 2
                      },
                      "itemStyle": {
                        "color": "#2e8b6b"
                      }
                    }
                  ]
                },
                "chartDataSource": "trends",
                "chartCategoryField": "year",
                "chartValueFields": [
                  "ldl",
                  "glucose"
                ]
              },
              "printElementType": {
                "type": "lineChart",
                "title": "折线图"
              }
            },
            {
              "id": "hr-73",
              "type": "text",
              "options": {
                "left": 0,
                "top": 105,
                "width": 190,
                "height": 7,
                "formatter": "三、检验意见",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-74",
              "type": "longText",
              "options": {
                "left": 0,
                "top": 113,
                "width": 190,
                "height": 30,
                "formatter": "示例健康结论（虚构）",
                "fontSize": 9,
                "lineHeight": 14,
                "color": "#26364a",
                "keepLineBreaks": true,
                "wordWrap": true,
                "borderWidth": 0.5,
                "borderColor": "#dfe6ee",
                "contentPaddingLeft": 2
              },
              "printElementType": {
                "type": "longText",
                "title": "长文"
              }
            }
          ]
        },
        {
          "unit": "mm",
          "paperSize": "A4",
          "orientation": "portrait",
          "name": "尿常规与影像检查",
          "margins": {
            "top": 10,
            "right": 10,
            "bottom": 10,
            "left": 10
          },
          "header": {
            "height": 14,
            "elements": [
              {
                "id": "hr-95",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 120,
                  "height": 5,
                  "formatter": "{report.org}",
                  "fontSize": 8.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-96",
                "type": "text",
                "options": {
                  "left": 120,
                  "top": 0,
                  "width": 70,
                  "height": 5,
                  "formatter": "{report.no} · {report.name}",
                  "fontSize": 8.5,
                  "color": "#6b7c8f",
                  "textAlign": "right",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-97",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 5,
                  "width": 190,
                  "height": 8,
                  "formatter": "{report.title}",
                  "fontSize": 15,
                  "fontWeight": "bold",
                  "letterSpacing": 3,
                  "textAlign": "center",
                  "verticalAlign": "middle",
                  "color": "#26364a"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-98",
                "type": "hline",
                "options": {
                  "left": 0,
                  "top": 13,
                  "width": 190,
                  "height": 1,
                  "borderWidth": 0.8,
                  "borderColor": "#26364a"
                },
                "printElementType": {
                  "type": "hline",
                  "title": "横线"
                }
              }
            ]
          },
          "footer": {
            "height": 18,
            "elements": [
              {
                "id": "hr-99",
                "type": "hline",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 190,
                  "height": 1,
                  "borderWidth": 0.6,
                  "borderColor": "#dfe6ee"
                },
                "printElementType": {
                  "type": "hline",
                  "title": "横线"
                }
              },
              {
                "id": "hr-100",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 2,
                  "width": 150,
                  "height": 5,
                  "formatter": "本报告仅供健康参考，不作为临床诊断依据；如有不适请及时就医。",
                  "fontSize": 7.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-101",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 8,
                  "width": 150,
                  "height": 5,
                  "formatter": "体检日期：{report.examDate}　总检医师：{report.doctor}　审核：{report.reviewer}",
                  "fontSize": 7.5,
                  "color": "#6b7c8f",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-102",
                "type": "text",
                "options": {
                  "left": 110,
                  "top": 12,
                  "width": 50,
                  "height": 5,
                  "formatter": "第 {pageIndex} 页 / 共 {totalPages} 页",
                  "fontSize": 8,
                  "color": "#26364a",
                  "textAlign": "right",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              },
              {
                "id": "hr-103",
                "type": "qrcode",
                "options": {
                  "left": 168,
                  "top": 1,
                  "width": 16,
                  "height": 16,
                  "formatter": "{report.verifyUrl}"
                },
                "printElementType": {
                  "type": "qrcode",
                  "title": "二维码"
                }
              }
            ]
          },
          "watermark": {},
          "elements": [
            {
              "id": "hr-84",
              "type": "text",
              "options": {
                "left": 0,
                "top": 0,
                "width": 190,
                "height": 7,
                "formatter": "一、尿常规",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-87",
              "type": "table",
              "options": {
                "left": 0,
                "top": 8,
                "width": 190,
                "height": 16,
                "dataSource": "urine",
                "tableColWidths": [
                  16,
                  58,
                  28,
                  24,
                  42,
                  22
                ],
                "tableDefaultFontSize": 8.5,
                "tableDefaultPadding": 1,
                "tablePagination": {
                  "enabled": true
                },
                "tableRows": [
                  {
                    "id": "row-hr-85",
                    "type": "header",
                    "height": 8,
                    "repeatOnPage": true,
                    "cells": [
                      {
                        "id": "cell-hr-85-1",
                        "formatter": "序号",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-85-2",
                        "formatter": "检验项目",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-85-3",
                        "formatter": "结果",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-85-4",
                        "formatter": "单位",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-85-5",
                        "formatter": "参考区间",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-85-6",
                        "formatter": "提示",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      }
                    ]
                  },
                  {
                    "id": "row-hr-86",
                    "type": "data",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-86-1",
                        "formatter": "{urine.seq}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-86-2",
                        "formatter": "{urine.item}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-86-3",
                        "formatter": "{urine.result}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "right"
                      },
                      {
                        "id": "cell-hr-86-4",
                        "formatter": "{urine.unit}",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-86-5",
                        "formatter": "{urine.ref}",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1,
                        "align": "center"
                      },
                      {
                        "id": "cell-hr-86-6",
                        "formatter": "{urine.flag}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1,
                        "align": "center",
                        "color": "#d0453b"
                      }
                    ]
                  }
                ]
              },
              "printElementType": {
                "type": "table",
                "title": "表格"
              }
            },
            {
              "id": "hr-88",
              "type": "text",
              "options": {
                "left": 0,
                "top": 28,
                "width": 190,
                "height": 7,
                "formatter": "二、影像与心电检查",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-91",
              "type": "table",
              "options": {
                "left": 0,
                "top": 36,
                "width": 190,
                "height": 16,
                "dataSource": "imaging",
                "tableColWidths": [
                  24,
                  40,
                  32,
                  94
                ],
                "tableDefaultFontSize": 8.5,
                "tableDefaultPadding": 1,
                "tablePagination": {
                  "enabled": true
                },
                "tableRows": [
                  {
                    "id": "row-hr-89",
                    "type": "header",
                    "height": 8,
                    "repeatOnPage": true,
                    "cells": [
                      {
                        "id": "cell-hr-89-1",
                        "formatter": "科室",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-89-2",
                        "formatter": "检查项目",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-89-3",
                        "formatter": "结果",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      },
                      {
                        "id": "cell-hr-89-4",
                        "formatter": "检查所见",
                        "align": "center",
                        "valign": "middle",
                        "fontWeight": "bold",
                        "backgroundColor": "#eef2f7",
                        "fontSize": 8.5
                      }
                    ]
                  },
                  {
                    "id": "row-hr-90",
                    "type": "data",
                    "height": 8,
                    "cells": [
                      {
                        "id": "cell-hr-90-1",
                        "formatter": "{imaging.dept}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-90-2",
                        "formatter": "{imaging.item}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-90-3",
                        "formatter": "{imaging.result}",
                        "valign": "middle",
                        "fontSize": 8.5,
                        "padding": 1
                      },
                      {
                        "id": "cell-hr-90-4",
                        "formatter": "{imaging.desc}",
                        "valign": "middle",
                        "fontSize": 8,
                        "padding": 1
                      }
                    ]
                  }
                ]
              },
              "printElementType": {
                "type": "table",
                "title": "表格"
              }
            },
            {
              "id": "hr-92",
              "type": "text",
              "options": {
                "left": 0,
                "top": 56,
                "width": 190,
                "height": 7,
                "formatter": "三、复诊与随访建议",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "color": "#26364a",
                "verticalAlign": "middle",
                "backgroundColor": "#eef2f7"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "hr-93",
              "type": "longText",
              "options": {
                "left": 0,
                "top": 64,
                "width": 190,
                "height": 30,
                "formatter": "示例健康建议（虚构）",
                "fontSize": 9,
                "lineHeight": 14,
                "color": "#26364a",
                "keepLineBreaks": true,
                "wordWrap": true,
                "borderWidth": 0.5,
                "borderColor": "#dfe6ee",
                "contentPaddingLeft": 2
              },
              "printElementType": {
                "type": "longText",
                "title": "长文"
              }
            },
            {
              "id": "hr-94",
              "type": "text",
              "options": {
                "left": 0,
                "top": 98,
                "width": 190,
                "height": 6,
                "formatter": "报告完成日期：{report.date}　　咨询电话：000-00000000（工作日 XX:XX-XX:XX）",
                "fontSize": 8.5,
                "color": "#26364a",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            }
          ]
        }
      ]
    }
  },
  "triplicate": {
    "id": "dot-matrix-triplicate",
    "name": "三联针式发货单",
    "fields": [
      {
        "id": "tri-1",
        "fieldKey": "company",
        "fieldLabel": "公司信息",
        "fieldType": "string",
        "sortOrder": 1
      },
      {
        "id": "tri-2",
        "fieldKey": "company.name",
        "fieldLabel": "公司名称",
        "fieldType": "string",
        "sortOrder": 2
      },
      {
        "id": "tri-3",
        "fieldKey": "order",
        "fieldLabel": "单据信息",
        "fieldType": "string",
        "sortOrder": 3
      },
      {
        "id": "tri-4",
        "fieldKey": "order.no",
        "fieldLabel": "单据编号",
        "fieldType": "string",
        "sortOrder": 4
      },
      {
        "id": "tri-5",
        "fieldKey": "order.copyLabel",
        "fieldLabel": "联次标签",
        "fieldType": "string",
        "sortOrder": 5
      },
      {
        "id": "tri-6",
        "fieldKey": "order.copyNote",
        "fieldLabel": "联次说明",
        "fieldType": "string",
        "sortOrder": 6
      },
      {
        "id": "tri-7",
        "fieldKey": "order.copyHint",
        "fieldLabel": "复写提示",
        "fieldType": "string",
        "sortOrder": 7
      },
      {
        "id": "tri-8",
        "fieldKey": "order.customerNo",
        "fieldLabel": "客户单号",
        "fieldType": "string",
        "sortOrder": 8
      },
      {
        "id": "tri-9",
        "fieldKey": "order.shippedAt",
        "fieldLabel": "发货日期",
        "fieldType": "date",
        "sortOrder": 9
      },
      {
        "id": "tri-10",
        "fieldKey": "order.total",
        "fieldLabel": "合计金额",
        "fieldType": "number",
        "sortOrder": 10
      },
      {
        "id": "tri-11",
        "fieldKey": "order.qrText",
        "fieldLabel": "二维码内容",
        "fieldType": "string",
        "sortOrder": 11
      },
      {
        "id": "tri-12",
        "fieldKey": "order.printedAt",
        "fieldLabel": "打印时间",
        "fieldType": "string",
        "sortOrder": 12
      },
      {
        "id": "tri-13",
        "fieldKey": "order.shipper",
        "fieldLabel": "发货人",
        "fieldType": "string",
        "sortOrder": 13
      },
      {
        "id": "tri-14",
        "fieldKey": "order.driver",
        "fieldLabel": "送货人",
        "fieldType": "string",
        "sortOrder": 14
      },
      {
        "id": "tri-15",
        "fieldKey": "receiver",
        "fieldLabel": "收货信息",
        "fieldType": "string",
        "sortOrder": 15
      },
      {
        "id": "tri-16",
        "fieldKey": "receiver.name",
        "fieldLabel": "收货单位",
        "fieldType": "string",
        "sortOrder": 16
      },
      {
        "id": "tri-17",
        "fieldKey": "receiver.phone",
        "fieldLabel": "收货电话",
        "fieldType": "string",
        "sortOrder": 17
      },
      {
        "id": "tri-18",
        "fieldKey": "receiver.address",
        "fieldLabel": "收货地址",
        "fieldType": "string",
        "sortOrder": 18
      },
      {
        "id": "tri-19",
        "fieldKey": "goods",
        "fieldLabel": "商品明细",
        "fieldType": "list",
        "sortOrder": 19
      },
      {
        "id": "tri-20",
        "fieldKey": "goods.name",
        "fieldLabel": "商品名称",
        "fieldType": "string",
        "sortOrder": 20
      },
      {
        "id": "tri-21",
        "fieldKey": "goods.spec",
        "fieldLabel": "规格型号",
        "fieldType": "string",
        "sortOrder": 21
      },
      {
        "id": "tri-22",
        "fieldKey": "goods.unit",
        "fieldLabel": "单位",
        "fieldType": "string",
        "sortOrder": 22
      },
      {
        "id": "tri-23",
        "fieldKey": "goods.qty",
        "fieldLabel": "数量",
        "fieldType": "number",
        "sortOrder": 23
      },
      {
        "id": "tri-24",
        "fieldKey": "goods.amount",
        "fieldLabel": "金额",
        "fieldType": "number",
        "sortOrder": 24
      }
    ],
    "data": {
      "company": {
        "name": "示例机构（虚构）"
      },
      "order": {
        "copyLabel": "第三联 存根联",
        "copyNote": "本联为存根联，请妥善保管，作为对账凭证。",
        "no": "示例订单号-0054",
        "customerNo": "示例客户号-0055",
        "shippedAt": "XXXX-XX-XX",
        "total": 1170,
        "qrText": "FAKE-QR-CODE-0000",
        "copyHint": "本单共三联，白联存根 / 红联财务 / 蓝联客户",
        "printedAt": "XXXX-XX-XX XX:XX",
        "shipper": "某先生",
        "driver": "某先生"
      },
      "receiver": {
        "name": "示例机构（虚构）",
        "phone": "000-00000000",
        "address": "示例地址（虚构）"
      },
      "goods": [
        {
          "name": "碳钢螺丝 M8",
          "spec": "M8×20",
          "unit": "个",
          "qty": 200,
          "amount": 160
        },
        {
          "name": "不锈钢螺母 M10",
          "spec": "M10×1.5",
          "unit": "套",
          "qty": 150,
          "amount": 225
        },
        {
          "name": "弹簧垫圈 M12",
          "spec": "GB/T93",
          "unit": "盒",
          "qty": 100,
          "amount": 350
        },
        {
          "name": "六角螺栓 M14",
          "spec": "M14×60",
          "unit": "支",
          "qty": 80,
          "amount": 240
        },
        {
          "name": "平垫圈 M6",
          "spec": "GB/T97.1",
          "unit": "件",
          "qty": 300,
          "amount": 120
        },
        {
          "name": "自攻螺钉 M5",
          "spec": "ST5×25",
          "unit": "根",
          "qty": 500,
          "amount": 75
        }
      ]
    },
    "template": {
      "version": 1,
      "pages": [
        {
          "unit": "mm",
          "paperSize": "DOT_HALF",
          "orientation": "portrait",
          "name": "抬头与条码",
          "margins": {
            "top": 10,
            "right": 10,
            "bottom": 10,
            "left": 10
          },
          "header": {
            "height": 0,
            "elements": []
          },
          "footer": {
            "height": 6,
            "elements": [
              {
                "id": "抬头与条码-foot",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 221,
                  "height": 6,
                  "formatter": "第 {pageIndex} 页 / 共 {totalPages} 页　{company.name}",
                  "fontSize": 9,
                  "lineHeight": 13.5,
                  "color": "#000000",
                  "textAlign": "center",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              }
            ]
          },
          "watermark": {},
          "elements": [
            {
              "id": "dh-company",
              "type": "text",
              "options": {
                "left": 0,
                "top": 0,
                "width": 140,
                "height": 6,
                "formatter": "{company.name}",
                "fontSize": 12,
                "fontWeight": "bold",
                "lineHeight": 18,
                "color": "#000000",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-copy",
              "type": "text",
              "options": {
                "left": 140,
                "top": 0,
                "width": 81,
                "height": 6,
                "formatter": "{order.copyLabel}",
                "fontSize": 12,
                "fontWeight": "bold",
                "lineHeight": 18,
                "color": "#000000",
                "textAlign": "right",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-title",
              "type": "text",
              "options": {
                "left": 40,
                "top": 7,
                "width": 141,
                "height": 8,
                "formatter": "发货单",
                "fontSize": 14,
                "fontWeight": "bold",
                "lineHeight": 21,
                "color": "#000000",
                "textAlign": "center",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-divider",
              "type": "hline",
              "options": {
                "left": 0,
                "top": 16,
                "width": 190,
                "height": 0.3,
                "borderWidth": 0.75,
                "borderStyle": "solid",
                "borderColor": "#000000"
              },
              "printElementType": {
                "type": "hline",
                "title": "横线"
              }
            },
            {
              "id": "dh-barcode",
              "type": "barcode",
              "options": {
                "left": 0,
                "top": 17.5,
                "width": 120,
                "height": 14,
                "formatter": "{order.no}",
                "barcodeType": "CODE128",
                "barWidth": 3,
                "printerDpi": 180,
                "barQuietZone": 10,
                "barHeight": 11,
                "showBarcodeText": true,
                "fontSize": 8
              },
              "printElementType": {
                "type": "barcode",
                "title": "条形码"
              }
            },
            {
              "id": "dh-qrcode",
              "type": "qrcode",
              "options": {
                "left": 193,
                "top": 6.5,
                "width": 24,
                "height": 24,
                "formatter": "{order.qrText}",
                "qrCodeLevel": "M",
                "qrQuietZone": 4
              },
              "printElementType": {
                "type": "qrcode",
                "title": "二维码"
              }
            },
            {
              "id": "dh-no-label",
              "type": "text",
              "options": {
                "left": 0,
                "top": 33,
                "width": 36,
                "height": 6,
                "formatter": "单据编号：",
                "fontSize": 10.5,
                "lineHeight": 15.75,
                "color": "#000000",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-no",
              "type": "text",
              "options": {
                "left": 36,
                "top": 33,
                "width": 80,
                "height": 6,
                "formatter": "{order.no}",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "lineHeight": 15.75,
                "color": "#000000",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-cust",
              "type": "text",
              "options": {
                "left": 0,
                "top": 40,
                "width": 120,
                "height": 6,
                "formatter": "客户单号：{order.customerNo}",
                "fontSize": 10.5,
                "lineHeight": 15.75,
                "color": "#000000",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-date",
              "type": "text",
              "options": {
                "left": 120,
                "top": 40,
                "width": 73,
                "height": 6,
                "formatter": "发货日期：{order.shippedAt}",
                "fontSize": 10.5,
                "lineHeight": 15.75,
                "color": "#000000",
                "textAlign": "right",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-divider2",
              "type": "hline",
              "options": {
                "left": 0,
                "top": 47.5,
                "width": 221,
                "height": 0.3,
                "borderWidth": 0.75,
                "borderStyle": "solid",
                "borderColor": "#000000"
              },
              "printElementType": {
                "type": "hline",
                "title": "横线"
              }
            },
            {
              "id": "dh-recv",
              "type": "text",
              "options": {
                "left": 0,
                "top": 49,
                "width": 221,
                "height": 6,
                "formatter": "收货单位：{receiver.name}",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "lineHeight": 15.75,
                "color": "#000000",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-phone",
              "type": "text",
              "options": {
                "left": 0,
                "top": 56,
                "width": 221,
                "height": 6,
                "formatter": "收货电话：{receiver.phone}",
                "fontSize": 10.5,
                "lineHeight": 15.75,
                "color": "#000000",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-addr",
              "type": "text",
              "options": {
                "left": 0,
                "top": 63,
                "width": 221,
                "height": 6,
                "formatter": "收货地址：{receiver.address}",
                "fontSize": 9,
                "lineHeight": 13.5,
                "color": "#000000",
                "textFit": "clip",
                "wordWrap": false,
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-note",
              "type": "text",
              "options": {
                "left": 0,
                "top": 71,
                "width": 221,
                "height": 10,
                "formatter": "{order.copyNote}",
                "fontSize": 9,
                "lineHeight": 13.5,
                "color": "#000000",
                "wordWrap": true,
                "textFit": "clip",
                "verticalAlign": "top"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            }
          ]
        },
        {
          "unit": "mm",
          "paperSize": "DOT_HALF",
          "orientation": "portrait",
          "name": "明细表",
          "margins": {
            "top": 10,
            "right": 10,
            "bottom": 10,
            "left": 10
          },
          "header": {
            "height": 0,
            "elements": []
          },
          "footer": {
            "height": 6,
            "elements": [
              {
                "id": "明细表-foot",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 221,
                  "height": 6,
                  "formatter": "第 {pageIndex} 页 / 共 {totalPages} 页　明细",
                  "fontSize": 9,
                  "lineHeight": 13.5,
                  "color": "#000000",
                  "textAlign": "center",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              }
            ]
          },
          "watermark": {},
          "elements": [
            {
              "id": "dh-table",
              "type": "table",
              "options": {
                "left": 0,
                "top": 0,
                "width": 221,
                "height": 35,
                "dataSource": "goods",
                "tableColWidths": [
                  88.21,
                  46.67,
                  21.33,
                  27.83,
                  36.96
                ],
                "tableDefaultFontSize": 10.5,
                "tableDefaultPadding": 1.5,
                "tableDefaultColor": "#000000",
                "tableDefaultBorders": {
                  "top": {
                    "width": 0.75,
                    "style": "solid",
                    "color": "#000000"
                  },
                  "right": {
                    "width": 0.75,
                    "style": "solid",
                    "color": "#000000"
                  },
                  "bottom": {
                    "width": 0.75,
                    "style": "solid",
                    "color": "#000000"
                  },
                  "left": {
                    "width": 0.75,
                    "style": "solid",
                    "color": "#000000"
                  }
                },
                "tablePagination": {
                  "enabled": true
                },
                "tableRows": [
                  {
                    "id": "r-h1",
                    "type": "header",
                    "height": 7,
                    "repeatOnPage": true,
                    "cells": [
                      {
                        "id": "h1-0",
                        "formatter": "商品名称",
                        "align": "center",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "h1-1",
                        "formatter": "规格型号",
                        "align": "center",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "h1-2",
                        "formatter": "单位",
                        "align": "center",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "h1-3",
                        "formatter": "数量",
                        "align": "center",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "h1-4",
                        "formatter": "金额",
                        "align": "center",
                        "fontWeight": "bold"
                      }
                    ]
                  },
                  {
                    "id": "r-h2",
                    "type": "header",
                    "height": 7,
                    "repeatOnPage": true,
                    "cells": [
                      {
                        "id": "h2-0",
                        "formatter": "收货单位",
                        "align": "center",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "h2-1",
                        "formatter": "{receiver.name}",
                        "colspan": 2,
                        "align": "left"
                      },
                      {
                        "id": "h2-2",
                        "merged": true
                      },
                      {
                        "id": "h2-3",
                        "formatter": "{order.copyLabel}",
                        "align": "center",
                        "fontWeight": "bold"
                      }
                    ]
                  },
                  {
                    "id": "r-data",
                    "type": "data",
                    "height": 7,
                    "cells": [
                      {
                        "id": "d-0",
                        "formatter": "{goods.name}",
                        "align": "left"
                      },
                      {
                        "id": "d-1",
                        "formatter": "{goods.spec}",
                        "align": "left"
                      },
                      {
                        "id": "d-2",
                        "formatter": "{goods.unit}",
                        "align": "center"
                      },
                      {
                        "id": "d-3",
                        "formatter": "{goods.qty}",
                        "align": "right"
                      },
                      {
                        "id": "d-4",
                        "formatter": "{MONEY(goods.amount)}",
                        "align": "right"
                      }
                    ]
                  },
                  {
                    "id": "r-sub",
                    "type": "subtotal",
                    "height": 7,
                    "cells": [
                      {
                        "id": "s-0",
                        "formatter": "本页小计",
                        "align": "left",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "s-1",
                        "formatter": ""
                      },
                      {
                        "id": "s-2",
                        "formatter": ""
                      },
                      {
                        "id": "s-3",
                        "formatter": "{SUM(goods.qty)}",
                        "align": "right",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "s-4",
                        "formatter": "{MONEY(SUM(goods.amount))}",
                        "align": "right",
                        "fontWeight": "bold"
                      }
                    ]
                  },
                  {
                    "id": "r-sum",
                    "type": "summary",
                    "height": 7,
                    "cells": [
                      {
                        "id": "m-0",
                        "formatter": "合计",
                        "align": "left",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "m-1",
                        "formatter": ""
                      },
                      {
                        "id": "m-2",
                        "formatter": ""
                      },
                      {
                        "id": "m-3",
                        "formatter": "{SUM(goods.qty)}",
                        "align": "right",
                        "fontWeight": "bold"
                      },
                      {
                        "id": "m-4",
                        "formatter": "{MONEY(SUM(goods.amount))}",
                        "align": "right",
                        "fontWeight": "bold"
                      }
                    ]
                  }
                ]
              },
              "printElementType": {
                "type": "table",
                "title": "表格"
              }
            }
          ]
        },
        {
          "unit": "mm",
          "paperSize": "DOT_HALF",
          "orientation": "portrait",
          "name": "合计与签收",
          "margins": {
            "top": 10,
            "right": 10,
            "bottom": 10,
            "left": 10
          },
          "header": {
            "height": 0,
            "elements": []
          },
          "footer": {
            "height": 6,
            "elements": [
              {
                "id": "合计与签收-foot",
                "type": "text",
                "options": {
                  "left": 0,
                  "top": 0,
                  "width": 221,
                  "height": 6,
                  "formatter": "第 {pageIndex} 页 / 共 {totalPages} 页　签收",
                  "fontSize": 9,
                  "lineHeight": 13.5,
                  "color": "#000000",
                  "textAlign": "center",
                  "verticalAlign": "middle"
                },
                "printElementType": {
                  "type": "text",
                  "title": "文本"
                }
              }
            ]
          },
          "watermark": {},
          "elements": [
            {
              "id": "dh-sum-title",
              "type": "text",
              "options": {
                "left": 0,
                "top": 0,
                "width": 221,
                "height": 8,
                "formatter": "合计与签收",
                "fontSize": 12,
                "fontWeight": "bold",
                "lineHeight": 18,
                "color": "#000000",
                "textAlign": "center",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-divider3",
              "type": "hline",
              "options": {
                "left": 0,
                "top": 9,
                "width": 221,
                "height": 0.3,
                "borderWidth": 0.75,
                "borderStyle": "solid",
                "borderColor": "#000000"
              },
              "printElementType": {
                "type": "hline",
                "title": "横线"
              }
            },
            {
              "id": "dh-upper",
              "type": "text",
              "options": {
                "left": 0,
                "top": 11,
                "width": 221,
                "height": 7,
                "formatter": "合计人民币（大写）：{UPPER(order.total)}",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "lineHeight": 15.75,
                "color": "#000000",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-lower",
              "type": "text",
              "options": {
                "left": 0,
                "top": 19,
                "width": 221,
                "height": 7,
                "formatter": "小写金额：{MONEY(order.total)}",
                "fontSize": 10.5,
                "fontWeight": "bold",
                "lineHeight": 15.75,
                "color": "#000000",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-divider4",
              "type": "hline",
              "options": {
                "left": 0,
                "top": 27,
                "width": 221,
                "height": 0.3,
                "borderWidth": 0.75,
                "borderStyle": "solid",
                "borderColor": "#000000"
              },
              "printElementType": {
                "type": "hline",
                "title": "横线"
              }
            },
            {
              "id": "dh-shipper",
              "type": "text",
              "options": {
                "left": 0,
                "top": 29,
                "width": 110,
                "height": 7,
                "formatter": "发货人：{order.shipper}",
                "fontSize": 10.5,
                "lineHeight": 15.75,
                "color": "#000000",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-driver",
              "type": "text",
              "options": {
                "left": 110,
                "top": 29,
                "width": 111,
                "height": 7,
                "formatter": "送货人：{order.driver}",
                "fontSize": 10.5,
                "lineHeight": 15.75,
                "color": "#000000",
                "textAlign": "right",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-sign1",
              "type": "text",
              "options": {
                "left": 0,
                "top": 38,
                "width": 221,
                "height": 8,
                "formatter": "收货人签字：__________________　　　　日期：______年____月____日",
                "fontSize": 10.5,
                "lineHeight": 15.75,
                "color": "#000000",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-sign2",
              "type": "text",
              "options": {
                "left": 0,
                "top": 48,
                "width": 221,
                "height": 8,
                "formatter": "仓库签收：____________________　　　　盖章：",
                "fontSize": 10.5,
                "lineHeight": 15.75,
                "color": "#000000",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-copyhint",
              "type": "text",
              "options": {
                "left": 0,
                "top": 60,
                "width": 221,
                "height": 6,
                "formatter": "{order.copyHint}",
                "fontSize": 9,
                "lineHeight": 13.5,
                "color": "#000000",
                "textAlign": "center",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            },
            {
              "id": "dh-printed",
              "type": "text",
              "options": {
                "left": 0,
                "top": 67,
                "width": 221,
                "height": 6,
                "formatter": "打印时间：{order.printedAt}",
                "fontSize": 9,
                "lineHeight": 13.5,
                "color": "#000000",
                "textAlign": "center",
                "verticalAlign": "middle"
              },
              "printElementType": {
                "type": "text",
                "title": "文本"
              }
            }
          ]
        }
      ]
    }
  }
}
