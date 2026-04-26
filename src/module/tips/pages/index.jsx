import { Component } from 'react'
import Taro, { getCurrentInstance } from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import getUrlCode from "../../../utils/getUrlCode";
import './index.scss'

export default class Index extends Component {
  constructor(){
    super()
    
const controlText = [
    {
        type: "title",
        content: "用户服务协议"
    },
    {
        type: "section",
        content: [
            {
                type: "subtitle",
                content: "第一章 总则"
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第一条 活动内容"
                    },
                    {
                        type: "text",
                        content: [
                            "本小程序（以下简称“本平台”）为用户提供个人物品信息记录、图片存储、分类管理及数据统计等数字化工具服务。",
                            "本平台仅作为技术服务方，协助用户进行个人资产整理，不涉及任何形式的实物交易撮合。"
                        ]
                    }
                ]
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第二条 用户资格"
                    },
                    {
                        type: "text",
                        content: [
                            "用户应具备完全民事行为能力，能够独立承担法律责任。",
                            "用户在使用本平台存储敏感或重要物品信息时，应确保已采取必要的安全防护措施。"
                        ]
                    }
                ]
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第三条 平台职责"
                    },
                    {
                        type: "text",
                        content: [
                            "平台负责系统的运行维护，尽力保障用户上传数据的存储安全与稳定性。",
                            "平台不对用户上传的物品信息的真实性、准确性及权属关系进行审核或担保。"
                        ]
                    }
                ]
            }
        ]
    },
    {
        type: "section",
        content: [
            {
                type: "subtitle",
                content: "第二章 用户义务"
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第四条 内容上传规范"
                    },
                    {
                        type: "text",
                        content: [
                            "用户上传的物品图片及文字描述应符合法律法规，不得含有违法、淫秽或侵犯他人知识产权的内容。",
                            "用户应对其账号下产生的所有数据内容承担全部法律责任。"
                        ]
                    }
                ]
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第五条 软件使用规范"
                    },
                    {
                        type: "text",
                        content: [
                            "用户不得通过技术手段攻击平台服务器或非法获取他人存储的物品信息。",
                            "严禁利用本平台存储、传播任何非法出版物或受管制物品的影像资料。"
                        ]
                    }
                ]
            }
        ]
    },
    {
        type: "section",
        content: [
            {
                type: "subtitle",
                content: "第三章 数据安全与隐私"
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第六条 隐私保护"
                    },
                    {
                        type: "text",
                        content: [
                            "平台尊重用户个人隐私，未经用户许可，不会将用户存储的物品详情及图片泄露给第三方（法律法规另有规定的除外）。"
                        ]
                    }
                ]
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第七条 数据风险"
                    },
                    {
                        type: "text",
                        content: [
                            "用户理解因网络设备维护、连接故障或不可抗力可能导致的数据访问延迟或丢失风险，建议用户自行定期备份重要数据。"
                        ]
                    }
                ]
            }
        ]
    },
    {
        type: "section",
        content: [
            {
                type: "subtitle",
                content: "第四章 协议终止"
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第八条 账号注销"
                    },
                    {
                        type: "text",
                        content: [
                            "用户可随时通过系统设置申请注销账号。账号注销后，平台将依法删除或匿名化处理其存储的物品信息。",
                            "若用户违反本协议规定，平台有权冻结其账号并停止服务。"
                        ]
                    }
                ]
            }
        ]
    },
    {
        type: "section",
        content: [
            {
                type: "subtitle",
                content: "第五章 其他"
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第九条 服务变更"
                    },
                    {
                        type: "text",
                        content: [
                            "平台有权根据业务发展调整存储空间配额、功能模块等，并以公告形式通知用户。"
                        ]
                    }
                ]
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第十条 法律适用"
                    },
                    {
                        type: "text",
                        content: [
                            "本协议的解释及争议解决均适用中华人民共和国法律。",
                            "因使用本服务产生的争议，应向平台所在地有管辖权的人民法院提起诉讼。"
                        ]
                    }
                ]
            }
        ]
    }
];


const privateText = [
    {
        type: "title",
        content: "隐私政策"
    },
    {
        type: "section",
        content: [
            {
                type: "subtitle",
                content: "第一章 总则与信息收集"
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第一条 收集目的"
                    },
                    {
                        type: "text",
                        content: [
                            "本政策旨在向用户说明本小程序如何收集、使用及保护用户的个人物品数据及相关多媒体信息。",
                            "我们仅出于实现物品数字化记录、分类管理及云端备份之目的收集必要信息。"
                        ]
                    }
                ]
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第二条 信息收集范围"
                    },
                    {
                        type: "text",
                        content: [
                            "账号信息：包括用户的微信公开信息（昵称、头像）或手机号，用于建立用户唯一档案及数据同步。",
                            "物品数据：用户主动录入的物品名称、价格、日期、品牌及分类标签等文字信息。",
                            "多媒体信息：用户上传的物品照片、视频，这是本程序核心管理功能的必要数据。",
                            "设备权限：在使用过程中，我们会申请相机（拍照录入）、相册（上传存量图片）以及存储权限。"
                        ]
                    }
                ]
            }
        ]
    },
    {
        type: "section",
        content: [
            {
                type: "subtitle",
                content: "第二章 信息的使用"
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第三条 使用方式"
                    },
                    {
                        type: "text",
                        content: [
                            "用于在不同设备间同步您的物品清单及图片数据。",
                            "通过对物品信息的结构化处理，为您提供搜索、分类统计和到期提醒等增值服务。",
                            "收集脱敏后的系统运行日志，用于分析系统稳定性并优化用户体验。"
                        ]
                    }
                ]
            }
        ]
    },
    {
        type: "section",
        content: [
            {
                type: "subtitle",
                content: "第三章 信息的存储与共享"
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第四条 数据存储"
                    },
                    {
                        type: "text",
                        content: [
                            "您的物品图片和信息将加密存储于云端服务器。除非法律要求，我们不会主动访问您的个人物品详情。",
                            "我们承诺在法律规定的最短期限内保存您的信息。"
                        ]
                    }
                ]
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第五条 共享与转让"
                    },
                    {
                        type: "text",
                        content: [
                            "本平台不涉及任何物品交易撮合，因此不会将您的物品信息共享给任何第三方商家或个人。",
                            "我们不会将您的个人记录用于商业化广告画像。"
                        ]
                    }
                ]
            }
        ]
    },
    {
        type: "section",
        content: [
            {
                type: "subtitle",
                content: "第四章 信息的安全保护"
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第六条 安全机制"
                    },
                    {
                        type: "text",
                        content: [
                            "采用HTTPS协议传输数据，确保图片和信息在上传过程中的安全。",
                            "对存储在数据库中的敏感信息进行加密处理，防止未经授权的访问或泄露。"
                        ]
                    }
                ]
            }
        ]
    },
    {
        type: "section",
        content: [
            {
                type: "subtitle",
                content: "第五章 用户权利"
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第七条 控制权"
                    },
                    {
                        type: "text",
                        content: [
                            "您可以随时编辑、删除单条物品信息或图片，相关操作将同步生效于云端。",
                            "您可以申请注销账号，注销后我们将立即停止收集信息，并在合理期限内彻底删除您名下的所有物品数据。"
                        ]
                    }
                ]
            }
        ]
    },
    {
        type: "section",
        content: [
            {
                type: "subtitle",
                content: "第六章 政策修订与法律适用"
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第八条 修订说明"
                    },
                    {
                        type: "text",
                        content: [
                            "随着产品功能的迭代（如增加OCR识别、导出清单功能），我们可能会修订本隐私政策，届时将通过应用内弹窗或通知告知您。"
                        ]
                    }
                ]
            },
            {
                type: "item",
                content: [
                    {
                        type: "subheading",
                        content: "第九条 法律管辖"
                    },
                    {
                        type: "text",
                        content: [
                            "本隐私政策受中华人民共和国法律管辖，如有争议，由平台所在地有管辖权的人民法院裁决。"
                        ]
                    }
                ]
            }
        ]
    }
];

    this.state={
      privateText,
      controlText,
      
    }
  }
  componentDidMount(){
    let url = window.location.href
    let result = getUrlCode(url,true)
    const { type } = result || {}

    this.setState({
      type,
    })
   
    
  }

  generateView = (data) => {
    return  data.map((item, index) => (
      <View key={index} className={item.type}>
        {typeof item.content === 'string' ? (
          <Text >{item.content}</Text>
        ) : (
          item.content.map((subItem, subIndex) => (
            <View key={subIndex} className={subItem.type}>
              {typeof subItem.content === 'string' ? (
                <Text>{subItem.content}</Text>
              ) : (
                subItem.content.map((subSubItem, subSubIndex) => (
                  <View key={subSubIndex} className={subSubItem.type}>
                    {typeof subSubItem.content === 'string' ? (
                      <Text>{subSubItem.content}</Text>
                    ) : (
                      subSubItem.content.map((subSubSubItem, subSubSubIndex) => (
                        <View key={subSubSubIndex} className={subSubSubItem.type}>
                          {typeof subSubSubItem.content === 'string' ? (
                            <Text>{subSubSubItem.content}</Text>
                          ) : (
                            // subSubSubItem.content.map((lastItem, subSubSubIndex) => (
                            //   <View key={subSubSubIndex} className='lastItem'>
                            //     <Text>{lastItem}</Text>
                            //   </View>
                            // ))
                            <Text className='lastItem'>{subSubSubItem}</Text>
                          )}
                        </View>
                      ))
                    )}
                  </View>
                ))
              )}
            </View>
          ))
        )}
      </View>
    ))
  }



  
 

  render () {
    const { type, privateText,
      controlText,
    } = this.state
    
    let tips = ''
    if(type == 0 && controlText){
      tips = this.generateView(controlText) 
    }else if(type == 1 && privateText){
      tips = this.generateView(privateText)
    }
   
    
    return (
      <View className='tips'>
       {tips}
        
      </View>
    )
  }
}
