# ObjectStack AI Marketing

私有的产品营销资料库，承载产品叙事、PPT 大纲、官网文案、案例与共享品牌资产。

## 资料归属

| 资料 | 归属仓库 | 本仓库的角色 |
| --- | --- | --- |
| ObjectStack 的代码、协议与技术文档 | `objectstack` | 引用已验证的功能事实，不复制技术规范。 |
| ObjectOS 官网与最终客户产品体验 | `objectos` | 维护面向最终客户的叙事与资产，不修改网站运行时代码。 |
| 企业版能力、定价与商业约束 | `cloud` | 引用可对外承诺的内容，不在此重写商业事实。 |
| 产品定位、PPT、案例、官网文案与素材 | `marketing` | 唯一的营销内容来源。 |
| 视频的文案、封面和发布状态 | `marketing` | 见 [视频库](content/videos/README.md)；成片在 Cloudflare R2，录制工具在 `objectstack`。 |

## 内容与语言结构

```text
products/
  objectstack/
    campaigns/
      developer-introduction/
        campaign.yaml                 # 跨语言的受众、目标与资产索引
        en/                           # 英文文案、脚本和本地化素材
        zh-Hans/                      # 简体中文文案、脚本和本地化素材
  objectos/
    campaigns/                         # 面向最终客户的材料（待建立）
shared/
  claims/              # 跨产品主张与依据（待建立）
  assets/              # 品牌与演示素材（待建立）
```

语言代码与官网保持一致，使用 BCP 47 的 `en` 与 `zh-Hans`：

- `en` 是英文的唯一目录名；不使用 `en-US`。
- `zh-Hans` 是简体中文的唯一目录名；不使用 `zh-CN`。
- `campaign.yaml`、素材 ID、来源提交和状态等语言无关信息放在 campaign 根目录；面对受众的文字分别维护在语言目录中。
- 两种语言是同一 campaign 的平行版本，而不是其中一种的附属翻译。发布时需要同步检查事实主张、CTA、截图和配音是否对应同一产品版本。

## 维护规则

1. 每一个可验证的产品主张都要链接至其权威来源。
2. 不将路线图、销售假设或未交付能力写成已上线功能。
3. ObjectStack 与 ObjectOS 分别维护叙事和受众；不要把二者写成一个产品的不同套餐。
4. 本仓库不得存放密钥、客户数据或未脱敏的截图与导出。
