WB.register({
  "id": "bigdata",
  "name": "医学大数据与人工智能基础",
  "en": "Medical Big Data and Fundamentals of Artificial Intelligence",
  "icon": "📊",
  "accent": "var(--teal)",
  "accentSoft": "var(--teal-soft)",
  "order": 3,
  "cat": "linchuang",
  "sem": "dasan1",
  "desc": "严格依据第 2–15、17 次课课堂 PPT 精编：从医学信息标准、AI 理论与算法、NLP 与计算机视觉，到智能医院、辅助诊断、影像信息学与组学、生物信息、药物研发、健康管理、大模型、具身智能与可用 AI，65 个知识点配代码图示与随堂精练。",
  "intro": "本科目按课程教学课次（第 2–15、17 次）组织，共 15 章 65 个知识点，正文与题目均来自课堂 PPT（章节首屏注明课件文件名、封面章次/题名、主讲教师、对应课次与精确页码）。课次安排依据《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62 原生课次表核实；第 1 次《绪论》与第 16 次《军事医学人工智能》课件暂未收录于课件压缩包，第 18 次为结课考核，故本册不设对应章节，留待补入课件后完善。部分课件原页存在口径或笔误处（如面积系数、LCS 递推与回溯起点、模型归属等），已在对应小节用校注说明，复习时以校注为准。往年题与测试题仅辅助标注考频，不充当正文来源。",
  "source": "G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip（第 2–15、17 次课课堂 PPT 共 15 份）；课次安排依据《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62",
  "chapters": [
    {
      "id": "bigdata-c2",
      "title": "第2章 医学大数据与信息标准",
      "desc": "官方课程第 2 次课（戎军艳主讲）：大数据国标定义与 5V/专属特征、DIKW 与用途、ICD/LOINC 等信息标准、HL7/CDA/DICOM 交换标准，以及预处理、PCA 与分析建模。",
      "knowledge": [
        {
          "title": "医学大数据的概念、5V 特征与专属特征",
          "summary": "大数据国标 GB/T 35295-2017 定义、存储单位 1024 递进、医学大数据定义、5V 通用特征与不完整/隐私/时序/冗余四大专属特征。",
          "tags": [
            "5V特征",
            "国标定义",
            "存储单位",
            "医学专属特征"
          ],
          "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P1–P18、P23–P27、P29–P30",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-2-医学大数据与信息标准-轨4(11).pptx》，课件标题标识「第二章」（标题页见 P5，题名《医学大数据与信息标准》），主讲教师：戎军艳；对应课程教学课次第 2 次「医学大数据与信息标准」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P1–P18。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-2-医学大数据与信息标准-轨4(11).pptx。本知识点正文严格依据该课堂课件整理。 并结合同课件 P23–P27、P29–P30（数据种类、5V 与医学专属特征）整理。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、从“去 IOE”与数据金矿看大数据的价值前提"
            },
            {
              "type": "p",
              "text": "课件以两起信息安全事件导入：**俄乌战争中 Oracle 终止对俄数据库业务支持**（全球 50% 以上的数据存在 Oracle 数据库中）；2013 年 5 月 **Snowden 棱镜计划**曝光后，我国开启“**去 IOE**”进程。**I = IBM、O = Oracle、E = EMC**。"
            },
            {
              "type": "p",
              "text": "课堂简答题“拥有大规模的医疗数据，就等同于拥有巨大价值的信息与财富吗？”的结论是：**不等于**。数据如同金矿，只有具备开采、提炼和加工的工具与方法，才能把海量数据转化为真正的信息与财富。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、大数据的定义与存储单位"
            },
            {
              "type": "p",
              "text": "**大数据**的国家标准定义出自 **GB/T 35295-2017《信息技术大数据术语》**：具有**体量大、来源多样、生成极快且多变**等特征，并且**难以用传统数据体系结构有效处理**的包含大量数据集的数据。"
            },
            {
              "type": "p",
              "text": "存储单位换算链（每相邻两级均为 **1024 倍**递进）：**bit → Byte → KB → MB → GB → TB → PB → EB → ZB → YB → BB → NB → DB**，其中 **1 Byte = 8 bit**。常见考点层级顺序为 KB → MB → GB → TB → PB → EB → ZB。"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "规模感知案例（课件 P10–P11）",
              "text": "Google 拥有 36 个数据中心；集装箱内可放置 1160 台服务器；一次 Google 搜索的能耗足以点亮一只 100W 灯泡 11 秒。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、医学大数据的定义"
            },
            {
              "type": "p",
              "text": "医学大数据是以**居民电子健康档案、电子病历、电子处方**等为核心，融合**可穿戴设备、智能健康电子产品**等产生的个人健康数据资源，构建**人口健康信息资源库**，用于**群体健康监测与疾病诊疗**。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、大数据的 5V 通用特征 vs 医学大数据的 4 个专属特征"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 224\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"224\" fill=\"#f8fafc\"/><defs><marker id=\"bds1-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">医学大数据特征对照（5V + 四专属）</text><rect x=\"20.0\" y=\"42.0\" width=\"311.0\" height=\"168.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"42.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"175.5\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">5V 通用特征（P27）</text><text x=\"33.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• Volume：数据规模大</text><text x=\"33.0\" y=\"116.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• Velocity：数据增长快</text><text x=\"33.0\" y=\"139.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• Variety：数据类型多样化</text><text x=\"33.0\" y=\"162.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• Veracity：真实性</text><text x=\"33.0\" y=\"185.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• Value：数据价值高</text><rect x=\"349.0\" y=\"42.0\" width=\"311.0\" height=\"168.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><rect x=\"349.0\" y=\"42.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"504.5\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">医学专属特征（P29）</text><text x=\"362.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 不完整性 Incomplete：记录缺失、随访不全</text><text x=\"362.0\" y=\"116.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 隐私性 Privacy：涉及患者敏感隐私</text><text x=\"362.0\" y=\"139.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 时序性 Temporal：随时间动态演变</text><text x=\"362.0\" y=\"162.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 冗余性 Redundancy：大量重复或无关记录</text></svg>",
              "caption": "5V 通用特征与医学专属特征对照（依课件 P27、P29）"
            },
            {
              "type": "table",
              "head": [
                "5V 维度",
                "英文与中文",
                "一句话辨析"
              ],
              "rows": [
                [
                  "V1",
                  "Volume 数据规模大",
                  "强调数据总量规模（PB/EB 级）"
                ],
                [
                  "V2",
                  "Velocity 数据增长快",
                  "强调生成与流转速度快"
                ],
                [
                  "V3",
                  "Variety 数据类型多样化",
                  "文本、影像、波形、组学等多类型"
                ],
                [
                  "V4",
                  "Veracity 真实性",
                  "强调数据质量与真实可信"
                ],
                [
                  "V5",
                  "Value 数据价值高",
                  "课件原文表述为“数据价值高”"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "课堂多选原题（P30）",
              "text": "“医疗大数据的通用特征是什么？”选项 A Volume, Velocity；B Variety, Value；C Vulnerable, Virtual；D Veracity。正确答案为 **A、B、D**。C 中的 Vulnerable（脆弱性）、Virtual（虚拟性）不属于 5V。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "根据国家标准 GB/T 35295-2017，下列哪项最准确概括了“大数据”的特征？",
              "options": [
                "仅指存储容量超过 PB 级的结构化表格数据",
                "具有体量大、来源多样、生成极快且多变等特征，难以用传统数据体系结构有效处理的数据",
                "专指医院信息系统中的电子病历数据",
                "只要是存储在云端的数据库都称为大数据"
              ],
              "answer": 1,
              "explain": "GB/T 35295-2017 强调体量大、来源多样、生成极快且多变，且难以用传统数据体系结构有效处理，不以某个固定容量门槛或是否上云来界定。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P9",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "我国推进“去 IOE”中的 I、O、E 分别指哪家公司？",
              "options": [
                "Intel、Oracle、EMC",
                "IBM、Oracle、EMC",
                "IBM、Oracle、Ericsson",
                "Intel、Oracle、Ericsson"
              ],
              "answer": 1,
              "explain": "IOE 是 IBM（服务器/小型机等）、Oracle（数据库）、EMC（存储）三家美国厂商的首字母缩写。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P3",
              "freq": "中频",
              "tested": "课内考点"
            },
            {
              "type": "single",
              "stem": "在大数据存储单位换算中，1 Byte 等于多少 bit？相邻两级大容量单位（如 GB 到 TB）之间的进率是多少？",
              "options": [
                "1 Byte = 4 bit，进率 1000",
                "1 Byte = 8 bit，进率 1000",
                "1 Byte = 8 bit，进率 1024",
                "1 Byte = 16 bit，进率 1024"
              ],
              "answer": 2,
              "explain": "1 Byte = 8 bit；KB、MB、GB、TB、PB、EB、ZB 等相邻单位均按 1024 递进。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P12",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "下列哪些属于医学大数据的专属特征？",
              "options": [
                "不完整性（Incomplete）",
                "隐私性（Privacy）",
                "时序性（Temporal）",
                "冗余性（Redundancy）",
                "Virtual 虚拟性"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "医学大数据四大专属特征为不完整性、隐私性、时序性、冗余性；Virtual 不属于医学专属特征，也不是 5V。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P29",
              "freq": "高频",
              "tested": "题库汇总"
            },
            {
              "type": "multiple",
              "stem": "医疗大数据的通用特征（5V）包括下列哪些英文维度？",
              "options": [
                "Volume",
                "Velocity",
                "Vulnerable",
                "Veracity",
                "Value"
              ],
              "answer": [
                0,
                1,
                3,
                4
              ],
              "explain": "5V 为 Volume、Velocity、Variety、Veracity、Value；Vulnerable 不在 5V 之列。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P27–P30",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "judge",
              "stem": "只要拥有大规模的医疗数据，就天然等同于拥有巨大价值的信息与财富。",
              "answer": false,
              "explain": "课件明确否定该观点：海量数据如金矿，必须借助开采、提炼、加工的工具与方法才能转化为有价值的信息。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P4",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "医学大数据的时序性（Temporal）是指患者的诊疗数据随时间动态产生和变化，需要按时间顺序理解和分析。",
              "answer": true,
              "explain": "时序性强调医疗数据的时间维度属性；同一患者的指标在不同时点差异很大。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P29",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "医学大数据定义中的核心数据资源不包括以下哪项？",
              "options": [
                "居民电子健康档案",
                "电子病历与电子处方",
                "患者社交平台的娱乐短视频",
                "可穿戴设备与智能健康电子产品产生的健康数据"
              ],
              "answer": 2,
              "explain": "课件 P13 强调以电子健康档案、电子病历、电子处方为核心，融合可穿戴设备等个人健康数据，并非泛泛的网络娱乐视频。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P13",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述大数据 5V 特征与医学大数据专属特征的异同，并各举一例说明。",
              "answerPoints": [
                "5V 是所有大数据的通用特征：Volume（数据规模大）、Velocity（数据增长快）、Variety（类型多样）、Veracity（真实性）、Value（数据价值高）。",
                "医学专属特征有 4 个：不完整性（Incomplete）、隐私性（Privacy）、时序性（Temporal）、冗余性（Redundancy）。",
                "举例说明：病历中检验项目漏记体现不完整性；患者姓名身份证号需脱敏体现隐私性；血糖随病程多次监测体现时序性；重复拷贝的检查记录体现冗余性。"
              ],
              "explain": "5V 侧重跨行业大数据共性，四大专属特征则反映医疗数据本身的质量、合规与时间属性，两者常结合出多选题。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P1–P18、P23–P27、P29–P30",
              "freq": "高频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "DIKW 体系、数据结构化分类与医学大数据用途",
          "summary": "数据—信息—知识—智慧的层级跃迁；结构化/半结构化/非结构化数据；医学数据种类与临床决策、流程优化、科研、肿瘤防治四大用途。",
          "tags": [
            "DIKW",
            "结构化数据",
            "临床决策支持",
            "个性化肿瘤防治"
          ],
          "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P19–P22、P23–P28、P31",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-2-医学大数据与信息标准-轨4(11).pptx》，课件标题标识「第二章」（标题页见 P5，题名《医学大数据与信息标准》），主讲教师：戎军艳；对应课程教学课次第 2 次「医学大数据与信息标准」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P19–P28。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-2-医学大数据与信息标准-轨4(11).pptx。本知识点正文严格依据该课堂课件整理。 并结合同课件 P4、P31 整理。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、DIKW 认知层级：数据 → 信息 → 知识 → 智慧"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 286\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"286\" fill=\"#f8fafc\"/><defs><marker id=\"bds2-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">DIKW 层级（自下而上：语境理解加深、价值递增）</text><rect x=\"22.0\" y=\"42.0\" width=\"170.0\" height=\"48.0\" rx=\"8\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"70.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">D 数据 Data</text><rect x=\"200.0\" y=\"42.0\" width=\"458.0\" height=\"48.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"69.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">原始的、未加工的观察结果或事实（如体温单上的 36.8、37.5）</text><rect x=\"22.0\" y=\"100.0\" width=\"170.0\" height=\"48.0\" rx=\"8\" fill=\"#0e7490\" stroke=\"#0e7490\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"128.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">I 信息 Information</text><rect x=\"200.0\" y=\"100.0\" width=\"458.0\" height=\"48.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"127.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">经过加工处理、具有逻辑或背景关联目的的数据（如某患者体温 36.8℃）</text><rect x=\"22.0\" y=\"158.0\" width=\"170.0\" height=\"60.0\" rx=\"8\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"192.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">K 知识 Knowledge</text><rect x=\"200.0\" y=\"158.0\" width=\"458.0\" height=\"60.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"182.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">系统整合、比较并理解背后的模式、原则与规律（如腋下体温正常范围及发热标</text><text x=\"212.0\" y=\"200.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">准）</text><rect x=\"22.0\" y=\"228.0\" width=\"170.0\" height=\"48.0\" rx=\"8\" fill=\"#4338ca\" stroke=\"#4338ca\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"256.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">W 智慧 Wisdom</text><rect x=\"200.0\" y=\"228.0\" width=\"458.0\" height=\"48.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"255.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">在特定情境下运用知识、经验、洞察力与价值观做出明智判断与决策的最高形式</text></svg>",
              "caption": "DIKW 金字塔层级关系（依课件 P31）"
            },
            {
              "type": "p",
              "text": "从 D 到 W **自下而上**，数据的语境、理解与价值逐步递增，而单条离散数据本身的实用价值有限。辨析方向易错：是“信息包含数据、知识包含信息”，而不是“数据包含信息”。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、医学数据的种类与结构化程度分类"
            },
            {
              "type": "p",
              "text": "医学数据的**内容种类**包括：**文字、数值、表单、图像、声音、组学数据**等（各有对应的病历文本、检验指标、检验申请单、CT/MRI、心音/语音、基因组测序数据）。按组织方式可分为三类："
            },
            {
              "type": "table",
              "head": [
                "结构化程度",
                "定义与特点",
                "典型例子"
              ],
              "rows": [
                [
                  "结构化数据",
                  "具有固定二维表结构，存于关系数据库中",
                  "患者基本信息表、检验结果数值表"
                ],
                [
                  "半结构化数据",
                  "有一定结构但不满足严格二维表，具有自我描述、易扩展、异构性等特点",
                  "XML 文档（如病历 XML 片段）"
                ],
                [
                  "非结构化数据",
                  "没有固定结构的数据（课件 P28 原图定义）",
                  "各种文档、各类报表、图像、视频/音频等"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、医学大数据的四大应用方向（P19–P22）"
            },
            {
              "type": "list",
              "items": [
                "**临床决策支持（CDSS）**：融合**知识库（指南、文献、专家共识）+ 病历数据**，经过 **NLP/医学术语处理、医学知识图谱、大数据分析、神经网络训练、医学逻辑推理**，最终输出辅助诊疗决策模型。",
                "**优化就诊流程**：**诊前**居家预诊、分诊、挂号导航；**诊中**诊室服务与数据互联；**诊后**随访、用药提醒与患者服务智能化。",
                "**基础研究**：支撑国家临床医学研究中心等开展疾病机制与群体研究。",
                "**个性化肿瘤防治**：在手术、化疗、放疗、靶向治疗、免疫治疗、激素治疗、骨髓移植 **7 类方案**中基于个体数据选择最优组合。"
              ]
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "易混点：三大数据分类 vs 六种数据内容",
              "text": "考试常把“图像/组学数据”塞进“结构化/非结构化”选项里混淆。结构化三分类只有**结构化、半结构化、非结构化**；XML 是**半结构化**的典型代表。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "关于 DIKW 体系，下列说法正确的是哪一项？",
              "options": [
                "数据包含信息，信息包含知识",
                "智慧包含信息，但知识与信息无关",
                "DIKW 指数据—信息—知识—智慧，从数据到智慧理解与价值逐步提升",
                "知识是未经加工的原始观察结果"
              ],
              "answer": 2,
              "explain": "DIKW 即 Data-Information-Knowledge-Wisdom；D 是原始事实，I 是加工关联后的数据，K 是模式规律，W 是情境决策；方向上信息源于数据而非被数据包含。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P31",
              "freq": "高频",
              "tested": "题库汇总"
            },
            {
              "type": "single",
              "stem": "按照 DIKW 模型，“腋下体温 36.8℃”属于哪一层级的概念？",
              "options": [
                "原始数据（Data）",
                "信息（Information）：赋予了测量部位与单位背景的事实",
                "智慧（Wisdom）",
                "不属于 DIKW 的任何一层"
              ],
              "answer": 1,
              "explain": "单纯数字 36.8 是原始数据符号，加上“腋下体温”这一语义与单位背景后即成为有明确含义的信息。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P31",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "下列哪种数据格式最典型的属于“半结构化数据”？",
              "options": [
                "关系数据库中的二维患者表",
                "XML 文档",
                "一张胸部 CT 平片图像",
                "一段心音音频"
              ],
              "answer": 1,
              "explain": "XML 具有自我描述标签、易扩展、异构等特点，是课件列举的半结构化数据代表；二维表是结构化，图像和音频属非结构化。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P25–P28",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "结构化数据只能存储数值，文字病历因为包含文字所以绝对不可能成为结构化数据。",
              "answer": false,
              "explain": "结构化指组织形式为固定二维表字段，字段内容既可以是数值也可以是定长文本；非结构化强调的是无固定结构。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P25–P28",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "医学数据在内容形态上可表现为下列哪些种类？",
              "options": [
                "文字与数值",
                "表单",
                "图像与声音",
                "组学数据"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "课件 P24–P26 列举医学数据种类包括文字、数值、表单、图像、声音、组学数据等。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P24–P26",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "医学大数据优化就诊流程的举措中，属于“诊前”与“诊后”环节的分别有哪些？",
              "options": [
                "诊前：居家预诊、分诊与挂号导航",
                "诊中：诊室服务与数据互联",
                "诊后：随访、用药提醒与患者服务智能化",
                "诊前：手术台上实时导航"
              ],
              "answer": [
                0,
                2
              ],
              "explain": "诊前重预诊分诊导航，诊中重诊室数据互联，诊后重随访与用药提醒；手术台导航属于诊中/术中而非诊前。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P20–P21",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在医学大数据支撑的个性化肿瘤防治中，课件列出的治疗方案选项共有几类？",
              "options": [
                "3 类",
                "5 类",
                "7 类",
                "10 类"
              ],
              "answer": 2,
              "explain": "课件 P22 列出手术、化疗、放疗、靶向治疗、免疫治疗、激素治疗、骨髓移植共 7 类治疗方案选项。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P22",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "简述医学大数据用于临床决策支持（CDSS）的基本构成要素与处理链条。",
              "answerPoints": [
                "两类输入基础：知识库（临床指南、文献、专家共识）与患者的病历数据。",
                "核心技术处理：自然语言处理与医学术语处理、医学知识图谱、大数据分析、神经网络训练、医学逻辑推理。",
                "输出目标：形成可用于辅助医生临床诊断与治疗决策的模型与建议，提高诊疗质量。"
              ],
              "explain": "CDSS 不是单纯的统计报表，而是“医学知识库 + 病历数据 + 智能算法推理”的综合系统。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P19",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "医学信息标准的需求、分类与编码体系",
          "summary": "标准化三要求（一致性、互操作性、可重复性）；信息表达/交换/处理流程标准；ICD、SNOMED-CT、LOINC、ICPC、DRG、UMLS、MeSH 对应关系与 ICD-10 编码树。",
          "tags": [
            "信息标准",
            "ICD-10",
            "LOINC",
            "SNOMED-CT",
            "UMLS"
          ],
          "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P3、P32–P42、P64",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-2-医学大数据与信息标准-轨4(11).pptx》，课件标题标识「第二章」（标题页见 P5，题名《医学大数据与信息标准》），主讲教师：戎军艳；对应课程教学课次第 2 次「医学大数据与信息标准」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P32–P42。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-2-医学大数据与信息标准-轨4(11).pptx。本知识点正文严格依据该课堂课件整理。 并结合同课件 P64 本章小结整理。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、为什么需要医学信息标准？标准化三要求"
            },
            {
              "type": "p",
              "text": "课件通过两个案例说明标准缺失的痛点：三家医院“职业”字典不统一，需要对照 **GB/T 2261.4-2003** 从业状况代码规范；同一种疾病被写成“上呼吸道感染、感冒、普通感冒、急性鼻咽炎”，编码上都对应 **ICD J00**。"
            },
            {
              "type": "p",
              "text": "标准化的三大核心要求（原生课件图形文本确认）：**一致性（Consistency）、互操作性（Interoperability）、可重复性（Repeatability）**，目标是**消除信息孤岛**。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、医学信息标准按功能分类"
            },
            {
              "type": "table",
              "head": [
                "类别",
                "内涵",
                "代表标准/示例"
              ],
              "rows": [
                [
                  "信息表达标准",
                  "对医学概念、术语、分类进行统一编码与命名",
                  "ICD、SNOMED / SNOMED-CT、标识标准等"
                ],
                [
                  "信息交换标准",
                  "规范不同系统间数据与文档的格式、消息传输",
                  "HL7、DICOM、XML、CDA 文档/消息规范等"
                ],
                [
                  "信息处理与流程标准",
                  "规范临床业务应用与诊疗管理流程",
                  "业务应用规范如 DRG（疾病诊断相关分组）等"
                ],
                [
                  "安全与隐私保护、通用信息技术标准",
                  "保障数据安全、隐私合规与底层通用技术互操作",
                  "数据脱敏/安全规范、通用 IT 标准等（另与 IHE 协同）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、医学术语与分类体系“对号入座”（P39 必考表）"
            },
            {
              "type": "table",
              "head": [
                "应用领域/场景",
                "对应标准缩写",
                "说明"
              ],
              "rows": [
                [
                  "电子病历（疾病分类）",
                  "ICD、SNOMED-CT",
                  "ICD 偏疾病统计分类，SNOMED-CT 覆盖更细粒度临床术语"
                ],
                [
                  "化验检查（检验项目）",
                  "LOINC",
                  "用于实验室检验与观测指标标识"
                ],
                [
                  "社区医疗",
                  "ICPC",
                  "基层/社区医疗常用分类体系"
                ],
                [
                  "医疗保险（病种付费分组）",
                  "DRG",
                  "疾病诊断相关分组"
                ],
                [
                  "综合集成（医学语言集成系统）",
                  "UMLS",
                  "统一医学语言系统，整合多种术语体系"
                ],
                [
                  "医学文献检索",
                  "MeSH",
                  "医学主题词表"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、ICD 与 ICD-10 编码结构"
            },
            {
              "type": "p",
              "text": "**ICD（国际疾病分类）**的作用：将疾病与健康问题的词句转换为**字母数字编码**，便于**存储、检索和分析**。课件给出的 **ICD-10 共 21 章、2036 个类目**。"
            },
            {
              "type": "p",
              "text": "**编码树结构（P41–P42）**：前三位字母+数字为**核心分类（类目）**，第 4 位小数点后为**亚目**。例如第一章感染性疾病 **A00–B99**，第十章呼吸系统疾病 **J00–J99**，第二十一章健康影响因素 **Z00–Z99**。"
            },
            {
              "type": "table",
              "head": [
                "编码示例",
                "层级含义"
              ],
              "rows": [
                [
                  "A00 霍乱；A01 伤寒和副伤寒；A06 阿米巴病",
                  "前三位：类目（三位核心分类）"
                ],
                [
                  "A06.0 急性阿米巴痢疾；A06.1 慢性阿米巴痢疾",
                  "A06 为类目，第 4 位 .0/.1 为亚目细分"
                ],
                [
                  "A06.2 阿米巴性结肠炎；A06.3 肠道阿米巴肿",
                  "同属 A06 类目下不同亚目"
                ]
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "下列哪一项不属于课件强调的医学信息标准化三大核心要求？",
              "options": [
                "一致性（Consistency）",
                "互操作性（Interoperability）",
                "可重复性（Repeatability）",
                "排他性（Exclusivity）"
              ],
              "answer": 3,
              "explain": "标准化三要求是一致性、互操作性、可重复性，目标是消除信息孤岛；排他性不在其中。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P34–P36",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "化学实验室检查项目的标准术语/编码对应的是下列哪一体系？",
              "options": [
                "ICPC",
                "LOINC",
                "MeSH",
                "DRG"
              ],
              "answer": 1,
              "explain": "LOINC 用于化验检查；ICPC 对应社区医疗，MeSH 对应医学文献，DRG 对应医疗保险分组。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P39",
              "freq": "高频",
              "tested": "课内考点"
            },
            {
              "type": "single",
              "stem": "在医学术语体系中，UMLS 主要用于什么场景？",
              "options": [
                "医学文献主题标引",
                "综合集成（统一医学语言系统，整合多种术语）",
                "门诊挂号费结算",
                "病理切片图像压缩"
              ],
              "answer": 1,
              "explain": "UMLS（统一医学语言系统）属于综合集成类标准，能把 ICD、SNOMED 等多种术语映射关联起来。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P39",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "ICPC 是医疗保险费用分组标准，而 DRG 是社区医疗分类标准。",
              "answer": false,
              "explain": "对应关系恰好相反：社区医疗对应 ICPC，医疗保险（DRG 付费分组）对应 DRG。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P39",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于 ICD-10 的结构规模与编码层级，下列哪项符合课件表述？",
              "options": [
                "共 10 章、1000 个亚目，前三位为亚目",
                "共 21 章、2036 个类目；前三位为核心分类（类目），第 4 位为亚目",
                "共 21 章，所有编码只有数字不含字母",
                "第 4 位为类目，前三位为亚目"
              ],
              "answer": 1,
              "explain": "ICD-10 共 21 章、2036 个类目；前三位是类目（如 A06 阿米巴病），小数点后第 4 位是亚目（如 A06.0）。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P40–P42",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 ICD-10 中，“A06.0 急性阿米巴痢疾”与“A06.1 慢性阿米巴痢疾”的关系是？",
              "options": [
                "属于不同章",
                "属于同一类目（A06）下的不同亚目",
                "A06.0 是 A06.1 的上级类目",
                "两者编码完全相同"
              ],
              "answer": 1,
              "explain": "前三位 A06 相同说明属于同一类目，小数点后第 4 位 .0 与 .1 表示其下不同亚目。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P42",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "下列属于医学信息交换标准的有哪些？",
              "options": [
                "HL7",
                "DICOM",
                "XML（用于医疗信息交换）",
                "ICD-10 疾病分类编码"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "HL7、DICOM、XML/CDA 属于信息交换标准；ICD-10 属于信息表达（分类编码）标准。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P37–P38、P43–P45",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "举例说明医学信息标准在消除“信息孤岛”中的作用，并写出标准化三要求。",
              "answerPoints": [
                "标准化三要求：一致性（Consistency）、互操作性（Interoperability）、可重复性（Repeatability）。",
                "作用举例：统一职业字典（参照 GB/T 2261.4-2003）避免不同医院对同一职业编码不一致。",
                "统一疾病命名与编码（如将感冒、普通感冒、上呼吸道感染等对应到 ICD J00），使不同医院、医保和科研系统能准确交换与汇总数据，消除信息孤岛。"
              ],
              "explain": "标准解决的核心问题是“同名不同义、同义不同名、格式互不兼容”。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P3、P32–P42、P64",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "医学信息交换标准：HL7、CDA、DICOM 与 IHE",
          "summary": "HL7 四部分与 Primary 标准族（V2/V3/CDA/FHIR）、HL7 消息段 MSH/PID/PV1、CDA 文档头体结构、DICOM 3.0 与 IHE。",
          "tags": [
            "HL7",
            "CDA",
            "DICOM",
            "FHIR"
          ],
          "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P43–P45、P64",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-2-医学大数据与信息标准-轨4(11).pptx》，课件标题标识「第二章」（标题页见 P5，题名《医学大数据与信息标准》），主讲教师：戎军艳；对应课程教学课次第 2 次「医学大数据与信息标准」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P43–P45。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-2-医学大数据与信息标准-轨4(11).pptx。本知识点正文严格依据该课堂课件整理。 并结合同课件 P64 本章小结整理。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、HL7（Health Level Seven）标准体系"
            },
            {
              "type": "p",
              "text": "HL7 是医疗行业中广泛使用的电子数据交换标准，旨在实现不同医疗信息系统之间的**数据互操作性**。课件给出 HL7 标准由四部分组成：**主要（Primary）标准、临床和管理领域标准、应用指导、规则和参照**。"
            },
            {
              "type": "p",
              "text": "其中 **Primary（主要）部分最常用**，包括 **HL7 V2、HL7 V3、CDA、HL7 FHIR**。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、HL7 消息结构与 CDA 文档结构对比"
            },
            {
              "type": "table",
              "head": [
                "对比项",
                "HL7 消息（V2 风格示例）",
                "CDA（临床文档架构）"
              ],
              "rows": [
                [
                  "基本形态",
                  "由“段（Segment）”组成的文本消息流",
                  "结构化临床文档（XML 载体）"
                ],
                [
                  "顶层组成",
                  "示例中的 MSH、EVN、PID、PV1 等段",
                  "**文档头（Header）+ 文档体（Body）**"
                ],
                [
                  "内部细分",
                  "段内以分隔符（如 | 和 ^）划分字段与组件",
                  "文档体进一步包含 **Section（文档段）** 和 **Entry（条目）**"
                ],
                [
                  "课件实例",
                  "MSH|^~\\&|ADT_SYS|...|ADT^A04|... 传递患者“李伟 PAT001 入住外科 3A 病房”信息；PID 记录患者身份、PV1 记录就诊/住院信息",
                  "用于结构化承载出院小结、病历摘要等临床文档"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、DICOM 3.0 与 IHE"
            },
            {
              "type": "list",
              "items": [
                "**DICOM 3.0** 是当前使用的版本，用于医学影像及派生结构化文档的**生成、存储、展示、提取、查询、打印及工作流管理**。",
                "DICOM 文件内容包含三大部分：**标识信息、图像数据以及相关（患者/检查）信息**。",
                "课件小结页（P64）在医学信息交换标准中与 HL7、DICOM 并列提及的还有 **IHE**（集成医疗企业/医疗信息系统集成规范，侧重推动不同系统间流程与接口的协同集成）。"
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "一句话区分 HL7 与 DICOM",
              "text": "**HL7** 管临床与行政管理“消息/文档/流程”（患者入院、医嘱、检验报告），**DICOM** 管“医学影像”及其配套信息。考试中把“CT 影像存储传输标准”选成 HL7 是最常见的错误。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "医学影像的生成、存储、展示、查询和打印最应遵循下列哪个标准？",
              "options": [
                "HL7 V2",
                "DICOM 3.0",
                "ICD-10",
                "MeSH"
              ],
              "answer": 1,
              "explain": "DICOM 是医学影像及派生文档的标准，当前版本为 DICOM 3.0；HL7 主要面向非影像类的临床与管理数据交换。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P45",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "下列哪一项不属于 HL7 Primary（主要）部分包含的标准？",
              "options": [
                "HL7 V2",
                "HL7 V3",
                "CDA 与 HL7 FHIR",
                "ICD-10 疾病分类"
              ],
              "answer": 3,
              "explain": "HL7 Primary 包括 HL7 V2、HL7 V3、CDA、HL7 FHIR；ICD-10 是疾病分类标准而非 HL7 的子标准。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P43",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 CDA 文档结构中，文档体（Body）向下细分为哪两个核心层级？",
              "options": [
                "MSH 和 PID",
                "Section（文档段）和 Entry（条目）",
                "像素和体素",
                "类目和亚目"
              ],
              "answer": 1,
              "explain": "CDA 由文档头与文档体组成，文档体包含 Section（文档段）和 Entry（条目）。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P44",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "HL7 V2 消息示例中出现 MSH、EVN、PID、PV1，这些缩写代表什么？",
              "options": [
                "四种医学影像模态",
                "HL7 消息中的不同功能“段（Segment）”，如 MSH 消息头、PID 患者身份、PV1 就诊信息",
                "四种疾病编码",
                "XML 的四种属性"
              ],
              "answer": 1,
              "explain": "HL7 消息由多个功能段组成，段名如 MSH（消息头段）、EVN（事件段）、PID（患者标识段）、PV1（患者就诊段）。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P43",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "DICOM 文件中只包含纯像素矩阵，不包含患者标识和检查相关信息。",
              "answer": false,
              "explain": "课件明确 DICOM 文件包含标识、图像及相关信息三部分，并非只有像素。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P45",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "下列关于医学信息交换标准的说法正确的有哪些？",
              "options": [
                "HL7 标准包括主要标准、临床和管理领域标准、应用指导、规则和参照四部分",
                "HL7 FHIR 属于较新的医疗信息交换标准框架",
                "DICOM 3.0 支持医学影像查询、打印及工作流管理",
                "IHE 与医学信息系统间的集成协同相关"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "四项均符合课件 P43–P45 及 P64 的表述。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P43–P45、P64",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "比较 HL7 与 DICOM 在医学信息系统中的应用侧重点，并说明 CDA 与 HL7 的关系。",
              "answerPoints": [
                "HL7 侧重点：规范患者行政与临床信息的电子交换（如入院登记 ADT 消息、医嘱与报告），标准族含 V2、V3、CDA、FHIR。",
                "DICOM 侧重点：规范医学影像及其派生数据的获取、存储、传输、显示、打印与工作流管理。",
                "CDA 与 HL7 关系：CDA（临床文档架构）本身是 HL7 标准体系 Primary 部分的重要组成标准之一，以文档头+文档体组织结构化临床文档。"
              ],
              "explain": "答题时抓住“HL7 管消息/业务文档交换，CDA 是 HL7 里的文档规范，DICOM 管影像”。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P43–P45",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "数据分析流程、数据预处理、PCA 降维与分析类型",
          "summary": "数据分析六主环节、脏数据 5 问题、离散化与 One-Hot 编码、最小-最大与 Z-score 标准化算例、PCA 原理与 Python 实操、三类数据分析与算法对应。",
          "tags": [
            "数据预处理",
            "One-Hot",
            "标准化",
            "PCA",
            "数据分析类型"
          ],
          "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P46–P63",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-2-医学大数据与信息标准-轨4(11).pptx》，课件标题标识「第二章」（标题页见 P5，题名《医学大数据与信息标准》），主讲教师：戎军艳；对应课程教学课次第 2 次「医学大数据与信息标准」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P46–P63。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-2-医学大数据与信息标准-轨4(11).pptx。本知识点正文严格依据该课堂课件整理。 公式页 P52–P53 已核对原图排版公式，P47 流程图已视觉核对。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、数据分析的六个主环节（P47 原图精确复刻）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 268\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"268\" fill=\"#f8fafc\"/><defs><marker id=\"bds3-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">数据分析六主环节及其子步骤</text><rect x=\"22.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">1 分析设计</text><text x=\"120.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">明确目标</text><text x=\"120.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">设计方案</text><rect x=\"242.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2 数据收集</text><text x=\"340.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">数据收集</text><text x=\"340.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">数据整合</text><rect x=\"462.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">3 数据预处理</text><text x=\"560.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">去除噪声、缺失值处理</text><text x=\"560.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">特征提取、特征选择</text><rect x=\"22.0\" y=\"168.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"196.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">4 数据分析建模</text><text x=\"120.0\" y=\"216.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">模型选择</text><text x=\"120.0\" y=\"232.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">建模分析、模型测试</text><rect x=\"242.0\" y=\"168.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"196.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">5 数据可视化</text><text x=\"340.0\" y=\"216.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">数据展示</text><text x=\"340.0\" y=\"232.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">结果展示</text><rect x=\"462.0\" y=\"168.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"196.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">6 报告撰写</text><text x=\"560.0\" y=\"216.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">总结报告</text><text x=\"560.0\" y=\"232.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">结论呈现</text><line x1=\"220.0\" y1=\"88.0\" x2=\"240.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds3-arr)\"/><line x1=\"440.0\" y1=\"88.0\" x2=\"460.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds3-arr)\"/><path d=\"M 560.0 132.0 L 560.0 149.0 L 120.0 149.0 L 120.0 165.0\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds3-arr)\"/><line x1=\"220.0\" y1=\"210.0\" x2=\"240.0\" y2=\"210.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds3-arr)\"/><line x1=\"440.0\" y1=\"210.0\" x2=\"460.0\" y2=\"210.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds3-arr)\"/></svg>",
              "caption": "数据分析六主环节与子步骤（复刻自第 2 章 PPT P47）"
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "高频混淆点：主环节 vs 子步骤",
              "text": "题目问“属于数据预处理主环节下子步骤的有”时，应选**去除噪声、缺失值处理、特征提取、特征选择**；“数据整合”属于**数据收集**环节，“模型测试”属于**数据分析建模**环节。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、脏数据的 5 类典型问题（P48）"
            },
            {
              "type": "list",
              "items": [
                "**数据重复**：同一记录多次出现；",
                "**不完整**：关键字段缺失；",
                "**不准确**：如年龄 = −10；",
                "**不一致**：编码、命名或度量单位存在差异；",
                "**高维度性**：变量数量过多，增加分析复杂度。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、离散化与 One-Hot 编码（P49–P51）"
            },
            {
              "type": "p",
              "text": "分类变量需转为数值以便模型计算：二值离散化如**男 → 1、女 → 0**。多值分类变量有两种思路："
            },
            {
              "type": "table",
              "head": [
                "编码方式",
                "做法",
                "优缺点/例子"
              ],
              "rows": [
                [
                  "数值法（整数编码）",
                  "直接映射为 1、2、3…",
                  "简单但会引入人为的大小/序关系；如新冠分型轻/普通/重/危重映射为 1~4（若本身有轻重顺序尚可，无顺序分类慎用）"
                ],
                [
                  "One-Hot（独热编码）",
                  "用长度为类别数的二进制向量表示，仅对应位为 1，其余为 0",
                  "消除虚假数值序关系；如 5 种疾病（肺鳞癌、肺腺癌、小细胞肺癌、肺结节、肺炎）编码为 5 维单位向量"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、两种核心标准化公式与算例（P52–P53）"
            },
            {
              "type": "table",
              "head": [
                "方法",
                "公式",
                "课件算例与结果",
                "特点"
              ],
              "rows": [
                [
                  "最小-最大标准化",
                  "v' = (v − min_A)/(max_A − min_A) × (new_max_A − new_min_A) + new_min_A",
                  "min=5，max=90，v=80mm：映射 [0,1] 得 **0.882**；若映射 [−1,1] 得 **0.7647**（≈0.765）",
                  "线性缩放到指定区间，对极端值敏感"
                ],
                [
                  "Z-score 标准化",
                  "v' = (v − Ā) / σ_A（均值 Ā、标准差 σ_A）",
                  "均值 53、标准差 12，v=80mm：(80−53)/12 = **2.25**",
                  "课件强调对离群点**不敏感**（相对更稳健）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "五、PCA 主成分分析（P54–P62）"
            },
            {
              "type": "p",
              "text": "**PCA 核心思想**：把原变量**重组为互相正交的综合变量（主成分）**，选取较少的综合变量，**尽可能多地反映原变量的信息**（达到降维、去冗余的目的）。"
            },
            {
              "type": "p",
              "text": "**课件案例与 Python 实操**：31 个地区、10 项卫生指标（X1 医疗卫生机构数、X2 三级医院数、X3 卫生人员数、X4 每千人口卫技人员数、X5 医院人员数、X6 医疗卫生机构床位数、X7 每千人口床位、X8 卫生总费用、X9 人均卫生总费用、X10 基本医保参保人数），数据来自 **2019 中国卫生健康统计年鉴**；Python 用 <code>pd.read_csv(..., encoding=\"gbk\")</code> 读取、<code>(data-data.mean())/data.std()</code> 标准化，再做 PCA 建模，取前 3 个主成分构建降维模型对各地医疗水平进行排名。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "六、三类数据分析与典型算法对应（P63 必考表）"
            },
            {
              "type": "table",
              "head": [
                "分析类型",
                "回答的问题",
                "分析方法",
                "典型算法"
              ],
              "rows": [
                [
                  "描述性分析",
                  "发生了什么？",
                  "关联规则 / 聚类",
                  "Apriori、FP Growth；k-均值、近邻传播、层次聚类"
                ],
                [
                  "诊断性分析",
                  "为什么会发生？",
                  "回归 / 分类",
                  "LASSO、线性、多项式、岭、支持向量回归；决策树、K-近邻、朴素贝叶斯、支持向量机"
                ],
                [
                  "预测性分析",
                  "什么将可能发生？",
                  "神经网络 / 时间序列分析 / 回归",
                  "神经网络、马尔科夫预测（时间序列）、回归算法"
                ]
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "根据课件数据分析流程图，下列哪一组全部属于“数据预处理”主环节下的子步骤？",
              "options": [
                "明确目标、设计方案",
                "数据收集、数据整合",
                "去除噪声、缺失值处理、特征提取、特征选择",
                "模型选择、建模分析、模型测试"
              ],
              "answer": 2,
              "explain": "数据预处理的子步骤是去噪、缺失值处理、特征提取与特征选择；A 属分析设计，B 属数据收集，D 属数据分析建模。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P47",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "某变量有肺鳞癌、肺腺癌、小细胞肺癌、肺结节、肺炎 5 个无顺序类别，采用 One-Hot 编码后每个样本的向量特征是？",
              "options": [
                "一个取值 1～5 的整数",
                "长度为 5 的二进制向量，且只有对应类别位置为 1、其余为 0",
                "固定为 3 维向量",
                "包含负数的标准正态分布向量"
              ],
              "answer": 1,
              "explain": "One-Hot 编码对 n 个类别产生 n 维向量，每个向量恰有一个 1；5 种疾病对应 5 维单位向量。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P51",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "某指标最小值 min=5、最大值 max=90，将观测值 v=80 用最小-最大标准化映射到 [0,1] 区间，结果为？",
              "options": [
                "0.75",
                "0.882",
                "1.118",
                "2.25"
              ],
              "answer": 1,
              "explain": "v' = (80−5)/(90−5)×(1−0)+0 = 75/85 ≈ 0.882。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P52",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "接上题数据，若改映射到 [−1,1] 区间，结果约为？",
              "options": [
                "−0.882",
                "0",
                "0.765（约 0.7647）",
                "1.765"
              ],
              "answer": 2,
              "explain": "v' = 75/85×2 − 1 = 150/85 − 1 = 65/85 = 13/17 ≈ 0.7647。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P52",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "某指标样本均值为 53、标准差为 12，用 Z-score 标准化计算观测值 80 的标准化值，结果为？",
              "options": [
                "−2.25",
                "2.25",
                "1.67",
                "0.67"
              ],
              "answer": 1,
              "explain": "Z = (v − 均值)/标准差 = (80−53)/12 = 27/12 = 2.25；课件指出 Z-score 对离群点不敏感。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P53",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "关于 PCA（主成分分析）的说法，正确的有哪些？",
              "options": [
                "将原变量重组为互相正交的综合变量",
                "目的是用较少综合变量尽可能多地反映原变量信息",
                "属于降维手段",
                "重组后的各主成分要求彼此完全线性相关"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "PCA 的关键正是让各主成分互不相关（正交），从而消除冗余信息并降维；D 与正交定义相反。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P54–P62",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "“为什么某地区心血管疾病发病率会上升？”这一问题在数据分析类型中最对应哪一类？",
              "options": [
                "描述性分析",
                "诊断性分析",
                "预测性分析",
                "数据可视化"
              ],
              "answer": 1,
              "explain": "“为什么会发生”对应诊断性分析，常用回归与分类算法；描述性回答“发生了什么”，预测性回答“将发生什么”。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P63",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关联规则算法（Apriori、FP Growth）和聚类算法（k-均值）在课件中被归入哪类分析？",
              "options": [
                "预测性分析",
                "诊断性分析",
                "描述性分析",
                "处方审核"
              ],
              "answer": 2,
              "explain": "两者均属于描述性分析（回答“发生了什么”）下的关联规则与聚类方法。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P63",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "列举脏数据的五类典型问题，并说明 Z-score 标准化与最小-最大标准化的主要区别。",
              "answerPoints": [
                "脏数据 5 问题：数据重复、不完整、不准确（如年龄为负）、不一致（编码/命名/度量差异）、高维度性。",
                "公式区别：最小-最大标准化按 (v−min)/(max−min) 线性拉伸到指定区间（如 [0,1]）；Z-score 按 (v−均值)/标准差转换，结果均值为 0。",
                "特性区别：最小-最大标准化受极端最大最小值影响大；课件指出 Z-score 对离群点不敏感。"
              ],
              "explain": "作答需把公式思想与对离群点敏感性差异写清楚。",
              "source": "《大数据-2-医学大数据与信息标准-轨4(11).pptx》（第二章）P48、P52–P53",
              "freq": "高频",
              "level": "重点"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c3",
      "title": "第3章 人工智能基础理论",
      "desc": "官方课程第 3 次课（黄东主讲）：智能与 AI 定义、人机关系、三次高峰两次低谷发展史、三大流派精确对比及算法/算力/数据三驾马车与 TensorFlow/PyTorch 框架。",
      "knowledge": [
        {
          "title": "智能与人工智能的基本内涵及人机关系",
          "summary": "智能 = 知识 + 智力；AI 是关于知识的科学；人类智能与人工智能之间的模拟、激发与反馈关系（投影与拓展延伸）。",
          "tags": [
            "智能定义",
            "人工智能定义",
            "人机关系"
          ],
          "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P5–P12",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-3-人工智能基础理论(7).pptx》，课件标题标识「第三章」（标题页见 P1，题名《人工智能基础理论》），主讲教师：黄东；对应课程教学课次第 3 次「人工智能基础理论」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P5–P12。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-3-人工智能基础理论(7).pptx。本知识点正文严格依据该课堂课件整理。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、智能与人工智能的定义"
            },
            {
              "type": "list",
              "items": [
                "**智能 = 知识 + 智力**（P6）：知识是人类智能行为的基础，智力是与知识获取、运用相关的综合能力。",
                "**人工智能定义（P8）**：人工智能是**关于知识的科学**，研究使用计算机模拟人类智能行为（**学习、推理、思考、规划**等），继而用于研究**知识的发现、表征与应用**。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、人类智能与人工智能的关系（P9–P11）"
            },
            {
              "type": "p",
              "text": "课件用“人类智能 ↔ 实际问题/模型 ↔ 计算机模拟实现 ↔ 效能评价反馈”的闭环说明：人类智能激发产生实际问题与模型，计算机通过算法与程序模拟实现，再经**效能评价与反馈**不断优化。"
            },
            {
              "type": "p",
              "text": "核心结论：**人工智能是人类智能的“投影、拓展延伸”**。方向不能颠倒——是人工智能模仿、投影并拓展人类智能，而不是人类智能模仿人工智能。"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "易错对比",
              "text": "在随堂测验与往年考题中，“智能的核心构成”正确答案是**知识和智力的总和**，干扰项常写成“知识和能力的总和”“智慧和能力的总和”或“智商和能力的总和”。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "“人工智能基础理论框架”相关课程中，关于“智能”的核心构成，正确表述是？",
              "options": [
                "知识和能力的总和",
                "知识和智力的总和",
                "智慧和能力的总和",
                "智商和能力的总和"
              ],
              "answer": 1,
              "explain": "智能 = 知识 + 智力，正确选项为“知识和智力的总和”，其余“能力/智商/智慧”均为干扰替换词。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P6",
              "freq": "高频",
              "tested": "题库汇总"
            },
            {
              "type": "single",
              "stem": "人工智能（AI）的定义强调它是哪一领域的科学？",
              "options": [
                "关于数据的科学，只研究数据压缩",
                "关于知识的科学，研究用计算机模拟学习、推理、思考、规划等人类智能行为",
                "关于机械制造的科学",
                "关于生物医学实验动物解剖的科学"
              ],
              "answer": 1,
              "explain": "课件 P8 定义 AI 为“关于知识的科学”，模拟学习、推理、思考、规划等智能行为并研究知识发现、表征与应用。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P8",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "人工智能是人类智能的“投影”与“拓展延伸”，计算机模拟智能行为的效能需要通过评价反馈持续优化。",
              "answer": true,
              "explain": "符合课件 P9–P11 的人机关系论述：人类智能提供问题与模型，计算机模拟实现并经效能评价反馈优化。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P9–P11",
              "freq": "高频",
              "tested": "题库汇总"
            },
            {
              "type": "judge",
              "stem": "人类智能是人工智能的“投影与拓展延伸”，即人类智能是对 AI 的简单模仿。",
              "answer": false,
              "explain": "方向颠倒错误：正确关系是人工智能模仿、投影并拓展延伸人类智能。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P9–P11",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据人工智能的定义，AI 模拟的人类智能行为主要包括哪些？",
              "options": [
                "学习",
                "推理",
                "思考",
                "规划"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "课件 P8 明列学习、推理、思考、规划四项人类智能行为，并进一步研究知识的发现、表征与应用。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P8",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "人工智能发展历程：三次高峰、两次低谷与里程碑",
          "summary": "图灵测试、达特茅斯会议、感知机兴衰（XOR 与 Karp NP-hard）、BP 算法沿革、深蓝、深度学习诞生、AlexNet 与 AlphaGo 及多模态大模型时间线。",
          "tags": [
            "AI发展史",
            "感知机",
            "BP算法",
            "AlexNet",
            "深度学习"
          ],
          "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P13–P42",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-3-人工智能基础理论(7).pptx》，课件标题标识「第三章」（标题页见 P1，题名《人工智能基础理论》），主讲教师：黄东；对应课程教学课次第 3 次「人工智能基础理论」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P13–P42。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-3-人工智能基础理论(7).pptx。本知识点正文严格依据该课堂课件整理。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、第一次高峰与第一次低谷（1950–1971）"
            },
            {
              "type": "table",
              "head": [
                "时间",
                "事件/人物",
                "意义或局限"
              ],
              "rows": [
                [
                  "1950",
                  "图灵发表《计算机械与智能》",
                  "提出“图灵测试”，以行为测试判定机器是否具有智能"
                ],
                [
                  "1956",
                  "达特茅斯会议（John MacCarthy、Marvin Minsky、Claude Shannon 等）",
                  "标志“人工智能（AI）”正式诞生"
                ],
                [
                  "1958",
                  "Rosenblatt 在 IBM704 上提出 **Perceptron（感知机）**（1959–1962 MARK I）",
                  "开启第一次发展高峰；1962 年西洋跳棋程序击败罗伯特·尼雷"
                ],
                [
                  "1969",
                  "Minsky 与 Papert 发表《感知机》",
                  "从数学上批评单层感知机**难以解决异或（XOR）问题**，研究经费被砍、1971 年进入低谷"
                ],
                [
                  "1972",
                  "Richard Karp 论文提出 21 个 NP-hard 问题（课件 P23）",
                  "问题复杂度与输入规模呈幂次相关，说明**当时算力不足**同样是 AI 第一次低谷的核心制约"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、第二次高峰与第二次低谷（BP 算法脉络 → 1990 低谷）"
            },
            {
              "type": "list",
              "items": [
                "BP（误差反向传播）思想演进脉络：**Ivakhnenko（1966）→ Linnainmaa（1970）→ Werbos（1974 博士论文提出 BP 概念）→ Rumelhart、Hinton、Williams 在 Nature 发表经典 BP 论文**。",
                "年份核对说明：课件时间线标在 **1986**（第二高峰），P26 正文有一处写“1984”，但同页文献引用与 Nature 论文截图均为 **1986**（vol. 323），故按 **1986** 记忆。",
                "局限与新低谷：前馈/BP 全连接网络计算复杂，图像向量化后难以做复杂二维目标抽取，**1990 年**进入**第二次低谷**。（2004 年 IEEE 设立 **Frank Rosenblatt Award** 纪念感知机先驱。）"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、第三次高峰与深度学习、大模型时代（1997–至今）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 228\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"228\" fill=\"#f8fafc\"/><defs><marker id=\"bds4-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">第三次高峰以来的关键节点（依第 3 章 P27–P42 整理）</text><rect x=\"22.0\" y=\"46.0\" width=\"108.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"76.0\" y=\"99.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">1997 深蓝</text><text x=\"76.0\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">IBM 深蓝胜卡斯</text><text x=\"76.0\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">帕罗夫</text><text x=\"76.0\" y=\"151.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">（本质属符号主</text><text x=\"76.0\" y=\"167.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">义博弈）</text><rect x=\"154.0\" y=\"46.0\" width=\"108.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"208.0\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2006 深度学习</text><text x=\"208.0\" y=\"100.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">诞生</text><text x=\"208.0\" y=\"120.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Hinton 发表 Sci</text><text x=\"208.0\" y=\"136.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">ence 降维</text><text x=\"208.0\" y=\"152.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">与 Neural Compu</text><text x=\"208.0\" y=\"168.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">tation 深度信念</text><text x=\"208.0\" y=\"184.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">网</text><rect x=\"286.0\" y=\"46.0\" width=\"108.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"99.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2012 AlexNet</text><text x=\"340.0\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">ILSVRC 夺魁，准</text><text x=\"340.0\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">确率超 80%</text><text x=\"340.0\" y=\"151.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Top-5 错误率降</text><text x=\"340.0\" y=\"167.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">至 16.4%</text><rect x=\"418.0\" y=\"46.0\" width=\"108.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"472.0\" y=\"115.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2016 AlphaGo</text><text x=\"472.0\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">AlphaGo 战胜李</text><text x=\"472.0\" y=\"151.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">世石</text><rect x=\"550.0\" y=\"46.0\" width=\"108.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"604.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2022–2025 L</text><text x=\"604.0\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">LM</text><text x=\"604.0\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">ChatGPT(2022</text><text x=\"604.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">底起)、GPT-4(2</text><text x=\"604.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">023)</text><text x=\"604.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">SORA/GPT-4o/o1</text><text x=\"604.0\" y=\"176.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">(2024)、DeepS</text><text x=\"604.0\" y=\"192.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">eek(2025)</text><line x1=\"132.0\" y1=\"129.0\" x2=\"152.0\" y2=\"129.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds4-arr)\"/><line x1=\"264.0\" y1=\"129.0\" x2=\"284.0\" y2=\"129.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds4-arr)\"/><line x1=\"396.0\" y1=\"129.0\" x2=\"416.0\" y2=\"129.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds4-arr)\"/><line x1=\"528.0\" y1=\"129.0\" x2=\"548.0\" y2=\"129.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds4-arr)\"/></svg>",
              "caption": "AI 第三次高峰及大模型时代关键里程碑（依第 3 章 PPT 整理）"
            },
            {
              "type": "p",
              "text": "AlexNet 的关键技术点（课件 P36–P40）：**双 GPU 并行、数据增广、ReLU 激活、随机 Dropout、重叠池化**。当前 AI 正由单模态大语言模型走向**多模态大模型**时代。"
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "低谷原因答题规范",
              "text": "第一次低谷不能只写“异或问题”：完整答案应包含 **① 感知机/XOR 理论局限与 Minsky 批评导致经费削减；② Karp 指出的 NP-hard 计算复杂度过高、当时算力不足**。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "标志“人工智能（Artificial Intelligence）”正式诞生的事件是？",
              "options": [
                "1950 年图灵发表《计算机械与智能》",
                "1956 年达特茅斯会议",
                "1958 年 Rosenblatt 提出感知机",
                "2006 年 Hinton 提出深度学习"
              ],
              "answer": 1,
              "explain": "1956 年达特茅斯会议正式提出并确立“人工智能”学科名称；1950 年图灵测试是重要前奏。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P15–P17",
              "freq": "高频",
              "tested": "题库汇总"
            },
            {
              "type": "single",
              "stem": "20 世纪 70 年代初 AI 陷入第一次低谷，除 Minsky 指出感知机难以解决异或（XOR）问题外，课件 P23 强调的另一核心制约因素是？",
              "options": [
                "计算机存储器体积过小且显示器分辨率低",
                "Richard Karp 指出的 NP-hard 问题计算复杂度高、当时算力不足",
                "互联网速度太慢",
                "医学专家拒绝提供知识"
              ],
              "answer": 1,
              "explain": "Karp（1972）给出 21 个 NP-hard 问题，指出问题复杂度与输入规模幂次相关，当时算力不足严重制约 AI 发展。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P22–P23",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在误差反向传播（BP）算法发展脉络中，于 1974 年博士论文中明确提出 BP 概念的是？",
              "options": [
                "Ivakhnenko",
                "Linnainmaa",
                "Werbos",
                "Rosenblatt"
              ],
              "answer": 2,
              "explain": "脉络为 Ivakhnenko 1966 → Linnainmaa 1970 → Werbos 1974 博士论文 → Rumelhart/Hinton/Williams 1986 Nature 经典论文。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P25–P26",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "1997 年 IBM“深蓝”战胜国际象棋世界冠军卡斯帕罗夫，从 AI 三大流派看其本质属于哪一流派的代表性成果？",
              "options": [
                "连接主义",
                "符号主义",
                "行为主义",
                "进化主义"
              ],
              "answer": 1,
              "explain": "课件明确说明深蓝本质属符号主义基于手工知识与搜索规则的博弈成果（虽处于 1997 年第三高峰标志节点）。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P28–P47",
              "freq": "高频",
              "tested": "题库汇总"
            },
            {
              "type": "single",
              "stem": "2006 年被视为深度学习诞生标志，Hinton 当年发表奠基成果的两个期刊是？",
              "options": [
                "Nature 与 Lancet",
                "Science（数据降维）与 Neural Computation（深度信念网快速学习算法）",
                "Cell 与 Science",
                "PNAS 与 Nature Medicine"
              ],
              "answer": 1,
              "explain": "2006 年 Hinton 在 Science 发表深度网络降维论文、在 Neural Computation 发表深度信念网快速学习算法。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P30–P31",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "2012 年 AlexNet 在 ILSVRC 竞赛中夺冠，下列哪项不是其采用的关键技术？",
              "options": [
                "双 GPU 并行与数据增广",
                "ReLU 激活函数与随机 Dropout",
                "重叠池化",
                "纯人工编写所有边缘检测规则、完全不使用训练数据"
              ],
              "answer": 3,
              "explain": "AlexNet 是数据驱动的深度卷积网络，采用双 GPU、数据增广、ReLU、Dropout、重叠池化，而非纯手工规则。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P33–P36",
              "freq": "高频",
              "tested": "题库汇总"
            },
            {
              "type": "multiple",
              "stem": "下列属于 AI 发展历程中真实关键节点的有哪些？",
              "options": [
                "1950 年阿兰·图灵发表《计算机械与智能》，提出“图灵测试”",
                "2012 年 AlexNet 在 ILSVRC 比赛中夺冠，证明深度卷积神经网络的价值",
                "2006 年杰弗里·辛顿（Geoffrey Hinton）提出深度学习并推动其兴起",
                "1956 年达特茅斯会议标志 AI 正式诞生"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "四项均为课件时间线中的关键节点（注意 C 选项表述的是 Hinton 推动深度学习诞生，而非首次发明感知机）。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P14、P31、P33、P41",
              "freq": "高频",
              "tested": "题库汇总"
            },
            {
              "type": "judge",
              "stem": "Rumelhart、Hinton 和 Williams 关于 BP 的经典 Nature 论文在课件文献引用与期刊截图中的年份为 1986 年。",
              "answer": true,
              "explain": "该经典文献为 Nature 1986, vol.323:533-536；课件个别时间线正文误写 1984，应以文献引用年份 1986 为准。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P26",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "AlphaGo 于 2016 年战胜李世石，是多模态大模型时代（2022 年后）的成果。",
              "answer": false,
              "explain": "AlphaGo 胜李世石发生在 2016 年，属于深度学习第三次高峰中的成果；2022 年后才进入大语言模型爆发期。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P38–P41",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "人工智能三大理论流派对比与理论框架",
          "summary": "符号主义、连接（联结）主义、行为主义的代表人物、核心主张、研究领域、可解释性、知识来源与局限；AI 发展主线与理论框架。",
          "tags": [
            "三大流派",
            "符号主义",
            "连接主义",
            "行为主义"
          ],
          "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P43–P56、P72",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-3-人工智能基础理论(7).pptx》，课件标题标识「第三章」（标题页见 P1，题名《人工智能基础理论》），主讲教师：黄东；对应课程教学课次第 3 次「人工智能基础理论」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P43–P56。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-3-人工智能基础理论(7).pptx。本知识点正文严格依据该课堂课件整理。 并已直接提取 P55 原图 image70.png 核对三列文字，另结合 P72 理论框架图。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、三大流派精确对照表（已按 P55 原图逐格核对）"
            },
            {
              "type": "table",
              "head": [
                "对比维度",
                "符号主义（逻辑学派）",
                "联结/连接主义（仿生/生理学派）",
                "行为主义（控制论学派）"
              ],
              "rows": [
                [
                  "代表图标（记忆锚点）",
                  "六芒星/逻辑符号",
                  "神经元突触结构",
                  "机械臂"
                ],
                [
                  "课件代表人",
                  "Herbert Simon（西蒙）、Alan Newell、Ray Solomonoff（正文另提麦卡锡）",
                  "Marvin Minsky、McCulloch、Pitts、Hinton（正文另提 Hopfield、Yann LeCun）",
                  "Norbert Wiener（维纳）、Claude Shannon（香农）、Brooks"
                ],
                [
                  "核心观点",
                  "人的认知基元是**符号**，认知过程即**符号操作**",
                  "人的思维基元是**神经元**",
                  "智能取决于**感知和行动**，源于生物启发的学习进化"
                ],
                [
                  "主要研究领域/应用",
                  "机器证明、自动机、模糊逻辑、**专家系统、知识库**",
                  "人工神经网络、认知科学、类脑计算、深度学习",
                  "演化计算、多智能体、群体智能；自动控制、机器人、自动驾驶"
                ],
                [
                  "可解释性",
                  "**可解释**",
                  "**不可解释**（黑箱）",
                  "课件表中列为**可解释**（基于行为规则与控制反馈）"
                ],
                [
                  "智能实现方式",
                  "基于**知识推理**（手工知识）",
                  "基于**模型计算**（以数据为基础）",
                  "基于**环境感知、反馈控制**"
                ],
                [
                  "局限性",
                  "现实复杂多样，需要无限多符号规则，不存在万能逻辑体系（深蓝为例）",
                  "依赖训练数据的规模与代表性；可解释性/透明性不足",
                  "重应用技术轻智能本质理论；多局限于特定任务与环境"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "关于 Minsky 的特殊记忆点",
              "text": "P55 表格把 **Marvin Minsky** 与 McCulloch、Pitts、Hinton 一同列在“连接主义”一栏（因其早期参与神经网络/神经元研究），而历史教材和本题库另一考点又讲“1969 年 Minsky 写《感知机》批判感知机”。**考试若按 P55 三列代表人填表，照课件原表选；若考 1969 感知机批判事件，则选 Minsky 批判单层感知机。**"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、AI 发展的主线演进与理论框架（P55 底部、P72）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 164\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"164\" fill=\"#f8fafc\"/><defs><marker id=\"bds5-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">课件 P55 总结的 AI 发展重心演进</text><rect x=\"22.0\" y=\"46.0\" width=\"196.0\" height=\"102.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">阶段 1：以“知识推理”为重</text><text x=\"120.0\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">点</text><text x=\"120.0\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">对应手工知识、符号规则</text><text x=\"120.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">专家系统与知识工程</text><rect x=\"242.0\" y=\"46.0\" width=\"196.0\" height=\"102.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">阶段 2：以“数据统计”为重</text><text x=\"340.0\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">点</text><text x=\"340.0\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">对应统计学习</text><text x=\"340.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">从数据中发现统计规律</text><rect x=\"462.0\" y=\"46.0\" width=\"196.0\" height=\"102.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">阶段 3：以“计算学习”为重</text><text x=\"560.0\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">点</text><text x=\"560.0\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">对应数据智能、深度学习与大模型</text><text x=\"560.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">算力+算法+数据驱动</text><line x1=\"220.0\" y1=\"97.0\" x2=\"240.0\" y2=\"97.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds5-arr)\"/><line x1=\"440.0\" y1=\"97.0\" x2=\"460.0\" y2=\"97.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds5-arr)\"/></svg>",
              "caption": "AI 发展重心：知识推理 → 数据统计 → 计算学习"
            },
            {
              "type": "p",
              "text": "理论框架图（P72）把三大流派与**机器学习、知识图谱、专家系统、控制论**等技术分支关联起来：符号主义支撑知识图谱与专家系统，连接主义支撑神经网络与深度学习，行为主义与控制论、智能体控制紧密相连。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "以“人的认知基元是符号，认知过程即符号操作”为核心理论观点的 AI 流派是？",
              "options": [
                "连接主义",
                "符号主义",
                "行为主义",
                "进化主义"
              ],
              "answer": 1,
              "explain": "符号主义（逻辑学派）认为认知基元是符号、认知过程是符号操作，代表成果有专家系统与知识库。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P45–P55",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在课件 P55 的三大流派对照表中，被列入“联结（连接）主义”代表人物的一组是？",
              "options": [
                "Herbert Simon、Alan Newell",
                "Marvin Minsky、McCulloch、Pitts、Hinton",
                "Norbert Wiener、Claude Shannon、Brooks",
                "图灵、Karp、费根鲍姆"
              ],
              "answer": 1,
              "explain": "P55 原图连接主义一栏明确列出 Marvin Minsky, McCulloch, Pitts, Hinton（正文另补充 Hopfield、LeCun 等）。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P49–P55",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "行为主义（控制论学派）的核心主张与代表人匹配正确的是？",
              "options": [
                "认知基元是符号；代表 Simon 和 Newell",
                "智能取决于感知和行动，强调环境感知与反馈控制；代表 Wiener、Shannon、Brooks",
                "思维基元是神经元；代表 Hinton 与 LeCun",
                "基于手工逻辑规则推理；代表 Minsky"
              ],
              "answer": 1,
              "explain": "行为主义源于控制论和进化论，代表人物为维纳、香农、Brooks，强调感知—行动与反馈。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P52–P55",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于三大流派的可解释性与知识来源，下列对应正确的是？",
              "options": [
                "符号主义不可解释，连接主义可解释",
                "符号主义可解释、基于知识推理；连接主义可解释性弱（不可解释）、基于模型计算",
                "行为主义完全基于手工逻辑符号，与反馈无关",
                "三大流派都完全不依赖数据"
              ],
              "answer": 1,
              "explain": "符号主义基于知识推理、可解释；连接主义基于以数据为基础的模型计算、可解释性不足。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P55",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "专家系统、知识库、机器证明通常与哪一流派相关？而强化学习、机器人“感知—行动”闭环又与哪一流派关系最密切？",
              "options": [
                "专家系统与知识库主要关联符号主义",
                "机器人感知—行动反馈控制主要关联行为主义",
                "两者均只属于连接主义",
                "两者均只属于符号主义且与行为主义无关"
              ],
              "answer": [
                0,
                1
              ],
              "explain": "专家系统、机器证明、知识库是符号主义典型领域；机器人感知—行动与反馈控制是行为主义核心。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P55",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "连接主义模型的性能高度依赖训练数据的规模与代表性，且存在可解释性、透明性不足的问题。",
              "answer": true,
              "explain": "这是课件 P55 指出的连接主义主要局限：数据依赖强、黑箱特性明显。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P55",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "根据课件 P55 底部总结，人工智能发展重心的正确演进顺序是？",
              "options": [
                "计算学习 → 数据统计 → 知识推理",
                "知识推理（手工知识）→ 数据统计（统计学习）→ 计算学习（数据智能）",
                "数据统计 → 知识推理 → 行为控制",
                "行为控制 → 计算学习 → 知识推理"
              ],
              "answer": 1,
              "explain": "AI 发展主线依次从以知识推理（手工知识）为重点，到以数据统计（统计学习）为重点，再到以计算学习（数据智能）为重点。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P55",
              "freq": "高频"
            }
          ]
        },
        {
          "title": "人工智能三大核心支撑（算法、算力、数据）与编程框架",
          "summary": "算法是灵魂、算力中 GPU 并行的优势、数据质量决定上限；ImageNet 建设历程与规模；TensorFlow 静态图与 PyTorch 动态图对比。",
          "tags": [
            "三驾马车",
            "GPU算力",
            "ImageNet",
            "TensorFlow",
            "PyTorch"
          ],
          "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P57–P73",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-3-人工智能基础理论(7).pptx》，课件标题标识「第三章」（标题页见 P1，题名《人工智能基础理论》），主讲教师：黄东；对应课程教学课次第 3 次「人工智能基础理论」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P57–P73。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-3-人工智能基础理论(7).pptx。本知识点正文严格依据该课堂课件整理。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、AI 三大核心支撑（“三驾马车”）"
            },
            {
              "type": "table",
              "head": [
                "支撑要素",
                "核心定位",
                "关键细节"
              ],
              "rows": [
                [
                  "**算法**",
                  "AI 的**灵魂**、表达式（对资源有效利用的思想和方法）",
                  "算法是完成特定任务的有序指令步骤，决定了如何组织与利用计算资源和数据"
                ],
                [
                  "**算力**",
                  "执行算法、处理数据的能力（动力引擎）",
                  "**CPU**：控制与缓存单元多、核心数少，适合复杂逻辑串行控制；**GPU**：控制与缓存单元少、并行计算核心极多，适合大规模矩阵并行运算，因此在深度学习训练与推理中占显著优势"
                ],
                [
                  "**数据**",
                  "AI 的**知识源泉**",
                  "**数据质量决定算法性能上限**（再强的算法也无法突破低质数据的瓶颈）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、ImageNet 数据集与 ILSVRC 竞赛（P61–P66）"
            },
            {
              "type": "p",
              "text": "**2008–2009 年**，李飞飞、邓嘉团队利用“**亚马逊土耳其机器人**”众包分布式标记平台，完成了规划 **2.2 万类、1500 多万张**图片的分类标记（大幅缩短了原本预估需要十几年的人工标注工期）。**2010 年**起举办 **ImageNet 大规模视觉识别挑战赛（ILSVRC）**，成为推动深度学习革命的标志性数据与竞赛平台。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、深度学习框架：TensorFlow vs PyTorch（P70）"
            },
            {
              "type": "table",
              "head": [
                "对比项",
                "TensorFlow",
                "PyTorch"
              ],
              "rows": [
                [
                  "开发方与发布时间",
                  "Google（谷歌）",
                  "Facebook（Meta），**2017 年 1 月**发布"
                ],
                [
                  "命名/结构含义",
                  "Tensor（张量）+ Flow（流），张量沿计算图流动；支持多语言与移动平台部署",
                  "**tensor、autograd（自动微分）、nn（神经网络）** 三级封装"
                ],
                [
                  "计算图机制",
                  "**静态计算图**（先定义后执行，入门难度相对较大，利于工程部署优化）",
                  "**动态计算图**（边执行边构建，便于断点调试）"
                ],
                [
                  "核心能力",
                  "支持大规模分布式训练与多平台落地",
                  "支持 GPU 张量计算与自动微分，科研原型开发友好"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "题库常见填空",
              "text": "“人工智能的三大核心支撑”明确指出支撑 AI 发展的三大核心要素是**算法、算力、数据**，其中**算法**被称为对资源有效利用的思想和灵魂。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "支撑人工智能发展的三大核心要素（三驾马车）是？",
              "options": [
                "数据、网络、电力",
                "算法、算力、数据",
                "硬件、软件、显示器",
                "规则、逻辑、证明"
              ],
              "answer": 1,
              "explain": "AI 三大核心支撑为算法、算力、数据，分别对应灵魂（方法）、计算能力（动力）与知识源泉。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P57–P58",
              "freq": "高频",
              "tested": "题库汇总"
            },
            {
              "type": "single",
              "stem": "在三大核心支撑中，被称为“对资源有效利用的思想和灵魂”的是？",
              "options": [
                "算力",
                "算法",
                "机房",
                "标注工具"
              ],
              "answer": 1,
              "explain": "算法是有序指令步骤，决定如何有效利用算力与数据，被称为 AI 的灵魂与表达式。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P57–P58",
              "freq": "高频",
              "tested": "题库汇总"
            },
            {
              "type": "single",
              "stem": "与 CPU 相比，GPU 适合深度学习大规模矩阵运算的主要原因是？",
              "options": [
                "GPU 的控制和缓存单元更多，单个核心串行频率更高",
                "GPU 控制与缓存单元相对较少，但拥有海量并行计算核心，适合多点并行计算",
                "GPU 完全不需要数据就能训练",
                "GPU 只能运行 Windows 不能运行 Python"
              ],
              "answer": 1,
              "explain": "CPU 侧重复杂逻辑控制（控制/缓存多），GPU 侧重大规模并行计算（并行核心多），适配神经网络张量运算。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P60–P62",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "在人工智能三大支撑要素中，数据是知识源泉，且数据质量决定了算法性能的上限。",
              "answer": true,
              "explain": "课件明确指出数据是知识源泉，“数据质量决定算法性能上限”，低质量数据无法靠复杂模型无限弥补。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P64–P66",
              "freq": "高频",
              "tested": "题库汇总"
            },
            {
              "type": "single",
              "stem": "关于 ImageNet 的建设历程，下列哪项正确？",
              "options": [
                "由李飞飞、邓嘉等在 2008–2009 年借助“亚马逊土耳其机器人”众包标记，完成约 2.2 万类、1500 多万张图片标记，2010 年起举办 ILSVRC",
                "由 Hinton 一人在 1956 年手工标注了 100 万张图片",
                "是 IBM 在 1997 年为深蓝专门制作的棋盘数据库",
                "只包含文本语料，不含图像"
              ],
              "answer": 0,
              "explain": "ImageNet 于 2008–2009 年通过众包完成 2.2 万类、1500 多万张图片标记，2010 年起举办 ILSVRC 竞赛。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P63–P66",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于 TensorFlow 与 PyTorch 的区别，下列说法正确的是？",
              "options": [
                "TensorFlow 采用动态计算图，PyTorch 采用纯静态不可调试图",
                "TensorFlow 采用静态计算图（谷歌开发），PyTorch 采用动态图机制（Facebook 2017 年 1 月发布），便于调试",
                "两者都是完全相同的静态图框架，没有任何差别",
                "PyTorch 不支持自动微分"
              ],
              "answer": 1,
              "explain": "TensorFlow 为静态计算图、支持多平台部署；PyTorch 为动态图（2017.1 发布），tensor/autograd/nn 三级封装支持 GPU 与自动微分。",
              "source": "《大数据-3-人工智能基础理论(7).pptx》（第三章）P70–P71",
              "freq": "高频"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c4",
      "title": "第4章 人工智能计算方法",
      "desc": "依据黄东副教授《人工智能计算方法》（第四章，课次第 4 次）课堂课件整理：机器学习框架与三类学习范式、深度学习理论与反向传播、卷积/填充/池化/全连接计算与典型 CNN/ViT 演进。",
      "knowledge": [
        {
          "title": "机器学习原理、算法框架与学习范式",
          "summary": "机器学习通过对训练数据的学习挖掘规律并预测测试数据；标准建模流程包含问题分析与数据收集、数据预处理与特征工程、特征选择与降维、模型建立与性能评估，按标记情况分为监督、无监督与半监督学习。",
          "tags": [
            "机器学习",
            "监督学习",
            "无监督学习",
            "半监督学习",
            "特征工程",
            "数据集划分"
          ],
          "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P3–P22、P61",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-4-人工智能算法-1024.pptx》，课件标题标识「第四章」（标题页见 P1，题名《人工智能计算方法》），主讲教师：黄东；对应课程教学课次第 4 次「人工智能计算方法」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P3–P22。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-4-人工智能算法-1024.pptx。本知识点正文严格依据该课堂课件整理。 机器学习概念、算法框架与学习范式部分；课后习题见 P62。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、机器学习的提出与核心思想"
            },
            {
              "type": "p",
              "text": "**Arthur Samuel** 是美国计算机游戏和人工智能领域的先驱，于 **1959 年**提出“机器学习”概念，其 **Samuel Checkers-playing（跳棋）程序**是机器学习基本概念的早期展示，他于 **1987 年**获 IEEE 计算机协会计算机先锋奖（对应文献：Samuel, A. Some Studies in Machine Learning Using the Game of Checkers, IBM J. Res. Dev., 3(3):210–229, 1959）。"
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "机器学习的核心思想（简答题考点，P4、P19）",
              "text": "通过对**训练数据**进行学习，挖掘数据中的**规律信息**，用于对**测试数据**进行预测；以后通过**评估预测结果**，改善模型的预测效能。概括而言即“**基于过去，预测未来**”（P4）。"
            },
            {
              "type": "list",
              "items": [
                "**闭环过程**：训练数据 → 训练模型 <code>f(x)</code> → 对测试数据输出预测结果 → 评估预测结果 → 改善模型。",
                "**与人工智能的关系**：**人工智能 ⊃ 机器学习**（后者包含前者范畴中的机器学习，即机器学习是人工智能的子集；P5、P20 单选题答案为 C“后者包含前者”）。",
                "**有标记 vs 无标记目标**：已知标记数据集 <code>{(x₁,y₁),(x₂,y₂),…,(x_m,y_m)}</code> 的预测任务希望建立从输入空间到输出空间的映射 <code>f: X → Y</code>；未知标记数据则尝试探索与解释数据集的潜在规律与模式（P6）。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、机器学习算法框架全流程"
            },
            {
              "type": "p",
              "text": "课件将完整的机器学习建模过程概括为六个相互衔接的环节（P6–P17），其中**模型性能评估**的结果可反馈指导前面的问题分析、特征与模型选择："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 268\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"268\" fill=\"#f8fafc\"/><defs><marker id=\"bds6-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">机器学习算法框架（依据 P6–P17 整理）</text><rect x=\"22.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 问题分析与数据收集</text><text x=\"120.0\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">明确问题域（应用场景）</text><rect x=\"242.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 数据预处理</text><text x=\"340.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">图像增强/恢复、灰度标准化；缺</text><text x=\"340.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">失值处理</text><rect x=\"462.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ 特征工程</text><text x=\"560.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">挖掘提炼与问题域相关的高通量特</text><text x=\"560.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">征</text><rect x=\"22.0\" y=\"168.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"196.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">④ 特征选择与降维</text><text x=\"120.0\" y=\"216.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">防止过拟合、降复杂度与计算量、</text><text x=\"120.0\" y=\"232.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">去噪</text><rect x=\"242.0\" y=\"168.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"204.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">⑤ 模型选择与建立</text><text x=\"340.0\" y=\"224.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">监督 / 无监督 / 半监督学习</text><rect x=\"462.0\" y=\"168.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"204.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">⑥ 模型性能评估</text><text x=\"560.0\" y=\"224.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">数据集划分、评估指标与模型比较</text><line x1=\"220.0\" y1=\"88.0\" x2=\"240.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds6-arr)\"/><line x1=\"440.0\" y1=\"88.0\" x2=\"460.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds6-arr)\"/><path d=\"M 560.0 132.0 L 560.0 149.0 L 120.0 149.0 L 120.0 165.0\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds6-arr)\"/><line x1=\"220.0\" y1=\"210.0\" x2=\"240.0\" y2=\"210.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds6-arr)\"/><line x1=\"440.0\" y1=\"210.0\" x2=\"460.0\" y2=\"210.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds6-arr)\"/></svg>",
              "caption": "机器学习算法框架（依据 P6–P17 整理）"
            },
            {
              "type": "table",
              "head": [
                "环节",
                "核心任务与课件要点"
              ],
              "rows": [
                [
                  "问题分析与数据收集",
                  "明确问题域（应用场景），判断数据是“已有数据、已知标记”还是“已有数据、未知标记”（P6）。"
                ],
                [
                  "数据预处理与特征工程",
                  "数据预处理包括原始数据层面（图像增强、图像恢复、灰度标准化等）与特征数据层面（特征标准化、归一化、去均值化、缺失值处理等）；特征工程是从原始数据中挖掘、提炼与问题域相关的高通量特征。深度学习弱化了传统特征工程的作用（P7）。"
                ],
                [
                  "特征选择与特征降维",
                  "二者都能**防止模型过拟合**、**降低模型与计算复杂度**、**提高模型性能**并**去噪**。区别（P8、P21 单选答案 C）：**特征选择**是从原始特征群组中**选取最优特征子集**（维度来自原特征）；**特征降维**是将原始特征**映射到一个新的低维特征空间/低维特征集**（如主成分方向）。"
                ],
                [
                  "模型选择与建立",
                  "按训练数据标记情况选择监督学习、无监督学习或半监督学习（P9）。"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、监督学习、无监督学习与半监督学习"
            },
            {
              "type": "table",
              "head": [
                "学习范式",
                "训练数据特点",
                "核心目标与典型任务",
                "医学实例（课件原文）"
              ],
              "rows": [
                [
                  "**监督学习** Supervised Learning",
                  "训练样本**带有标签/目标值**（大量有标记数据）",
                  "学习输入到标记的映射并预测新输入标签。**分类**（标记离散）与**回归**（标记连续）（P10–P11）",
                  "分类：预测病变性质（良或恶）、病变进展（早或晚）、患者生存分层（长或短）；回归：子代身高预测、血糖水平预测、骨年龄预测（P11）"
                ],
                [
                  "**无监督学习** Unsupervised learning",
                  "训练数据**没有标签或目标值**",
                  "发现数据中隐藏的规律和模式，而非预测特定标签；典型任务为**聚类**（使相似性最多的对象在一组，与另一组相似较少或无相似）（P12–P13）",
                  "乳腺癌分子分型：基于 **84 个实验样本中 1753 个基因表达量**的测序数据做**聚类**，得到 **5 个数据簇**用于患者分层，各亚型临床表现与预后生存均有显著差异（P14）"
                ],
                [
                  "**半监督学习** Semi-supervised learning",
                  "**少量带标签数据 + 大量未标记数据**",
                  "介于监督与无监督之间，通过标记数据与未标记数据共同学习（生成伪标记 Pseudo-labeled 数据集辅助训练）提高模型性能（P15）",
                  "医学标注昂贵场景中常用少量专家标注样本带动海量未标注样本训练"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "info",
              "title": "聚类结果对照表：乳腺癌 5 种分子亚型与治疗方式（P14 原表复刻）",
              "text": "Luminal A 型——单纯内分泌治疗；Luminal B 型（HER-2 阴性）——内分泌治疗＋化疗＋紫杉醇；Luminal B 型（HER-2 阳性）——内分泌治疗＋化疗＋抗 HER2 治疗；HER-2 阳性（非 Luminal 型）——化疗＋抗 HER2 治疗；三阴型——化疗。"
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "关于课件多选题“机器学习方法有哪些类别”（P22）",
              "text": "课件正文与总结页（P9、P15、P61）明确列出的三类是**监督学习、无监督学习、半监督学习**。课后/随堂题 P22 选项含 D“自监督学习”，但课件正文未对自监督学习作展开定义；复习作答应以课件正文的三分类框架为准，并知道自监督学习（通过数据自身构造监督信号）在现代深度学习与预训练中也是常见的训练范式。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、数据集划分与模型性能评估"
            },
            {
              "type": "list",
              "items": [
                "**数据集三分法（P16）**：**训练集** Training Set（标记已知，用于学习构建模型，相当于“平时作业”）、**验证集** Validation Set（标记已知，用于调参与选择模型细节，相当于“模考试卷”）、**测试集** Testing Set（建模阶段标记不参与训练，相当于最终“高考试卷”）——课件比喻“已知数据集 D（题库）：构建模型 → 平时作业 / 模考试卷 / 高考试卷 → 使用模型”。",
                "**评估的三个层面（P17）**：① **模型输入层面**——评估与数据集划分方式相关联，划分方式可能影响效能；② **模型构建层面**——评估与模型构建细节（优化求解过程与超参数选择）相关联；③ **模型输出层面**——给出合理的模型评估指标：针对单个模型合理选择效能评估方式，针对多个模型进行比较与选择。",
                "**比较对象（P18）**：有监督学习学到 <code>f: X → Y</code> 后要把预测结果 <code>f(x)</code> 与真实标记 <code>y</code> 比较——**分类模型**比较分类正确与错误的样本个数；**回归模型**比较预测值与真实值的差异。"
              ]
            }
          ],
          "quiz": [
            {
              "type": "short",
              "stem": "什么是机器学习？请结合核心流程简要说明。",
              "answerPoints": [
                "通过对训练数据进行学习，挖掘数据中的规律信息，用于对测试数据进行预测",
                "通过评估预测结果，改善模型的预测效能（形成训练—预测—评估—改善闭环）",
                "本质是基于过去数据规律预测未来"
              ],
              "explain": "课件 P4 与 P19（随堂简答题，3 分，难易度难）原文答案。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P4",
              "freq": "高频",
              "level": "重点",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "机器学习与人工智能的关系是（　）。",
              "options": [
                "二者是并列关系",
                "人工智能包含机器学习（机器学习包含人工智能的另一表述需辨析）",
                "人工智能包含机器学习",
                "二者完全等效"
              ],
              "answer": 2,
              "explain": "机器学习是人工智能的子领域，即“后者（人工智能）包含前者（机器学习）”。课件 P20 原题选项为 A 并列关系、B 前者包含后者、C 后者包含前者、D 等效关系，答案 C。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P5",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "关于特征选择与特征降维的区别，下列说法正确的是（　）。",
              "options": [
                "特征选择是将原始特征映射到一个新的空间",
                "特征降维是从原始特征群组中选取特征子集",
                "特征选择是从原始特征群组中选取特征子集",
                "特征降维与特征选择的原理是相同的"
              ],
              "answer": 2,
              "explain": "P21 随堂单选题答案 C。特征选择从原特征集合中挑选子集；特征降维把高维特征映射到低维空间（新空间），二者均可防过拟合、降复杂度、去噪（P8）。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P8",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "multiple",
              "stem": "按课件正文与总结（P9、P61），机器学习模型按训练数据标记情况可分为（　）。",
              "options": [
                "监督学习",
                "无监督学习",
                "半监督学习",
                "以上三类均不属于"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "课件 P9 与 P61 明确列出监督学习、无监督学习、半监督学习三类。注意 P22 随堂多选另列“自监督学习”选项但正文未展开。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P9",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "下列任务中，属于**回归**任务的是（　）。",
              "options": [
                "判断肺部结节为良性还是恶性",
                "预测患者术后生存时间为长还是短",
                "预测患者的血糖水平数值",
                "将患者按基因表达谱聚成若干疾病亚型"
              ],
              "answer": 2,
              "explain": "回归任务的标记是连续数值（如身高、血糖水平、骨年龄）；A、B 属于分类任务（标记离散：良/恶、早/晚、长/短）；D 属于无监督聚类（P11、P13）。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P11",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在乳腺癌分子分型案例中，研究者使用 84 个实验样本中 1753 个基因表达量聚类得到 5 个数据簇。该研究主要属于（　）。",
              "options": [
                "监督学习中的分类",
                "监督学习中的回归",
                "无监督学习中的聚类",
                "基于人工规则的符号推理"
              ],
              "answer": 2,
              "explain": "基因测序表达谱本身用于探索患者自然分组（无预先类别标签），属于无监督学习的聚类应用，且聚类所得各亚型临床表现与预后生存均有显著差异（P14）。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P12",
              "freq": "中频",
              "tested": "课件案例"
            },
            {
              "type": "judge",
              "stem": "半监督学习的核心特点是仅使用无标记数据训练模型，完全不需要带标签数据。",
              "answer": false,
              "explain": "错误。半监督学习介于监督与无监督之间，使用**少量带标签数据和大量未标记数据**共同训练（对应课后判断题 P62 第 3 题考点）。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P15",
              "freq": "中频",
              "tested": "课件课后习题"
            },
            {
              "type": "short",
              "stem": "机器学习数据集通常划分为训练集、验证集和____，其中用于调参与模型选择的____集在课件中类比为“模考试卷”。",
              "answerPoints": [
                "第 1 空：测试集",
                "第 2 空：验证"
              ],
              "explain": "P16：训练集（平时作业）—验证集（模考试卷）—测试集（高考试卷）。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P16",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述模型性能评估应从哪三个层面考虑，以及分类模型与回归模型分别比较什么。",
              "answerPoints": [
                "模型输入层面：与数据集划分方式相关，划分方式可能影响效能",
                "模型构建层面：与模型构建细节相关，优化求解过程与超参数选择可能影响效能",
                "模型输出层面：合理选择单个模型的评估指标，并进行多模型间比较与选择",
                "比较对象：分类模型比较分类正确与错误的样本个数；回归模型比较预测值与真实值的差异"
              ],
              "explain": "综合课件 P17–P18 原文要点。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P17",
              "freq": "中频",
              "level": "重点"
            },
            {
              "type": "judge",
              "stem": "深度学习强化了对人工特征工程的依赖，每个阶段都需人工精心设计特征。",
              "answer": false,
              "explain": "错误。特征工程与数据预处理在传统机器学习中很重要，但深度学习弱化了传统特征工程的作用（P7）。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P7",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "深度学习基本理论与神经网络训练",
          "summary": "深度学习由多层人工神经网络构成，自动从数据中提取高层次特征并实现端到端学习；其核心是神经元加权求和加激活、前向传播计算损失、反向传播链式求导与优化器梯度更新。",
          "tags": [
            "深度学习",
            "人工神经元",
            "多层感知器",
            "反向传播",
            "损失函数",
            "链式法则"
          ],
          "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P23–P33、P61、P62",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-4-人工智能算法-1024.pptx》，课件标题标识「第四章」（标题页见 P1，题名《人工智能计算方法》），主讲教师：黄东；对应课程教学课次第 4 次「人工智能计算方法」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P23–P33。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-4-人工智能算法-1024.pptx。本知识点正文严格依据该课堂课件整理。 深度学习理论与训练部分；课后习题第 5 题见 P62。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、深度学习的提出及其与机器学习的关系"
            },
            {
              "type": "p",
              "text": "**2006 年**，杰弗里·辛顿（**Geoffrey Hinton**）等人提出了深度神经网络表示方法，推动**深度学习（Deep Learning）**发展（P24）。"
            },
            {
              "type": "list",
              "items": [
                "**三者包含关系**：**人工智能 ⊃ 机器学习 ⊃ 深度学习**（P25、P26 嵌套圆图）。",
                "**与传统机器学习的两大区别（P26 原表 + P62 课后简答题 5）**："
              ]
            },
            {
              "type": "table",
              "head": [
                "对比维度",
                "传统机器学习",
                "深度学习"
              ],
              "rows": [
                [
                  "**特征提取**",
                  "**人工精心设计**能够表示数据的特征（依赖特征工程）",
                  "**自动从数据中提取高层次的特征**，避免了人工干预"
                ],
                [
                  "**处理流程**",
                  "需要**多个阶段**的处理（如特征提取、模型训练、预测等分阶段串联）",
                  "模型是**端到端**的，即从原始数据输入到最终输出的过程是连续的"
                ],
                [
                  "**代表模型（P33、P61）**",
                  "—",
                  "**CNN**（卷积神经网络）、**RNN/LSTM**（循环神经网络/长短时记忆网络）、**GAN**（生成对抗网络）、**Transformer**"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、人工神经元与多层感知器"
            },
            {
              "type": "p",
              "text": "深度学习核心基础是**神经网络**。单个**人工神经元**模拟生物神经元工作方式：**接收输入信号，通过加权求和与激活函数输出结果**（P27）。"
            },
            {
              "type": "code",
              "text": "输入：x₁, x₂, …, xₙ     权重：w₁, w₂, …, wₙ（学习的核心参数）     偏置：b（调整输出基线）\n加权求和结点：v = Σᵢ wᵢ·xᵢ + b（即 w₁x₁ + w₂x₂ + … + wₙxₙ + b）\n神经元输出：y = φ(v) = φ(Σᵢ wᵢxᵢ + b)，其中 φ(*) 为激活函数"
            },
            {
              "type": "p",
              "text": "**权重学习的本质（P28 备注）**：一个神经网络的训练算法就是让所有人工神经元的**权重值调整到最佳**，以使得整个网络的预测或分类效果最好。"
            },
            {
              "type": "table",
              "head": [
                "多层感知器组成层",
                "作用（P29）"
              ],
              "rows": [
                [
                  "**输入层**",
                  "接收原始数据（如图像的像素值、文本的词向量）"
                ],
                [
                  "**隐藏层**（多层神经元）",
                  "负责“**逐层提取特征**”：如第一层提取边缘，第二层提取纹理，第三层提取部件，最终层提取整体概念"
                ],
                [
                  "**输出层**",
                  "输出预测结果（如分类任务的类别概率、回归任务的数值）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、训练核心：前向传播、损失函数与反向传播"
            },
            {
              "type": "p",
              "text": "深层网络的训练依赖**反向传播算法（BP）**，完整训练循环分为三步（P30）："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 146\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"146\" fill=\"#f8fafc\"/><defs><marker id=\"bds7-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">深度学习训练闭环（依据 P30、P32 整理）</text><rect x=\"22.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 前向传播</text><text x=\"120.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">输入数据经网络计算输出，与真实</text><text x=\"120.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">标签对比得到损失函数</text><rect x=\"242.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 反向传播</text><text x=\"340.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">计算损失对各层权重的梯度（谁对</text><text x=\"340.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">损失影响更大）</text><rect x=\"462.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ 优化器更新</text><text x=\"560.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">梯度下降、Adam 等按梯度更新权</text><text x=\"560.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">重，最小化损失</text><line x1=\"220.0\" y1=\"88.0\" x2=\"240.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds7-arr)\"/><line x1=\"440.0\" y1=\"88.0\" x2=\"460.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds7-arr)\"/></svg>",
              "caption": "深度学习训练闭环（依据 P30、P32 整理）"
            },
            {
              "type": "table",
              "head": [
                "损失函数",
                "适用任务与公式形式",
                "优点",
                "缺点/特点"
              ],
              "rows": [
                [
                  "**均方误差 MSE**\nMean Squared Error",
                  "**回归任务**；<code>L = (1/n) Σᵢ (yᵢ − ŷᵢ)²</code>（衡量真实值 yᵢ 与预测值 ŷᵢ 差值平方的均值）",
                  "**平滑、连续可导**，便于反向传播",
                  "**对异常值（outlier）敏感**（异常点平方误差权重过大）"
                ],
                [
                  "**交叉熵损失 CE**\nCross Entropy Loss",
                  "**分类任务**；<code>L = −(1/n) Σᵢ Σ_c y_ic·log(ŷ_ic)</code>（c 为类别数，衡量模型预测与真实值之间的差异）",
                  "**与最大似然估计一致**，在分类任务中表现良好",
                  "依赖类别概率分布的准确估计"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、链式法则与参数更新公式"
            },
            {
              "type": "p",
              "text": "课件以两层网络为例说明基于损失的反向链式传导（P32）：设 **z 为线性输出**（<code>z = wx + b</code>），**a 为激活输出**（<code>a = σ(z)</code>，σ 为激活函数），L 为损失，w₁ 为隐藏层权重、w₂ 为输出层权重："
            },
            {
              "type": "code",
              "text": "链式求导（梯度沿计算路径逐段相乘）：\n  ∂L/∂w₁ = (∂L/∂z₂) · (∂z₂/∂a₁) · (∂a₁/∂z₁) · (∂z₁/∂w₁)\n梯度下降参数更新（η 为学习率，t 为迭代次数）：\n  w_{t+1} = w_t − η · (∂L/∂w_t)"
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "易错点提醒",
              "text": "反向传播利用**链式法则**把输出层的误差逐层传回输入侧求梯度，**链式法则中的每一环对应一条求导因子**；学习率 η 控制每步更新步幅，过大易震荡发散，过小收敛缓慢。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "关于人工智能（AI）、机器学习（ML）与深度学习（DL）的关系，下列嵌套关系正确的是（　）。",
              "options": [
                "深度学习 ⊃ 机器学习 ⊃ 人工智能",
                "机器学习 ⊃ 人工智能 ⊃ 深度学习",
                "人工智能 ⊃ 机器学习 ⊃ 深度学习",
                "三者互不包含、彼此并列"
              ],
              "answer": 2,
              "explain": "P25–P26 嵌套圆图明确：人工智能包含机器学习，机器学习包含深度学习。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P25",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "short",
              "stem": "简述深度学习与传统机器学习在“特征提取”和“处理流程”上的核心区别。",
              "answerPoints": [
                "特征提取：传统机器学习需要人工精心设计表示数据的特征；深度学习自动从数据中提取高层次特征，避免人工干预",
                "处理流程：传统机器学习需要特征提取、模型训练、预测等多个阶段串联处理；深度学习是端到端的，从原始数据输入到最终输出的过程连续",
                "归纳：深度学习弱化了人工特征工程，实现端到端自动特征学习"
              ],
              "explain": "课件 P26 及 P62 课后习题第 5 题原题。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P26",
              "freq": "高频",
              "level": "重点",
              "tested": "课件课后习题"
            },
            {
              "type": "fill",
              "stem": "单个神经元接收输入 x₁…xₙ，通过权重 w₁…wₙ 加权求和并加上偏置 b，再经激活函数 φ 输出，其输出公式可写为 y = ____（用求和符号或展开式表示）。",
              "answer": [
                "φ(Σwᵢxᵢ+b)",
                "φ(w₁x₁+w₂x₂+…+wₙxₙ+b)",
                "φ(Σw_i x_i + b)"
              ],
              "explain": "课件 P27 公式 <code>y = φ(Σᵢ wᵢxᵢ + b)</code>，其中权重是学习的核心参数，偏置调整输出基线。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P27",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在多层感知器中，“第一层提取边缘、第二层提取纹理、第三层提取部件、最终层提取整体概念”描述的主要是（　）。",
              "options": [
                "输入层接收原始像素的过程",
                "隐藏层逐层提取特征的过程",
                "输出层 Softmax 归一化的过程",
                "数据集归一化预处理的过程"
              ],
              "answer": 1,
              "explain": "P29：隐藏层由多层神经元组成，负责“逐层提取特征”；输入层接收原始数据，输出层输出类别概率或回归数值。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P29",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "下列关于均方误差（MSE）与交叉熵损失（Cross Entropy Loss）的说法，正确的是（　）。",
              "options": [
                "MSE 常用于分类任务且对异常值不敏感",
                "交叉熵损失常用于回归任务且与最大似然估计无关",
                "MSE 平滑连续可导、便于反向传播，但对异常值敏感；交叉熵常用于分类任务且与最大似然估计一致",
                "两种损失函数都只能用于无监督聚类"
              ],
              "answer": 2,
              "explain": "严格对应 P31 表格要点：MSE→回归、平滑连续可导、对 outlier 敏感；交叉熵→分类、与最大似然估计一致。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P31",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在链式求导 ∂L/∂w₁ = (∂L/∂z₂)·(∂z₂/∂a₁)·(∂a₁/∂z₁)·(∂z₁/∂w₁) 及参数更新式中，下列解释错误的是（　）。",
              "options": [
                "z 表示线性输出 z = wx + b",
                "a 表示激活输出 a = σ(z)",
                "反向传播通过链式法则计算损失对各层参数的梯度",
                "参数更新方向是沿着损失增大的方向更新权重"
              ],
              "answer": 3,
              "explain": "参数更新为 <code>w_{t+1} = w_t − η·(∂L/∂w_t)</code>（P32），即沿负梯度方向（使损失减小方向）更新权重。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P32",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据课件总结页（P61），下列属于深度学习代表模型的有（　）。",
              "options": [
                "CNN",
                "RNN/LSTM",
                "GAN 与 Transformer",
                "ICD-10 编码"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P33 与 P61 总结列出 CNN、RNN/LSTM、GAN、Transformer；ICD-10 是疾病分类编码标准（第 2 章内容）。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P33",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "神经网络的训练目标是让所有人工神经元的权重调整到最佳，使整个网络的预测或分类效果最好。",
              "answer": true,
              "explain": "P28 师备注原文要点：训练算法就是调整权重使网络预测或分类效果最好。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P28",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "卷积网络关键环节：卷积、填充、池化与全连接",
          "summary": "卷积利用卷积核点乘与滑动窗提取特征，输出特征图尺寸由输入尺寸、卷积核、Padding 与 Stride 决定；池化汇聚局部特征减少维度，全连接与 Softmax 完成末端分类概率预测。",
          "tags": [
            "卷积",
            "Padding",
            "Stride",
            "池化",
            "全连接",
            "Softmax",
            "LeNet-5"
          ],
          "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P35–P53、P62",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-4-人工智能算法-1024.pptx》，课件标题标识「第四章」（标题页见 P1，题名《人工智能计算方法》），主讲教师：黄东；对应课程教学课次第 4 次「人工智能计算方法」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P36–P53。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-4-人工智能算法-1024.pptx。本知识点正文严格依据该课堂课件整理。 LeNet-5 架构与卷积/池化/全连接计算部分；随堂测见 P41、P45，课后习题第 2、4 题见 P62。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、LeNet-5 经典网络架构"
            },
            {
              "type": "p",
              "text": "LeNet-5 是卷积神经网络的里程碑模型，课件多次以其结构图串联卷积、池化与全连接概念（P36、P47、P51、P54）："
            },
            {
              "type": "code",
              "text": "INPUT 32×32 → C1 卷积(6 个特征图 6@28×28) → S2 下采样(6@14×14)\n→ C3 卷积(16@10×10) → S4 下采样(16@5×5) → C5 全连接卷积层(120) → F6 层(84) → OUTPUT(10 类)"
            },
            {
              "type": "p",
              "text": "结构模块标识：**C** = 卷积层（Convolutions），**S** = 下采样/子采样层（Subsampling，对应池化），末端为 **Full connection（全连接）** 与 Gaussian connections，最后输出 10 个类别（如手写数字 0–9）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、卷积运算：点乘、滑动窗与步长"
            },
            {
              "type": "list",
              "items": [
                "**卷积本质**：利用**卷积核**（Kernel / Filter）对目标数据进行**加权运算**，用于**特征提取**（P37–P40）。",
                "**四个基本要素（P37）**：卷积核（Kernel/Filter）、**点乘**（Dot product，对应位置相乘再求和）、**滑动窗**（Sliding window）、**步长**（Stride）。一维卷积可用于边缘特征（Edge feature）提取，二维卷积作用于图像矩阵（Stride=1 等），三维卷积（3D Convolution）处理含深度通道的数据（P37、P38、P46）。",
                "**卷积核数量与特征图数量**：**1 个 kernel → 1 张 feature map**（P40）；若同时使用 K 个不同的卷积核（每个卷积核通道深度与输入 D 一致，如 W₁×H₁×D），则输出特征图数量为 K 个，形成新的特征深度 D₂（P44 图示 4 个 Kernel 对应输出 D₂ 通道维度）。"
              ]
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 312\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect width=\"680\" height=\"312\" fill=\"#f8fafc\"/><text x=\"340\" y=\"28\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">二维卷积点乘与滑窗示意（3×3 卷积核作用于局部感受野）</text><rect x=\"32\" y=\"62\" width=\"32\" height=\"32\" fill=\"#fde68a\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"48.0\" y=\"83\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">1</text><rect x=\"64\" y=\"62\" width=\"32\" height=\"32\" fill=\"#fde68a\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"80.0\" y=\"83\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">0</text><rect x=\"96\" y=\"62\" width=\"32\" height=\"32\" fill=\"#fde68a\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"112.0\" y=\"83\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">2</text><rect x=\"128\" y=\"62\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"144.0\" y=\"83\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">0</text><rect x=\"160\" y=\"62\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"176.0\" y=\"83\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">2</text><rect x=\"32\" y=\"94\" width=\"32\" height=\"32\" fill=\"#fde68a\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"48.0\" y=\"115\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">3</text><rect x=\"64\" y=\"94\" width=\"32\" height=\"32\" fill=\"#fde68a\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"80.0\" y=\"115\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">3</text><rect x=\"96\" y=\"94\" width=\"32\" height=\"32\" fill=\"#fde68a\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"112.0\" y=\"115\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">2</text><rect x=\"128\" y=\"94\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"144.0\" y=\"115\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">0</text><rect x=\"160\" y=\"94\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"176.0\" y=\"115\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">1</text><rect x=\"32\" y=\"126\" width=\"32\" height=\"32\" fill=\"#fde68a\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"48.0\" y=\"147\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">1</text><rect x=\"64\" y=\"126\" width=\"32\" height=\"32\" fill=\"#fde68a\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"80.0\" y=\"147\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">1</text><rect x=\"96\" y=\"126\" width=\"32\" height=\"32\" fill=\"#fde68a\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"112.0\" y=\"147\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">0</text><rect x=\"128\" y=\"126\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"144.0\" y=\"147\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">2</text><rect x=\"160\" y=\"126\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"176.0\" y=\"147\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">1</text><rect x=\"32\" y=\"158\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"48.0\" y=\"179\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">0</text><rect x=\"64\" y=\"158\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"80.0\" y=\"179\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">3</text><rect x=\"96\" y=\"158\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"112.0\" y=\"179\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">1</text><rect x=\"128\" y=\"158\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"144.0\" y=\"179\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">2</text><rect x=\"160\" y=\"158\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"176.0\" y=\"179\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">0</text><rect x=\"32\" y=\"190\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"48.0\" y=\"211\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">1</text><rect x=\"64\" y=\"190\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"80.0\" y=\"211\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">0</text><rect x=\"96\" y=\"190\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"112.0\" y=\"211\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">1</text><rect x=\"128\" y=\"190\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"144.0\" y=\"211\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">0</text><rect x=\"160\" y=\"190\" width=\"32\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\"/><text x=\"176.0\" y=\"211\" font-size=\"14\" fill=\"#1e293b\" text-anchor=\"middle\">2</text><text x=\"112\" y=\"247\" font-size=\"12.5\" fill=\"#334155\" text-anchor=\"middle\">Input 5×5（黄框为首个滑动窗口）</text><rect x=\"230\" y=\"62\" width=\"32\" height=\"32\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.2\"/><text x=\"246.0\" y=\"83\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text><rect x=\"262\" y=\"62\" width=\"32\" height=\"32\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.2\"/><text x=\"278.0\" y=\"83\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text><rect x=\"294\" y=\"62\" width=\"32\" height=\"32\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.2\"/><text x=\"310.0\" y=\"83\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">-1</text><rect x=\"230\" y=\"94\" width=\"32\" height=\"32\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.2\"/><text x=\"246.0\" y=\"115\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text><rect x=\"262\" y=\"94\" width=\"32\" height=\"32\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.2\"/><text x=\"278.0\" y=\"115\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text><rect x=\"294\" y=\"94\" width=\"32\" height=\"32\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.2\"/><text x=\"310.0\" y=\"115\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text><rect x=\"230\" y=\"126\" width=\"32\" height=\"32\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.2\"/><text x=\"246.0\" y=\"147\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">-1</text><rect x=\"262\" y=\"126\" width=\"32\" height=\"32\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.2\"/><text x=\"278.0\" y=\"147\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text><rect x=\"294\" y=\"126\" width=\"32\" height=\"32\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.2\"/><text x=\"310.0\" y=\"147\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text><text x=\"278\" y=\"182\" font-size=\"12.5\" fill=\"#0f766e\" text-anchor=\"middle\">Kernel 3×3</text><text x=\"356\" y=\"120\" font-size=\"24\" fill=\"#334155\" text-anchor=\"middle\">→</text><text x=\"382\" y=\"66\" font-size=\"12\" fill=\"#1e293b\">① 对应位置相乘再求和（点乘 Dot product）</text><text x=\"382\" y=\"90\" font-size=\"12\" fill=\"#1e293b\">   首窗 = 1×1 + 0×0 + 2×(−1) + 3×0 + 3×0 + 2×0</text><text x=\"382\" y=\"114\" font-size=\"12\" fill=\"#1e293b\">          + 1×(−1) + 1×0 + 0×1 = −2</text><text x=\"382\" y=\"138\" font-size=\"12\" fill=\"#1e293b\">② 按步长 Stride 滑动窗口，重复点乘运算</text><text x=\"382\" y=\"162\" font-size=\"12\" fill=\"#1e293b\">③ 本例 S=2、P=0，输出尺寸 ⌊(5−3)/2⌋+1 = 2</text><text x=\"382\" y=\"186\" font-size=\"12\" fill=\"#1e293b\">④ 整个 5×5 卷积结果：[[−2, 1], [1, 0]]</text><rect x=\"30\" y=\"262\" width=\"620\" height=\"40\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#1d4ed8\"/><text x=\"340\" y=\"287\" font-size=\"12.5\" fill=\"#1e293b\" text-anchor=\"middle\">要点：1 个卷积核产生 1 张特征图（feature map）；卷积核深度与输入通道数一致</text></svg>",
              "caption": "二维卷积点乘与输出尺寸计算示例（据课件 P37–P45 数据核算）"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、边界填充（Padding）与输出尺寸计算"
            },
            {
              "type": "p",
              "text": "**Padding（边界填充）概念（P42–P43）**：在原始数据外围添加 1 圈或 n 圈为“0”的数据点（Padding=1 或 P=1），作用是在合适步长下**保证卷积后的数据与原 Input 数据具有相同的尺寸**（如 Stride=1、Padding=1 时 3×3 卷积保持尺寸不变）。若不填充（P=0），每卷积一次边缘尺寸会缩小。"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "卷积输出尺寸公式（P44 + P62 课后习题第 2 题验证）",
              "text": "对输入宽 W、高 H（单通道记 W×H×D，D 为输入通道数），卷积核大小 W₁×H₁，Padding = P，Stride = S：\n**W₂ = ⌊(W − W₁ + 2P) / S⌋ + 1**　　**H₂ = ⌊(H − H₁ + 2P) / S⌋ + 1**\n输出特征图尺寸为 **W₂ × H₂ × D₂**，其中 **D₂ 等于卷积核的个数**（注意：核自身的通道深度必须等于输入深度 D，不直接由单通道核尺寸推出 D₂）。"
            },
            {
              "type": "p",
              "text": "**课件课后习题第 2 题（P62）**：输入图像 10×10（单通道），3×3 卷积核，Padding=1、Stride=1 → 输出尺寸 = (10 − 3 + 2×1)/1 + 1 = **10×10**，对应选项 **B（10×10）**。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、池化（Pooling）"
            },
            {
              "type": "table",
              "head": [
                "池化类型",
                "操作规则",
                "特点与作用（P48–P50）"
              ],
              "rows": [
                [
                  "**最大池化** Max pooling",
                  "取局部池化窗口内的**最大值**",
                  "**保留最显著特征**（如 2×2 或 3×3 窗口最大值）"
                ],
                [
                  "**平均池化** Average pooling",
                  "取局部池化窗口内的**平均值**",
                  "**平滑特征**"
                ]
              ]
            },
            {
              "type": "list",
              "items": [
                "池化位于**卷积层后**，对局部特征进行**汇聚**，**减少特征维度**（下采样），同时减少计算量；",
                "**池化不仅限于 2×2**，也存在其他尺寸的池化范围（如 P50 展示的 3×3 最大池化示例，从含多个 3 的矩阵中提取最大响应）；",
                "**易错判断（P62 课后习题第 4 题）**：“池化层仅能减少特征图的维度，无法减少图像噪声对模型的影响”——**错误**。池化通过局部汇聚（最大/平均）压缩冗余信息、平滑局部响应，在降维的同时也有助于降低局部噪声与微小位移的敏感性（增强一定的不变性）。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "五、全连接层与 Softmax 概率预测"
            },
            {
              "type": "p",
              "text": "**全连接层（Fully connection, FC）（P52）**：通常设置于网络的**末端**，将特征图中每一个元素与隐藏层的神经元相连（即每个输入神经元与下一层所有神经元相连），并将隐藏层连接到最后的输出层，用于数据的**分类或预测判断**。"
            },
            {
              "type": "p",
              "text": "**Softmax 概率预测（P53）**：对输出层 logits（如 <code>z₁ = 3, z₂ = 1, z₃ = −3</code>）做指数归一化："
            },
            {
              "type": "code",
              "text": "softmax(z_k) = e^{z_k} / (Σᵢ e^{zᵢ})\n以 z = [3, 1, −3] 为例（对应课件 P53 页数据）：\n  e³ ≈ 20.086，e¹ ≈ 2.718，e⁻³ ≈ 0.0498，分母 ≈ 22.854\n  y₁ = 20.086 / 22.854 ≈ 0.88（课件标 0.88），y₂ ≈ 0.12，y₃ ≈ 0.00（合计为 1）"
            },
            {
              "type": "p",
              "text": "课件 P53 图上方另标注一组归一化比例数字 <code>2.7 / 0.05 ÷ …</code> 为示意过程稿，精确指数计算结果以公式计算 **0.88、0.12、≈0.00** 为准（已在页面底部明确标出）。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "已知某输入图像尺寸为 10×10（单通道），使用 3×3 卷积核进行卷积，Padding=1、Stride=1，输出特征图尺寸为（　）。",
              "options": [
                "8×8",
                "10×10",
                "11×11",
                "9×9"
              ],
              "answer": 1,
              "explain": "P62 课后习题第 2 题原题答案 B：W₂ = (10 − 3 + 2×1)/1 + 1 = 10，H₂ 同理为 10。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P62",
              "freq": "高频",
              "tested": "课件课后习题"
            },
            {
              "type": "single",
              "stem": "【P41 随堂题复刻】对下面 5×5 输入矩阵做 3×3、Stride=2、Padding=0 的卷积，所得 2×2 特征图为（　）。 Input = [[1,0,2,0,2],[3,3,2,0,1],[1,1,0,2,1],[0,3,1,2,0],[1,0,1,0,2]] Kernel = [[1,0,−1],[0,0,0],[−1,0,1]]",
              "options": [
                "[[−2,1],[1,−2]]",
                "[[−2,1],[−1,0]]",
                "[[−2,1],[1,2]]",
                "[[−2,1],[1,0]]"
              ],
              "answer": 3,
              "explain": "输出尺寸为 ⌊(5−3)/2⌋+1 = 2，即 2×2。四个步长为 2 的 3×3 滑动窗分别与核 [[1,0,−1],[0,0,0],[−1,0,1]] 做点乘求和：左上窗（第1–3行第1–3列）得 −2，右上窗（第1–3行第3–5列）得 1，左下窗（第3–5行第1–3列）得 1，右下窗（第3–5行第3–5列）得 0，结果为 [[−2,1],[1,0]]，对应 P41 原题 D 选项（a=[−2,1;1,−2]、b=[−2,1;−1,0]、c=[−2,1;1,2]、d=[−2,1;1,0]）。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P41",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "【P45 随堂题复刻】4×4 矩阵 Input = [[1,0,2,0],[3,3,2,0],[1,1,0,2],[0,3,1,2]] 经 Kernel = [[1,0,1],[0,1,0],[1,0,1]] 做 3×3 卷积（S=1, P=0）后输出为（　）。",
              "options": [
                "[[7,5],[7,9]]",
                "[[7,5],[8,7]]",
                "[[5,7],[8,7]]",
                "[[7,5],[7,8]]"
              ],
              "answer": 3,
              "explain": "输出尺寸为 (4−3)/1+1 = 2。四个 3×3 窗口与核 [[1,0,1],[0,1,0],[1,0,1]] 点乘：左上（[[1,0,2],[3,3,2],[1,1,0]]）= (1+2)+(3)+(1) = 7；右上 = (0+0)+(2+0)+(1+2) = 5；左下 = (3+2)+(1)+(0+1) = 7；右下 = (3+0)+(0)+(3+2) = 8。输出 [[7,5],[7,8]]，对应 P45 原题 D 选项。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P45",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "judge",
              "stem": "池化层仅能减少特征图的维度，无法减少图像噪声对模型的影响。",
              "answer": false,
              "explain": "P62 课后习题第 4 题考点：该说法错误。池化通过局部汇聚减少特征维度，同时平滑局部响应、降低噪声和微小位置偏移的影响（Max pooling 保留最显著特征，Average pooling 平滑特征，P48–P49）。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P48",
              "freq": "中频",
              "tested": "课件课后习题"
            },
            {
              "type": "single",
              "stem": "关于 Padding（边界填充），下列说法正确的是（　）。",
              "options": [
                "Padding 是在原始数据内部随机删除数据点",
                "Padding 通常是在原始数据外围添加为 0 的数据圈，配合 Stride=1 可保持卷积后尺寸与输入相同",
                "Padding=1 时 3×3 卷积核的步长自动变为 2",
                "Padding 只能增加通道深度，与空间尺寸无关"
              ],
              "answer": 1,
              "explain": "P42–P43：Padding 在原数据外围加 1 圈或 n 圈“0”数据点，Stride=1、P=1 时输出与输入尺寸相同。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P42",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "设输入宽度为 W、卷积核宽度为 W₁、填充为 P、步长为 S，则卷积输出特征图宽度 W₂ = ____（向下取整）；若有 K 个卷积核，输出特征图的通道数 D₂ 等于____。",
              "answerPoints": [
                "第 1 空：⌊(W − W₁ + 2P) / S⌋ + 1",
                "第 2 空：卷积核的个数 K"
              ],
              "explain": "据 P44 结构图及 P62 课后题核算公式；输出通道数由卷积核个数决定（P40、P44）。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P44",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "对输出层 logits z = [3, 1, −3] 应用 Softmax 函数，得到的概率分布最接近（　）。",
              "options": [
                "[0.33, 0.33, 0.33]",
                "[0.88, 0.12, 0.00]",
                "[0.75, 0.25, 0.00]",
                "[0.90, 0.08, 0.02]"
              ],
              "answer": 1,
              "explain": "e³/(e³+e¹+e⁻³)≈20.086/22.854≈0.88，y₂≈0.12，y₃≈0.00，与 P53 标注完全一致。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P53",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "关于池化与全连接层，下列说法正确的有（　）。",
              "options": [
                "池化在卷积层后对局部特征进行汇聚，减少特征维度",
                "最大池化取局部区域最大值，平均池化取局部区域平均值",
                "池化窗口只能是 2×2，不能采用其他尺寸",
                "全连接层通常设在网络末端，用于分类或预测判断"
              ],
              "answer": [
                0,
                1,
                3
              ],
              "explain": "P50 明确池化不仅限于 2×2，也存在 3×3 等其他尺寸，故 C 错误。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P48",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "典型卷积神经网络演进与视觉前沿模型",
          "summary": "从 LeNet-5 到 AlexNet、ResNet 再到 Vision Transformer，视觉模型沿深度增加、残差连接与自注意力方向演进，ImageNet Top-5 错误率持续下降并越过人类参考线。",
          "tags": [
            "AlexNet",
            "ResNet",
            "残差块",
            "ImageNet",
            "Vision Transformer",
            "ViT"
          ],
          "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P54–P60",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-4-人工智能算法-1024.pptx》，课件标题标识「第四章」（标题页见 P1，题名《人工智能计算方法》），主讲教师：黄东；对应课程教学课次第 4 次「人工智能计算方法」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P54–P60。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-4-人工智能算法-1024.pptx。本知识点正文严格依据该课堂课件整理。 典型卷积网络演进部分；LeNet-5 结构图亦见 P36、P47、P51。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、LeNet-5：早期经典卷积网络"
            },
            {
              "type": "p",
              "text": "LeNet-5 由交替的**卷积层（C）—子采样/池化层（S）—全连接层（FC）**构成，从 32×32 输入经多层特征提取到 10 类输出（P36、P54）。它确立了“**局部感受野卷积提取特征 + 池化下采样 + 末端全连接分类**”的经典范式。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、AlexNet 与 ResNet：深度与残差连接的突破"
            },
            {
              "type": "table",
              "head": [
                "代表模型",
                "提出者与时间",
                "核心创新（课件原文要点）",
                "意义"
              ],
              "rows": [
                [
                  "**AlexNet**",
                  "Alex Krizhevsky、Ilya Sutskever、Geoffrey E. Hinton；2012 年（论文：ImageNet Classification with Deep Convolutional Neural Networks）",
                  "**第一次将深度 CNN 引入 ImageNet ILSVRC 竞赛并折桂**；首次引入**层叠卷积层**以充分提取特征；引入 **ReLU 激活层**；比 LeNet **更深、更大**（P55）",
                  "开启了深度 CNN 的“魔改之路”（模型结构与深度快速演进）"
                ],
                [
                  "**ResNet**（残差网络）",
                  "**何恺明**等；论文 Deep Residual Learning for Image Recognition（CVPR 2015，arXiv:1512.03385v1，课件标注引用超 22w）（P56）",
                  "引入**残差块（Residual Block）**和 **Batch Normalization（批量归一化）**；**前一层的输入会跳过部分卷积层**直接传递，有利于将底层信息传递到高层（P56）",
                  "**避免/缓解深层网络的梯度消失问题**，使训练极深网络成为可能"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、ImageNet 竞赛 Top-5 分类错误率的演进（P57）"
            },
            {
              "type": "p",
              "text": "课件 P57 展示了 2010–2017 年 ImageNet 竞赛 Top-5 Classification Error 的变化趋势（并画出约 **5% 的 Human（人类参考线）**），以及对应的模型谱系："
            },
            {
              "type": "list",
              "items": [
                "**2010–2011 年**：以传统 **CV 特征工程**为主，Top-5 错误率约为 **28%、26%**（课件图顶部标注）。",
                "**2012 年 AlexNet**：错误率骤降至约 **16.4%**；随后 2013 年 ZFNet（约 11.7%）、2014 年 VGG / GoogLeNet（约 **6.7%**）继续大幅压低错误率（P57 图中模型序列：AlexNet → ZFNet → VGG → GoogLeNet → ResNet → ResNeXt → SENext）。",
                "**2015 年 ResNet**：残差学习推动错误率进一步降至约 **3.5%** 水平，**越过图中约 5% 的人类参考线**；后续 ResNeXt 等模型继续演进，2017 年图柱低至约 **2.3%**（P57）。",
                "**结论**：卷积神经网络取代手工特征工程成为视觉识别主流，模型深度、残差连接与归一化等结构改进是性能跃升的关键驱动力。"
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "读图口径说明",
              "text": "P57 柱状图与模型文字标签在版面中为示意性排布，正文所列具体年份—错误率数值对应图中相邻标注（28%、26%、16.4%、11.7%、6.7%、3.5% 及更低的 3%、2.3%），核心考查的是“错误率从 2010–2011 年约 26%–28% 大幅下降至 ResNet 时代低于人类参考线（约 5%）”这一趋势与代表模型顺序。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、Vision Transformer（ViT）：用 Transformer 做图像"
            },
            {
              "type": "p",
              "text": "课件 P58 介绍 **Vision Transformer（ViT）**，并指出：**用 Transformer 做图像，在大规模数据集上，效果优于 CNN**。"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 196\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"196\" fill=\"#f8fafc\"/><defs><marker id=\"bds9-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">Vision Transformer（ViT）基本数据流（据 P58 结构图整理）</text><rect x=\"22.0\" y=\"46.0\" width=\"108.0\" height=\"134.0\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><text x=\"76.0\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">图像切分 Patc</text><text x=\"76.0\" y=\"100.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">hes</text><text x=\"76.0\" y=\"120.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">将输入图像划分</text><text x=\"76.0\" y=\"136.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">为多个固定大小 </text><text x=\"76.0\" y=\"152.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Patch</text><rect x=\"154.0\" y=\"46.0\" width=\"108.0\" height=\"134.0\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><text x=\"208.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">Flatten + 线</text><text x=\"208.0\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">性投影</text><text x=\"208.0\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Patch 展平后 Li</text><text x=\"208.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">near Projectio</text><text x=\"208.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">n of Flattened </text><text x=\"208.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Patches</text><rect x=\"286.0\" y=\"46.0\" width=\"108.0\" height=\"134.0\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">位置与分类嵌</text><text x=\"340.0\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">入</text><text x=\"340.0\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">加 Position Emb</text><text x=\"340.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">edding，并拼接</text><text x=\"340.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">可学习的 [class</text><text x=\"340.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">] token</text><rect x=\"418.0\" y=\"46.0\" width=\"108.0\" height=\"134.0\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><text x=\"472.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">Transformer </text><text x=\"472.0\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">Encoder ×L</text><text x=\"472.0\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Norm + Multi-He</text><text x=\"472.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">ad Attention 堆</text><text x=\"472.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">叠 L 层提取全局</text><text x=\"472.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">特征</text><rect x=\"550.0\" y=\"46.0\" width=\"108.0\" height=\"134.0\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><text x=\"604.0\" y=\"83.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">分类头输出</text><text x=\"604.0\" y=\"103.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">经 Norm 与 MLP </text><text x=\"604.0\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Head 输出 Bird </text><text x=\"604.0\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">/ Ball / Head / </text><text x=\"604.0\" y=\"151.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Car 等类别</text><line x1=\"132.0\" y1=\"113.0\" x2=\"152.0\" y2=\"113.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds9-arr)\"/><line x1=\"264.0\" y1=\"113.0\" x2=\"284.0\" y2=\"113.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds9-arr)\"/><line x1=\"396.0\" y1=\"113.0\" x2=\"416.0\" y2=\"113.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds9-arr)\"/><line x1=\"528.0\" y1=\"113.0\" x2=\"548.0\" y2=\"113.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds9-arr)\"/></svg>",
              "caption": "Vision Transformer（ViT）基本数据流（据 P58 结构图整理）"
            },
            {
              "type": "p",
              "text": "**实践延伸（P59 大作业，选做）**：课件布置选做大作业“**动手搭建你的第一个卷积神经网络**”——以 **ResNet** 为例，构建一个基于卷积神经网络模型的**自然图像分类预测模型**。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "第一次在 ImageNet ILSVRC 竞赛中引入深度卷积神经网络并夺冠，同时引入层叠卷积层与 ReLU 层的模型是（　）。",
              "options": [
                "LeNet-5",
                "AlexNet",
                "ResNet",
                "Vision Transformer"
              ],
              "answer": 1,
              "explain": "P55：AlexNet 第一次将深度 CNN 引入 ImageNet ILSVRC 竞赛并折桂，首次引入层叠卷积层与 ReLU 层，比 LeNet 更深更大。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P55",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "ResNet 能够训练很深的网络、缓解梯度消失问题，其核心结构机制是（　）。",
              "options": [
                "取消所有池化层并改用全连接层",
                "引入残差块（让前一层输入跳过部分卷积层直接传递）和 Batch Normalization",
                "仅使用 1×1 卷积核",
                "完全抛弃反向传播算法"
              ],
              "answer": 1,
              "explain": "P56：ResNet 由何恺明等提出，引入残差块和 batch normalization，前一层的输入跳过部分卷积层，将底层信息传递到高层，避免梯度消失问题。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P56",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "根据课件 P57 ImageNet Top-5 分类错误率演进图，下列说法正确的有（　）。",
              "options": [
                "2010–2011 年以手工 CV 特征工程为主时错误率约为 26%–28%",
                "2012 年 AlexNet 将错误率大幅降至约 16.4%",
                "图中人类参考线（Human）约为 5% 错误率",
                "深度模型错误率始终高于人类参考线，未能低于 5%"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P57 图中错误率从约 28%/26% 一路下降，ResNet 之后降至约 3.5% 及以下（图柱最低 2.3%），低于约 5% 的人类参考线，故 D 错误。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P57",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "ResNet 模型论文由何恺明等发表，其标题为 Deep Residual Learning for Image Recognition。",
              "answer": true,
              "explain": "P56 页脚文献：K He, et al, Deep Residual Learning for Image Recognition, CVPR 2015, arXiv:1512.03385v1。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P56",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "关于 Vision Transformer（ViT），下列说法与课件 P58 不符的是（　）。",
              "options": [
                "先将图像切分为 Patches 并做线性投影（Linear Projection of Flattened Patches）",
                "加入 Position Embedding 与可学习的 [class] token 后送入多层 Transformer Encoder",
                "编码器内部核心组件包含 Multi-Head Attention 与 Norm",
                "课件指出在小规模数据集上 ViT 一定全面优于 CNN，无需大规模数据"
              ],
              "answer": 3,
              "explain": "P58 原文是“用 Transformer 做图像，在**大规模数据集**上，效果优于 CNN”，限定条件是大规模数据集。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P58",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "课件选做大作业要求学生以____为例，构建基于卷积神经网络的自然图像分类预测模型；而 ViT 编码器中的注意力机制英文全称为____ Attention。",
              "answerPoints": [
                "第 1 空：ResNet",
                "第 2 空：Multi-Head"
              ],
              "explain": "大作业见 P59；Multi-Head Attention（多头注意力）见 P58 ViT 结构图。",
              "source": "《大数据-4-人工智能算法-1024.pptx》（第四章）P58",
              "freq": "中频"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c5",
      "title": "第5章 自然语言处理",
      "desc": "依据刘天帅《自然语言处理》（第五章，课次第 5 次）课堂课件整理：NLP 内涵与 NLU/NLG、六大文本理解环节与格文法/SRL、RNN/LSTM/Transformer 序列模型、BERT/GPT/ChatGPT 与 CDSS/ChatCAD+ 医学应用。",
      "knowledge": [
        {
          "title": "自然语言处理的基本内涵、NLU 与 NLG 及技术演进",
          "summary": "NLP 是对人类自然语言进行有意义分析与处理的计算机/AI 技术，包含自然语言理解（NLU）与自然语言生成（NLG）；其技术路线经历规则系统、统计模型、词向量、Transformer、预训练语言模型到大语言模型的发展。",
          "tags": [
            "自然语言处理",
            "NLU",
            "NLG",
            "消歧",
            "Word2Vec",
            "预训练语言模型"
          ],
          "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P4–P13、P36–P37、P49、P53–P55",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-5-自然语言处理-轨道4.pptx》，课件标题标识「第五章」（标题页见 P2，题名《自然语言处理》），主讲教师：刘天帅；对应课程教学课次第 5 次「自然语言处理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P4–P13。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-5-自然语言处理-轨道4.pptx。本知识点正文严格依据该课堂课件整理。 NLP 基本内涵与技术演进部分；演进时间线另见 P36–P37，NLG 定义见 P55，医学语境消歧案例见 P53–P54。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、自然语言处理（NLP）的定义与“有意义的分析”"
            },
            {
              "type": "p",
              "text": "**定义（P8）**：自然语言处理（**Natural Language Processing, NLP**）是通过**计算机与 AI 技术**对**人类自然语言**进行**有意义的分析与处理**的过程。ChatGPT（Chat Generative Pretrained Transformer）与 GPT-4（Generative Pretrained Transformer-4）等模型的强大理解能力，其底层问题正是“机器如何对人类语言文字进行学习与理解”（P4）。"
            },
            {
              "type": "p",
              "text": "**什么是有意义的分析（P10、P49）**："
            },
            {
              "type": "list",
              "items": [
                "**正确理解并准确把握语句的主要内涵**；",
                "**消解歧义**（例如医学语句中一词多义、施受关系含糊，需要结合语境消歧）；",
                "在应用层面进一步实现**与人类进行有效的交流互动**（P49）。"
              ]
            },
            {
              "type": "p",
              "text": "**模仿人类语言学习路径（P5–P7、P13）**：课件用“**模仿 → 表征 → 拓展 → 延伸**”概括 AI 向 Human 学习的路径，对应语言层级“**字 → 词 → 语句 → 篇章**”以及贯穿其中的“**语法规则**”。P6 课堂投票题讨论人类近 20 年如何学习语言文字（选项涉及先字词还是先对话等次序），用于引出机器分词、词性标注到篇章理解的阶梯，而非单纯的语法灌输。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、NLP 的两大核心组成：自然语言理解（NLU）与自然语言生成（NLG）"
            },
            {
              "type": "table",
              "head": [
                "分支",
                "英文全称",
                "定义与目标（课件原文）",
                "关键词"
              ],
              "rows": [
                [
                  "**自然语言理解 NLU**",
                  "Natural Language Understanding",
                  "通过自然语言分析处理技术，使机器可以**像人一样理解他人的语言或文本信息**（P11）",
                  "理解、消歧、准确把握内涵"
                ],
                [
                  "**自然语言生成 NLG**",
                  "Natural Language Generation",
                  "属于 **AIGC** 研究领域，通过自然语言分析处理技术将**非语言格式的数据转化成人类语言格式**，在人类语言层面实现人机交流（P55）",
                  "数据 → 文本、内容生成、AIGC"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、NLP 理论技术的发展演进（P36–P37）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 228\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"228\" fill=\"#f8fafc\"/><defs><marker id=\"bds10-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">自然语言处理技术演进路线（据课件 P36–P37 整理）</text><rect x=\"22.0\" y=\"46.0\" width=\"108.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"76.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">1970s 起：规</text><text x=\"76.0\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">则与统计</text><text x=\"76.0\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">规则系统：人工</text><text x=\"76.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">定义语法规则；</text><text x=\"76.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">统计方法：隐马</text><text x=\"76.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">尔可夫模型 HMM </text><text x=\"76.0\" y=\"176.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">学习语料统计规</text><text x=\"76.0\" y=\"192.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">律</text><rect x=\"154.0\" y=\"46.0\" width=\"108.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"208.0\" y=\"98.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2013：Word2V</text><text x=\"208.0\" y=\"116.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">ec 词向量</text><text x=\"208.0\" y=\"136.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">将单词映射到高</text><text x=\"208.0\" y=\"152.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">维空间向量，更</text><text x=\"208.0\" y=\"168.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">好捕捉语义信息</text><rect x=\"286.0\" y=\"46.0\" width=\"108.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"90.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2017：Transf</text><text x=\"340.0\" y=\"108.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">ormer</text><text x=\"340.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">引入自注意力机</text><text x=\"340.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">制，同时考虑序</text><text x=\"340.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">列中所有元素的</text><text x=\"340.0\" y=\"176.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">相关性</text><rect x=\"418.0\" y=\"46.0\" width=\"108.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"472.0\" y=\"90.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2018：预训练</text><text x=\"472.0\" y=\"108.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">语言模型</text><text x=\"472.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">BERT、GPT-1/2</text><text x=\"472.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">：多层 Transfo</text><text x=\"472.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">rmer 架构，预训</text><text x=\"472.0\" y=\"176.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">练＋微调两阶段</text><rect x=\"550.0\" y=\"46.0\" width=\"108.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"604.0\" y=\"90.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2020 起：大语</text><text x=\"604.0\" y=\"108.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">言模型</text><text x=\"604.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">GPT-3/4、Chat</text><text x=\"604.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">GPT：基于提示</text><text x=\"604.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">的语言模型（Pr</text><text x=\"604.0\" y=\"176.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">ompt-based）</text><line x1=\"132.0\" y1=\"129.0\" x2=\"152.0\" y2=\"129.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds10-arr)\"/><line x1=\"264.0\" y1=\"129.0\" x2=\"284.0\" y2=\"129.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds10-arr)\"/><line x1=\"396.0\" y1=\"129.0\" x2=\"416.0\" y2=\"129.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds10-arr)\"/><line x1=\"528.0\" y1=\"129.0\" x2=\"548.0\" y2=\"129.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds10-arr)\"/></svg>",
              "caption": "自然语言处理技术演进路线（据课件 P36–P37 整理）"
            },
            {
              "type": "table",
              "head": [
                "阶段",
                "核心思想",
                "局限或突破（P36–P37）"
              ],
              "rows": [
                [
                  "规则系统（1970 年代代表）",
                  "通过**人工定义语法和规则**来解析和生成文本",
                  "**难以涵盖语言的复杂性和多样性**"
                ],
                [
                  "统计方法",
                  "代表：**隐马尔可夫模型（HMM）**；**从大量语料中学习统计规律**来解决语言处理问题",
                  "依赖语料统计规律与人工特征"
                ],
                [
                  "词向量与词嵌入（2013 Word2Vec）",
                  "通过将单词映射到**高维空间的向量表示**，实现对语义信息的更好捕捉",
                  "突破离散符号无法表达语义的瓶颈"
                ],
                [
                  "Transformer（2017）",
                  "基于**自注意力机制**，同时考虑序列中所有元素的相关性",
                  "为大规模并行预训练奠定架构基础"
                ],
                [
                  "预训练语言模型（2018 起）",
                  "BERT、GPT-1/2：基于多层 Transformer 架构，采用**预训练和微调**两个阶段的模型训练形式",
                  "通用语义表示 + 下游任务微调"
                ],
                [
                  "大语言模型（2020 起）",
                  "GPT-3/4、ChatGPT：**基于提示的语言模型**",
                  "提示词驱动通用能力，无需针对每任务重做模型"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、医学语句消歧案例：“做了手术”（P53–P54 文心大模型示例）"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "例句 1：“今天上午他的父亲做了脑肿瘤切除手术。”（P53）",
              "text": "在没有额外上下文的情况下，通常假设“他的父亲”是**手术的接受者（病人）**而不是执行者，因为日常语言中提到某人“做了”手术多指接受手术。但如果语境或后续信息表明他的父亲是医生/医疗专业人员，则“执行手术”的解读也是可能的——这体现了**默认语境概率与歧义并存**。课件模型输出将第一种解读判定为更常见。"
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "例句 2：“今天上午他的父亲做了脑肿瘤切除手术，已顺利苏醒。”（P54）",
              "text": "补充后续分句“**已顺利苏醒**”后，明确指向父亲**作为病人接受了手术**且术后顺利苏醒，表明手术成功、恢复良好。说明**上下文扩展（篇章信息）能够消除局部语义歧义**，这正是 NLU 从句子走向篇章理解的价值。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "自然语言处理（NLP）中，“有意义的分析”不包括下列哪一项（　）。",
              "options": [
                "正确理解并准确把握语句的主要内涵",
                "消解歧义",
                "与人类进行有效的交流互动",
                "机械地把每个汉字替换为等长随机字符串"
              ],
              "answer": 3,
              "explain": "P10、P49 明确“有意义的分析”包含准确理解内涵、消解歧义以及有效交流互动；D 为无意义扰动。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P10",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "关于自然语言理解（NLU）与自然语言生成（NLG），下列对应正确的是（　）。",
              "options": [
                "NLU 将非语言格式数据转化为人类语言格式；NLG 使机器理解文本信息",
                "NLU 使机器像人一样理解他人的语言或文本信息；NLG 属于 AIGC 领域，将非语言格式数据转化为人类语言格式",
                "NLU 与 NLG 均只属于规则系统，与现代统计方法无关",
                "NLG 的核心目标是词性标注与分词"
              ],
              "answer": 1,
              "explain": "P11 与 P55 原文定义：NLU 侧重“理解语言/文本”，NLG 属于 AIGC、侧重“把数据生成人类语言”。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P11",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 NLP 技术演进中，2017 年 Transformer 架构相对此前序列模型的关键突破是（　）。",
              "options": [
                "完全依靠人工编写语法规则解析句子",
                "引入自注意力机制，同时考虑序列中所有元素的相关性",
                "首次提出用高维向量表示单词（Word2Vec）",
                "仅能做单向从左到右预测，无法利用注意力"
              ],
              "answer": 1,
              "explain": "P37：Transformer 引入自注意力机制，同时考虑序列中所有元素的相关性；Word2Vec 在 2013 年（P36）；词向量与统计方法早于 Transformer。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P37",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "BERT、GPT-1/2 等 2018 年前后兴起的预训练语言模型，其典型模型训练形式是（　）。",
              "options": [
                "仅用人工规则匹配，不做训练",
                "基于多层 Transformer 架构，采用预训练和微调两个阶段",
                "只做无标签聚类，不能微调",
                "仅依赖 n-gram 词频统计"
              ],
              "answer": 1,
              "explain": "P37 原文：“基于多层 Transformer 架构，采用预训练和微调两个阶段的模型训练形式”。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P37",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "对于句子“今天上午他的父亲做了脑肿瘤切除手术，已顺利苏醒”，根据课件 P53–P54 分析，下列理解正确的有（　）。",
              "options": [
                "单看“做了手术”，在无额外上下文时通常默认“他的父亲”为手术接受者（病人）",
                "若上下文明确其父为医生，则“其父执行手术”在语义上也可能成立",
                "“已顺利苏醒”进一步支持父亲作为病人接受手术且术后恢复良好的解读",
                "加上“已顺利苏醒”后，父亲必定成为主刀医生"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P53–P54 强调语境对施事/受事消歧的作用：“已顺利苏醒”指向病人苏醒，排除主刀医生解读，故 D 错误。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P53",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "早期规则系统通过人工定义语法和规则解析文本，能够轻松涵盖语言的复杂性和多样性。",
              "answer": false,
              "explain": "错误。P36 指出规则系统“难以涵盖语言的复杂性和多样性”。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P36",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "NLP 模仿人类语言学习可概括为“模仿—表征—拓展—延伸”的路径，对应语言单位从字、词、语句到____，并贯穿____规则的学习。",
              "answerPoints": [
                "第 1 空：篇章",
                "第 2 空：语法"
              ],
              "explain": "P7、P13 流程图：字—词—语句—篇章，外加“语法规则”。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P7",
              "freq": "中频"
            },
            {
              "type": "term",
              "stem": "自然语言理解（NLU）",
              "explain": "Natural Language Understanding，是指通过自然语言分析处理技术，使机器可以像人一样理解他人的语言或文本信息。在医学场景中，它体现为从病历文本中识别出疾病、分期、并发症等关键语义（如课件 P38 示例输出“肺腺癌、cT2N2M1 期、恶性胸腔积液”）。",
              "explainBrief": "让机器像人一样理解语言或文本信息的技术（NLU），如从病历文本抽取出“肺腺癌、cT2N2M1 期、恶性胸腔积液”。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P11",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "NLU 六大关键环节：从分词到语义角色标注",
          "summary": "AI 对字词句篇章的理解除分词、词性标注外，还包括实体识别、实体标准化、实体关系抽取和语义分析；语义分析中的格文法与语义角色标注以谓词为核心揭示句子深层语义。",
          "tags": [
            "分词",
            "词性标注",
            "实体识别",
            "实体标准化",
            "实体关系抽取",
            "格文法",
            "语义角色标注"
          ],
          "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P13–P35、P47–P48",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-5-自然语言处理-轨道4.pptx》，课件标题标识「第五章」（标题页见 P2，题名《自然语言处理》），主讲教师：刘天帅；对应课程教学课次第 5 次「自然语言处理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P13–P35。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-5-自然语言处理-轨道4.pptx。本知识点正文严格依据该课堂课件整理。 NLU 关键技术环节（本章重点）及随堂测 P29、P35、P47、P48；总结见 P61。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、NLU 技术主线总览（P13–P26、P47）"
            },
            {
              "type": "p",
              "text": "课件以病历文本（西京医院放射科头颅 MR 报告：“头颅MR：脑萎缩，右侧脉络膜裂囊肿可能，脑实质未见异常强化信号……” P14）贯穿讲解机器从字词到句子的处理链条："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 268\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"268\" fill=\"#f8fafc\"/><defs><marker id=\"bds11-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">NLU 六大关键环节（P13–P26，P61 总结；P47 单选答案 D）</text><rect x=\"22.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 分词</text><text x=\"120.0\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">把连续汉字串切分为词语单元</text><rect x=\"242.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 词性标注</text><text x=\"340.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">标注名词 n、动词 v、形容词 a 等</text><text x=\"340.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">及兼类词</text><rect x=\"462.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ 实体识别</text><text x=\"560.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">识别疾病、解剖部位、信号等医学</text><text x=\"560.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">实体</text><rect x=\"22.0\" y=\"168.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"196.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">④ 实体标准化</text><text x=\"120.0\" y=\"216.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">消解多元指代与否定表述差异，统</text><text x=\"120.0\" y=\"232.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">一指代</text><rect x=\"242.0\" y=\"168.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"196.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">⑤ 实体关系抽取</text><text x=\"340.0\" y=\"216.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">抽取疾病—症状、疾病—药物等关</text><text x=\"340.0\" y=\"232.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">系</text><rect x=\"462.0\" y=\"168.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"196.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">⑥ 语义分析</text><text x=\"560.0\" y=\"216.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">格文法与语义角色标注理解深层事</text><text x=\"560.0\" y=\"232.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">件结构</text><line x1=\"220.0\" y1=\"88.0\" x2=\"240.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds11-arr)\"/><line x1=\"440.0\" y1=\"88.0\" x2=\"460.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds11-arr)\"/><path d=\"M 560.0 132.0 L 560.0 149.0 L 120.0 149.0 L 120.0 165.0\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds11-arr)\"/><line x1=\"220.0\" y1=\"210.0\" x2=\"240.0\" y2=\"210.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds11-arr)\"/><line x1=\"440.0\" y1=\"210.0\" x2=\"460.0\" y2=\"210.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds11-arr)\"/></svg>",
              "caption": "NLU 六大关键环节（P13–P26，P61 总结；P47 单选答案 D）"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "随堂考点（P47 单选题，2 分，难易度中）",
              "text": "“AI 通过 NLU 技术对字、词、句、篇章进行理解时，除了分词、词性标注以外，还有哪些关键技术环节？”正确答案 **D：实体识别、实体标准化、实体关系抽取、语义分析**（干扰项混入的“词性对齐”“冗余分析”不属于该六环节序列）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、分词与词性标注"
            },
            {
              "type": "list",
              "items": [
                "**基于词典的分词方法（机械分词法，P15）**：设词典中词语长度的最大值为 **n** → 从文档开始扫描，取最开始的 n 个字符作为匹配字段查找词典 → **匹配成功**则记录分词结果；**未匹配成功**则字符串长度减 1 再查 → 循环直到**剩余字串长度为零** → 输出。示例切分：“余 | 脑实质 | 未见 | 异常 | 强化 | 信号 |。各 | 脑池 | 及 | 脑室 |、脑沟 | 脑裂 | 增 | 宽，中线 | 结构 | 居中。所见 | 垂体 | 未见 | 异常”。",
                "**词性标注（P17）**：两类基本方法为**基于词典的标注**与**基于语法规则的标注**。例如标注“各 | 脑池/n | 及 | 脑室/n、脑沟/n | 脑裂/n（或 ng）| 增/v | 宽/a”，其中 n 为名词、v 为动词、a 为形容词。",
                "**兼类词识别——并列鉴别规则（P17）**：例“体现了人民的**要求**(N/V ?)和**愿望**(N，非兼类)”。利用并列连词“和”两端词性一致的原则，因“愿望”是非兼类名词 N，故并列的“要求”在此句中取名词 **N** 而非动词 V。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、实体识别、实体标准化与实体关系抽取"
            },
            {
              "type": "table",
              "head": [
                "环节",
                "课件核心内容",
                "关键细节与示例"
              ],
              "rows": [
                [
                  "**实体识别**\n（P19–P21）",
                  "从文本中找出医学实体；可走传统机器学习路线或深度学习 LSTM 路线",
                  "传统路线（P19–P20）：先用 **Word2Vec** 将词转为向量编码（图中以 n=10 维二进制向量示意词编码，m=6 个输入词：脑池、脑室、脑沟、脑裂、增、宽）→ **特征提取** → 构建传统机器学习模型（**SVM、RF 随机森林、Bayesian 贝叶斯**等）训练 → 在**外部测试集**上对未标注测试文本输出“机器识别实体的结果”。LSTM 路线（P21）：利用 short term memory 与 long term memory 对输入序列 x₁…xₜ 进行识别与分析，直接输出实体识别结果"
                ],
                [
                  "**实体标准化**\n（P22–P23）",
                  "目的：医学实体在不同数据源中存在严重的**多元指代问题**，实体标准化旨在**规范其在系统中的指代一致性**",
                  "典型是否定/不确定表述归一：如病历中“**不除**”规范为“**不排除**”；表示**可能/不确定**的一组说法（可能存在等）与表示**否定**的一组说法（**无、未见、未发现、未出现**等）分别归并到一致的标准语义标签，避免把“未见异常”误判为“发现异常”"
                ],
                [
                  "**实体关系抽取**\n（P24–P25）",
                  "识别实体之间的语义关系（如**疾病—症状**、疾病与药物、症状与疾病、基因与疾病）",
                  "例：从“右侧脉络膜裂囊肿可能，…右侧颞叶深部近基底节区见径约 0.6cm 囊状无强化影”中关联病灶与影像表现。**地位**：实体关系可用于**构建知识框架**（知识图谱基础），是**语义理解的关键环节**"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、语义分析：格文法与语义角色标注（SRL）"
            },
            {
              "type": "p",
              "text": "**从表层语法到深层语义（P27–P28）**：传统语法分析主语、谓语、宾语、定语、状语、补语（对应词→词组→句子结构）；但语言底层的句法语义关系不是这些表层语法关系，而是用**施事、受事、动作、工具**等概念表示的关系——**深层格**。传统语法中的“格”（主格、宾格）是**表层结构**。"
            },
            {
              "type": "table",
              "head": [
                "概念",
                "定义（课件原文）",
                "医学例句对照"
              ],
              "rows": [
                [
                  "**格文法**\n（P27–P28）",
                  "**识别句子中词所表示的客观对象之间的关系**；从语义角度出发，即从句子的**深层结构**研究句子结构，着重探讨**句法结构与语义之间关系**的文法理论",
                  "“脑实质出现异常强化信号”与“异常强化信号出现在脑实质”：表层结构主/谓/宾位置不同，但**底层语义完全相同**（动作：出现；施事/主体：脑实质；受事/客体：异常信号——按课件 P28 图中标注对应）"
                ],
                [
                  "**语义角色标注 SRL**\n（semantic role labeling，P30–P32）",
                  "基于格文法，**以句子为分析单位，以句子中的谓词为核心**，分析句子中其它成分与谓词之间的关系。**谓词**是对主语的陈述或说明（“做什么”“是什么”“怎么样”），代表事件的核心；**论元**是与谓词搭配的名词；**语义角色**指论元在动词所指事件中担任的角色",
                  "例 1“脑实质未见异常强化信号”：[脑实质] Agent（施事/主体）、[强化信号] Passive（受事）。例 2“病人口服消炎药”：[病人] Agent、[消炎药] Passive。例 3“他去年在西京医院接受了膝关节置换手术”：[他] 施事 Agent、[手术/置换] 相关受事、[去年] Temporal（时间）、[西京医院] Location（地点）"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "格文法随堂单选题（P29，2 分，难易度中）",
              "text": "“治疗方案明天由李医生确定。”中施事者与受事者分别是（　）：A 治疗方案/李医生；B 治疗方案/确定；C **李医生/治疗方案**；D 确定/治疗方案。答案 **C**（“由李医生”说明李医生是执行“确定”动作的施事者，“治疗方案”是被确定的受事者；“确定”是谓词而非受事）。"
            },
            {
              "type": "table",
              "head": [
                "中文命题库（CPB）标签",
                "角色描述",
                "课件例句标注（P33 原表复刻）"
              ],
              "rows": [
                [
                  "**ARG0**",
                  "施事者",
                  "（ARG0 脑实质）出现强化信号"
                ],
                [
                  "**ARG1**",
                  "受事者",
                  "脑实质出现（ARG1 强化信号）"
                ],
                [
                  "**ARG2**",
                  "范围或程度",
                  "见（ARG2 径约 0.6cm）囊状强化影"
                ],
                [
                  "**ARG3**",
                  "动作起点",
                  "（ARG3 从肺部）扩散到脑部"
                ],
                [
                  "**ARG4**",
                  "动作结束点",
                  "从肺部扩散到（ARG4 脑部）"
                ],
                [
                  "**ARGM-ADV**",
                  "状语",
                  "(ARGM-ADV 共同)承担"
                ],
                [
                  "**ARGM-BNF**",
                  "受益者",
                  "(ARGM-BNF 为病人)进行手术"
                ],
                [
                  "**ARGM-LOC**",
                  "地点",
                  "(ARGM-LOC 在西京医院)接受手术"
                ],
                [
                  "**ARGM-MNR**",
                  "方式",
                  "(ARGM-MNR 以中英文)发行"
                ],
                [
                  "**ARGM-PRP**",
                  "目的或原因",
                  "(ARGM-PRP 由于病重)需要手术"
                ],
                [
                  "（课件笔误校注）",
                  "P33 最后一行例句“(ARGM-PRP 去年) 接受手术”：按前文 P32 与标签定义，“去年”应标 **ARGM-TMP（时间）**，PRP 为目的/原因标签的排版误写",
                  "参照：脑实质出现（ARG1 强化信号）与见（ARG2 径约 0.6cm）均对应句中真实片段"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**语义角色标注辨析题（P35 单选，选“错误”项）**：答案 **B**。A“他要吃药”与“药被他吃了”只是主动/被动表层句式变化，施事（他）与受事（药）角色相同，标注结果相同；C、D 正确陈述了 SRL 以谓词为核心；而 B 中“美国制造了这类药物”（谓词：制造，美国为施事）与“这类药物的生产商在美国”（谓词：在，西京/美国为地点/存在处所关系）**事件谓词与语义关系不同，标注结果不相同**。"
            },
            {
              "type": "p",
              "text": "**其他随堂辨析（P48 第 2 题）**：A“实体关系抽取是指获得唯一实体的文本处理过程”错误——获得规范一致指代是**实体标准化**的任务；B“实体识别之前必须要进行 Word2Vec 变换”错误——Word2Vec 只是特征表示手段之一（如 P20 用 Word2Vec，P21 可用 LSTM），并非强制前提。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "AI 通过 NLU 对字、词、句、篇章进行理解时，除了分词、词性标注以外，还包括的关键技术环节依次是（　）。",
              "options": [
                "词性对齐、冗余分析、实体识别、实体标准化",
                "实体识别、实体标准化、实体关系抽取、冗余分析",
                "词性对齐、实体标准化、实体关系抽取、语义分析",
                "实体识别、实体标准化、实体关系抽取、语义分析"
              ],
              "answer": 3,
              "explain": "P47 随堂单选题原题答案 D；其余三个选项混入了非该主线的“词性对齐”“冗余分析”。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P47",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "请用格文法分析句子“治疗方案明天由李医生确定。”施事者与受事者分别是（　）。",
              "options": [
                "治疗方案、李医生",
                "治疗方案、确定",
                "李医生、治疗方案",
                "确定、治疗方案"
              ],
              "answer": 2,
              "explain": "P29 随堂单选题原题答案 C。“李医生”执行“确定”动作，是施事者；“治疗方案”被确定，是受事者；“确定”是谓词核心。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P29",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "对于语义角色标注（SRL），以下说法**错误**的是（　）。",
              "options": [
                "“他要吃药”与“药被他吃了”标注结果相同",
                "“美国制造了这类药物”与“这类药物的生产商在美国”标注结果相同",
                "语义角色标注的核心是句子中的谓词",
                "语义角色标注分析的是句子中的其它成分与谓词之间的关系"
              ],
              "answer": 1,
              "explain": "P35 随堂单选题原题答案 B。B 两句的谓词与事件结构不同（制造事件 vs 存在/所属位置关系），SRL 结果不同；A 为主动被动转换，深层语义角色相同。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P35",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "在基于词典的机械分词法中，设词典最大词长为 n，当取出的字段在词典中匹配不成功时，下一步应当（　）。",
              "options": [
                "直接输出该字段并结束分词",
                "将匹配字段字符串长度减 1 后重新查词典匹配",
                "将字符串长度加 1 后查词典",
                "跳过所有文本不再处理"
              ],
              "answer": 1,
              "explain": "P15 流程图：匹配成功记录结果；失败则字符串长度减 1 继续匹配，直到剩余字串长度为零后输出。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P15",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在中文命题库（Chinese Proposition Bank）语义角色体系中，ARG0、ARG3、ARG4 与 ARGM-BNF 分别表示（　）。",
              "options": [
                "施事者、动作起点、动作结束点、受益者",
                "受事者、动作结束点、动作起点、时间",
                "施事者、地点、方式、目的或原因",
                "状语、范围或程度、受益者、动作起点"
              ],
              "answer": 0,
              "explain": "P33 表：ARG0 施事者、ARG1 受事者、ARG2 范围或程度、ARG3 动作起点、ARG4 动作结束点；ARGM-BNF 受益者、ARGM-LOC 地点、ARGM-MNR 方式、ARGM-PRP 目的或原因。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P33",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "由于医学实体在不同数据源中存在严重的____问题，____标准化的目的是规范其在系统中的指代一致性；例如把口语简写“不除”规范为“____”。",
              "answerPoints": [
                "第 1 空：多元指代",
                "第 2 空：实体",
                "第 3 空：不排除"
              ],
              "explain": "P22–P23 原文：多元指代、实体标准化、“不除”→“不排除”。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P23",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "“实体识别之前必须要进行 Word2Vec 变换”，因为离开 Word2Vec 任何模型都无法识别实体。",
              "answer": false,
              "explain": "错误。Word2Vec 是传统机器学习实体识别中常用的特征编码方式（P20），但也可直接采用 LSTM 等序列模型识别实体（P21），并非必须前置步骤（对应 P48 干扰项辨析）。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P20",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述实体关系抽取的含义及其在医学语义理解中的作用，并举出三类医学实体关系。",
              "answerPoints": [
                "含义：从文本中识别并抽取医学实体之间的语义关系（如疾病与症状之间的对应关系）",
                "作用：实体关系可用于构建知识框架（知识图谱），是语义理解的关键环节",
                "举例：疾病与药物的关系、症状与疾病的关系、基因与疾病的关系（课件 P25 原列举）"
              ],
              "explain": "依据课件 P25 原文整理。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P25",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "序列模型与注意力机制：RNN、LSTM 与 Transformer",
          "summary": "RNN 利用历史隐状态处理序列但存在梯度消失/爆炸与长期依赖困难；LSTM 通过遗忘门、输入门、记忆单元更新与输出门缓解长期依赖；Transformer 用自注意力获得全局视野并实现并行计算，但需位置编码。",
          "tags": [
            "RNN",
            "LSTM",
            "遗忘门",
            "输入门",
            "输出门",
            "Transformer",
            "自注意力",
            "位置编码"
          ],
          "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P38–P46、P61",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-5-自然语言处理-轨道4.pptx》，课件标题标识「第五章」（标题页见 P2，题名《自然语言处理》），主讲教师：刘天帅；对应课程教学课次第 5 次「自然语言处理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P39–P46。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-5-自然语言处理-轨道4.pptx。本知识点正文严格依据该课堂课件整理。 RNN、LSTM、Transformer 核心算法（本章重点与难点衔接）；RNN/LSTM/Transformer 补充原理亦见 P27–P32 师备注，流程总图见 P46。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、循环神经网络（RNN）：连续性思维与长期依赖困境"
            },
            {
              "type": "list",
              "items": [
                "**思想来源（P39）**：人类思维具有**连续性**（Human thoughts have continuity）——理解文章每个词是基于此前已学词汇，而非每次从零开始思考。引用文献：Jordan M. I., Serial order: a parallel distributed processing approach, 1986。",
                "**核心递推式**：<code>h_t = tanh(h_{t−1}, x_t)</code>（当前隐状态由上一时刻隐状态 h_{t−1} 与当前输入 x_t 经 tanh 激活共同决定；h₀ 为初始隐状态）。RNN 对具有序列特性的数据非常有效，能挖掘数据中的**时序信息以及语义信息**（P27 备注），被用于语音识别、语言模型、机器翻译等。",
                "**长期依赖缺陷（P41）**：RNN 难以很好处理**长期依赖与归因（long-term dependency and attribution）**，原因是**梯度消失或梯度爆炸（gradient disappearance or explosion）**。课件形象比喻 **“RNN has dementia（RNN 有老年痴呆）”**：短距离依赖如 “A fish lives in the ____ → **water**” 容易预测；长距离情境如“在新冠疫情（COVID-19）背景下，你感到发冷并突然发烧，且刚从拥挤场所回来”，要结合很久之前的上下文才能推断很可能感染了新冠病毒，普通 RNN 难以关联。",
                "**常见激活函数补充（P40 图）**：Sigmoid、tanh、ReLU <code>max(0, x)</code>、Leaky ReLU <code>max(0.1x, x)</code>、ELU（x≥0 取 x，x<0 取 <code>α(eˣ−1)</code>）、Maxout <code>max(w₁x+b₁, w₂x+b₂)</code>。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、长短期记忆网络（LSTM）"
            },
            {
              "type": "p",
              "text": "**提出与定位（P42–P43）**：Hochreiter S, Schmidhuber J, *Long short-term memory*, Neural Computation, **1997**, 9(8)。**LSTM 被明确设计用来解决长期依赖问题**。“长时间记住信息实际上是 LSTM 的**默认行为**，而不是它需要额外努力学习的东西！”（对应 RNN 短期记忆 short term memory 与长期记忆 long term memory 的区分，P21、P42–P43，P28 备注亦提到 GRU 等改进结构）。"
            },
            {
              "type": "p",
              "text": "**记忆单元（memory cell）的四个关键部分（P44 图标题）**："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 180\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"180\" fill=\"#f8fafc\"/><defs><marker id=\"bds12-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">LSTM 记忆单元四大门控/状态环节（据 P44 整理）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"118.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"83.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">遗忘门 Forget Gate</text><text x=\"92.5\" y=\"103.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">决定上一时刻细胞状态 </text><text x=\"92.5\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">C_{t−1} 中哪些信息被</text><text x=\"92.5\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">遗忘/保留（f_t）</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"118.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"83.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">输入门 Input Gate</text><text x=\"257.5\" y=\"103.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">决定当前输入 x_t 中哪</text><text x=\"257.5\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">些新信息写入细胞状态</text><text x=\"257.5\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">（i_t）</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"118.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">更新记忆单元 Updat</text><text x=\"422.5\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">ing the state</text><text x=\"422.5\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">细胞状态沿时间轴更新</text><text x=\"422.5\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">为 C_t（结合候选状态 </text><text x=\"422.5\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">tanh 与门控）</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"118.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"83.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">输出门 Output Gate</text><text x=\"587.5\" y=\"103.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">决定细胞状态 C_t 的哪</text><text x=\"587.5\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">一部分输出为当前隐状</text><text x=\"587.5\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">态 h_t</text><line x1=\"165.0\" y1=\"105.0\" x2=\"185.0\" y2=\"105.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds12-arr)\"/><line x1=\"330.0\" y1=\"105.0\" x2=\"350.0\" y2=\"105.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds12-arr)\"/><line x1=\"495.0\" y1=\"105.0\" x2=\"515.0\" y2=\"105.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds12-arr)\"/></svg>",
              "caption": "LSTM 记忆单元四大门控/状态环节（据 P44 整理）"
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "LSTM 仍然存在的三大 Pitfalls（局限，P44 原文）",
              "text": "① **数据的严格时序依赖性**：前后时序不衔接则很难去推理和理解；② **梯度问题未根除**：顺序计算超过一定长度或限度，还是会出现梯度消失的问题；③ **全局与局部信息利用不足**：难以有效利用全局和局部关键信息，引导网络自主分析。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、Transformer 与自注意力机制"
            },
            {
              "type": "p",
              "text": "**来源与核心优势（P45）**：Vaswani A, et al. (Google), *Attention is all you need*, **2017**。Transformer 通过**自注意力机制（Self-Attention）**在处理文本时提供了一种“**全局观**”——能够看到句子中**所有的词**并评估它们之间的关系，提升了模型对**长距离依赖和复杂语义**的理解能力。"
            },
            {
              "type": "table",
              "head": [
                "Transformer 结构模块（P45 标准架构图）",
                "左侧编码器 Encoder（堆叠 Nx 层）与右侧解码器 Decoder（堆叠 Nx 层）"
              ],
              "rows": [
                [
                  "输入与位置编码",
                  "输入端 **Inputs → Input Embedding + Positional Encoding**；输出端 **Outputs (shifted right) → Output Embedding + Positional Encoding**"
                ],
                [
                  "编码器核心层（Nx）",
                  "**Multi-Head Attention（多头注意力）→ Add & Norm → Feed Forward → Add & Norm**"
                ],
                [
                  "解码器核心层（Nx）",
                  "**Masked Multi-Head Attention（掩码多头注意力）→ Add & Norm → Multi-Head Attention（交叉注意力）→ Add & Norm → Feed Forward → Add & Norm**"
                ],
                [
                  "输出端",
                  "解码器顶部经 **Linear → Softmax → Output Probabilities（输出概率）**"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "Transformer 输入表示与并行训练三要点（P32 师备注原文提炼）",
              "text": "① 单词的输入表示 **x 由单词 Embedding 和位置 Embedding（Positional Encoding）相加得到**；② Transformer 与 RNN 不同，**可以比较好地并行训练**（RNN 受时序递推约束必须逐步计算）；③ Transformer **本身不能利用单词的顺序信息**，因此必须添加位置 Embedding，**否则 Transformer 就是一个词袋模型**。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、文本语义分析的完整工程流程（P46）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 212\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"212\" fill=\"#f8fafc\"/><defs><marker id=\"bds13-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">基于机器学习的文本语义分析训练与预测管线（据 P38、P46 整理）</text><rect x=\"20.0\" y=\"42.0\" width=\"311.0\" height=\"156.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"42.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"175.5\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">训练过程（Training）</text><text x=\"33.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 输入：带有标签的“打标的数据集”</text><text x=\"33.0\" y=\"116.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 文本数据预处理：分词 → 去停用词 → Word2Vec 词</text><text x=\"33.0\" y=\"133.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  向量</text><text x=\"33.0\" y=\"156.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 训练语义分类/分析模型：SVM / RandomForest / B</text><text x=\"33.0\" y=\"173.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  ayesian / LSTM / Transformer</text><rect x=\"349.0\" y=\"42.0\" width=\"311.0\" height=\"156.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><rect x=\"349.0\" y=\"42.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"504.5\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">预测过程（Inference）</text><text x=\"362.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 输入：待预测数据（未标注文本）</text><text x=\"362.0\" y=\"116.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 完全一致的预处理管线：分词 → 去停用词 → Word2</text><text x=\"362.0\" y=\"133.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  Vec 词向量</text><text x=\"362.0\" y=\"156.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 送入训练好的语义分析模型 → 输出“语义输出”（</text><text x=\"362.0\" y=\"173.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  如肺腺癌、cT2N2M1 期等结构化标签，P38）</text></svg>",
              "caption": "基于机器学习的文本语义分析训练与预测管线（据 P38、P46 整理）"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "普通 RNN 在处理长序列时难以捕捉长期依赖（课件戏称“RNN has dementia”），其主要原因是（　）。",
              "options": [
                "RNN 完全没有隐藏状态",
                "梯度消失或梯度爆炸导致远距离信息难以有效传递",
                "RNN 只能处理固定长度为 1 的输入",
                "RNN 使用了 Softmax 函数"
              ],
              "answer": 1,
              "explain": "P41 原文：RNN can’t well handle the long-term dependency and attribution, due to the gradient disappearance or explosion（梯度消失或爆炸）。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P41",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "LSTM 网络被提出（Hochreiter & Schmidhuber, 1997）的明确设计目标是（　）。",
              "options": [
                "增加网络参数量使计算变慢",
                "解决长期依赖性问题，让长时间记住信息成为其默认行为",
                "替代所有池化操作",
                "专门执行医学 ICD 编码查询"
              ],
              "answer": 1,
              "explain": "P42 原文：“LSTM was explicitly designed to address the issue of long-term dependencies. Remembering information for a long time is actually the default behavior of LSTM, rather than something it needs to learn with extra effort!”。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P42",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "LSTM 记忆单元结构中包含的门控/状态环节有（　）。",
              "options": [
                "遗忘门（Forget Gate）",
                "输入门（Input Gate）",
                "输出门（Output Gate）",
                "细胞状态更新（Updating the state of the memory cell）"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P44 四个标题依次为 Forget Gate、Input gate、Updating the state of the memory cell、Output gate。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P44",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据课件 P44“Pitfalls”，LSTM 依然存在的局限性包括（　）。",
              "options": [
                "数据严格的时序依赖性，前后时序不衔接则很难推理和理解",
                "顺序计算超过一定长度或限度，还是会出现梯度消失的问题",
                "难以有效利用全局和局部关键信息引导网络自主分析",
                "完全不能处理任何序列数据"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "D 显然错误（LSTM 正是序列模型），A、B、C 为 P44 列出的三条原文局限。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P44",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "关于 Transformer 的位置编码（Positional Encoding），下列说法正确的是（　）。",
              "options": [
                "Transformer 自身能自动感知单词先后顺序，位置编码可有可无",
                "输入表示 x 由单词 Embedding 与位置 Embedding 相加得到；不加位置编码 Transformer 就无法利用词序、近似词袋模型",
                "位置编码只用于输出 Softmax 层",
                "加入位置编码后 Transformer 只能串行逐词计算，无法并行训练"
              ],
              "answer": 1,
              "explain": "P32 师备注：输入 x = 单词 Embedding + 位置 Embedding；Transformer 可并行训练，但本身不能利用单词顺序信息，否则就是词袋模型。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P45",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "Transformer 相比 RNN 的一个重要优势是可以比较好地进行并行训练，并通过自注意力机制看到句子中所有的词、评估词间关系。",
              "answer": true,
              "explain": "P45 自注意力提供“全局观”评估所有词之间关系；P32 备注明确指出 Transformer 与 RNN 不同，可以比较好地并行训练。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P45",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "Transformer 架构经典论文为 Vaswani 等（Google）2017 年发表的《____》；LSTM 经典论文发表于____年。",
              "answerPoints": [
                "第 1 空：Attention is all you need",
                "第 2 空：1997"
              ],
              "explain": "分别见 P45 与 P42–P44 页脚文献信息（Neural Computation, 1997, 9(8)）。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P45",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "请按训练与预测两条线简述基于传统机器学习或深度学习模型的文本语义分析流程（P46）。",
              "answerPoints": [
                "共同预处理：文本数据经过分词、去停用词、Word2Vec 生成词向量",
                "训练过程：使用带标签（打标）的数据集，经预处理后训练 SVM/RandomForest/Bayesian/LSTM/Transformer 等语义分析模型",
                "预测过程：待预测数据经过相同预处理（分词、词向量、去停用词）后输入训练好的语义分析模型，得到语义输出"
              ],
              "explain": "依据 P46 流程图整理，注意训练与预测两条管线的预处理步骤一致。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P46",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "预训练大模型、自然语言生成与医学典型应用（CDSS、ChatCAD+）",
          "summary": "BERT 通过掩码语言模型和下一句预测双向理解上下文，GPT/ChatGPT 通过自回归预训练从左到右生成文本；NLP 在医学上主要用于 CDSS 辅助诊疗，并经 ChatCAD+ 把影像 CAD 输出转为文本接入大模型实现多模态交互。",
          "tags": [
            "BERT",
            "GPT",
            "ChatGPT",
            "自回归",
            "掩码语言模型",
            "CDSS",
            "ChatCAD+",
            "多模态大模型"
          ],
          "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P49–P61、P63–P66",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-5-自然语言处理-轨道4.pptx》，课件标题标识「第五章」（标题页见 P2，题名《自然语言处理》），主讲教师：刘天帅；对应课程教学课次第 5 次「自然语言处理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P49–P61。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-5-自然语言处理-轨道4.pptx。本知识点正文严格依据该课堂课件整理。 NLU/NLG、大语言模型与典型医学应用部分；P62 为课次安排表（已作为全课程课次依据引用），P63–P66 为前一章 ResNet 大作业讲解与提交要求附页。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、BERT 与 GPT 预训练范式的对比（P50–P51）"
            },
            {
              "type": "table",
              "head": [
                "对比维度",
                "预训练语言模型 **BERT**（P50）",
                "**GPT** 系列（P51）"
              ],
              "rows": [
                [
                  "核心预训练机制",
                  "通过**两个主要预训练任务**学习词汇表示和上下文信息",
                  "通过**自回归语言模型预训练**学习生成连贯文本的能力"
                ],
                [
                  "具体任务/方式",
                  "① **掩码语言模型（MLM）**：预测被掩盖词语，使模型能够**双向观察上下文信息**，更好捕捉单词之间的关系；② **下一句预测（NSP）**：判断两个句子是否是连续的文本序列，理解句子之间的语义关系",
                  "**单向预训练，从左到右生成文本**，只能依赖已生成的上文逐步生成下一个词语，以此生成连贯文本"
                ],
                [
                  "结构特征（P50–P51 对比图）",
                  "每层 Trm（Transformer 模块）双向连接上下文（图中箭头左右双向贯通）",
                  "OpenAI GPT 每层 Trm 只接收来自左侧（上文）的信息流（单向遮罩）"
                ],
                [
                  "优势与不足",
                  "**同时考虑前后文信息，在理解整个句子或段落时表现出色**（适合 NLU 理解任务）",
                  "**单向模型**：处理需要理解整个文本的任务时可能表现不足；但**生成文本的效率高**"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、ChatGPT 的本质：大参数概率生成模型"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "ChatGPT 核心原理（P52 原文提炼）",
              "text": "① **工作方式**：以任何输入文本为基础，不断地生成其后续合理的文本。② **本质**：通过学习和预训练生成语言文字的**大参数概率模型**；核心是一个包含**数百亿参数**量级的大语言模型，经过大量语料（课件原文强调大量英文语料）训练，学会了推断**语义上相关的词汇及词组的概率分布**，训练过程中能够吸收**深层次的语义规律**。③ **逐词生成过程**：在产生每一个单词时，都是**基于之前已有内容计算出各个单词出现的概率**，从中选择一个来扩充文本（如示例 learn → predict / make / understand / do 的概率候选）。"
            },
            {
              "type": "p",
              "text": "补充多模态背景：P4 与 P55 配图引用 GPT-4 发布说明——GPT-4 是 **a large multimodal model (image & text in, text out)**（多模态输入：图像与文本；文本输出），在能力与对齐方面有显著进展，但仍有许多局限。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、自然语言生成（NLG）与 NLU 的协同"
            },
            {
              "type": "p",
              "text": "NLG 属于 **AIGC** 研究领域，目标是把**非语言格式的数据**（如结构化检验指标、CAD 算法输出、表格参数）**转化成人类语言格式**（P55）。NLP 在医学中的价值正来自 **NLU（读懂病历/影像报告）＋ NLG（生成诊断描述、报告与建议）** 的结合（P49、P61 本章总结框架）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、医学典型应用之一：嵌入 HIS 的 CDSS（P57–P59）"
            },
            {
              "type": "list",
              "items": [
                "**主战场**：课件指出自然语言处理目前主要应用于 **CDSS（Clinical Decision Support System，临床决策支持系统）** 领域（P57）。",
                "**系统集成方式（P58）**：基于 NLP 的 CDSS 辅助诊疗系统可**嵌入医院的 HIS 系统**（结合空军大数据中心案例），在医生输入对应病历信息时，系统即可通过算法进行辅助诊疗。课件展示的“基层 CDSS 辅助诊疗”界面包含：患者基本信息与门诊病历录入（示例主诉“咳嗽20余天，乏力3天”）、提交/分析、质控管理、入院记录、医嘱信息，以及自动生成的**疾病症状**提示、**推荐检查（胸部 CT）**、血常规、血培养详情与**查看知识库**等功能。",
                "**临床评测实践（P59）**：中国医师协会举办“**医学AI助我行——肺结节CT读片百人大赛**”，体现 AI 读片与辅助诊断能力的临床检验与推广。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "五、从大语言模型到多模态大模型：ChatCAD+（P60–P61）"
            },
            {
              "type": "p",
              "text": "**研究背景**：主要研究领域之一是“**从大语言模型到多模态大模型**”。代表工作 **ChatCAD+：Toward a Universal and Reliable Interactive CAD Using LLMs**（IEEE Trans Med Imaging. 2024 Nov;43(11):3755-3766. doi:10.1109/TMI.2024.3398350）。由于纯文本 LLM 不能直接“看”影像像素，ChatCAD+ 采用“**影像 → CAD 专用模型 → 文本 → LLM**”的桥接策略："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 212\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"212\" fill=\"#f8fafc\"/><defs><marker id=\"bds14-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">ChatCAD+ 将医学影像接入 LLM 的四步策略（P60 原文整理）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"150.0\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 影像输入专科 CA</text><text x=\"92.5\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">D 模型</text><text x=\"92.5\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">将影像输入到训练好的 </text><text x=\"92.5\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">CAD 模型中产生输出（</text><text x=\"92.5\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">按胸片/牙片/膝关节 M</text><text x=\"92.5\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">R 等领域识别调用 Mode</text><text x=\"92.5\" y=\"176.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">l-1…Model-N）</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"150.0\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"91.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 输出转自然语言</text><text x=\"257.5\" y=\"111.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">将 CAD 输出转为自然语</text><text x=\"257.5\" y=\"127.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">言文本（Prob2text / </text><text x=\"257.5\" y=\"143.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">领域视觉描述，如气腔</text><text x=\"257.5\" y=\"159.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">实变、肺炎概率描述）</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"150.0\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"90.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ LLM 总结并作诊</text><text x=\"422.5\" y=\"108.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">断</text><text x=\"422.5\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">使用语言模型汇总各 CA</text><text x=\"422.5\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">D 输出文本结果并作出</text><text x=\"422.5\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">综合诊断</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"150.0\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">④ 医学知识 LLM 生</text><text x=\"587.5\" y=\"100.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">成建议</text><text x=\"587.5\" y=\"120.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">基于以上结果与经医学</text><text x=\"587.5\" y=\"136.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">知识预训练的语言模型</text><text x=\"587.5\" y=\"152.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">，形成关于症状、诊断</text><text x=\"587.5\" y=\"168.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">和治疗的反馈建议</text><line x1=\"165.0\" y1=\"121.0\" x2=\"185.0\" y2=\"121.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds14-arr)\"/><line x1=\"330.0\" y1=\"121.0\" x2=\"350.0\" y2=\"121.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds14-arr)\"/><line x1=\"495.0\" y1=\"121.0\" x2=\"515.0\" y2=\"121.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds14-arr)\"/></svg>",
              "caption": "ChatCAD+ 将医学影像接入 LLM 的四步策略（P60 原文整理）"
            },
            {
              "type": "p",
              "text": "**本章知识框架总复习（P61）**：自然语言处理 + 医学 → 典型医学应用（**CDSS、ChatCAD/ChatCAD+**）＝ 文本数据 ＋ AI 分析及技术（基本内涵 NLU/NLG、分词→词性标注→实体识别→实体标准化→实体关系抽取→语义分析、LSTM/Transformer 核心算法、大语言模型与医疗大模型）。"
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "附：课件随附大作业提交要求（P63–P66，属第 4 章 ResNet 作业讲解）",
              "text": "本课件末尾附上 CNN 大作业（以 ResNet 构建自然图像分类模型）讲解页：要求**单独完成、独立提交**；提交物为**可运行代码＋数据＋文档说明（内含运行结果截图）**；压缩包以“**专业＋学号＋姓名**”命名；存百度网盘以**共享链接**提交且有效期设为“**永久**”；链接发至老师邮箱，**邮件主题同样以“专业＋学号＋姓名”命名**。该要求供完成实践作业时对照。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "关于 BERT 与 GPT 预训练方式的区别，下列说法正确的是（　）。",
              "options": [
                "BERT 采用单向从左到右预训练，GPT 采用双向掩码预测",
                "BERT 通过掩码语言模型与下一句预测学习双向上下文表示，GPT 通过自回归预训练从左到右生成文本",
                "BERT 只能生成文本不擅长理解句子，GPT 只能理解不能生成",
                "两者都完全不基于 Transformer 架构"
              ],
              "answer": 1,
              "explain": "P50–P51 与 P37：二者均基于多层 Transformer；BERT 双向理解上下文（MLM+NSP），GPT 单向自回归生成。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P50",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "BERT 的两个主要预训练任务包括（　）。",
              "options": [
                "掩码语言模型（预测被掩盖词语）",
                "下一句预测（判断两句子是否连续文本序列）",
                "图像对比学习（CLIP）",
                "强化学习 Q-learning"
              ],
              "answer": [
                0,
                1
              ],
              "explain": "P50 原文两个主要预训练任务：掩码语言模型（双向观察上下文）和下一句预测（理解句子间语义关系）。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P50",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "GPT 作为单向自回归模型，在处理需要理解整个文本的任务时可能表现不足，但其文本生成的效率较高。",
              "answer": true,
              "explain": "P51 原文：“单向模型，在处理需要理解整个文本的任务时可能表现不足，但生成文本的效率高。”",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P51",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "根据课件 P52，ChatGPT 逐词生成后续文本的本质机制是（　）。",
              "options": [
                "从固定模板库随机抽取完整句子拼接",
                "基于之前已有内容计算各个候选单词出现的概率，从中选择一个来扩充文本",
                "逐字查询 ICD 编码表输出编码",
                "不进行预训练，完全依赖人工在线输入答案"
              ],
              "answer": 1,
              "explain": "P52：本质是通过学习和预训练生成语言文字的大参数概率模型，每次基于之前已有内容计算各单词出现概率并选择一个扩充文本。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P52",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "医学自然语言处理目前最主要的应用系统类型是（　），且可嵌入医院 HIS 系统在医生录入病历时实时辅助。",
              "options": [
                "CDSS（临床决策支持系统）",
                "PACS（影像归档与通信系统）",
                "LIS（检验信息系统）硬件交换机",
                "OA（办公自动化系统）"
              ],
              "answer": 0,
              "explain": "P57 明确“自然语言处理目前主要应用于 CDSS 领域”；P58 说明嵌入 HIS 系统辅助诊疗。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P57",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在 ChatCAD+ 中，为了将医学影像内容输入大语言模型（LLM），所采用的第一步是（　）。",
              "options": [
                "直接把 DICOM 原始像素字节逐个转为汉字输入 LLM",
                "将影像输入到训练好的专科 CAD 模型中产生输出",
                "先用人工把每幅图像写成 1000 字散文",
                "只输入患者姓名和年龄，不处理影像"
              ],
              "answer": 1,
              "explain": "P60 四步策略第 1 步：将影像输入训练好的 CAD 模型产生输出；第 2 步才将输出转为自然语言；第 3 步 LLM 总结并诊断；第 4 步生成症状、诊断和治疗反馈建议。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P60",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "ChatCAD+ 利用基于医学知识预训练的语言模型，最终可围绕哪些方面形成反馈建议（　）。",
              "options": [
                "症状",
                "诊断",
                "治疗",
                "与医学无关的股票投资"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P60 第 4 步原文：“形成关于症状、诊断和治疗的反馈建议”。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P60",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "NLG（自然语言生成）属于____研究领域，是指将____格式的数据转化成人类语言格式，在人类语言层面实现人机交流。",
              "answerPoints": [
                "第 1 空：AIGC",
                "第 2 空：非语言"
              ],
              "explain": "P55 NLG 定义原文。",
              "source": "《大数据-5-自然语言处理-轨道4.pptx》（第五章）P55",
              "freq": "中频"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c6",
      "title": "第6章 计算机视觉",
      "desc": "依据刘天帅《计算机视觉》（第六章，课次第 6 次）课堂课件整理：数字图像表征与分类/检测/分割三大任务、传统预处理与 K-Means 分割、U-Net 与反卷积/反池化计算、ImageNet 与 AlexNet/ResNet/ViT、肺结节筛查与手术导航。",
      "knowledge": [
        {
          "title": "计算机视觉内涵、数字图像表征与三大核心任务",
          "summary": "计算机视觉旨在让机器模拟人类视觉看懂物体、场景与动作；数字图像以像素为基本元素，需区分图像分辨率（像素规模）与空间分辨率（细节分辨能力），核心任务包括图像分类、目标检测与图像分割。",
          "tags": [
            "计算机视觉",
            "数字图像",
            "图像分辨率",
            "空间分辨率",
            "二值图像",
            "RGB",
            "图像分类",
            "目标检测",
            "图像分割"
          ],
          "source": "《大数据-6-计算机视觉.pptx》（第六章）P2、P5–P17、P79",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-6-计算机视觉.pptx》，课件标题标识「第六章」（标题页见 P3，题名《计算机视觉》），主讲教师：刘天帅；对应课程教学课次第 6 次「计算机视觉」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P5–P17。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-6-计算机视觉.pptx。本知识点正文严格依据该课堂课件整理。 计算机视觉理论（内涵、图像表征、三大任务）部分；视觉进化背景见 P2，本章总结见 P79。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、为什么视觉是智能的起点（P2）"
            },
            {
              "type": "p",
              "text": "李飞飞（Fei-Fei Li，斯坦福大学教授）在《**The Worlds I See**》中阐述：人类语言进化仅约 **50 万年**，而视觉能力（理解 3D 世界、导航、交互）的进化耗时约 **5.4 亿年**（从三叶虫的原始视觉到人类的复杂视觉系统）。**视觉是“智能的起点”**——自然界的“视觉军备竞赛”推动了大脑进化，机器智能的发展也应遵循这一规律：若无法让机器“看懂世界”，就难以实现真正的通用智能（备注指出李飞飞的研究推动计算机视觉解决“数据瓶颈”，从“物体识别”迈向“场景理解”）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、计算机视觉的定义与数字图像表征"
            },
            {
              "type": "p",
              "text": "**计算机视觉（Computer Vision, CV）定义（P5）**：让计算机通过**摄像头和算法**模拟人类视觉能力的科学——通俗说就是**给机器装上“眼睛”和“大脑”**，使其能看懂图片中的**物体、场景、动作**等信息。"
            },
            {
              "type": "p",
              "text": "**数字图像定义（P6）**：由**模拟图像数字化**得到、以**像素（Pixel）**为基本元素、可用计算机存储和处理的图像。在数学上表示为离散函数 <code>f(x, y)</code>，x 与 y 取离散坐标（如 0, 1, …, N−1 与 0, 1, …, M−1），每个像素位置存放量化后的强度值。"
            },
            {
              "type": "table",
              "head": [
                "图像概念",
                "类型与定义（课件 P7–P11 及师备注）",
                "图示对比与要点"
              ],
              "rows": [
                [
                  "**图像分辨率**\n（P7）",
                  "数字图像的“**像素构成规模**”（数量/密度），是“**数字载体参数**”，描述“图像有多少像素”，决定数字图像的**存储大小、显示尺寸**",
                  "FIGURE 2.19：同一幅 8-bit 图像在保持 256 个允许灰度级不变的前提下，从 1024×1024 依次亚采样到 512、256、128、64、32×32，像素规模递减、马赛克感增强"
                ],
                [
                  "**空间分辨率**\n（P8）",
                  "图像/系统的“**细节分辨能力**”，是“**性能指标**”，描述“**能看清多小的细节**”，决定图像的**实用价值**（如医学诊断、工业检测）",
                  "FIGURE 2.20：把 256×256、128×128、64×64、32×32 图像经**行列复制重采样**放大回 1024×1024，虽然图像分辨率（像素矩阵尺寸）又变回 1024×1024，但丢失的空间细节找不回来，画面依然比原生高空间分辨率图像模糊"
                ],
                [
                  "**黑白图像**（Binary image，二值图像，P9）",
                  "每个像素只能是**黑或者白**，没有中间过渡，像素值为 **0 和 1**",
                  "P9 图也展示了 16、8、4、2 个灰度级过渡时图像层次逐渐简化的过程"
                ],
                [
                  "**灰度图像**（Gray level image，P10）",
                  "每个像素的信息由一个**量化的灰度级**来描述，**没有彩色信息**",
                  "如 8-bit 灰度图有 256 个灰度级（128、64、32 灰度级依次减少灰度层次，而空间分辨率保持不变）"
                ],
                [
                  "**彩色图像**（color image，P11）",
                  "表达取决于**彩色模型**；以 **RGB 模型**为例，每个像素由 **RGB 三原色**的不同灰度级叠加描述",
                  "RGB = 红（Red）、绿（Green）、蓝（Blue）三种基本色，通过不同程度叠加产生丰富颜色；是生活中最常用的颜色模型，广泛用于电视机、电脑显示器等（师备注）"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "高频辨析：图像分辨率 ≠ 空间分辨率",
              "text": "图像分辨率回答“这张图的像素矩阵有多大”（载体参数），空间分辨率回答“能分辨多小的真实细节”（性能指标）。低分辨率图插值放大到 1024×1024 只提高了前者，**并没有恢复真正的细节分辨能力（后者）**。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、计算机视觉三大核心任务：“看懂”图像"
            },
            {
              "type": "table",
              "head": [
                "核心任务",
                "定义（课件原文 P12–P14）",
                "输出形式",
                "课件医学互动示例"
              ],
              "rows": [
                [
                  "**图像分类**\nImage Classification",
                  "核心是从给定的分类集合中给图像**分配一个标签**的任务；给定一张输入图像，判断该图像中物体所属类别（如有无猫、有无狗）",
                  "整图类别标签（如 DOG、CAT）",
                  "**P15**：给出“正常 / 糖尿病视网膜病变”（图中标注 Soft exudate 软渗出、Hard exudate 硬渗出、Microaneurysm 微动脉瘤、Hemorrhage 出血）眼底图像判断类别 → **分类任务**"
                ],
                [
                  "**目标检测**\nObject Detection",
                  "给定一张图像或视频帧，让计算机找出其中**所有目标的位置**，并给出**每个目标的具体类别**（定位＋分类）",
                  "多个边界框（Bounding box）＋各自类别",
                  "**P16**：**血管旁结节检出**、**恶性磨玻璃结节**（在肺 CT 上定位并框出结节）→ **检测任务**"
                ],
                [
                  "**图像分割**\nImage Segmentation",
                  "基于图像检测，需要检测到目标物体，然后**把物体分割出来**（像素级区域划分）",
                  "逐像素的类别/掩膜区域（Mask）",
                  "**P17**：将眼底视网膜照片分割提取出**视网膜血管树**精细掩膜（已核对原图）→ **分割任务**"
                ]
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "把一张原本 32×32 像素的模糊图像通过像素复制放大到 1024×1024 像素后，下列说法正确的是（　）。",
              "options": [
                "图像分辨率（像素规模）变为 1024×1024，但空间分辨率（真实细节分辨能力）并未恢复",
                "空间分辨率大幅提高到原生 1024×1024 水平",
                "像素数量没有变化",
                "图像自动从灰度图变成了彩色图"
              ],
              "answer": 0,
              "explain": "对应 P7–P8 图像分辨率与空间分辨率辨析：行列复制重采样只增加像素矩阵规模（数字载体参数），不能恢复已经丢失的细节（性能指标）。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P7",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "某医学掩膜图像中每个像素只取 0 或 1（黑或白），没有中间过渡，该图像属于（　）。",
              "options": [
                "彩色图像",
                "二值图像（黑白图像）",
                "RGB 图像",
                "高光谱图像"
              ],
              "answer": 1,
              "explain": "P9：黑白图像（Binary image）又称二值图像，像素只能是黑或白，像素值为 0 和 1。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P9",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "关于灰度图像与 RGB 彩色图像，下列说法正确的是（　）。",
              "options": [
                "灰度图像每个像素由一个量化的灰度级描述、无彩色信息；RGB 图像由红、绿、蓝三原色不同灰度级叠加描述",
                "灰度图像像素只能取 0 和 1，RGB 只能取 0 和 1",
                "RGB 三个字母代表红、黄、蓝",
                "灰度图像就是二值图像，二者完全等同"
              ],
              "answer": 0,
              "explain": "P10–P11 及备注：灰度图有中间灰度过渡（如 8-bit 256 级），二值图只有 0/1；RGB = 红(Red)、绿(Green)、蓝(Blue)。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P10",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在肺 CT 图像中既要找出每一个肺结节的所在位置，又要判断它是血管旁结节还是恶性磨玻璃结节，这属于计算机视觉的（　）。",
              "options": [
                "图像分类任务",
                "目标检测任务",
                "图像分割任务",
                "自然语言生成任务"
              ],
              "answer": 1,
              "explain": "P13 目标检测定义：找出图像中所有目标的位置并给出每个目标的具体类别；对应 P16“血管旁结节检出”互动示例。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P13",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "将眼底视网膜图像中的整条血管网络逐像素勾勒出来（如课件 P17 左图原图到右图血管树的转化），主要属于（　）。",
              "options": [
                "图像分类",
                "目标检测",
                "图像分割",
                "语音识别"
              ],
              "answer": 2,
              "explain": "P14、P17：图像分割把目标物体按像素区域分割出来，形成精细掩膜（而非一个框或一个标签）。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P14",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "按课件 P12–P14 对三大 CV 核心任务的界定，下列对应正确的有（　）。",
              "options": [
                "图像分类：从给定分类集合中为整幅图像分配一个标签",
                "目标检测：找出所有目标的位置并给出每个目标的类别",
                "图像分割：把目标物体按区域/像素分割出来",
                "图像分类要求为图中每个物体输出精确到轮廓的掩膜"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "D 混淆了图像分类（整图标签）与图像分割（像素级轮廓区域）的输出粒度。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P12",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "计算机视觉（Computer Vision）是让计算机通过____和算法模拟人类视觉能力的科学，通俗说是给机器装上“眼睛”和“____”。",
              "answerPoints": [
                "第 1 空：摄像头",
                "第 2 空：大脑"
              ],
              "explain": "P5 课件原文定义。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P5",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述数字图像中“图像分辨率”与“空间分辨率”的区别及各自决定的因素。",
              "answerPoints": [
                "图像分辨率是数字图像的像素构成规模（数量/密度），属于数字载体参数，描述图像有多少像素",
                "图像分辨率决定数字图像的存储大小、显示尺寸",
                "空间分辨率是图像/系统的细节分辨能力，属于性能指标，描述能看清多小的细节",
                "空间分辨率决定图像的实用价值（如医学诊断、工业检测）；插值放大像素数不等于提升空间分辨率"
              ],
              "explain": "依据 P7–P8 师备注原文整理。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P7",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "CV 发展三阶段、传统图像预处理与基于聚类的图像分割",
          "summary": "CV 经历传统手工特征、深度学习端到端到融合演进三阶段；传统预处理包括去噪（均值滤波平滑高斯噪声、中值滤波去椒盐噪声）与图像增强；K-Means 聚类分割简单高效但需预设 K 值且对初值敏感。",
          "tags": [
            "传统CV",
            "图像去噪",
            "均值滤波",
            "中值滤波",
            "图像增强",
            "模式识别",
            "K-Means",
            "FCM"
          ],
          "source": "《大数据-6-计算机视觉.pptx》（第六章）P19–P33、P75",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-6-计算机视觉.pptx》，课件标题标识「第六章」（标题页见 P3，题名《计算机视觉》），主讲教师：刘天帅；对应课程教学课次第 6 次「计算机视觉」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P19–P33。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-6-计算机视觉.pptx。本知识点正文严格依据该课堂课件整理。 传统 CV 核心技术与 K-Means 图像分割部分；传统 CV 与深度学习 CV 对比表见 P75。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、CV 技术发展三阶段（P19）与两大路线对比（P75）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 146\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"146\" fill=\"#f8fafc\"/><defs><marker id=\"bds15-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">计算机视觉技术发展三阶段（P19）</text><rect x=\"22.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">1960s：传统 CV</text><text x=\"120.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">手工设计特征＋规则化分类，依赖</text><text x=\"120.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">专家经验</text><rect x=\"242.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2012 起：深度学习 CV</text><text x=\"340.0\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">数据驱动学习特征，端到端建模</text><rect x=\"462.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2018 起：融合演进</text><text x=\"560.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">传统方法补全深度学习短板（如解</text><text x=\"560.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">释性、小样本）</text><line x1=\"220.0\" y1=\"88.0\" x2=\"240.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds15-arr)\"/><line x1=\"440.0\" y1=\"88.0\" x2=\"460.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds15-arr)\"/></svg>",
              "caption": "计算机视觉技术发展三阶段（P19）"
            },
            {
              "type": "table",
              "head": [
                "对比维度（P75 原表）",
                "传统 CV",
                "深度学习 CV"
              ],
              "rows": [
                [
                  "**特征来源**",
                  "手工设计（专家经验）",
                  "数据驱动学习（自动提取）"
                ],
                [
                  "**数据需求**",
                  "小样本（千级）",
                  "大样本（百万级）"
                ],
                [
                  "**泛化能力**",
                  "弱（场景固定）",
                  "强（跨场景适配）"
                ],
                [
                  "**解释性**",
                  "强（规则可追溯）",
                  "弱（黑箱）"
                ],
                [
                  "**计算成本**",
                  "低（CPU 可运行）",
                  "高（需 GPU/TPU）"
                ],
                [
                  "**适用场景**",
                  "简单场景",
                  "复杂场景（如自动驾驶、医学影像）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、传统 CV 图像预处理：去噪与图像增强（P20–P22）"
            },
            {
              "type": "list",
              "items": [
                "**图像去噪定义（P20）**：根据噪声类型，建立用于减少数字图像中噪声的过程。常用方法（P21）：**均值滤波——平滑高斯噪声**（原理：邻域像素**加权平均**）；**中值滤波——去除椒盐噪声**（原理：邻域像素**取中值**）。",
                "**图像退化与恢复模型（P21 框图）**：原始理想图像 <code>f(x, y)</code> 经过**退化函数 H**（常伴随外加**噪声 n(x, y)**）形成观察到的退化图像 <code>g(x, y)</code>；再经**恢复滤波器**处理，得到 **<code>f(x, y)</code> 的最优估计**。",
                "**图像增强（P22）**：通过对图像的处理，**增强图像中的有用信息，突出显示效果**，使图像有利于后续分析（**分割、特征提取、识别**等）。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、基于模式识别的图像分割（P23–P26）"
            },
            {
              "type": "p",
              "text": "**医学图像分割（P23）**：将医学图像（**CT、MRI、超声**等）分成特定区域或结构的技术，在图像中把**感兴趣区域（如肿瘤、特定器官等）**和其他部分清晰地分开。课件图示包含腹部 CT 多器官标注（肝 Liver、脾 Spleen、左右肾 Kidney、胃、胆囊、胰腺、十二指肠、结肠、肾上腺、膀胱、股骨头等）以及脑胶质瘤 FLAIR 影像多视图融合（Axial 轴位、Sagittal 矢状位、Coronal 冠状位，比较 without multi-view 与 with multi-view 分割效果）。"
            },
            {
              "type": "p",
              "text": "**模式识别与模式识别分割定义（P25）**："
            },
            {
              "type": "list",
              "items": [
                "**模式识别**：通过计算机模仿人脑对现实世界各种事物进行**描述、分类、判断和识别**的过程。",
                "**基于模式识别的图像分割**：通过识别图像中的模式（如**边缘、纹理、颜色分布**等），将图像划分为具有语义意义的区域——本质是把图像分割视为**分类问题**，根据像素或区域的特征将其分配到不同类别（目标、背景、不同物体等）。"
              ]
            },
            {
              "type": "p",
              "text": "**算法分类框架（P24、P34）**：基于模式识别的分割算法分为两大支——① **传统模式识别方法**：包含**分类器（像素分类）**与**聚类算法（K-Means、FCM、谱聚类）**；② **基于深度学习方法**：面向像素分类与语义分割的代表模型有 **U-Net、SegNet、SENet、DeepLab**（P24、P34）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、K-Means 图像分割：原理、流程、案例与缺陷"
            },
            {
              "type": "p",
              "text": "**聚类分割核心思想（P26）**：将图像像素点根据其**特征向量**聚集成不同的簇，**每个簇代表一个分割区域**。K-Means、**Fuzzy C-Means（FCM，模糊 C 均值）**是目前使用便捷、应用场景较广的方法。"
            },
            {
              "type": "table",
              "head": [
                "K-Means 要点",
                "课件内容（P27–P29）"
              ],
              "rows": [
                [
                  "提出者与起源",
                  "**1967 年由 MacQueen 提出**（J. MacQueen, *Some methods for classification and analysis of multivariate observations*, 1967），最初起源于**信号处理**，是最常用的聚类算法"
                ],
                [
                  "基本思想与目标",
                  "以空间中 **K 个点为中心**进行聚类，对**最靠近它们的对象归类**；目标是将数据点划分为 K 个类簇，**找到每个簇的中心并使其度量最小化**"
                ],
                [
                  "优势（P28 原文）",
                  "① **算法简单高效**；② **可解释性强**；③ **适用于大规模数据**；④ 当簇**近似高斯分布**的时候，效果非常不错"
                ],
                [
                  "实现流程（P29）",
                  "① **随机选择初始点**（初始聚类中心，图示 K=2）→ ② 按距离就近分配样本得到本次划分 → ③ 重新计算各簇**聚类中心** → ④ 判断是否**迭代收敛或达到迭代次数**：未满足则回到重新分配继续迭代，满足则输出最终分簇（课件以第 1、2、3、4 次划分图示迭代移动边界）"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "医学案例与代码：人脑磁共振 MRI 组织分割（P30–P31）",
              "text": "人脑主要由**灰质、白质及脑脊液**等组成，对于人脑 MRI 图像，可利用 K-Means 聚类算法将这三类组织进行分割（对应 **K=3**）。课件给出的 OpenCV Python 调用代码：<code>compactness, labels, centers = cv2.kmeans(data, 3, None, criteria, 10, flags)</code>，其中返回值分别为紧密度/失真度量、每个样本的簇标签 labels 和各簇中心 centers。"
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "K-Means 两大缺陷（P32–P33 简答/判断高频考点）",
              "text": "① **K 值需提前确定，不能完全数据驱动**：K 选 4 还是选 3 会人为改变分簇结果（P32 对比图），若事先不知道组织类别数就不知该设几类；② **对初始的簇中心敏感，容易陷入局部最优解**：随机初始中心不同可能收敛到不同的局部解（P33）。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "针对图像中常见的椒盐噪声（黑白随机点状噪声），课件推荐优先采用的去噪方法是（　）。",
              "options": [
                "均值滤波，利用邻域加权平均",
                "中值滤波，取邻域像素中值",
                "拉普拉斯锐化增强边缘",
                "直接增大 RGB 饱和度"
              ],
              "answer": 1,
              "explain": "P21：均值滤波平滑高斯噪声（邻域加权平均）；中值滤波去除椒盐噪声（邻域取中值），对离散的极值点噪声更有效。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P21",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在图像退化与恢复模型（P21）中，退化图像 g(x, y) 的数学关系描述正确的是（　）。",
              "options": [
                "g(x, y) 由原始图像 f(x, y) 经退化函数 H 并叠加噪声 n(x, y) 形成，恢复滤波器输出 f(x, y) 的最优估计",
                "g(x, y) 就是恢复滤波器的输出最优估计",
                "退化过程不需要考虑噪声项",
                "恢复滤波器的作用是让图像噪声最大化"
              ],
              "answer": 0,
              "explain": "P21 框图：f(x,y) 经“退化过程（退化函数 H + n(x,y)）”得到 g(x,y)，g(x,y) 经恢复滤波器得到 f(x,y) 的最优估计。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P21",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "图像增强的目的是增强图像中的有用信息、突出显示效果，使其有利于后续分割、特征提取与识别。",
              "answer": true,
              "explain": "P22 图像增强定义原文。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P22",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "K-Means 聚类算法最早提出者及提出年份是（　）。",
              "options": [
                "Arthur Samuel，1959 年",
                "MacQueen，1967 年",
                "Geoffrey Hinton，2006 年",
                "何恺明，2015 年"
              ],
              "answer": 1,
              "explain": "P27：K-Means 聚类算法最早于 1967 年由 MacQueen 提出。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P27",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据课件 P28，K-Means 算法的优势包括（　）。",
              "options": [
                "算法简单高效",
                "可解释性强、适用于大规模数据",
                "当簇近似高斯分布时效果非常不错",
                "K 值完全由算法自动确定、无需预设"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "D 属于 K-Means 的缺陷（P32：K 值需提前确定，不能完全数据驱动）。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P28",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "关于 K-Means 图像分割的缺陷，下列说法正确的有（　）。",
              "options": [
                "K 值需提前确定，不能完全数据驱动",
                "对初始的簇中心敏感，容易陷入局部最优解",
                "不能用于人脑 MRI 灰质、白质、脑脊液分割",
                "当数据簇近似高斯分布时完全失效"
              ],
              "answer": [
                0,
                1
              ],
              "explain": "C、D 错误：K-Means 可分割脑 MRI 三类组织（P30），且当簇近似高斯分布时效果很好（P28）。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P32",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "传统模式识别图像分割中的聚类算法代表包括 K-Means、____（模糊 C 均值）和谱聚类；其中聚类分割是把具有相近____向量的像素聚集到同一簇作为分割区域。",
              "answerPoints": [
                "第 1 空：FCM（Fuzzy C-Means）",
                "第 2 空：特征"
              ],
              "explain": "P24 与 P26 原文：K-Means、Fuzzy-C-Means、谱聚类；按特征向量聚成不同簇。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P24",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "以人脑 MRI 为例，说明用 K-Means 做组织分割的基本思路、OpenCV 调用参数含义及主要局限。",
              "answerPoints": [
                "基本思路：人脑 MRI 主要包含灰质、白质、脑脊液三类组织，将其像素特征（如灰度强度）聚为 K=3 个簇，每个簇对应一类组织分割区域",
                "OpenCV 调用：cv2.kmeans(data, 3, None, criteria, 10, flags)，指定聚类数 K=3、迭代终止条件 criteria、尝试次数等，返回 compactness、labels（像素所属簇标签）、centers（簇中心）",
                "主要局限：K 值（这里是 3）需提前人为确定；对随机初始簇中心敏感，易陷入局部最优解"
              ],
              "explain": "综合 P29–P33 案例与缺陷。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P30",
              "freq": "中频",
              "level": "重点"
            },
            {
              "type": "single",
              "stem": "关于传统 CV 与深度学习 CV 的差异（P75），下列说法正确的是（　）。",
              "options": [
                "传统 CV 依赖数据驱动自动学习特征，解释性弱",
                "深度学习 CV 通常需要百万级大样本训练，解释性偏弱（黑箱），计算成本高需 GPU/TPU",
                "传统 CV 必须依赖 GPU 才能运行，泛化能力强",
                "深度学习 CV 只能处理千级小样本"
              ],
              "answer": 1,
              "explain": "P75 原表：传统 CV 手工设计特征、千级小样本、CPU 可运行、解释性强；深度学习 CV 数据驱动、百万级样本、黑箱、需 GPU/TPU。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P75",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "基于深度学习的图像分割：U-Net、反卷积/反池化计算与注意力改进",
          "summary": "U-Net 由编码器提取特征、解码器重建带标签图像并经跳跃连接融合细节；反卷积通过学习核合成像素、反最大/反平均池化按不同规则回填；膨胀卷积与形状/内容注意力网络进一步提升膀胱癌 MRI 分割精度。",
          "tags": [
            "U-Net",
            "编码器",
            "解码器",
            "反卷积",
            "反池化",
            "跳跃连接",
            "膨胀卷积",
            "注意力机制"
          ],
          "source": "《大数据-6-计算机视觉.pptx》（第六章）P34–P45",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-6-计算机视觉.pptx》，课件标题标识「第六章」（标题页见 P3，题名《计算机视觉》），主讲教师：刘天帅；对应课程教学课次第 6 次「计算机视觉」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P34–P45。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-6-计算机视觉.pptx。本知识点正文严格依据该课堂课件整理。 基于深度学习的图像分割部分；深度分割模型清单亦见 P24，反池化数值图已核对原图（P41）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、U-Net 的提出与总体思想"
            },
            {
              "type": "p",
              "text": "**提出者与时间（P35）**：U-Net 是一种用于**生物医学图像分割**的卷积网络架构，**2015 年**由 **Olaf Ronneberger、Philipp Fischer 和 Thomas Brox** 提出。"
            },
            {
              "type": "p",
              "text": "**基本思想（P36）**：U-Net 基于卷积神经网络，由一个**编码器（Encoder）**和一个**解码器（Decoder）**组成——**编码器负责提取特征，解码器负责重建带有预测标签的图像**。因其左右对称、中间收缩下沉再扩张回升的 U 形结构得名（P37 经典结构输入 572×572，特征通道由 64 逐级翻倍至 1024）。"
            },
            {
              "type": "table",
              "head": [
                "组成部分",
                "包含操作与作用（P37–P38、P44）"
              ],
              "rows": [
                [
                  "**编码器**\n（收缩路径）",
                  "① **卷积层**（Conv 3×3, ReLU）：使用卷积操作提取图像的**局部特征**；② **池化层**（max pool 2×2）：穿插在卷积层之间，**减小特征图尺寸**，有助于网络**捕捉到更广泛的上下文信息**，并**减少计算量**。主干特征提取通道数示例：64 → 128 → 256 → 512 → 1024"
                ],
                [
                  "**跳跃连接**\n（Skip connection）",
                  "将编码器浅层的高分辨率特征图经 **Copy and crop（复制并裁剪）**拼接到解码器对应层级（P37 结构图、P44 模型图明确标注 Skip connection），使解码器同时利用**浅层精细空间细节**与**深层语义特征**，弥补下采样丢失的位置信息"
                ],
                [
                  "**解码器**\n（扩张路径）",
                  "① **上采样层**：使用**反卷积（transposed convolution，up-conv 2×2）**或**上池化（upsampling）**来增加特征图尺寸；② **卷积层**（如 Conv 3×3, BatchNorm, ReLU）：在上采样之后紧跟一系列卷积层，进一步提取和处理上采样产生的特征；末端经 **Conv 1×1 / Loss Calculation** 输出分割预测图"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、反卷积与反池化的精确数值计算（本章难点）"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "概念辨析（P38）",
              "text": "**上池化（Upsampling 复制扩张）**：将特征图中的每个像素点**复制**周围临近像素点来扩大特征图（如 P41 下方的反平均池化将 2×2 均值直接铺回对应 2×2 区域）。**反卷积（Transposed convolution）**：通过**学习到的卷积核**来**合成新的像素点**。"
            },
            {
              "type": "p",
              "text": "**反卷积数值例题（P39–P40 原图完整复原）**：输入图像 Image 为 **2×2** 矩阵，卷积核 Kernel 为 **3×3** 矩阵，Stride = 1，no padding（P=0）。**计算方法**：把每个输入像素值乘上整个卷积核，平铺（铺放/叠加）到输出矩阵以该像素为中心的对应 3×3 位置，**重叠位置的数值相加**。输出尺寸为 <code>(n − 1)×S + K = (2−1)×1 + 3 = 4×4</code>："
            },
            {
              "type": "code",
              "text": "Input = [[55, 52],        Kernel = [[1, 2, 1],\n         [57, 50]]                  [2, 1, 2],\n                                    [1, 1, 2]]\n\n展开贡献（4 个 3×3 子块叠加到 4×4 画布，偏移分别为 (0,0)、(0,1)、(1,0)、(1,1)）：\n  左上像素 55 × K 铺在左上角：贡献[[55,110,55],[110,55,110],[55,55,110]]\n  右上像素 52 × K 向右偏 1 列、左下像素 57 × K 向下偏 1 行、右下像素 50 × K 向右下偏 (1,1)\n\n最终反卷积输出（4×4，已与课件结果矩阵 16 个数字逐一核对一致）：\n  [[55,  162, 159,  52],\n   [167, 323, 319, 154],\n   [169, 264, 326, 204],\n   [ 57, 107, 164, 100]]"
            },
            {
              "type": "p",
              "text": "**反池化（P41 原图复原）**：以同一 4×4 输入 <code>[[1,4,2,0],[0,3,4,2],[5,0,4,0],[0,1,3,3]]</code> 做 2×2、步长 2 池化与反池化对照："
            },
            {
              "type": "code",
              "text": "原输入 4×4：              池化输出 2×2：\n  1  4 | 2  0                最大池化：[[4, 4],       平均池化：[[2,   2  ],\n  0  3 | 4  2                            [5, 4]]                   [1.5, 2.5]]\n  -----+-----\n  5  0 | 4  0\n  0  1 | 3  3\n\n反最大池化（把池化值放回该窗口原先最大值所在位置，其余位置补 0；需要池化时记录位置索引）：\n  0  4  0  0\n  0  0  4  0\n  5  0  4  0\n  0  0  0  0\n\n反平均池化（把每个窗口的均值均匀填回对应的整个 2×2 子块，共 4 份均值）：\n  2    2    2    2\n  2    2    2    2\n  1.5  1.5  2.5  2.5\n  1.5  1.5  2.5  2.5"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、医学图像分割前沿改进案例：膀胱癌 MRI 多区域分割"
            },
            {
              "type": "p",
              "text": "课件结合授课团队研究成果展示从通用 U-Net 到专用注意力/膨胀卷积网络的演进（P42–P45）："
            },
            {
              "type": "table",
              "head": [
                "代表研究（文献来源）",
                "模型/模块构成要点",
                "关键效果指标"
              ],
              "rows": [
                [
                  "**渐进膨胀卷积网络**用于膀胱癌 MRI 结构多区域分割\nDolz J#, Xu X# 等, *Medical Physics*, **2018**（P42–P43）",
                  "多分辨率渐进膨胀卷积（Progressive Dilated Convolution）模块：Input / Output / Bridge（桥接 ×1、×2、×4 扩张率卷积），基本单元含 **Convolution + Batch Norm + PReLU**、Down/Up 采样 Block（stride 2 下采样卷积）、**Residual Block**、1×1 Convolution + BN + PReLU 与 **SoftMax**；对比模型：UNet Original、UNet Baseline、UNet Dilated、UNet Progressive Dilated (ours)、ERFNet、ENet",
                  "膀胱壁与肿瘤结构分割 **DSC**（Dice 相似系数）与 **ASSD**（平均对称表面距离）评估：渐进膨胀方案 **内壁 DSC = 0.98，外壁 DSC = 0.84，肿瘤 DSC = 0.69**（P43 原图数值）"
                ],
                [
                  "**基于形状与内容注意力机制的 U-Net（CSAN）**用于膀胱癌 MRI 精准分割\nQ Dong, D Huang, X Xu 等, *Computers in Biology and Medicine*, **2022**（P44–P45）",
                  "在 U-Net 主干（Max pool 2×2 下采样、Up conv 2×2 上采样、Skip connection、Conv 3×3+BN+ReLU、Conv 1×1）上引入 **Attention gate** 与 **Content Attention Module（内容注意力模块 CAM）**＋**Shape Attention Module（形状注意力模块 SAM）**（含 Localisation Net 定位网络 → Grid Generator 网格生成器 → Sampler 采样器的空间变换结构）",
                  "消融对比 MRI Label、CSAN-CAM、CSAN-SAM、完整 CSAN：**在对膀胱癌 MRI 分割时，肿瘤区域的分割精度被大幅提高到 84%**（P45 原文）"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "指标小提示（结合图注理解）",
              "text": "DSC（Dice Similarity Coefficient）衡量预测分割区域与金标准（Ground Truth / Label）的重叠程度，越接近 1 越好；ASSD（Average Symmetric Surface Distance，平均对称表面距离）衡量边界表面平均距离误差，越小越好（对应 P43 图右侧 DSC 与 ASSD 双面板）。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "U-Net 的提出时间、提出者与主要应用领域对应正确的是（　）。",
              "options": [
                "2015 年，Olaf Ronneberger、Philipp Fischer 和 Thomas Brox，生物医学图像分割",
                "2012 年，Krizhevsky 等，自然语言机器翻译",
                "1997 年，Hochreiter 与 Schmidhuber，时间序列预测",
                "2017 年，Vaswani 等，蛋白质结构预测"
              ],
              "answer": 0,
              "explain": "P35 原文：U-Net 用于生物医学图像分割，2015 年由 Olaf Ronneberger、Philipp Fischer 和 Thomas Brox 提出。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P35",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 U-Net 编码器中，卷积层之间穿插池化层的主要目的是（　）。",
              "options": [
                "减小特征图尺寸，有助于网络捕捉更广泛的上下文信息并减少计算量",
                "增大特征图尺寸并恢复原始像素",
                "取消所有非线性激活",
                "直接将像素映射为文字标签"
              ],
              "answer": 0,
              "explain": "P37：池化层减小特征图尺寸，有助于网络捕捉到更广泛的上下文信息，并减少计算量；提取局部特征由卷积层负责。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P37",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "U-Net 中“跳跃连接（Skip connection / copy and crop）”的主要作用是（　）。",
              "options": [
                "把编码器浅层高分辨率细节特征传递给解码器对应层，帮助精确重建边界",
                "直接删除所有卷积层以减少参数",
                "仅用于增加网络的总层数统计",
                "替代 Softmax 计算交叉熵"
              ],
              "answer": 0,
              "explain": "P36–P38、P44：编码器提取特征、解码器重建带标签图像，跳跃连接将编码器特征复制裁剪后拼入解码器，融合细节与上下文。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P37",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "在 U-Net 解码器中，反卷积是通过学习到的卷积核合成新像素点；而复制临近像素扩大尺寸对应的是上池化（上采样复制）方式。",
              "answer": true,
              "explain": "P38 原文：上池化将特征图中每个像素点复制周围临近像素点扩大特征图；反卷积通过学习到的卷积核合成新像素点。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P38",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "对一个 2×2 输入矩阵做 3×3 卷积核、Stride=1、无填充的反卷积（输入像素乘核后按偏移平铺累加），其输出矩阵尺寸为（　）。",
              "options": [
                "2×2",
                "3×3",
                "4×4",
                "5×5"
              ],
              "answer": 2,
              "explain": "反卷积输出空间尺寸公式（S=1, P=0）：(n−1)×S + K = (2−1)×1 + 3 = 4，对应 P39–P40 计算得到的 4×4 矩阵。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P39",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "【P41 数值复刻】原 4×4 矩阵左上 2×2 子块为 [[1,4],[0,3]]（最大值 4 位于右上角 (0,1)，均值 2），对该子块做反最大池化与反平均池化得到的对应 2×2 区域分别是（　）。",
              "options": [
                "反最大池化 [[0,4],[0,0]]；反平均池化 [[2,2],[2,2]]",
                "反最大池化 [[4,0],[0,0]]；反平均池化 [[2,2],[1,1]]",
                "反最大池化 [[0,4],[4,0]]；反平均池化全为 1",
                "二者结果完全相同，均为 [[4,4],[4,4]]"
              ],
              "answer": 0,
              "explain": "与 P41 已核对原图一致：反最大池化把池化值 4 放回原最大值位置 (0,1) 其余补 0 得 [[0,4],[0,0]]；反平均池化把均值 2 均匀填回该 2×2 子块全部位置得 [[2,2],[2,2]]。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P41",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "关于课件膀胱癌 MRI 分割前沿研究（P42–P45），下列说法正确的有（　）。",
              "options": [
                "2018 年 Medical Physics 研究采用渐进膨胀卷积网络，基本模块含 Batch Norm、PReLU 与残差块等",
                "该研究中膀胱内壁 DSC 为 0.98、外壁 DSC 为 0.84、肿瘤 DSC 为 0.69",
                "2022 年研究在 U-Net 基础上引入内容注意力模块与形状注意力模块（CSAN）",
                "CSAN 将肿瘤区域分割精度大幅提高到 84%"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "四项分别对应 P42–P45 的模型结构与定量结果原文，全部正确。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P43",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "U-Net 中编码器负责____，解码器负责____；形状注意力模块（SAM）内部空间变换结构包含定位网络（Localisation Net）、____生成器（Grid Generator）和采样器（Sampler）。",
              "answerPoints": [
                "第 1 空：提取特征",
                "第 2 空：重建带有预测标签的图像",
                "第 3 空：网格"
              ],
              "explain": "编码器/解码器职责见 P36；SAM 组成见 P44 结构图标签。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P36",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "ImageNet 数据里程碑与经典视觉网络解析（AlexNet、ResNet、ViT）",
          "summary": "李飞飞团队借助众包构建 ImageNet（2.2 万类、1500 多万张图）并发起 ILSVRC，与算法、算力共同构成 AI 三支柱；AlexNet 8 层结构与六大贡献推动深度学习革命，ResNet 与 ViT 进一步发展视觉建模。",
          "tags": [
            "李飞飞",
            "ImageNet",
            "ILSVRC",
            "AI三支柱",
            "AlexNet",
            "Dropout",
            "局部响应归一化",
            "双GPU",
            "ResNet",
            "ViT"
          ],
          "source": "《大数据-6-计算机视觉.pptx》（第六章）P46–P74、P79",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-6-计算机视觉.pptx》，课件标题标识「第六章」（标题页见 P3，题名《计算机视觉》），主讲教师：刘天帅；对应课程教学课次第 6 次「计算机视觉」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P46–P74。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-6-计算机视觉.pptx。本知识点正文严格依据该课堂课件整理。 李飞飞与 ImageNet、AI 三支柱及经典网络解析部分；总结页亦见 P79（列有 ZFNet、VGG、GoogLeNet 等谱系）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、李飞飞与 ImageNet：破解深度学习的“数据瓶颈”"
            },
            {
              "type": "list",
              "items": [
                "**构想萌芽（P47）**：李飞飞认为智慧源于图像＋语言（“一图胜万言”），2005–2006 年在伊利诺伊大学期望打造一个大型公共**带标签图像数据集**：给 **2.2 万个实物**分别找到 **1000 张图片**（如猫、狗、桌、椅），用于准确训练 AI 模型认识事物，提高模式识别的准确性与高效性。若纯靠人工手动标完，预估耗时约 **19 年**。",
                "**众包提速（P48）**：2008–2009 年，李飞飞和**邓嘉（Jia Deng）**在斯坦福通过“**亚马逊土耳其机器人（Amazon Mechanical Turk）**”的**分布式标记（众包）**功能，完成 ImageNet 规划的 **2.2 万类、共计 1500 多万张**图片的分类标记，使完成时间从预估的 19 年大幅缩短（课件流程图列出 15、10、8、5、2、1 年的压缩过程）。",
                "**竞赛推动（P49）**：2010 年李飞飞举办 **ImageNet Large Scale Visual Recognition Challenges（ILSVRC，ImageNet 大规模视觉识别挑战赛）**，使 ImageNet 获得学术界广泛关注。",
                "**AI 三支柱（P50）**：**算法（Algorithms）**、**算力（Computing power）**、**数据（Data）**。课件并列展示深度学习代表人物 Yann LeCun（杨立昆）、Geoffrey Hinton（杰弗里·辛顿）、Yoshua Bengio（约书亚·本吉奥）与数据侧推动者李飞飞的 ImageNet——数据与算法、算力缺一不可。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、AlexNet 里程碑意义与六大主要贡献（P52–P53）"
            },
            {
              "type": "p",
              "text": "AlexNet 在 ImageNet 大规模视觉识别竞赛中把深度学习模型的正确率提升到前所未有的高度，对深度学习发展具有**里程碑式的意义**（P52；Top-5 错误率由约 26% 降至 **16.4%**，单步下降约 10 个百分点，P51/P70）。"
            },
            {
              "type": "p",
              "text": "**主要贡献（P53 原列六条，必须完整记忆）**："
            },
            {
              "type": "list",
              "items": [
                "① 提出了一种**卷积层加全连接层**的卷积神经网络结构；",
                "② **首次使用 ReLU 函数**作为神经网络的激活函数；",
                "③ **首次提出 Dropout 正则化**来控制**过拟合**；",
                "④ 使用**加入动量的小批量梯度下降算法**加速了训练过程的**收敛**；",
                "⑤ 使用**数据增强策略**极大地抑制了训练过程的**过拟合**；",
                "⑥ 利用了 **GPU 的并行计算能力**，加速了网络的**训练与推断**。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、AlexNet 网络结构、层数统计与尺寸逐层精算（P54–P69）"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "网络层数统计规则（P59 原文，考试易错）",
              "text": "计算网络层数时**仅统计卷积层与全连接层**；**池化层与各种归一化层**都是对它们前面卷积层输出的特征图进行**后处理**，**不单独算作一层**。因此 AlexNet 共 **8 层**＝**5 个卷积层（CONV1–CONV5）＋ 3 个全连接层（FC6–FC8）**。整体模块顺序：CONV1 → MAX POOL1 → NORM1 → CONV2 → MAX POOL2 → NORM2 → CONV3 → CONV4 → CONV5 → Max POOL3 → FC6 → FC7 → FC8。"
            },
            {
              "type": "p",
              "text": "**特征图尺寸公式**：卷积 <code>W_out = (W_in − K + 2P) / S + 1</code>（向下取整）；最大池化 <code>W_out = (W_in − K_pool) / S_pool + 1</code>。输出特征图**个数等于卷积核个数**，池化不改变特征图个数。"
            },
            {
              "type": "table",
              "head": [
                "层/模块（按前向顺序）",
                "超参数设置（课件原文）",
                "输出空间尺寸与通道数精算"
              ],
              "rows": [
                [
                  "输入图像",
                  "227×227×3（P60、P64 指定 227 而非 224）",
                  "**227×227×3**"
                ],
                [
                  "**CONV1**",
                  "**96 个 11×11 卷积核**，步长 **4**，没有零填充（P=0）（P60、P64）",
                  "尺寸 <code>(227−11)/4 + 1 = 55</code> → **55×55×96**（个数 96，P64 原答案）"
                ],
                [
                  "**MAX POOL1**",
                  "窗口大小 **3×3**，步长 **2**（P65）",
                  "尺寸 <code>(55−3)/2 + 1 = 27</code> → **27×27×96**（P65 原答案；作用：降低特征图尺寸，**对抗轻微的目标偏移带来的影响**）"
                ],
                [
                  "NORM1",
                  "局部响应归一化层（不单独计层数）",
                  "尺寸与通道不变：**27×27×96**"
                ],
                [
                  "**CONV2**",
                  "**256 个 5×5 卷积核**，步长 **1**，零填充 **p=2**（P67）",
                  "输入 27×27 → <code>(27−5+2×2)/1 + 1 = 27</code> → **27×27×256**"
                ],
                [
                  "MAX POOL2",
                  "3×3 最大池化，步长 2（P54 结构 + P69 图 13×13 尺度）",
                  "尺寸 <code>(27−3)/2 + 1 = 13</code> → **13×13×256**"
                ],
                [
                  "NORM2",
                  "局部响应归一化层",
                  "尺寸与通道不变：**13×13×256**"
                ],
                [
                  "**CONV3、CONV4**",
                  "均为 **384 个 3×3 卷积核**，步长 **1**，零填充 **p=1**（P67）",
                  "<code>(13−3+2×1)/1 + 1 = 13</code> → 尺寸均保持 **13×13**，通道数分别为 **384**（13×13×384）"
                ],
                [
                  "**CONV5**",
                  "**256 个 3×3 卷积核**，步长 **1**，零填充 **p=1**（P67）",
                  "尺寸保持 **13×13** → **13×13×256**（后接 Max POOL3 得到 6×6 左右特征图，P69 图中池化步长 2）"
                ],
                [
                  "**FC6、FC7、FC8**",
                  "全连接层（P58、P68）",
                  "FC6、FC7 各 **4096** 神经元（2048×2 GPU 分片对应 P52/P69 的 2048 标注），FC8 输出 **1000** 类（ImageNet 1000 类竞赛标签）"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**局部响应归一化层（Local Response Normalization，P57、P66）**：① 对局部神经元的活动创建**竞争机制**；② 使**响应比较大的值变得相对更大**；③ **抑制其他反馈较小的神经元**；④ **增强模型的泛化能力**。但后来的研究表明：**更深的网络中该层对分类性能的提升效果并不明显**，且会**增加计算量与存储空间**（P66）。"
            },
            {
              "type": "p",
              "text": "**双 GPU 并行计算机制（P69）**：模型分布于**两个 GPU**，每个 GPU 各有一半神经元——**CONV1、CONV2、CONV4、CONV5** 仅使用**同一 GPU 的前层网络输出的特征图**作为输入（无需跨卡通信）；**CONV3、FC6、FC7、FC8** **拼接前一层所有的特征图**，实现神经网络的**跨 GPU 计算**。这既缓解了当年单卡显存不足，也是 P53“利用 GPU 并行计算能力”的具体体现。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、从 ResNet 深度革命到 Vision Transformer（P70–P74）"
            },
            {
              "type": "list",
              "items": [
                "**深度革命与 ResNet（P72–P73）**：ILSVRC Top-5 错误率演进（AlexNet → ZFNet → VGG → GoogLeNet → ResNet → ResNeXt 等）迎来“**深度革命：152 层**”（P72，对应 ResNet-152 突破百层）。ResNet 由何恺明等提出（CVPR 2015，arXiv:1512.03385v1），引入**残差块和 batch normalization**，前一层输入跳过部分卷积层实现**跨层连接**，将底层信息传递到高层，**避免梯度消失问题**。",
                "**ViT（Vision Transformer，P74）**：**Google 团队**提出的将 Transformer 应用在图像分类的模型——将输入图片分为多个 **patch（16×16）**，再将每个 patch **投影为固定长度的向量**送入 Transformer，后续 **encoder 的操作和原始 Transformer 中完全相同**；在**大规模数据集**上，效果优于 CNN。"
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "李飞飞和邓嘉在 2008–2009 年加速完成 ImageNet 大规模图像标注，主要依靠的技术/平台手段是（　）。",
              "options": [
                "完全手工逐张实验室标注",
                "“亚马逊土耳其机器人（Amazon Mechanical Turk）”的分布式众包标记功能",
                "只用无监督聚类自动产生全部人工标签且无需人工",
                "依赖医院 PACS 系统标注"
              ],
              "answer": 1,
              "explain": "P48 原文：2008–2009 年在斯坦福通过“亚马逊土耳其机器人”的分布式标记功能完成 2.2 万类、1500 多万张图片标记，大幅缩短预估的 19 年工期。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P48",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "课件总结 AI 领域的三根支柱（P50）包括（　）。",
              "options": [
                "算法（Algorithms）",
                "算力（Computing power）",
                "数据（Data）",
                "矿石燃料（Fossil fuel）"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P50 明确三大支柱：Algorithms、Computing power、Data。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P50",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "下列属于 AlexNet 主要贡献（P53）的有（　）。",
              "options": [
                "首次使用 ReLU 函数作为神经网络激活函数",
                "首次提出 Dropout 正则化控制过拟合并使用数据增强策略",
                "使用加入动量的小批量梯度下降加速训练收敛并利用 GPU 并行计算",
                "提出 LSTM 遗忘门结构"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "A、B、C 均在 P53 六条贡献之列（另有卷积层加全连接层结构共 6 条）；遗忘门属于 LSTM（1997）。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P53",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "计算 AlexNet 的网络层数（按课件 P59 规则）时，其总层数及统计依据是（　）。",
              "options": [
                "16 层，包含池化层与归一化层",
                "8 层，仅统计 5 个卷积层（CONV1–CONV5）与 3 个全连接层（FC6–FC8）",
                "11 层，只统计卷积层和池化层",
                "3 层，只统计全连接层"
              ],
              "answer": 1,
              "explain": "P59 原文：计算网络层数时仅统计卷积层与全连接层，池化层与归一化层属后处理不单独计层，故 5+3=8 层。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P59",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "【AlexNet 尺寸精算】AlexNet CONV1 输入 227×227×3，使用 96 个 11×11 卷积核，步长 4、零填充 0；随后 Max POOL1 窗口 3×3、步长 2。经过 CONV1 与 POOL1 后特征图尺寸与个数分别为（　）。",
              "options": [
                "55×55，96 个（池化前）→ 27×27，96 个（池化后）",
                "55×55，55 个 → 28×28，55 个",
                "56×56，96 个 → 28×28，96 个",
                "55×55，96 个 → 27×27，256 个"
              ],
              "answer": 0,
              "explain": "P64 原答案：CONV1 尺寸 (227−11)/4+1 = 55、个数 96；P65 原答案：POOL1 尺寸 (55−3)/2+1 = 27、个数仍为 96（池化不改通道数）。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P64",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 AlexNet 中，关于局部响应归一化层（LRN）与双 GPU 并行，下列说法正确的是（　）。",
              "options": [
                "LRN 对局部神经元创建竞争机制、增强大响应并抑制小响应，但在更深网络中提升不明显且增加计算存储开销",
                "LRN 是后期所有深层网络必不可少的核心层，可显著降低参数量",
                "CONV1 与 CONV2 在计算时必须拼接两个 GPU 的全部特征图",
                "FC6–FC8 每个 GPU 使用完全独立的输入，从不跨 GPU 拼接"
              ],
              "answer": 0,
              "explain": "LRN 特点与局限见 P66；双 GPU 规则（P69）：CONV1/2/4/5 仅用同 GPU 前层输出，CONV3、FC6/7/8 拼接前层所有特征图实现跨 GPU 计算。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P66",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "ViT（Vision Transformer）由____团队提出，将输入图片分为多个大小为____的 patch，再将每个 patch 投影为固定长度的向量送入 Transformer Encoder。",
              "answerPoints": [
                "第 1 空：Google",
                "第 2 空：16×16"
              ],
              "explain": "P74 原文：Google 团队提出；分为多个 patch（16×16）。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P74",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "在 AlexNet 的双 GPU 部署中，CONV3 与全连接层 FC6、FC7、FC8 会拼接前一层所有的特征图，从而实现跨 GPU 计算。",
              "answer": true,
              "explain": "P69 原文：CONV3、FC6、FC7、FC8 拼接前一层所有的特征图，实现了神经网络的跨 GPU 计算。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P69",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "计算机视觉典型医学应用与全章知识整合",
          "summary": "医学 CV 典型落地包括联影智能 CT 肺结节筛查（3mm 及以上高灵敏检出、定量分析与良恶性预测）和手术导航（实时视频分割器官/肿瘤边界叠加手术视野）；本章由图像表征、三大任务、核心技术与应用闭环构成。",
          "tags": [
            "肺结节筛查",
            "联影智能",
            "良恶性预测",
            "手术导航",
            "IGS",
            "器官分割"
          ],
          "source": "《大数据-6-计算机视觉.pptx》（第六章）P15、P77–P79、P82",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-6-计算机视觉.pptx》，课件标题标识「第六章」（标题页见 P3，题名《计算机视觉》），主讲教师：刘天帅；对应课程教学课次第 6 次「计算机视觉」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P77–P79。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-6-计算机视觉.pptx。本知识点正文严格依据该课堂课件整理。 典型医学应用与本章总结部分；课前三大任务互动见 P15–P17，大作业补充说明见 P82。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、典型应用 1：AI 辅助肺结节诊断系统（P77）"
            },
            {
              "type": "p",
              "text": "**代表系统**：联影智能 **CT 肺结节智能筛查系统**。"
            },
            {
              "type": "table",
              "head": [
                "能力维度",
                "课件具体指标与说明（P77）",
                "临床意义"
              ],
              "rows": [
                [
                  "**高灵敏检出**",
                  "可高灵敏检出 **3mm 及以上**结节；提高**血管旁、磨玻璃**等**易漏结节**的识别率",
                  "3mm 属亚毫米—微小结节范畴；血管旁结节易与血管断面混淆、磨玻璃结节密度淡对比度低，都是人工阅片容易漏诊的类型"
                ],
                [
                  "**多维量化分析**",
                  "量化分析结节的**大小、体积、密度、成分**等多维信息，为病灶全面精准分析提供依据",
                  "课件界面实例参数：结节体积 **270.2 mm³**、平均密度 **−368.6 HU**、径线 **8×7 mm**、位置**左肺上叶/前段**、**部分实性**成分；另一例体积 **1194.9 mm³**、密度 **−440.0 HU**、**15×12 mm**、实性、形态见**分叶、毛刺**"
                ],
                [
                  "**辅助定性预测**",
                  "**肺结节良恶性预测**；界面附**高危**风险提示、**组学分析**与**相似病例**对照",
                  "把像素/体素信息转化为定量影像组学特征与风险分层，辅助医生决定随访还是干预（对应 P16 恶性磨玻璃结节与血管旁结节识别）"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "任务串联：P77 肺结节系统同时包含哪些 CV 任务？",
              "text": "① 在 CT 序列中把肺结节找出来并标出位置/径线（**目标检测**）；② 把结节区域精确勾勒以便算体积（**图像分割**）；③ 给出实性/部分实性/磨玻璃成分分类与良恶性风险预测（**图像分类**）。体现了三大核心任务的协同落地。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、典型应用 2：手术导航（Image Guided Surgery，IGS）（P78）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 162\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"162\" fill=\"#f8fafc\"/><defs><marker id=\"bds16-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">计算机视觉驱动的术中手术导航流程（P78 原文流程）</text><rect x=\"22.0\" y=\"46.0\" width=\"196.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">术中实时影像获取</text><text x=\"120.0\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">如腹腔镜视频流、术中多模态影像</text><text x=\"120.0\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">实时输入</text><rect x=\"242.0\" y=\"46.0\" width=\"196.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">CV 实时分割</text><text x=\"340.0\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">CV 算法实时分割“器官 / 肿瘤边</text><text x=\"340.0\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">界”（精细轮廓，不是粗框）</text><rect x=\"462.0\" y=\"46.0\" width=\"196.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">叠加到手术视野</text><text x=\"560.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">将分割边界与术前计划/解剖位置</text><text x=\"560.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">叠加显示到术者视野，辅助精准切</text><text x=\"560.0\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">除与避险</text><line x1=\"220.0\" y1=\"96.0\" x2=\"240.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds16-arr)\"/><line x1=\"440.0\" y1=\"96.0\" x2=\"460.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds16-arr)\"/></svg>",
              "caption": "计算机视觉驱动的术中手术导航流程（P78 原文流程）"
            },
            {
              "type": "p",
              "text": "课件 P78 展示手术导航系统界面（Image Guided Surgery）：具备数据管理、序列读入、手术计划系统设置、术中导航（标准导航模式、轨迹导航模式、前视导航模式、监控导航模式等）、多平面影像窗口（Axial 轴位、Coronal 冠状位、Sagittal 矢状位）与 3D 视图、探针与参考架跟踪、测量角度/距离、注册验证等功能——体现 CV 从“看懂图像”走向“**实时引导临床操作**”。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、本章内容总结框架（P79 原图结构复刻）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 288\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"288\" fill=\"#f8fafc\"/><defs><marker id=\"bds17-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">计算机视觉本章知识框架（据 P79 总结图整理）</text><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"232.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"50.0\" rx=\"9\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.7\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">① 计算机视觉理论：基本内涵</text><text x=\"120.7\" y=\"81.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">与图像表征</text><text x=\"33.0\" y=\"112.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 计算机视觉定义：摄像头＋算法</text><text x=\"33.0\" y=\"129.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  模拟人类视觉</text><text x=\"33.0\" y=\"152.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 图像表征：图像分辨率、空间分</text><text x=\"33.0\" y=\"169.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  辨率</text><text x=\"33.0\" y=\"192.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 图像类型：黑白（二值）、灰度</text><text x=\"33.0\" y=\"209.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  、彩色（RGB）</text><text x=\"33.0\" y=\"232.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 三大核心任务：分类、检测、分</text><text x=\"33.0\" y=\"249.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  割</text><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"232.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"31.0\" rx=\"9\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">② 计算机视觉核心技术</text><text x=\"252.3\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 传统 CV：去噪（均值/中值滤波</text><text x=\"252.3\" y=\"110.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  ）、增强、K-Means/FCM 分割</text><text x=\"252.3\" y=\"133.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 深度学习分割：U-Net（含反卷</text><text x=\"252.3\" y=\"150.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  积/反池化）及改进模型</text><text x=\"252.3\" y=\"173.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 经典网络谱系：U-Net、AlexNe</text><text x=\"252.3\" y=\"190.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  t、ZFNet、VGG、GoogLeNet、</text><text x=\"252.3\" y=\"207.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  ResNet、ViT</text><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"232.0\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.5\"/><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"31.0\" rx=\"9\" fill=\"#b45309\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"559.3\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">③ 典型医学应用</text><text x=\"471.7\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• AI 辅助肺结节筛查：3mm 检出</text><text x=\"471.7\" y=\"110.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  、体积/密度/成分量化、良恶性</text><text x=\"471.7\" y=\"127.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  预测</text><text x=\"471.7\" y=\"150.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 手术导航：实时分割器官/肿瘤</text><text x=\"471.7\" y=\"167.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  边界并叠加手术视野</text><text x=\"471.7\" y=\"190.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 任务链：数据/预处理 → 特征与</text><text x=\"471.7\" y=\"207.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  模型 → 定量分析与辅助决策</text></svg>",
              "caption": "计算机视觉本章知识框架（据 P79 总结图整理）"
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "大作业要求补充（P82 比 P64/P66 更完整的版本）",
              "text": "选做大作业“以 ResNet 构建自然图像分类预测模型”提交材料中的文档说明明确为 **Word 文档（实验报告），内含运行结果的截图**；压缩包以“**专业＋学号＋姓名**”命名（P82 另注“班级”字样）；存百度网盘共享链接且有效期“永久”，链接发至老师邮箱，邮件主题同样以“专业＋学号＋姓名”命名。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "联影智能 CT 肺结节智能筛查系统（P77）在检出灵敏度上的特点是（　）。",
              "options": [
                "只能检出直径 3cm 以上的巨大肿块",
                "可高灵敏检出 3mm 及以上结节，并提高血管旁、磨玻璃等易漏结节的识别率",
                "只能分析骨折，完全不能识别结节",
                "只能给出有无文字标签，不能进行任何定量测量"
              ],
              "answer": 1,
              "explain": "P77 原文：可高灵敏检出 3mm 及以上结节，提高血管旁、磨玻璃等易漏结节的识别率。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P77",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "根据课件 P77，AI 辅助肺结节诊断系统可对结节进行哪些方面的多维量化分析？（　）",
              "options": [
                "大小",
                "体积",
                "密度与成分",
                "患者血型"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P77 原文：量化分析结节大小、体积、密度、成分等多维信息，并用于肺结节良恶性预测；不含血型。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P77",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "手术导航应用（P78）中，计算机视觉承担的核心环节是（　）。",
              "options": [
                "术中实时影像（如腹腔镜视频）→ CV 实时分割器官/肿瘤边界 → 叠加到手术视野",
                "仅对术前病历做情感分析并生成诗歌",
                "把所有术中影像永久模糊化处理",
                "只做整幅图像“有/无器械”二分类，不做任何定位分割"
              ],
              "answer": 0,
              "explain": "P78 流程原文：术中实时影像（如腹腔镜视频）→ CV 实时分割“器官/肿瘤边界”→ 叠加到手术视野。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P78",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "在手术导航中，只需要用目标检测画一个粗略方框标出肿瘤大概方位，因此用不到像素级图像分割。",
              "answer": false,
              "explain": "错误。P78 明确由 CV 实时分割“器官/肿瘤边界”并叠加到手术视野，术中需要精细轮廓与边界引导，依赖图像分割而非仅画方框。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P78",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "按照 P79 本章总结，下列网络中属于经典卷积神经网络谱系（区别于 U-Net 分割架构）的有（　）。",
              "options": [
                "AlexNet、ZFNet、VGG、GoogLeNet、ResNet",
                "BERT、GPT-3、ChatGPT",
                "SVM、K-Means、FCM",
                "Word2Vec、HMM"
              ],
              "answer": 0,
              "explain": "P79 总结明确列出 U-Net、AlexNet、ZFNet、VGG、GoogLeNet、ResNet、ViT；其中 B 为大语言模型，C 为传统机器学习算法，D 为词向量/统计模型。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P79",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "肺 CT 定量报告中“密度 −368.6 HU”的 HU 是 CT 值单位亨氏单位；AI 系统给出的结节风险标签“____”以及“____分析”（相似病例/组学分析）可帮助医生判断良恶性。",
              "answerPoints": [
                "第 1 空：高危",
                "第 2 空：组学"
              ],
              "explain": "据 P77 系统界面标注（高危、组学分析、相似病例）整理。",
              "source": "《大数据-6-计算机视觉.pptx》（第六章）P77",
              "freq": "中频"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c7",
      "title": "第7章 智能医院信息系统与医院管理",
      "desc": "依据张文立副教授《第07讲智能医院信息系统与医院管理》（第7章，课次第 7 次）课堂课件整理：电子病历与医院信息系统核心架构、电子病历结构化/XML/质控与合理用药、LIS 与医学影像信息系统、智慧医疗 AI 电子病历、医疗物联网与智能安保及未来趋势。",
      "knowledge": [
        {
          "title": "病历与电子病历内涵、以电子病历为核心的医院信息系统架构",
          "summary": "病历是病人一次就诊的记录总和，承担医疗护理、合法报告、研究、教学与管理五大目的；电子病历推动医疗记录从被动走向主动服务，以电子病历为核心构建智慧医院六大子系统。",
          "tags": [
            "病历",
            "电子病历",
            "EMR",
            "EHR",
            "EPR",
            "智慧医院",
            "六大子系统",
            "HIS"
          ],
          "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P1–P18、P89",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第07讲智能医院信息系统与医院管理.pptx》，课件标题标识「第7章」（标题页见 P1，题名《智能医院信息系统与医院管理》），主讲教师：张文立；对应课程教学课次第 7 次「智能医院信息系统与医院管理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P1–P18。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第07讲智能医院信息系统与医院管理.pptx。本知识点正文严格依据该课堂课件整理。 学习目标见 P4（掌握医院信息系统理论及基本架构；理解电子病历结构化设计与各子系统；了解智慧医院核心技术）；小结见 P89。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、病历的内涵、历史与目的"
            },
            {
              "type": "p",
              "text": "**病历定义（P6）**：病人**一次就诊**（门诊、住院）的相关记录；是医务人员在医疗活动过程中形成的**文字、符号、图表、影像**等资料的总和；也是病人的**健康和疾病状态记录**，由医生、护士记载，包括与疾病过程有关的**临床发现、诊断、检验结果和治疗信息**。按就诊类型分为**门（急）诊病历**与**住院病历**。"
            },
            {
              "type": "p",
              "text": "**历史渊源（P6）**：古人最早的“病历”称为“**诊籍**”——《史记》中摘要记录了 **25 份**诊籍病例。"
            },
            {
              "type": "p",
              "text": "**病历的五大目的（P7 原列）**："
            },
            {
              "type": "list",
              "items": [
                "① **支持病人医疗护理**：是评估、决策医护工作的资源，也是医护者共享的资源；",
                "② **医疗行为的合法报告**（医疗行为合法凭证）；",
                "③ **支持医疗研究**：临床、流行病学研究，评定医护质量，药品售后监督；",
                "④ **临床教学**；",
                "⑤ **医疗管理和服务**：支持付帐（付费）和医保，支持费用管理等。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、纸质病历的弊端与电子病历的提出"
            },
            {
              "type": "p",
              "text": "**纸质病历四大弊端（P8 原列）**："
            },
            {
              "type": "list",
              "items": [
                "① 保存分散，难以查找，容易丢失，占用空间；",
                "② 内容是**自由文本**形式，字迹可能不清、内容可能不完整、意思可能模糊；",
                "③ 科学分析时需要**转抄**，容易出现潜在错误；",
                "④ 只能**被动地供医生作决策参考**，不能实现**主动提醒、警告或建议**。"
              ]
            },
            {
              "type": "table",
              "head": [
                "电子病历提出的驱动因素",
                "课件具体阐述（P9–P11）"
              ],
              "rows": [
                [
                  "医疗工作自身的信息需求（P9）",
                  "① **记录的方便性**；② **信息的及时性**；③ **信息表现的多样性**（文字、图像、波形等）；④ **信息的重复使用**"
                ],
                [
                  "个人保健与分层社会保健体系要求共享（P10）",
                  "日益增长的个人保健需求和层次化社会保健体系的建立对病历信息共享要求更迫切——支持**异地会诊、远程医疗**"
                ],
                [
                  "第三方付费与医疗保险制度发展（P10）",
                  "医疗保险等第三方付费制度要求**付费方对病人治疗方案进行审核控制**，对医疗机构**成本控制**提出更高要求"
                ],
                [
                  "医院信息化模式转变与政策推动（P10–P11）",
                  "医院信息化由**以业务为中心**发展到**以病人为中心**；实现以病人为中心的服务 ⇒ **病历的电子化**。医院信息化建设分为**医院管理信息系统、医院临床信息系统、区域卫生信息系统**三大板块，**以电子病历为重点**推进。政策依据：**2009 年《中共中央国务院关于深化医药卫生体制改革的意见》**、卫生部**《电子病历基本规范》**"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、电子病历（EMR）的概念与相关英文术语"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "电子病历的概念（P12 原文，P89 小结再次强调，必背）",
              "text": "电子病历是采用**电子方式对医疗过程各个环节信息进行的记录**。记录信息的范围包括：医务人员在**检查、检验、治疗、护理**过程中所做的**操作、观察的状况、分析的结果**；对应医疗记录内容就是病历中的**医嘱、检查报告、检验报告、治疗记录、病程记录、护理记录**等。核心理念转变：**纸张 ⇒ 电子病历，被动记录 ⇒ 主动服务**。"
            },
            {
              "type": "table",
              "head": [
                "缩写",
                "英文全称",
                "中文对应名称（P13）"
              ],
              "rows": [
                [
                  "**EHR**",
                  "Electronic Health Record",
                  "电子健康记录"
                ],
                [
                  "**EHCR**",
                  "Electronic Health Care Record",
                  "电子医疗保健记录"
                ],
                [
                  "**EPR**",
                  "Electronic Patient Record",
                  "电子病历（病人电子病历）"
                ],
                [
                  "**CPR**",
                  "Computerized Patient Record",
                  "计算机化的病人记录"
                ],
                [
                  "**EMR**",
                  "Electronic Medical Record",
                  "电子医疗记录（临床常代称电子病历）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、以电子病历为核心的智慧医院架构"
            },
            {
              "type": "p",
              "text": "**核心理念（P14–P15）**：以**病人为中心的医疗保健**，建设**以电子病历为核心**的智慧医院，围绕患者服务、临床业务、医嘱、护理、检验、影像、手麻（手术麻醉）、收费管理、资源保障、医教研管理、内部沟通、外部互联形成一体化运行。电子病历与 HIS（医院信息系统）、医信平台、知识库、智能处方点评等核心模块连接，向外辐射预约挂号、心电网络、医疗决策、PACS、数字病理、静脉配置、重症监护、血库、供应室追溯、合理用药、公共卫生、病案管理、医院体检、临床路径管理、血液透析、健康服务、手术麻醉、门诊输液、门诊叫号、病历无纸化管理等业务（P1 全景图）。"
            },
            {
              "type": "table",
              "head": [
                "智慧医院六大子系统（P16 原表顺序重排为对应配对）",
                "建设定位（一一对应）"
              ],
              "rows": [
                [
                  "**电子病历系统**",
                  "以**电子病历**为核心"
                ],
                [
                  "**收费管理系统**",
                  "以**医嘱执行**为依据"
                ],
                [
                  "**管理与服务系统**",
                  "以**组织管理协调**为方向"
                ],
                [
                  "**资源计划系统**",
                  "以**医院运营保障**为目标"
                ],
                [
                  "**患者关系管理系统**",
                  "以**病人全程关怀**为中心"
                ],
                [
                  "**决策支持系统**",
                  "以**医院科学评价**为目标"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**数据流与数据中心集成（P17）**：医院内部汇聚门诊/住院电子病历、医生站、护士站、LIS、RIS/PACS、手术管理、皮试管理、门诊发药、药品管理、经济管理（挂号收费/出院结算/物价管理）、病案管理、消毒供应、健康体检与公共卫生慢病管理（高血压、糖尿病、重性精神病、传染病报告等）数据；向上通过标准化接口与**人口健康信息平台**进行业务协同（双向转诊、医保/新农合/商保对接、绩效考核、药品监管、卫生资源上报等）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "五、患者就诊全流程与 AI 赋能（P2–P3）"
            },
            {
              "type": "list",
              "items": [
                "**就诊流程分阶段（P2）**：**诊前**（院前预约、挂号登记、排队叫号、导诊分诊）→ **诊中**（问诊查体，下达检验/检查医嘱；诊断明确则进入治疗，诊断不明经检查执行与汇总判断反复明确；下达药物医嘱/治疗医嘱，审方发药、治疗执行、费用结算；有住院指征则通知住院/转住院）→ **诊后**（院后查询、线上复诊）。流程中明确分工：**医师、护士、医技、药师**及其他岗位各司其职。",
                "**AI 六类就诊智能体（P3 图）**：① **AI 分诊智能体**（快速精准分诊、智能导诊服务、个性化候诊提醒，优化就诊体验）；② **AI 辅助诊疗智能体**（智能辅助诊断支持、医学影像智能分析、个性化治疗方案推荐优化，提升服务质量）；③ **AI 运营管理智能体**（智能排班、药品库存智能管理、财务智能分析，降低运营成本）；④ **AI 全周期患者管理智能体**（健康档案智能管理、智能随访与康复指导，增强患者粘性）；⑤ **AI 沟通优化智能体**（智能客服即时响应、医患沟通智能辅助、健康科普精准推送，构建和谐医患关系）；⑥ **AI 数据驱动决策智能体**（AI 大数据整合洞察患者需求、整体运营数据智能分析、市场趋势预测、服务质量评估建议，助力发展决策）。"
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "随堂多选考点（P18 投票/多选“以下选项正确的是”）",
              "text": "A“病历是患者一次就诊的相关记录”（正确，P6）、B“病历是医疗行为的合法报告且可支持医疗研究与临床教学”（正确，P7）、C“电子病历的提出是医疗工作对信息便捷性的需求，亦是国家深化医药卫生体制改革的需求”（正确，P9–P11）均有正文依据；D“医院信息系统数据中心包含四大类型数据中心”在课件正文未作此四类划分（P17 强调整合各类业务子系统与区域平台协同），不作正确选项。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "关于病历的定义，下列说法与课件 P6 一致的是（　）。",
              "options": [
                "病历仅指住院期间的医生手写日记，不包括检验影像",
                "病历是病人一次就诊（门诊或住院）的相关记录，是医务人员形成的文字、符号、图表、影像等资料的总和",
                "病历只记录护理操作，不记录诊断结果",
                "我国最早的病历雏形称为“病历卡”，记载于《本草纲目》"
              ],
              "answer": 1,
              "explain": "P6 定义与分类；古代最早“病历”称“诊籍”，《史记》摘要记录 25 份。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P6",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "病历的目的（功能定位）包括（　）。",
              "options": [
                "支持病人医疗护理",
                "作为医疗行为的合法报告",
                "支持医疗研究与临床教学",
                "支持医疗管理和医保费用服务"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P7 明确列出 5 项目的，A–D 覆盖医疗护理、合法报告、研究（含流行病研究/药品售后监督/医护质量评定）教学、管理服务（付费医保）四大组合。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P7",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "纸质病历可以自由文本形式灵活记录，能够主动向医生发出用药警告和智能提醒。",
              "answer": false,
              "explain": "错误。主动提醒、警告或建议恰恰是纸质病历做不到的弊端之一（P8 第 4 条）；电子病历才实现“被动记录→主动服务”（P12）。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P8",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "电子病历的概念核心是（　）。",
              "options": [
                "把纸质病历逐页扫描成 PDF 存到网盘",
                "采用电子方式对医疗过程各个环节信息进行记录，实现从被动记录向主动服务转变",
                "只记录病人的缴费流水账单",
                "仅替代药房打印药品标签"
              ],
              "answer": 1,
              "explain": "P12 与 P89 小结原文：电子病历是采用电子方式对医疗过程各个环节信息进行的记录；核心理念“被动记录→主动服务”。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P12",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "英文缩写 EHR、EPR、CPR 分别对应的术语是（　）。",
              "options": [
                "电子健康记录、电子病历（Electronic Patient Record）、计算机化的病人记录",
                "电子病历、电子健康记录、电子医疗保健记录",
                "电子医疗记录、电子健康记录、计算机化的病人记录",
                "电子健康记录、电子医疗记录、计算机化的病人记录"
              ],
              "answer": 0,
              "explain": "P13：EHR = Electronic Health Record（电子健康记录）；EPR = Electronic Patient Record（电子病历）；CPR = Computerized Patient Record（计算机化的病人记录）；另有 EMR = Electronic Medical Record。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P13",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在智慧医院六大子系统中，“以医嘱执行为依据”和“以病人全程关怀为中心”分别对应（　）。",
              "options": [
                "电子病历系统、决策支持系统",
                "收费管理系统、患者关系管理系统",
                "资源计划系统、管理与服务系统",
                "收费管理系统、决策支持系统"
              ],
              "answer": 1,
              "explain": "P16 六大子系统配对：收费管理系统以医嘱执行为依据；患者关系管理系统以病人全程关怀为中心；决策支持系统以医院科学评价为目标；资源计划系统以运营保障为目标；管理与服务系统以组织管理协调为方向；电子病历系统以电子病历为核心。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P16",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "关于我国电子病历与医院信息化建设，下列说法正确的有（　）。",
              "options": [
                "2009 年《中共中央国务院关于深化医药卫生体制改革的意见》与卫生部《电子病历基本规范》是重要政策推动",
                "医院信息化正由以业务为中心发展到以病人为中心",
                "电子病历的提出与异地会诊、远程医疗、第三方付费审核及成本控制需求有关",
                "医院信息化建设以完全取消电子病历、回归纸质为重点"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P10–P11 明确以电子病历为重点推进医院信息化建设，D 与课件主旨相反。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P10",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "请简述纸质病历的四大弊端，并说明电子病历相对纸质病历在功能上的根本转变。",
              "answerPoints": [
                "保存分散、难查找、易丢失、占用空间",
                "自由文本形式，字迹不清、内容不完整、意思模糊",
                "科学分析需转抄，易出现潜在错误；只能被动供决策参考，不能主动提醒警告建议",
                "根本转变：由纸质被动记录转为电子化的主动服务（主动质控提醒、合理用药警示与辅助决策）"
              ],
              "explain": "综合 P8 与 P12 原文。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P8",
              "freq": "中频",
              "level": "重点",
              "tested": "重点简答"
            }
          ]
        },
        {
          "title": "电子病历结构化设计、XML 数据存储与智能质控/合理用药",
          "summary": "电子病历遵循以病人为中心、以时间为顺序、以问题为核心、以病历书写规范为形式四大导向；数据按临床文档—文档段—数据组—数据元（值域约束）组织并用 XML 存储；智能模板纠错、合理用药/输液审查与 NLP 全流程质控保障安全。",
          "tags": [
            "电子病历",
            "结构化",
            "临床文档",
            "数据元",
            "值域",
            "XML",
            "根元素",
            "合理用药审查",
            "病历质控"
          ],
          "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P20–P50、P89",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第07讲智能医院信息系统与医院管理.pptx》，课件标题标识「第7章」（标题页见 P1，题名《智能医院信息系统与医院管理》），主讲教师：张文立；对应课程教学课次第 7 次「智能医院信息系统与医院管理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P20–P50。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第07讲智能医院信息系统与医院管理.pptx。本知识点正文严格依据该课堂课件整理。 电子病历结构化设计（本章重点）与数据标准到 AI 赋能部分；主要功能五项亦由 P89 小结明确给出；随堂多选见 P39。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、电子病历的主要内容、四大设计导向与功能"
            },
            {
              "type": "list",
              "items": [
                "**主要内容（P21）**：病人基本信息、病人主诉、简要病史、检查及检验结果、门诊诊断、处方信息、医嘱等，要求**全面、完整地记录医疗过程和结果**（P23）。",
                "**涉及的子系统与信息流动（P24）**：门诊医生工作站（门诊电子病历）、住院医生工作站（住院电子病历）、护士工作站（护理电子病历）、LIS 检验工作站、PACS 影像工作站、药房、手术、麻醉、输血工作站等；病人信息在各工作站之间流动。"
              ]
            },
            {
              "type": "table",
              "head": [
                "电子病历四大设计导向（P22）",
                "内涵解释（课件原文要点）"
              ],
              "rows": [
                [
                  "**以病人为中心**",
                  "以单个病人为单位：每个病人可以拥有不同医疗机构的诊疗记录，以及同一医疗机构多次的门诊和住院诊疗记录，**每一次诊疗记录为一个病历单元**"
                ],
                [
                  "**以时间为顺序**",
                  "为复杂的疾病信息组织提供一个**主轴**，便于信息的排序和表达"
                ],
                [
                  "**以问题为核心**",
                  "一次就诊以解决病人的一个主要疾病为中心，一份电子病历围绕这个主要问题（疾病）组织处理信息"
                ],
                [
                  "**以病历书写规范为形式**",
                  "为遵循病历书写规范，电子病历的大体架构模型沿用了纸质病历的外观和形式"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "电子病历的主要功能（P89 小结明确列出 5 项）",
              "text": "**医嘱处理、病历编辑、护理业务、治疗记录、病历浏览**。（P25 为系统界面展示页，核心功能条目以 P89 小结为准。）"
            },
            {
              "type": "p",
              "text": "**随堂多选（P39）**：A（主要内容含基本信息、主诉、病史、检查检验结果等）、B（四大设计导向：以病人为中心、以问题为核心、以时间为顺序、以病历书写规范为形式）、C（涉及医生、护士、检验等子系统，信息在各子系统流转）、D（数据类型含整数、实数、编码、自然语言等结构化或非结构化数据）——四项均有课件正文依据（见下文数据类型）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、电子病历数据类型与层次结构模型"
            },
            {
              "type": "p",
              "text": "**五大类信息与四步处理（P26）**：电子病历信息涵盖**患者个人信息、疾病演变信息、医疗行为信息、费用支付信息、仪器设备信息**。如何进行信息处理是电子病历构建最核心的部分，包含四个环节：**数据类型 → 数据结构化 → 数据存储 → 数据分析与利用**。"
            },
            {
              "type": "table",
              "head": [
                "变量类型（P27 原表）",
                "课件举例"
              ],
              "rows": [
                [
                  "整数",
                  "年龄、心跳/min、就诊次数"
                ],
                [
                  "实数",
                  "血压、体温（°C）"
                ],
                [
                  "编码",
                  "疾病（如 ICD 编码）、药物"
                ],
                [
                  "自然语言（非结构化）",
                  "病史、治疗过程描述"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**电子病历层次结构关系（P28–P32）**：用于规范描述电子病历数据的层次结构，即电子病历从**临床文档到数据元逐步分解**、或从**数据元聚合到临床文档**的关系。课件以“急诊病历”逐层展开："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 380\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"380\" fill=\"#f8fafc\"/><defs><marker id=\"bds18-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">电子病历数据层次分解示例：急诊病历（P28–P32 顺序图）</text><rect x=\"22.0\" y=\"42.0\" width=\"170.0\" height=\"60.0\" rx=\"8\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"76.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">临床文档（顶层）</text><rect x=\"200.0\" y=\"42.0\" width=\"458.0\" height=\"60.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"66.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">特定医疗服务活动（卫生事件）产生和记录的患者临床诊疗与指导干预信息数据</text><text x=\"212.0\" y=\"84.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">集合，如门（急）诊病历、住院病案首页、会诊记录 → 示例：急诊病历</text><rect x=\"22.0\" y=\"112.0\" width=\"170.0\" height=\"60.0\" rx=\"8\" fill=\"#0e7490\" stroke=\"#0e7490\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"146.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">文档段</text><rect x=\"200.0\" y=\"112.0\" width=\"458.0\" height=\"60.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"136.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">结构化临床文档可拆分为若干逻辑上的段，文档段一般由数据组组成并获得特定</text><text x=\"212.0\" y=\"154.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">定义 → 示例：体格检查</text><rect x=\"22.0\" y=\"182.0\" width=\"170.0\" height=\"48.0\" rx=\"8\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"210.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">数据组</text><rect x=\"200.0\" y=\"182.0\" width=\"458.0\" height=\"48.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"209.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">由若干数据元构成；可存在嵌套结构（大组含较小子数据组）→ 示例：生命体征</text><rect x=\"22.0\" y=\"240.0\" width=\"170.0\" height=\"60.0\" rx=\"8\" fill=\"#4338ca\" stroke=\"#4338ca\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"274.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">数据元（最小数据单元）</text><rect x=\"200.0\" y=\"240.0\" width=\"458.0\" height=\"60.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"264.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">通过定义、标识、表示和允许值等属性赋值的最小、不可再细分的数据单元 → </text><text x=\"212.0\" y=\"282.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">示例：呼吸、体温、血压（血压测量值）</text><rect x=\"22.0\" y=\"310.0\" width=\"170.0\" height=\"60.0\" rx=\"8\" fill=\"#6d28d9\" stroke=\"#6d28d9\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"344.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">值域（允许值约束）</text><rect x=\"200.0\" y=\"310.0\" width=\"458.0\" height=\"60.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"334.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">数据元的允许值由值域定义（规定可取值集合、范围与单位规范，约束数据元的</text><text x=\"212.0\" y=\"352.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">合法取值）</text></svg>",
              "caption": "电子病历数据层次分解示例：急诊病历（P28–P32 顺序图）"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、电子病历数据存储：XML 及其严格语法"
            },
            {
              "type": "p",
              "text": "**为什么用 XML（P33）**：XML（**extensible markup language**，**可扩展标记语言**）不仅是一种**标识语言**，还是一种**结构化描述语言**，可以**定义描述对象的结构**，因此**适合于电子病历的存储**。存储架构：业务系统数据库与“病历内容 XML”双向交互，上层支撑查询统计、查询浏览。"
            },
            {
              "type": "code",
              "text": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<病案首页 xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:noNamespaceSchemaLocation=\"file:///F:/python/Patient.xsd\">\n  <病案号 编号=\"01\"/>\n  <患者基本信息>\n    <姓名>张三</姓名>\n    <性别>男</性别>\n    <出生日期>1995-05-01</出生日期>\n  </患者基本信息>\n</病案首页>"
            },
            {
              "type": "p",
              "text": "上例为 P34 课件完整 XML 实例（<code><病案首页></code> 根元素带 XSD 模式文件约束引用，<code>编号=\"01\"</code> 演示元素属性写法，<code><姓名>张三</姓名></code> 为标签元素）。语法规则逐条对应 P35–P38："
            },
            {
              "type": "table",
              "head": [
                "语法规则",
                "正确写法与要点",
                "错误示例 / 易错点"
              ],
              "rows": [
                [
                  "**XML 声明**（P35）",
                  "文档第一行 <code><?xml version=\"1.0\" encoding=\"UTF-8\"?></code>：version 表示文档符合 XML 1.0 规范；encoding 为文档编码，**默认编码为 UTF-8（世界通用）**；中文环境也可指定国标编码 <code>encoding=\"GBK\"</code>",
                  "漏写引号或把声明放在非首行；混淆 UTF-8 与 GBK 编码导致中文乱码"
                ],
                [
                  "**根元素唯一**（P36）",
                  "根元素在 XML 文档里**有且只有一个**；根元素开始标签放在最前面（声明之后），结束标签放在最后面",
                  "把两个并列根元素直接放在顶层"
                ],
                [
                  "**元素命名规则**（P37）",
                  "名称可包含字母、数字或其他允许字符；**不能以数字或者标点符号开始**；**名称中不能包含空格**",
                  "<code>✓ <name></code>、<code><name1></code>；<code>✗ <1name></code>（数字开头）、<code><，name></code>（标点开头）、<code><n ame></code>（含空格）、<code><name%></code>（含非法符号 %）"
                ],
                [
                  "**正确嵌套**（P37）",
                  "内外标签严格成对嵌套：<code><patient><name>张三</name></patient></code>（√）",
                  "交叉闭合：<code><patient><name>张三</patient></name></code>（×）"
                ],
                [
                  "**空元素写法**（P38）",
                  "内容为空时可写 <code><name></name></code>、<code><name> </name></code>，或用**自闭合标签 <code><name/></code>**",
                  "写成 <code><name/></code> 后再补 <code></name></code> 破坏闭合"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、电子病历智能应用：模板纠错、合理用药与输液辅助"
            },
            {
              "type": "list",
              "items": [
                "**书写实时质控与模板辅助（P40–P42）**：实时检查**病历必填项是否漏填**（P40）；利用事前定义的个人/科室/医院病例模板可快捷动态复制，**3–5 分钟即可写完一份病历**（P41），同时强调“**限制雷同、智能逻辑纠错**、避免雷同的个人模板”。典型防错案例（P42）：**男病人个人史中出现女性专用名词**，系统弹窗提示“男病人个人史中有女性专用名词，请及时更正！”。",
                "**合理用药审查：把药理信息与病情/生理特征关联（P43–P48）**：不仅是药品间配伍审查，更重要的是**药理信息与电子病历中病情、生理特征的关联审核**。",
                "   – **年龄与药典关联（P44）**：如 15 岁患者自动触发“**25 岁以下禁用多巴丝肼片（胶囊）**”警告（自动将病人年龄与药典规定关联审查）。",
                "   – **生理特征审查（P45）**：登记病人女性生理（育龄、早孕、妊娠晚孕、围产期、哺乳期、月经期）、特殊工种（驾驶、高空作业等）、特殊治疗（化疗、透析、抗凝等）与过敏/饮食嗜好；医生下达用药医嘱时系统自动**审阅该病人信息**判断是否禁用，触发自动警示。",
                "   – **审查结果分类（P47–P48）**：分**禁用、慎用、不确定**三类灯号提示。课件 P48 审查报告实例：【药物禁忌症审查】硫酸阿托品针用于青光眼性白内障——**禁用**；【生理特征审查】布洛芬缓释胶囊用于孕妇——**禁用**；【重复给药审查】硫酸阿托品针重复给药——**请慎用**。报告顶部固定声明：“**本系统审查的结果仅供参考。请医师根据病情合理用药！**”",
                "**合理输液方案辅助（P46、P49）**：将**病情、用药与电子病历动态信息无缝结合**。根据病情“**先快后慢**”准确规定每组液体输入速度；依据**补液原因、脱水程度、体表面积**等因素自动提示**补液总量**；根据**脱水类型**确定**糖盐比例**；根据**酸中毒程度/类型**确定全日**补碱剂量**——变人工计算为自动计算，为医生提供输液辅助方案。",
                "**用药知识库支撑（P47）**：用药知识库提供药理说明书的详细对照，支持依药品说明书自行定义合理用药提示。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "五、基于医学 NLP 的全流程病历智能质控架构（P50）"
            },
            {
              "type": "table",
              "head": [
                "架构层（自下而上）",
                "核心组件（P50 图）"
              ],
              "rows": [
                [
                  "数据层（系统对接与集成）",
                  "对接医生工作站、电子病历系统、医嘱系统、检查系统、检验系统，完成数据集成"
                ],
                [
                  "数据处理层",
                  "数据标准化处理、半结构化数据储存、非结构化解析、数据转化处理"
                ],
                [
                  "工具层（AI 与医学 NLP 能力）",
                  "**AI 医学自然语言处理**、模型训练、**专业词典库、智能分词、关键词提取、语义分析、医学知识图谱、医学命名实体识别**、**质控规则库**、非结构化配置"
                ],
                [
                  "应用层（质控业务）",
                  "**运行病历实时质控、病历自动终末质控、人工审核**；**内涵质控 + 形式质控**；病案首页智能质控、医保智能审核"
                ]
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "电子病历四大设计导向中，“每一次诊疗记录为一个病历单元”主要体现（　）。",
              "options": [
                "以病人为中心",
                "以时间为顺序",
                "以问题为核心",
                "以病历书写规范为形式"
              ],
              "answer": 0,
              "explain": "P22：以病人为中心强调以单个病人为单位，可拥有不同机构及多次门诊住院记录，每一次诊疗记录为一个病历单元。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P22",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "按电子病历层次结构（急诊病历示例），下列从顶层到最底层数据单元的分解顺序正确的是（　）。",
              "options": [
                "临床文档 → 文档段 → 数据组 → 数据元",
                "数据元 → 数据组 → 文档段 → 临床文档",
                "文档段 → 临床文档 → 数据元 → 数据组",
                "临床文档 → 数据元 → 文档段 → 数据组"
              ],
              "answer": 0,
              "explain": "P28–P31：临床文档（急诊病历）→ 文档段（体格检查）→ 数据组（生命体征）→ 数据元（呼吸、体温、血压）；数据元最小不可再分，其允许值由值域定义。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P28",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于“数据元”和“值域”，下列说法正确的是（　）。",
              "options": [
                "数据元是顶层文档集合，值域是一份完整病历",
                "数据元是最小不可再细分的数据单元（通过定义、标识、表示、允许值等属性赋值），其允许值由值域定义",
                "数据组不能再包含子数据组",
                "值域与数据元取值范围无关"
              ],
              "answer": 1,
              "explain": "P30 数据组可嵌套子数据组；P31 数据元最小不可再分；P32 数据元的允许值由值域定义。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P31",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "在一个合法 XML 文档中可以有多个并列的根元素，且元素标签名称可以以数字“1”开头（如 <1name>）。",
              "answer": false,
              "explain": "错误。P36 规定根元素有且只有一个；P37 规定名称不能以数字或标点符号开始、不能包含空格（<1name> 为错误示例）。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P36",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "下列 XML 片段中，语法正确的是（　）。",
              "options": [
                "<patient><name>张三</patient></name>",
                "<patient><name>张三</name></patient>",
                "<1patient><name>张三</name></1patient>",
                "<patient name><n ame>张三</n ame></patient>"
              ],
              "answer": 1,
              "explain": "B 严格嵌套、命名合法（对应 P37 正确示例）；A 交叉闭合错误，C 数字开头错误，D 标签名含空格错误。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P37",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "某男性患者在“个人史”中粘贴了含女性月经史模板的文本，EMR 弹出提示“男病人个人史中有女性专用名词，请及时更正！”。这属于（　）。",
              "options": [
                "LIS 危急值报告",
                "病历书写中的智能逻辑纠错与模板复制监控",
                "医学影像配准",
                "物联网资产定位"
              ],
              "answer": 1,
              "explain": "P41–P42：模板复制可 3–5 分钟写完病历，但需限制雷同、智能逻辑纠错与监控模板复制（典型男女生理特征冲突弹窗）。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P42",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "关于电子病历合理用药与输液审查，下列说法正确的有（　）。",
              "options": [
                "年龄审查可将病人年龄与药典规定关联，如提示 25 岁以下禁用多巴丝肼片",
                "生理特征审查可识别孕妇使用布洛芬缓释胶囊为禁用",
                "合理输液审查可根据补液原因、脱水程度、体表面积提示补液总量，按脱水类型定糖盐比例、按酸中毒定补碱量",
                "系统审查报告具有绝对法律效力，医生必须无条件照做，仅供自动执行而非参考"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P48 报告明确声明“本系统审查的结果仅供参考。请医师根据病情合理用药！”，D 错误。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P44",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "按 P89 小结，电子病历的主要功能包括医嘱处理、病历编辑、护理业务、____和____；病历质控中实时运行病历质控与自动终末质控属于架构的____层。",
              "answerPoints": [
                "第 1 空：治疗记录",
                "第 2 空：病历浏览",
                "第 3 空：应用"
              ],
              "explain": "前两项见 P89 小结；实时与终末质控在 P50 架构图最上方应用层。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P89",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "临床检验系统（LIS）与医学影像信息系统",
          "summary": "LIS 实现检验信息电子化与自动化，覆盖检验申请到报告发布全流程及分析前/中/后质量控制；医学影像数据占医院数据 80% 以上，其影像链与智能辅助诊断系统正推动临床精准化。",
          "tags": [
            "LIS",
            "临床检验系统",
            "生物安全等级",
            "危急值提醒",
            "cobas infinity",
            "医学影像信息系统",
            "影像链"
          ],
          "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P51–P65、P89",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第07讲智能医院信息系统与医院管理.pptx》，课件标题标识「第7章」（标题页见 P1，题名《智能医院信息系统与医院管理》），主讲教师：张文立；对应课程教学课次第 7 次「智能医院信息系统与医院管理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P51–P65。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第07讲智能医院信息系统与医院管理.pptx。本知识点正文严格依据该课堂课件整理。 临床检验系统（4）与医学影像信息系统（5）部分；LIS 定义亦见 P89 小结。P62 为放射医师阅片场景图（已读图确认）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、临床检验系统 LIS 的定义与业务全流程"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "LIS 定义（P52 原文，必背）",
              "text": "临床检验系统（**Laboratory Information System，LIS**）是一个能实现**检验信息电子化、检验信息管理自动化**的网络系统，其主要功能是将检验的实验仪器传出的检验数据经分析后，**生成检验报告**，通过**网络存储在数据库中**，使医生能够方便、及时地看到患者的检验结果。效果：使医疗检验的步骤**更有条理、效率更高、检验结果更可靠**。"
            },
            {
              "type": "p",
              "text": "**检验业务六步主流程（P53）**："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 216\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"216\" fill=\"#f8fafc\"/><defs><marker id=\"bds19-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">临床检验六步基本流程（P53 原图顺序）</text><rect x=\"22.0\" y=\"46.0\" width=\"196.0\" height=\"58.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"79.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 检验申请</text><rect x=\"242.0\" y=\"46.0\" width=\"196.0\" height=\"58.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"79.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 提取样本</text><rect x=\"462.0\" y=\"46.0\" width=\"196.0\" height=\"58.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"79.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ 标本流转</text><rect x=\"22.0\" y=\"142.0\" width=\"196.0\" height=\"58.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"175.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">④ 分析样本</text><rect x=\"242.0\" y=\"142.0\" width=\"196.0\" height=\"58.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"175.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">⑤ 报告审核</text><rect x=\"462.0\" y=\"142.0\" width=\"196.0\" height=\"58.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"175.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">⑥ 发布报告</text><line x1=\"220.0\" y1=\"75.0\" x2=\"240.0\" y2=\"75.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds19-arr)\"/><line x1=\"440.0\" y1=\"75.0\" x2=\"460.0\" y2=\"75.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds19-arr)\"/><path d=\"M 560.0 106.0 L 560.0 123.0 L 120.0 123.0 L 120.0 139.0\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds19-arr)\"/><line x1=\"220.0\" y1=\"171.0\" x2=\"240.0\" y2=\"171.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds19-arr)\"/><line x1=\"440.0\" y1=\"171.0\" x2=\"460.0\" y2=\"171.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds19-arr)\"/></svg>",
              "caption": "临床检验六步基本流程（P53 原图顺序）"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、实验室管理与智能质量控制（分析前、分析中、分析后）"
            },
            {
              "type": "p",
              "text": "**实验室日常管理三大块（P54）**：① **环境管理**——实验室生物安全等级（P1 / P2 / P3 / P4）、温度、湿度、空气指数监测；② **人员管理**——技师、技工、管理人员；③ **物资管理**——仪器、耗材、样品。"
            },
            {
              "type": "p",
              "text": "**检验过程辅助和质量控制智能一体化（P55–P56）**：依托**临床检验知识库系统**，追求“**全方位、全流程、全自动、高可靠、标准化、智能化、人性化**”七个特征，覆盖检验三阶段："
            },
            {
              "type": "table",
              "head": [
                "阶段",
                "智能检验辅助与质控环节（P56 原列）"
              ],
              "rows": [
                [
                  "**分析前过程**",
                  "智能检验申请、辅助样本采集、智能提醒提示、智能标本流转"
                ],
                [
                  "**分析中过程**",
                  "标本审核、实验测定、智能化分析、**智能质量控制**、流程监控、环境设备监控"
                ],
                [
                  "**分析后过程**",
                  "**智能报告审核**、报告发布、**危急值提醒**、临床利用、**临床反馈交互**"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、检验领域 AI 落地案例"
            },
            {
              "type": "table",
              "head": [
                "案例名称与来源",
                "系统架构链路（P57–P58 原生框图）",
                "功能价值"
              ],
              "rows": [
                [
                  "**检验报告智能解读系统**（P57）",
                  "LIS 数据库 → **NLP 引擎** → **医学知识图谱** → **AI 决策引擎** → **临床预警系统**",
                  "不仅给出数值高低箭头，还结合自然语言处理与医学知识图谱理解指标组合意义，辅助临床预警"
                ],
                [
                  "**检验全过程质控 AI**（罗氏诊断 **cobas® infinity**，P58）",
                  "仪器质控数据 → **异常波动检测 LSTM 模型** → **根因分析引擎** → **自动校准指令**",
                  "利用时序深度学习模型 LSTM 捕捉仪器质控数据的异常漂移/波动，自动分析根因并下发校准指令，把被动发现误差变成主动质控"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、医学影像信息系统"
            },
            {
              "type": "list",
              "items": [
                "**数据体量地位（P60）**：医学影像数据（**病理图像、CT 图像、MRI 图像、PET/CT 图像**等）在整个医疗系统中占据 **80% 以上**，是医院数据资产的主体。",
                "**影像链五大环节（P61）**：围绕“**图像获取 → 处理分析 → 存储/管理 → 网络传输与显示 → 分析解释**”闭环展开——对应原始图像和信号的**数据获取**、图像和信号的**数据处理与分析**、图像**存储与管理**、**网络传输**与**显示**以及临床**解释**（P62 配图为放射科医师在多显示器阅片工作站阅片诊断场景）。"
              ]
            },
            {
              "type": "p",
              "text": "**医学影像智能辅助诊断实例（P63–P64）**："
            },
            {
              "type": "list",
              "items": [
                "**基于 CT 影像的医学影像智能辅助诊断系统（P63）**：文献 *Cell*. 2020 Jun 11;181(6):1423-1433.e11（doi: 10.1016/j.cell.2020.04.045），基于 **4154 名患者、总计五十多万份**临床影像学大数据。模型解释图（SHAP 特征贡献方向示意）显示多模态指标协同参与输出判断：血钠 Na⁺↓、血氧分压 PaO₂↓、病灶比例（Lesion ratio）↑、磨玻璃影比例（GGO ratio）↑、C 反应蛋白 CRP↑、实变比例（Consolid ratio）↑、间接胆红素 IBIL↓、实变密度↓，以及血钾 K⁺↓、淋巴细胞 LY 变化、中性粒/淋巴比值 NEUT/LY↓ 等实验室指标与影像特征联合输入。",
                "**联影“智能天眼”与联影智能新冠肺炎智能辅助分析系统（P64）**：实现肺部各肺叶/肺段病灶累及比例自动定量测量（界面列出各肺叶病灶体积百分比与总体积测量），辅助疫情期大批量胸部 CT 快速定量评估与随访对比。"
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "开放性讨论：人工智能向临床推进的最大阻碍（P65 投票单选页）",
              "text": "课件给出四个投票选项维度，无唯一标准答案，考察对医学 AI 转化障碍的系统理解：**A** 模型泛化能力与可靠性、“黑箱”问题与可解释性；**B** 数据标准化与异质性的矛盾，隐私、安全与伦理；**C** 临床整合与工作流的挑战；**D** 监管与审批的挑战。四方面共同制约 AI 从算法指标走向常规临床。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "临床检验系统（LIS）的核心功能与定义是（　）。",
              "options": [
                "主要负责医院财务收费核算",
                "实现检验信息电子化与管理自动化的网络系统，将实验仪器检验数据经分析生成检验报告存入数据库供医生及时查看",
                "专门负责停车场车辆调度",
                "仅存储静态 Word 文档而不连接检验仪器"
              ],
              "answer": 1,
              "explain": "P52 与 P89 小结原文：LIS 是实现检验信息电子化、检验信息管理自动化的网络系统。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P52",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "按课件 P53 的检验业务流程顺序，排列正确的是（　）。",
              "options": [
                "检验申请 → 提取样本 → 标本流转 → 分析样本 → 报告审核 → 发布报告",
                "提取样本 → 检验申请 → 发布报告 → 标本流转 → 分析样本 → 报告审核",
                "报告审核 → 检验申请 → 提取样本 → 发布报告 → 标本流转 → 分析样本",
                "检验申请 → 分析样本 → 提取样本 → 标本流转 → 发布报告 → 报告审核"
              ],
              "answer": 0,
              "explain": "P53 六个方框顺序依次为检验申请、提取样本、标本流转、分析样本、报告审核、发布报告。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P53",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "LIS 分析后过程的智能化环节包括（　）。",
              "options": [
                "智能报告审核",
                "报告发布与危急值提醒",
                "临床利用与临床反馈交互",
                "随机修改检验测定原始数值"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P56 分析后过程包含智能报告审核、报告发布、危急值提醒、临床利用、临床反馈交互；D 严重违背检验真实性原则且非课件内容。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P56",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "实验室生物安全管理中常见的 P1、P2、P3、P4 分级属于实验室哪方面的管理指标（　）。",
              "options": [
                "环境管理（实验室生物安全等级）",
                "人员考勤管理",
                "物资耗材价格管理",
                "患者挂号管理"
              ],
              "answer": 0,
              "explain": "P54 将 P1/P2/P3/P4 生物安全等级与温度、湿度、空气指数共同列在“环境管理”项下。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P54",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "罗氏诊断 cobas® infinity 检验全过程质控 AI 的处理链路是（　）。",
              "options": [
                "仪器质控数据 → 异常波动检测 LSTM 模型 → 根因分析引擎 → 自动校准指令",
                "病人病历 → Word 模板 → 人工打印 → 归档",
                "CT 图像 → 手动画框 → 收费",
                "医嘱系统 → 排班表 → 门禁控制"
              ],
              "answer": 0,
              "explain": "P58 原生流程图四个节点依次为：仪器质控数据、异常波动检测 LSTM 模型、根因分析引擎、自动校准指令。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P58",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "关于医学影像数据及其影像链，下列说法正确的是（　）。",
              "options": [
                "医学影像数据仅占医院数据量的 1% 左右",
                "病理图像、CT、MRI、PET/CT 等医学影像数据在整个医疗系统中占据 80% 以上",
                "影像链只包含拍片和打印胶片，不涉及存储传输与分析",
                "医学影像信息系统与检验 LIS 是同一个系统，不能区分"
              ],
              "answer": 1,
              "explain": "P60 明确“医学影像数据在整个医疗系统中占据 80% 以上”；影像链含获取、处理分析、存储管理、网络传输显示与分析解释（P61）。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P60",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "检验报告智能解读系统链路（P57）：LIS 数据库 → ____引擎 → 医学____ → AI 决策引擎 → 临床预警系统。",
              "answerPoints": [
                "第 1 空：NLP（自然语言处理）",
                "第 2 空：知识图谱"
              ],
              "explain": "P57 五个原生节点：LIS 数据库、NLP 引擎、医学知识图谱、AI 决策引擎、临床预警系统。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P57",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "课件 P65 关于“人工智能向临床推进的最大阻碍”投票列出的挑战维度包括（　）。",
              "options": [
                "模型泛化能力与可靠性、黑箱与可解释性",
                "数据标准化与异质性矛盾、隐私安全与伦理",
                "临床整合与工作流挑战",
                "监管与审批挑战"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "四个选项 A–D 正是课件列出的四类主要阻碍维度（该页为投票讨论页，四者皆属现实挑战）。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P65",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "智慧医疗核心技术与人工智能电子病历应用",
          "summary": "智慧医疗融合云计算、大数据、物联网、移动互联网与 AI 服务全生命周期健康管理；AI 电子病历涵盖病历处理引擎结构化抽取、医生确认闭环的病历生成与智能质控辅助决策系统架构。",
          "tags": [
            "智慧医疗",
            "智慧医院场景",
            "AI电子病历",
            "CRF",
            "语音转写",
            "医生确认",
            "预问诊"
          ],
          "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P67–P73",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第07讲智能医院信息系统与医院管理.pptx》，课件标题标识「第7章」（标题页见 P1，题名《智能医院信息系统与医院管理》），主讲教师：张文立；对应课程教学课次第 7 次「智能医院信息系统与医院管理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P67–P73。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第07讲智能医院信息系统与医院管理.pptx。本知识点正文严格依据该课堂课件整理。 智慧医院核心技术之“1. 人工智能与智慧医疗”部分；P70–P73 为架构与流程图页，已结合图片文字识别完整读取。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、智慧医疗的内涵与六大建设场景"
            },
            {
              "type": "p",
              "text": "**智慧医疗定义（P67 原文）**：利用**云计算、大数据、物联网、移动互联网和人工智能**等新一代信息技术，**深度融入诊疗和全生命周期健康管理过程**，以**患者为中心**，极大地提升医疗服务**效率、能力和质量**，提供更加**安全、高效和便捷**的医疗服务和健康管理。"
            },
            {
              "type": "p",
              "text": "**六大智慧医疗场景（P68 图）**：围绕门诊、住院与全周期就医链条划分为**智慧门诊、智慧急诊、智慧药房、智慧病区、智慧手术室、智慧医技**六大板块："
            },
            {
              "type": "table",
              "head": [
                "智慧场景",
                "建设目标（P68 图内说明文字整理）"
              ],
              "rows": [
                [
                  "**智慧门诊**",
                  "以患者为中心，建立线上、线下相融合的门诊就医服务体系和安全保障体系，最大限度整合门诊诊疗资源"
                ],
                [
                  "**智慧急诊**",
                  "实现对患者急诊、急救的**院前联动、院中全程监护及院后随访**全程管理，围绕急诊急救主线建立医、护、患多角色协同"
                ],
                [
                  "**智慧药房**",
                  "围绕住院/门诊患者用药需求，运用**现代物流思想**建立**药品供应链体系**，实现药品储存、调配、发放全过程管理"
                ],
                [
                  "**智慧病区**",
                  "围绕住院诊疗全过程，以医、护、患者等不同角色需求为业务主线，以医疗安全为核心建立闭环管理体系"
                ],
                [
                  "**智慧手术室**",
                  "实现对手术患者、主刀医生等围手术全过程、各节点**可追溯的闭环管理**；建立智能化手术保障体系，实现手术室人力、物资等安全管理与高效运营"
                ],
                [
                  "**智慧医技**",
                  "作为医技检查检验协同板块，支撑检查检验流程信息化协同（与智慧门诊、病区共享诊疗信息）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、AI 电子病历大模型技术栈与病历处理引擎（P69–P70）"
            },
            {
              "type": "p",
              "text": "**AI 电子病历总体技术链路（P69）**：以医疗数据源（电子病历系统、OA 办公数据、医疗影像等）为基础，调用三类 AI 核心能力——**自然语言处理（NLP：信息提取、语义分析）**、**AI 图像处理与医疗影像 AI（图像分析）**、**语音转写**，结合预训练大模型，最终输出**电子病历生成、报告生成、方案推荐**等智能服务。"
            },
            {
              "type": "p",
              "text": "**AI 病历处理引擎（P70）**：面向已有的病历数据集合，通过**语言层级建构**与**自然语言处理**，在**知识库/词库维护**与 **CRF（条件随机场）规则制定**的支撑下完成**结构化抽取**（把非结构化自由文本病历中的关键临床实体与字段转为结构化数据）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、AI 电子病历生成流程：人机协同闭环（P71 重点图）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 212\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"212\" fill=\"#f8fafc\"/><defs><marker id=\"bds20-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">AI 电子病历生成流程（据 P71 流程图整理）</text><rect x=\"22.0\" y=\"46.0\" width=\"108.0\" height=\"150.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"76.0\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">历史病历作为</text><text x=\"76.0\" y=\"100.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">训练语料</text><text x=\"76.0\" y=\"120.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">用历史病历训练</text><text x=\"76.0\" y=\"136.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">语言模型；历史</text><text x=\"76.0\" y=\"152.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">病历另作参照语</text><text x=\"76.0\" y=\"168.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">料</text><rect x=\"154.0\" y=\"46.0\" width=\"108.0\" height=\"150.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"208.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">患者就诊多源</text><text x=\"208.0\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">信息采集</text><text x=\"208.0\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">门诊语音自助：</text><text x=\"208.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">患者语音转写、</text><text x=\"208.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">患者自述（现病</text><text x=\"208.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">史、既往史）信</text><text x=\"208.0\" y=\"176.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">息抽取</text><rect x=\"286.0\" y=\"46.0\" width=\"108.0\" height=\"150.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"90.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">语言模型生成</text><text x=\"340.0\" y=\"108.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">病历初稿</text><text x=\"340.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">结合抽取信息与</text><text x=\"340.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">训练语料自动生</text><text x=\"340.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">成病历草稿</text><rect x=\"418.0\" y=\"46.0\" width=\"108.0\" height=\"150.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"472.0\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">医生确认与提</text><text x=\"472.0\" y=\"100.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">示修改</text><text x=\"472.0\" y=\"120.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">医生审核确认（</text><text x=\"472.0\" y=\"136.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">或提示模型修改</text><text x=\"472.0\" y=\"152.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">），不是全自动</text><text x=\"472.0\" y=\"168.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">无人签发</text><rect x=\"550.0\" y=\"46.0\" width=\"108.0\" height=\"150.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"604.0\" y=\"90.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">输出质控合规</text><text x=\"604.0\" y=\"108.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">病历</text><text x=\"604.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">形成符合病历书</text><text x=\"604.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">写规范与质控要</text><text x=\"604.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">求的最终病历</text><line x1=\"132.0\" y1=\"121.0\" x2=\"152.0\" y2=\"121.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds20-arr)\"/><line x1=\"264.0\" y1=\"121.0\" x2=\"284.0\" y2=\"121.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds20-arr)\"/><line x1=\"396.0\" y1=\"121.0\" x2=\"416.0\" y2=\"121.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds20-arr)\"/><line x1=\"528.0\" y1=\"121.0\" x2=\"548.0\" y2=\"121.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds20-arr)\"/></svg>",
              "caption": "AI 电子病历生成流程（据 P71 流程图整理）"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "医学生必须把握的要点",
              "text": "AI 病历生成流程中明确设置了“**医生确认**”与“**质控合规病历**”环节——AI 负责把患者自述、语音与抽取信息快速起草成文，**最终病历质量、医学准确性与法律责任的把关人是医生**。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、AI 电子病历系统架构与线上线下智慧就医（P72–P73）"
            },
            {
              "type": "table",
              "head": [
                "P72 系统架构维度",
                "主要组成模块"
              ],
              "rows": [
                [
                  "多端接入入口",
                  "**患者端**：支付宝小程序、微信小程序、微信公众号、智能自助机、互联网医院等；**医护端**：医护工作站、APP"
                ],
                [
                  "患者服务与病历管理（左上/中上模块）",
                  "病人管理/患者管理、患者 360 视图、病历调阅、病历管理、病案管理、归档管理"
                ],
                [
                  "AI 病历管理与智能质控",
                  "智能病历生成、病历录入、**病历智能质控（实时质控引擎、终末质控报告）**、模板管理、病历时效管理"
                ],
                [
                  "临床辅助与决策",
                  "AI 辅助诊断、临床路径管理、智能健康助手、病程预测模型、用药安全预警"
                ],
                [
                  "运营管理与统计分析",
                  "参数设置、统计分析（患者统计分析、病历统计、病案统计、质控统计）、文书管理/护理文书/文书记录查询核签、工作排班（工作时间表、班次管理）、回访管理、用户/角色/权限/岗位管理"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**线上线下融合的智慧就医（P73 图）**："
            },
            {
              "type": "list",
              "items": [
                "**线下**：智慧就医（**自助机、机器人**）提供分诊、挂号缴费、院内**导航**与导诊服务；",
                "**线上**：基于**移动端平台化**开展**预问诊**（根据患者的症状给出病症分析）与**诊前病史采集**，以及**院外咨询**；",
                "**诊后与持续健康管理**：智能随访（定期对患者进行病情跟踪）、**满意度调查**贯穿服务评价闭环。"
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "智慧医疗定义中强调的新一代信息技术组合不包括（　）。",
              "options": [
                "云计算、大数据",
                "物联网、移动互联网",
                "人工智能",
                "手工算盘与纸质台账（无信息技术）"
              ],
              "answer": 3,
              "explain": "P67 明确列举云计算、大数据、物联网、移动互联网和人工智能等新一代信息技术。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P67",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "智慧医疗的六大场景板块（P68）包括（　）。",
              "options": [
                "智慧门诊、智慧急诊",
                "智慧药房、智慧病区",
                "智慧手术室、智慧医技",
                "智慧停车场、智慧食堂"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P68 六标签：智慧门诊、智慧急诊、智慧药房、智慧病区、智慧手术室、智慧医技。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P68",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "AI 电子病历生成流程是“患者语音/自述 → 语言模型直接生成最终病历归档”，中间不需要医生确认。",
              "answer": false,
              "explain": "错误。P71 流程明确包含“医生确认 → 提示修改（循环）→ 质控合规病历”环节，医生确认是必经质量控制点。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P71",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 AI 病历处理引擎（P70）中，支撑非结构化病历完成“结构化抽取”的规则与知识基础是（　）。",
              "options": [
                "知识库/词库维护与 CRF（条件随机场）规则制定",
                "仅依赖随机字符串切割，无任何规则与知识",
                "只使用 Excel 表格筛选",
                "只做图像二值化"
              ],
              "answer": 0,
              "explain": "P70 图中 AI 病历处理引擎由病历数据集合经语言层级建构、自然语言处理，结合知识库词库维护与 CRF 规则制定完成结构化抽取。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P70",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "关于线上线下融合智慧就医（P73），“根据患者的症状给出病症分析”对应的线上环节是（　）。",
              "options": [
                "预问诊",
                "智能随访",
                "满意度调查",
                "出口管理"
              ],
              "answer": 0,
              "explain": "P73 图中线上预问诊括注“根据患者的症状给出病症分析”；智能随访括注为“定期对患者进行病情跟踪”。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P73",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "AI 电子病历技术栈（P69）中，把患者语音转换为文字依靠的是____技术；对文本进行语义理解依靠的是自然语言处理（____）中的信息提取与语义分析。",
              "answerPoints": [
                "第 1 空：语音转写",
                "第 2 空：NLP"
              ],
              "explain": "P69 图列出语音转写、NLP（信息提取、语义分析）、AI 图像处理与预训练大模型。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P69",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "AI 电子病历系统架构（P72）中的“临床辅助与决策”相关功能包括（　）。",
              "options": [
                "AI 辅助诊断、临床路径管理",
                "智能健康助手、病程预测模型",
                "用药安全预警",
                "医院停车场计费规则设置"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P72 中部“临床辅助与决策”域列出 AI 辅助诊断、临床路径管理、智能健康助手、病程预测模型、用药安全预警等。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P72",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "医疗物联网（IoMT）、智能安保与医院信息化未来趋势",
          "summary": "医疗物联网实现医疗要素互联互通，按物联终端、感知接入、网络回传、平台与应用五层组织，支撑婴儿守护、生命体征、输液、资产、智慧 ICU 与配送机器人；智能安保依托人脸识别防范号贩子与医闹；未来将向未病预警发展并应对数据整合、分析与隐私挑战。",
          "tags": [
            "医疗物联网",
            "IoMT",
            "五层架构",
            "RFID",
            "智慧ICU",
            "配送机器人",
            "智能安保",
            "未病预警",
            "隐私安全"
          ],
          "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P74–P89、P89",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第07讲智能医院信息系统与医院管理.pptx》，课件标题标识「第7章」（标题页见 P1，题名《智能医院信息系统与医院管理》），主讲教师：张文立；对应课程教学课次第 7 次「智能医院信息系统与医院管理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P74–P89。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第07讲智能医院信息系统与医院管理.pptx。本知识点正文严格依据该课堂课件整理。 智慧医院核心技术之 2.医疗物联网、3.智能安保、4/5.未来发展趋势与小结部分；P75 层级架构图已读原图核对。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、医疗物联网（IoMT）定义与五层参考架构"
            },
            {
              "type": "p",
              "text": "**医疗物联网定义（P74 原文）**：医疗物联网（**IoMT，Internet of Medical Things**）是物联网的细分场景，是物联网延伸到医疗场景下，通过**物联感知和通信技术**，将各类**传感器、执行器、基础设施、医疗设备、各类智能化终端或装备**与**医院信息系统**联接在一起，实现医疗数据**采集、传输、处理、分析及应用**，以满足医疗服务和医院运营为目标的**人与物、物与物通信**的网络。"
            },
            {
              "type": "p",
              "text": "**核心价值（P74 师备注）**：使医疗设备、智能终端、医疗基础设施等医疗生产要素互联互通，实现“**万物感知、万物互联、万物智能**”，彻底消除“**信息孤岛**”和“**数据碎片化**”，大幅提高医护工作效率、医院科研水平以及病患就医体验。"
            },
            {
              "type": "p",
              "text": "**五层架构与神经系统比喻一一对应（P75 原图核对）**："
            },
            {
              "type": "table",
              "head": [
                "自底向上层级",
                "神经比喻（P75 左侧标注）",
                "组成与代表设备（P75 原图）"
              ],
              "rows": [
                [
                  "**物联终端层**",
                  "**末端传感**",
                  "Wi-Fi 类：呼吸机＋CPE；蓝牙类：婴儿手环、母亲手环、医废垃圾桶；RFID 类：输液检测、资产标签、智能床卡"
                ],
                [
                  "**边缘网关 & 感知接入层**",
                  "**神经末梢**",
                  "Wi-Fi 6 物联融合 AP、边缘数据采集网关（负责近端接入与协议转换/边缘采集）"
                ],
                [
                  "**网络回传层**",
                  "**神经网络**",
                  "基础网络设备：接入交换机、汇聚交换机、核心交换机、WLAN AC 控制器（原图文字 WALN AC 为 WLAN 笔误）；支持**全无线连接 WiFi6 CPE** 与**无线物联融合接入—双发选收**（P76）"
                ],
                [
                  "**平台层**",
                  "**神经中枢**",
                  "**联结使能平台**：物联管理、网络管理、安全管理"
                ],
                [
                  "**应用层**",
                  "**大脑**",
                  "医疗业务系统（HIS、EMR 等）与物联医疗应用（**智慧 ICU、资产管理、输液监护**等）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、医疗物联网六大临床应用场景（P77–P83）"
            },
            {
              "type": "table",
              "head": [
                "场景",
                "核心设备与数据流",
                "智能化功能要点"
              ],
              "rows": [
                [
                  "**婴儿守护**（P77）",
                  "婴儿手环、母亲手环、RFID、物联网 AP、出口监视器、声光报警器、门禁系统",
                  "正常情况做**定位管理**与出口管理；非正常情况（如未经授权抱离/靠近出口）触发**告警管理、声光报警与门禁联动**，防止婴儿错抱与被盗"
                ],
                [
                  "**生命体征监测**（P78）",
                  "物联网传感器、患者腕表、呼叫单元、体温贴（柔性体温传感器＋温度显示中继）、血氧指环、床头 LED 屏、护理看板",
                  "连续采集体温、血氧饱和度 SpO₂、无创血压 NIBP、心电 ECG 等体征数据，经物联网 AP 上传至监护平台与护理看板，异常自动报警"
                ],
                [
                  "**输液监测**（P79）",
                  "输液监护器（RFID/传感）、呼叫单元 → 物联网 AP → 输液管理系统 → 监控看板与医护腕表",
                  "自动收集输液信息（余量/滴速/状态），患者呼叫或输液异常时实时推送到护士监控看板与移动医护腕表"
                ],
                [
                  "**资产管理**（P80）",
                  "易耗资产（口罩、药水配扫码枪）、普通资产（RFID 标签）、贵重/大型资产（氧气瓶配 RFID 有源标签、核磁共振等大型设备配电磁标签）",
                  "自动**资产盘点**与**资产位置**追踪；对贵重/特种设备异常移动触发**安全异常警告**"
                ],
                [
                  "**智慧 ICU**（P81）",
                  "床边呼吸机、血气机、输液泵、心电监护仪、体征手环、心电监护背夹 → 融合射频 RF 拓展卡、Wi-Fi 6 CPE、边缘数据采集网关 → 边缘计算节点 → 医疗数据采集平台 / 电子病历 / 中央监护站 / AI 科研创新平台（AI 分析引擎）",
                  "突破设备厂商接口壁垒实现床旁多参数设备数据统一采集（边缘计算预处理），支撑数据中心体征监控、电子病历自动记录与 **AI 辅助诊疗**"
                ],
                [
                  "**手术室配送机器人**（P82–P83，钛米 TMiRob）",
                  "多种传感器、预先构建的数字地图、手术室与二级库房平板电脑、二维条码扫描箱体、指纹/胸卡识别模块、HIS 与机器人调度接口、自动充电桩",
                  "① **导航**：无需任何辅助标记，借数字地图自动规划路线自主移动；② **避障**：传感器识别并灵巧避开病床、推车等障碍，绕开后重新规划路线；③ **操作与安全**：运输物品与当次手术绑定，只有指定库管和护士经**指纹或胸卡**才能取送；耗材经**二维条码扫描放入箱体**保证正确性；④ **系统对接**：与医院 HIS 及机器人调度系统对接实现下单配送；⑤ **自动充电**：完成任务后自动返回充电区等待新任务"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、医院智能安保（P84–P86）"
            },
            {
              "type": "p",
              "text": "**传统医院安保四大痛点（P84）**：安保系统之间互相割裂、联动难（关联弱）；纯人工监控效果差、传统考勤难判离岗（纯人工）；设备厂家型号多、统一维护难（维护难）；整体安防联动薄弱。由此引出四个管理问题：安保/护工人员有没有擅离职守？紧急时候如何快速调度？如何有效预防医闹人员？重要区域安保人员是否定时定点巡逻？"
            },
            {
              "type": "table",
              "head": [
                "人脸识别安保应用",
                "工作机制（P85–P86）"
              ],
              "rows": [
                [
                  "**打击“号贩子”**（P85）",
                  "当经常在医院周边倒号的人进入监控范围时，系统立即识别出来；医院安保人员及时劝阻和驱离，违法行为严重的由公安部门介入"
                ],
                [
                  "**防范“医闹”与黑名单预警**（P85）",
                  "在各出入口部署高清人脸识别相机、出入口控制和报警系统；当“医闹前科”人员进入监控范围，系统自动识别并与“黑名单”库比对，确认后自动报警通知保安处理。依托大数据、云计算实现系统联动，在**事前防范、事中处理、事后取证**三环节提升应急处理能力"
                ],
                [
                  "**重点区域与病区安全**（P86）",
                  "库房、医疗器械库房、材料科等重要区域需“**刷脸**”验证才能开门/通行；同时用于探视者管理与病区安全保障"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、未来趋势：“未病预警”与三大挑战（P87–P88）"
            },
            {
              "type": "p",
              "text": "**大数据“未”病预警架构（P87 图）**：可穿戴式设备（课件例举 Bodymedia、Withings、ihealth 等健康监测硬件品牌）连续采集体征 → 数据汇总/分发 → **云存储** → 经**云计算**处理连续体征数据 → 数据分析平台深度分析 → **数据分析后处置（未病预警、辅助决策）** → 服务于**医院、体检中心、医疗保险公司、养老院、社区防控**等多类主体，实现从“治已病”向“防未病”的健康管理模式转变。"
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "智慧医疗面临的三大挑战（P88 原文，简答题考点）",
              "text": "① **数据整合难**：医疗活动每天产生大量数据，来源广、内容多样，既涵盖结构化数据，又具有图形、图像、视频等非结构化数据；② **大数据的分析利用难**：要求将不同领域之间相关的医疗、健康数据通过专业化处理分析并建立相互关系、挖掘解决问题的方法，目前处理技术难度仍然较大；③ **数据安全和隐私保障难**：医疗数据包含大量患者隐私信息，数据的扩散性使用非常容易导致隐私泄露。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "在医疗物联网五层架构中，被称为“神经中枢”的是（　）。",
              "options": [
                "物联终端层",
                "边缘网关 & 感知接入层",
                "平台层（联结使能平台）",
                "网络回传层"
              ],
              "answer": 2,
              "explain": "P75 自下而上对应：物联终端层=末端传感、边缘网关与感知接入层=神经末梢、网络回传层=神经网络、平台层=神经中枢、应用层=大脑。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P75",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "物联网设备接入层中，Wi-Fi 6 物联融合 AP 与边缘数据采集网关所在的层级是（　）。",
              "options": [
                "应用层",
                "平台层",
                "边缘网关 & 感知接入层",
                "网络回传层核心层"
              ],
              "answer": 2,
              "explain": "P75 原图：Wi-Fi 6 物联融合 AP 与边缘数据采集网关画在“边缘网关 & 感知接入层”框内；接入/汇聚/核心交换机与 WLAN AC 属于网络回传层。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P75",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "关于钛米手术室配送机器人（P83）的功能与安全机制，下列说法正确的有（　）。",
              "options": [
                "无需辅助标记，借提前构建的数字地图自动规划路线，遇到障碍物可绕开并重新规划",
                "只有指定的库管和护士通过指纹或胸卡才能送取物品",
                "手术室耗材通过二维条码扫描放入箱体，保证所送物品正确性",
                "完成任务后不能自动回充，必须人工推车搬回充电区"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P83 明确机器人能够自动充电、完成任务后自动返回充电区等待新任务，D 错误。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P83",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "医疗物联网中的“婴儿守护”系统（P77）在正常与非正常状态下分别侧重（　）。",
              "options": [
                "正常状态仅充电，非正常状态断网",
                "正常状态做定位与出口管理，非正常状态触发告警、声光报警及门禁联动",
                "正常状态自动开大门放行，非正常状态删除记录",
                "只做资产管理，不涉及婴儿手环"
              ],
              "answer": 1,
              "explain": "P77 图明确区分正常情况（定位管理、出口管理）与非正常情况（告警管理、出口监视器联动、声光报警、门禁联动）。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P77",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "医院人脸识别安保系统打击“医闹”的工作流程（P85）是（　）。",
              "options": [
                "识别进出人员 → 与“黑名单”库自动比对 → 比对确认后自动报警通知保安处理",
                "对所有患者一律直接报警",
                "只做图像美颜，不做比对",
                "必须等暴力事件结束后由患者手工指认才工作"
              ],
              "answer": 0,
              "explain": "P85 原文：自动识别并与“黑名单”库比对，比对完成确认即自动报警通知远方保安处理，实现事前防范、事中处理、事后取证。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P85",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "智慧医疗“未病预警”（P87）主要依赖可穿戴式设备连续采集体征、云计算与数据分析平台进行提前预警和辅助决策。",
              "answer": true,
              "explain": "P87 架构链：可穿戴设备（Bodymedia/Withings/ihealth 等）→ 数据汇总 → 云存储/云计算 → 数据分析平台 → 未病预警与辅助决策。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P87",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据课件 P88，医院大数据与人工智能发展面临的三大挑战是（　）。",
              "options": [
                "数据整合难（来源广、结构化与非结构化并存）",
                "大数据的分析利用难（跨领域关联挖掘技术难度大）",
                "数据安全和隐私保障（扩散性使用易致隐私泄露）",
                "医院完全没有数据"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "A、B、C 为 P88 三条标题原文；D 与事实相反。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P88",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "简述医疗物联网（IoMT）的定义及其在消除医院“信息孤岛”中的作用，并举出三个典型应用场景。",
              "answerPoints": [
                "定义：通过物联感知和通信技术，将传感器、执行器、基础设施、医疗设备及智能终端与医院信息系统联接，实现医疗数据采集、传输、处理、分析和应用，服务医疗服务与医院运营的人与物、物与物通信网络",
                "作用：使医疗设备、智能终端与基础设施等生产要素互联互通，实现万物感知、万物互联、万物智能，消除信息孤岛和数据碎片化",
                "场景举例：婴儿守护、生命体征监测、输液监测、资产管理、智慧 ICU、手术室配送机器人（任答三个）"
              ],
              "explain": "综合 P74 与 P77–P83 原文。",
              "source": "《第07讲智能医院信息系统与医院管理.pptx》（第7章）P74",
              "freq": "中频",
              "level": "重点",
              "tested": "重点简答"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c8",
      "title": "第8章 临床智能辅助诊断",
      "desc": "依据刘天帅《临床智能辅助诊断》（第八章，课次第 8 次）课堂课件整理：知识工程与专家系统（MYCIN）、医学专家系统与 CDSS 比较、五个正确框架与伦理规范、四格表/敏感度特异度/ROC/AUC 量化评估与手绘作业详解。",
      "knowledge": [
        {
          "title": "知识工程、专家系统与临床智能辅助诊断的理论基础",
          "summary": "智能行为的关键在于特定领域知识的提取与吸收；1977 年费根鲍姆提出知识工程，推动 AI 从理论走向应用；临床智能辅助诊断融合知识工程、人工智能与医学知识，模拟医生思维与推理。",
          "tags": [
            "数据信息知识智慧",
            "知识工程",
            "专家系统",
            "费根鲍姆",
            "推理机",
            "临床智能辅助诊断"
          ],
          "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P1、P4–P14、P42",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-8-临床智能辅助诊断-轨道4(2).pptx》，课件标题标识「第八章」（标题页见 P2，题名《临床智能辅助诊断》），主讲教师：刘天帅；对应课程教学课次第 8 次「临床智能辅助诊断」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P4–P14。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-8-临床智能辅助诊断-轨道4(2).pptx。本知识点正文严格依据该课堂课件整理。 知识工程与专家系统（第 I 部分）及临床智能辅助诊断提出部分；随堂测 P4、P6、P11。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、数据—信息—知识—智慧（DIKW）再认识与知识的判别"
            },
            {
              "type": "table",
              "head": [
                "层次（P5 图）",
                "定义与理解层级"
              ],
              "rows": [
                [
                  "**数据（Data）**",
                  "原始素材，对客观事物的**形式化表示**；对应“理解数据”"
                ],
                [
                  "**信息（Information）**",
                  "**加工处理后、有逻辑的数据**；对应“理解关系”"
                ],
                [
                  "**知识（Knowledge）**",
                  "从相关信息中**过滤、提炼及加工而得到的有价值信息**；对应“理解模式”"
                ],
                [
                  "**智慧（Wisdom）**",
                  "**关注未来，具有预测能力**；对应“理解原理”（与连通性、理解力提升相关联）"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "随堂单选题（P4，1 分，难易度中）：以下属于知识的是（　）",
              "text": "A “36.8 37.0 37.5 15563758889”（纯数字符号序列，数据）；B “小张的体温是 36.8°，小李的体温是 37.0°，小王的体温是 37.5°”（特定对象事实记录，信息）；C “**腋下体温正常范围为 36~37℃，超过 37.3℃ 称为发热**”（提炼出的普遍规律与判断标准，**知识**，正确答案 C）；D “小明的手机号是 15563758889”（个体符号标识，数据/信息）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、机器实现智能行为的关键与专家系统"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "随堂简答题（P6，3 分，难易度易）：为什么人类具有智能，对于一台机器，实现智能行为的关键是什么？",
              "text": "参考答案（P7 原生结论框原文）：**实现人类智能行为的关键在于知识的提取与吸收，且应该是特定领域的知识**。人类从专家经验与实践中获取知识；机器要表现出智能行为，AI 研究就应致力于**特定领域专家知识的充分挖掘与表征**。"
            },
            {
              "type": "list",
              "items": [
                "**专家系统的信息结构（P7 图）**：Expert（领域专家）将其专家知识（Knowledge from an expert）输入构建 **Knowledge Base（知识库）**；系统核心为 **Inference Engine（推理机）**（图中 Inference / Knowledge Engine 单元），根据知识库规则对输入进行推理；外部 **User（Non-expert user，非专家用户）** 通过 **User Interface（用户界面）** 提交 **Query（查询/请求）**，系统经推理后返回 **Advice（建议/咨询意见）**。",
                "**知识工程学科的提出（P8 原文核实）**：**1977 年**美国斯坦福大学费根鲍姆教授（**Edward Feigenbaum**）在**第五届国际人工智能会议**上提出。他被誉为“**专家系统与知识工程之父**”。围绕开发专家系统而开展的相关理论、方法、技术研究形成了**知识工程学科**。",
                "**知识工程的历史意义（P8 原文）**：知识工程的研究使人工智能的研究**从理论转向应用**，**从基于推理的模型转向基于知识的模型**。",
                "**生物医学知识工程（P9）**：将**计算机技术**融入知识**收集、整理、挖掘、更新、传播及转化**环节，丰富和完善生物医学知识体系，更高效率地利用现有知识和资源解决复杂问题。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、临床诊疗的现实问题与临床智能辅助诊断的提出"
            },
            {
              "type": "p",
              "text": "**宏观医疗背景（P1）**：“看病难！看病贵！”、**重复诊疗、医疗资源分配不均**与**易误诊**（图示患者不知挂呼吸内科/心内科/胸外科/风湿免疫科哪个科，基层误诊“痔疮不要紧”而实为“直肠癌晚期”的案例）；政策背景对接“**健康中国 2030**”。临床一线（P11 简答题考点）还面临医学生成长为临床专家“**道阻且长**”（P12 进阶曲线：随经验年限与诊治患者数累积，经历医学生 → 住院/主治医师 → 副主任医师 → 主任医师 → … → 院士/专家级别）。"
            },
            {
              "type": "p",
              "text": "**医生面临的三个核心决策问题（P13 图）**："
            },
            {
              "type": "list",
              "items": [
                "**检查开具决策**：当患者可能患有某病时，开具什么**检查单**来确诊或排除疾病？",
                "**检验结果解读决策**：当检验结果呈**阳性或阴性**时，能否**确诊或排除**某疾病？（涉及后验概率与假阳/假阴判断）",
                "**治疗决策**：当**治疗结果不确定**时，如何选择治疗方案？"
              ]
            },
            {
              "type": "p",
              "text": "临床过程可概括为：病人 → 观察（获取**数据 → 信息**）→ **诊断决策** → 计划（**治疗决策**）→ **治疗**。而**临床智能辅助诊断**的学科支撑公式就是：**生物医学知识工程 ＋ 人工智能**（P13）。"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "临床智能辅助诊断的定义（P14 原文，核心概念）",
              "text": "临床智能辅助诊断是将 **AI 技术与医学与临床诊疗知识工程相结合**，使计算机“**学会**”医学与临床知识，**模拟医生思维和诊断推理**，辅助医师给患者出具可靠的**诊断结论与治疗策略**。它是三者的交汇：**医学/临床诊疗知识工程 ＋ 人工智能（AI）＋ 医学**。它是**人工智能早期最重要的应用场景**之一（P15）。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "【P4 随堂题】下列选项中属于“知识”的是（　）。",
              "options": [
                "36.8、37.0、37.5 一串孤立的数字",
                "小王的体温是 37.5℃ 这一次测量记录",
                "腋下体温正常范围为 36~37℃，超过 37.3℃ 称为发热",
                "小明的手机号是 15563758889"
              ],
              "answer": 2,
              "explain": "P4 原题答案 C：从具体体温数据中提炼出的正常范围与发热判定规律属于知识；A、D 为原始数据，B 为特定个体事实信息。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P4",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "short",
              "stem": "为什么人类具有智能？对于一台机器，实现智能行为的关键是什么？",
              "answerPoints": [
                "关键在于知识的提取与吸收，且应该是特定领域的知识",
                "人类通过长期实践与观察吸收特定领域经验知识形成智能",
                "因此 AI 研究应致力于特定领域专家知识的充分挖掘与表征"
              ],
              "explain": "P6 随堂简答题（3 分，难易度易），标准表述见 P7 原生形状文本框。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P7",
              "freq": "高频",
              "level": "重点",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "知识工程概念由费根鲍姆（Edward Feigenbaum）提出的年份及主要推动作用是（　）。",
              "options": [
                "1956 年达特茅斯会议；使 AI 从应用退回纯理论",
                "1977 年第五届国际人工智能会议；使 AI 研究从理论转向应用、从基于推理的模型转向基于知识的模型",
                "2012 年 ImageNet 竞赛；首次提出卷积神经网络",
                "2017 年 Transformer 论文；首次提出注意力机制"
              ],
              "answer": 1,
              "explain": "P8 原文：1977 年费根鲍姆提出知识工程；意义为“从理论转向应用，从基于推理的模型转向基于知识的模型”。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P8",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在专家系统结构（P7 图）中，连接知识库（Knowledge Base）并直接对用户查询（Query）给出建议（Advice）的核心组件是（　）。",
              "options": [
                "推理机（Inference Engine）",
                "打印输出设备",
                "硬件交换机",
                "电源管理模块"
              ],
              "answer": 0,
              "explain": "P7 图展示用户界面（User Interface）接收查询后由 Expert System 内部推理引擎结合知识库推理，再输出建议。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P7",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "知识工程的研究使人工智能从“基于知识的模型”转向“完全脱离知识的纯推理模型”。",
              "answer": false,
              "explain": "方向写反了。P8 原文为“从理论转向应用，从基于推理的模型转向基于知识的模型”。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P8",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "生物医学知识工程将计算机技术融入知识的收集、整理、____、更新、传播及____环节，丰富和完善生物医学知识体系。",
              "answerPoints": [
                "第 1 空：挖掘",
                "第 2 空：转化"
              ],
              "explain": "P9 原生文本列出知识生命周期六个环节。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P9",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "在临床诊疗过程中，医生在诊断决策与治疗决策阶段分别面临哪些典型不确定问题（P13）？",
              "answerPoints": [
                "检查开具问题：当患者可能患有某病时，开具什么检查单来确诊或排除疾病",
                "检验解读问题：当检验结果呈阳性或阴性时，能否据此确诊或排除某疾病",
                "治疗选择问题：当治疗结果不确定时，如何选择最佳治疗方案"
              ],
              "explain": "P13 医生临床思维与决策流程图提出的三个实际问题；解决路径是生物医学知识工程＋人工智能支撑临床智能辅助诊断。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P13",
              "freq": "中频",
              "level": "重点"
            },
            {
              "type": "term",
              "stem": "临床智能辅助诊断",
              "explain": "将 AI 技术与医学和临床诊疗知识工程相结合，使计算机“学会”医学与临床知识，模拟医生思维和诊断推理，辅助医师给患者出具可靠的诊断结论与治疗策略的技术系统。它是人工智能早期最重要的应用场景，代表形式包括医学专家系统与临床决策支持系统（CDSS）。",
              "explainBrief": "融合 AI、医学知识与临床知识工程，模拟医生思维与诊断推理，为医生提供诊断结论和治疗策略建议的技术。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P14",
              "freq": "高频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "临床智能辅诊的两大类别：医学专家系统（MYCIN）与 CDSS",
          "summary": "临床智能辅助诊断主要分为医学专家系统与临床决策支持系统（CDSS）：前者模拟专家推理规则，后者主动从医师经验、临床数据与文献获取知识；MYCIN 是里程碑代表。",
          "tags": [
            "医学专家系统",
            "CDSS",
            "MYCIN",
            "IF-THEN规则",
            "置信度CF",
            "知识获取"
          ],
          "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P15–P21、P42",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-8-临床智能辅助诊断-轨道4(2).pptx》，课件标题标识「第八章」（标题页见 P2，题名《临床智能辅助诊断》），主讲教师：刘天帅；对应课程教学课次第 8 次「临床智能辅助诊断」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P15–P21。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-8-临床智能辅助诊断-轨道4(2).pptx。本知识点正文严格依据该课堂课件整理。 临床智能辅助诊断系统主要类别比较与 MYCIN 实例部分；P42 回顾总结再次列出同一对比框架。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、两大主要类别与侧重的对比（P15–P20、P42 原表复刻）"
            },
            {
              "type": "table",
              "head": [
                "对比维度",
                "医学专家系统（Expert System）",
                "临床决策支持系统（CDSS）"
              ],
              "rows": [
                [
                  "核心侧重点",
                  "侧重于**专家推理方式的模拟和学习**（并围绕专家知识获取构建规则库）",
                  "侧重于**从医师经验、大量临床数据，以及文献资料中主动获取知识**"
                ],
                [
                  "解决的问题",
                  "将少数专家的诊疗经验规则化、自动化，辅助医师进行决策",
                  "突破单纯专家规则，**解决医师临床知识储备的局限性**"
                ],
                [
                  "决策目标",
                  "辅助医师进行决策（模拟专家推理思路）",
                  "辅助医师进行决策，并明确指向**降低费用，提高质量**"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、里程碑案例：MYCIN 专家系统（P18）"
            },
            {
              "type": "list",
              "items": [
                "**诞生时间与地点**：**1976 年**在**斯坦福大学**诞生。",
                "**功能指标**：根据输入的检验信息自动识别 **51 种细菌**，正确使用 **23 种抗生素**，辅助医生诊断与治疗**细菌感染性疾病**。",
                "**地位与优点**：不仅能对感染性疾病做出**专家水平**的诊断，而且**便于使用、理解和沟通**（规则透明可读），其成功研制在临床智能辅助诊断系统研究领域中具有**里程碑式的意义**。",
                "**规则表示方式（IF–THEN 产生式规则 + 置信度）**：课件给出的原始规则示例——<code>IF 本微生物的染色斑是革兰氏阴性，AND 本微生物的形状呈杆状，AND 病人是中间宿主，THEN 该微生物是绿脓杆菌，置信度为 CF = 0.6</code>。（注：按课件原文照录条件文字；绿脓杆菌即临床常说的铜绿假单胞菌；CF 表示规则结论的置信度 certainty factor。）"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、早期专家系统的局限与医疗行业五大痛点"
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "随堂简答题（P19，3 分，难易度难）：早期的临床智能辅助诊断系统仅关注于专家诊疗经验的收集，存在哪些弊端？",
              "text": "参考答案要点（结合 P19 题干与 P20–P21 对比、痛点归纳）：① **知识来源单一**：局限于专家个人经验总结，知识库覆盖面窄，难以穷尽复杂多变的临床情况；② **缺乏主动学习**：不像 CDSS 那样主动从大量临床数据与最新文献资料中挖掘新知识，知识更新滞后；③ **知识获取瓶颈与可迁移性差**：经验规则编写与维护成本高、泛化能力受限；④ **难以有效解决医疗公平与成本问题**：仅靠固化少数专家经验难以弥补基层医生知识储备局限，对降低费用、提高整体诊断一致性的作用有限。（答题围绕“知识来源局限、更新慢、泛化差、难解决成本与普及”四点展开即可）"
            },
            {
              "type": "p",
              "text": "**临床智能辅诊有望解决的医疗领域突出矛盾（P21 五大痛点）**："
            },
            {
              "type": "list",
              "items": [
                "**痛点 1**：医疗行业**绝对依赖医生的从医经验**（另标注“经验参差不齐”）；",
                "**痛点 2**：**医生缺口严重，优质医疗资源地域分布不均**；",
                "**痛点 3**：因**经验及疲劳**等因素导致**误诊、漏诊率较高，诊断一致性有待提高**；",
                "**痛点 4**：**专科医生培养周期长**（对应 P12 医学生→专家进阶“道阻且长”）；",
                "**痛点 5**：**医疗成本普遍偏高**（对应 CDSS“降低费用，提高质量”的价值目标）。"
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "本章典型案例延伸",
              "text": "P41 安排翻转课堂“临床智能辅助诊断与临床应用案例分析”（汇报人：金毅欣，11.07），引导学生结合真实系统分析知识工程、数据驱动模型与临床流程的结合。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "医学专家系统与 CDSS 在“知识获取”侧重点上的主要区别是（　）。",
              "options": [
                "医学专家系统侧重模拟专家推理方式；CDSS 侧重从医师经验、大量临床数据及文献资料中主动获取知识",
                "两者都只收集单一专家的手工规则，不使用临床数据",
                "CDSS 完全不使用医学文献知识",
                "医学专家系统只处理影像学像素，不做推理"
              ],
              "answer": 0,
              "explain": "P20 与 P42 原图对比：医学专家系统侧重于专家推理方式的模拟和学习；CDSS 侧重于从医师经验、大量临床数据以及文献资料中主动获取知识。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P20",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "CDSS 强调从多源数据与文献主动获取知识，其应用价值包括辅助医师决策、降低费用和提高质量。",
              "answer": true,
              "explain": "P20/P42 右支原文：“解决医师临床知识储备的局限性 → 辅助医师进行决策 → 降低费用，提高质量”。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P20",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "关于 MYCIN 专家系统，下列说法错误的是（　）。",
              "options": [
                "1976 年在斯坦福大学诞生",
                "能根据输入的检验信息自动识别 51 种细菌，正确使用 23 种抗生素",
                "辅助医生诊断与治疗细菌感染性疾病，规则形式透明便于理解和沟通",
                "主要基于深度卷积神经网络处理病理切片图像完成设计"
              ],
              "answer": 3,
              "explain": "P18：MYCIN 是 1976 年基于 IF–THEN 规则与置信度（CF）的经典专家系统，并非深度学习图像模型；A、B、C 均为原文要点。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P18",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "课件给出的 MYCIN 规则中，“THEN 该微生物是绿脓杆菌，置信度为 CF = 0.6”里 CF=0.6 表示（　）。",
              "options": [
                "该结论的置信度（certainty factor）为 0.6",
                "该药物售价 0.6 元",
                "患者体温 0.6℃",
                "规则包含 0.6 个条件"
              ],
              "answer": 0,
              "explain": "CF 为置信度（Certainty Factor），用于表达在不完全确定情况下规则结论成立的可信程度。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P18",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "课件 P21 总结的临床智能辅诊有望解决的医疗痛点包括（　）。",
              "options": [
                "绝对依赖医生从医经验、经验参差不齐",
                "医生缺口严重、优质医疗资源地域分布不均",
                "经验疲劳导致误诊漏诊率高、诊断一致性有待提高",
                "专科医生培养周期长、医疗成本普遍偏高"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "四项覆盖 P21 列出的痛点 1 至痛点 5（其中痛点 4、5 合并为 D）。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P21",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "简述早期仅关注收集专家诊疗经验的临床智能辅助诊断系统存在的弊端（对应 P19 简答题考点）。",
              "answerPoints": [
                "知识来源依赖少数专家个人经验，覆盖面有限，难以涵盖复杂多样的临床个体差异",
                "缺乏从大量临床数据和最新文献中主动挖掘与更新知识的能力，知识库更新滞后",
                "规则库人工获取与维护成本高，泛化与扩展能力受限",
                "难以充分弥补基层医生知识储备不足，对降低医疗成本与提升整体可及性的作用有限"
              ],
              "explain": "结合 P19 简答题考点、P20 CDSS 对比优势及 P21 痛点归纳作答。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P19",
              "freq": "中频",
              "level": "重点"
            },
            {
              "type": "short",
              "stem": "MYCIN 采用典型的“____ … THEN …”规则形式表达专家推理经验，并可附带置信度 ____ 表示结论的可信程度。",
              "answerPoints": [
                "第 1 空：IF",
                "第 2 空：CF"
              ],
              "explain": "P18 规则结构为 IF 前提条件（可多个并列）THEN 结论与置信度 CF。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P18",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "临床智能辅诊的“五个正确”理论框架与伦理隐私规范",
          "summary": "临床智能辅诊通过“正确的信息、人员、形式、渠道、时间”五个正确框架嵌入临床工作流；在伦理层面须从技术优化、制度规范与临床共识三层面守住 AI 是医生助手而非替代者的底线。",
          "tags": [
            "五个正确",
            "right information",
            "right channel",
            "CDSS工作流",
            "AI伦理",
            "知情同意",
            "可解释性"
          ],
          "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P22–P25、P38–P41",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-8-临床智能辅助诊断-轨道4(2).pptx》，课件标题标识「第八章」（标题页见 P2，题名《临床智能辅助诊断》），主讲教师：刘天帅；对应课程教学课次第 8 次「临床智能辅助诊断」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P22–P25。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-8-临床智能辅助诊断-轨道4(2).pptx。本知识点正文严格依据该课堂课件整理。 “五个正确”理论框架（难点理论框架页 P22–P24）与翻转课堂 P25；伦理与隐私安全部分见 P38–P41。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、“五个正确”理论框架（Five Rights，P22 原表）"
            },
            {
              "type": "table",
              "head": [
                "中文名称",
                "英文与缩写（P22 原文）",
                "核心含义"
              ],
              "rows": [
                [
                  "**正确的信息**",
                  "right information（**RI**）",
                  "提供的患者病情、危险因素、证据等信息必须准确且切中当前决策所需"
                ],
                [
                  "**正确的人员**",
                  "right person（**RP**）",
                  "信息要传递给真正负责做出该临床决策/执行该操作的人员"
                ],
                [
                  "**正确的形式**",
                  "right intervention format（**RIF**）",
                  "以恰当的干预/提醒形式（如简洁警示而非长篇报告）呈现，避免干扰与警报疲劳"
                ],
                [
                  "**正确的渠道**",
                  "right channel（**RC**）",
                  "经由医生日常工作的最佳信息传递渠道推送（如电子病历系统，而非脱离工作流的单独软件）"
                ],
                [
                  "**正确的时间**",
                  "right time（**RT**）",
                  "在临床决策发生的关键节点（如当场下医嘱时）及时送达，而非事后才告知"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、应用案例剖析：基于电子病历的结肠镜筛查提示（P23–P24）"
            },
            {
              "type": "p",
              "text": "**场景对话（P23）**：医生对患者说“之前你的纸质病历里没有记录你的家族有结肠癌病史，但是更新成 CDSS 后，基于电子病历数据分析，系统提示你需要做结肠镜检查”。患者疑问：“我不是第一次来了，为什么今天告知我需要做这个检查？”（患者画像示例：**男，65 岁，坐立时感到不适**）。"
            },
            {
              "type": "table",
              "head": [
                "五个正确要素",
                "在该结肠镜筛查案例中的具体对应（P24 排布）",
                "设计逻辑说明"
              ],
              "rows": [
                [
                  "正确的信息 RI",
                  "**病人有家族病史，年龄在 50–75 岁之间**（患者男、65 岁、结肠癌家族史）",
                  "电子病历数据分析提供准确的高危筛查依据（同时回答患者为何这次才提示：新系统补齐并分析了既往未录入的家族病史信息）"
                ],
                [
                  "正确的人员 RP",
                  "**医生下达医嘱**（将提示送达负责下医嘱的医生/对应决策执行角色）",
                  "把建议送到有权开检查医嘱的临床决策者手中，同时服务符合筛查指征的目标患者"
                ],
                [
                  "正确的形式 RIF",
                  "**最简单的形式向医生发出警告**",
                  "界面提示简洁明了，避免长篇干扰影响门诊效率"
                ],
                [
                  "正确的渠道 RC",
                  "**电子病历是最佳的信息传递渠道**",
                  "嵌入医生正在使用的电子病历工作流，无需切换外部系统"
                ],
                [
                  "正确的时间 RT",
                  "**当场反馈给医务人员**（医生开医嘱当场即弹出提醒）",
                  "在决策当下立即干预，保证医生能马上采纳并下达结肠镜检查医嘱"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "翻转课堂主题链接（P25）",
              "text": "学生翻转课堂汇报题目：《**AI 赋能临床决策——从当今痛点到未来的智能医疗之路**》（汇报人：江晨欣），与 P21 五大痛点及“五个正确”落地框架形成“发现问题—理论框架—未来路径”的闭环。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、临床智能辅助诊断的伦理与隐私安全（P38–P40）"
            },
            {
              "type": "p",
              "text": "**问题引入（P39 翻转课堂）**：专题汇报《临床智能辅助诊断的伦理风险与使用规范——**从“皮肤病 AI 诊断偏见”谈起**》（汇报人：程双玉）。该案例点明医学 AI 的典型伦理风险：训练数据若对不同肤色、地域、年龄或人群代表性不足，算法可能产生**诊断偏见（算法偏倚）**，对某些群体准确率偏低。"
            },
            {
              "type": "table",
              "head": [
                "应对层面",
                "具体策略（P40 原列）",
                "落脚点"
              ],
              "rows": [
                [
                  "**技术层面的优化**",
                  "如**减少偏见**、**保障数据安全**（隐私保护、数据脱敏与安全存储）",
                  "从源头提升模型公平性与数据安全性"
                ],
                [
                  "**制度层面的规范**",
                  "如**明确责任**（AI 误判责任界定）、**完善知情同意**（患者知情权与自主决定权）",
                  "用法律法规与医疗规范划定使用边界"
                ],
                [
                  "**临床层面的共识**",
                  "**AI 永远是“医生的助手”，而非“替代者”**",
                  "医生保留最终诊断决策权，对患者负责"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "本章伦理金句（P40 原文，适合简答题结尾升华）",
              "text": "“**让技术服务于医疗，而非替代医疗**”；“**通过技术提升医疗质量，同时守住‘以患者为中心’的伦理底线**”。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "“五个正确”理论框架中，“正确的形式”和“正确的渠道”的英文缩写分别是（　）。",
              "options": [
                "RI 和 RP",
                "RIF 和 RC",
                "RT 和 RC",
                "RP 和 RIF"
              ],
              "answer": 1,
              "explain": "P22：正确的形式 right intervention format（RIF）；正确的渠道 right channel（RC）；RI 为正确的信息，RP 为正确的人员，RT 为正确的时间。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P22",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 P24 结肠镜筛查提示案例中，“电子病历是最佳的信息传递渠道”体现了“五个正确”中的（　）。",
              "options": [
                "正确的信息",
                "正确的人员",
                "正确的渠道（right channel）",
                "正确的时间"
              ],
              "answer": 2,
              "explain": "电子病历作为信息传递的载体与路径，对应“正确的渠道（RC）”；当场反馈对应“正确的时间（RT）”，最简单形式发出警告对应“正确的形式（RIF）”。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P24",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "为什么“当场反馈给医务人员”（医生下医嘱当场弹出提示）体现了“正确的时间”（RT）？（　）",
              "options": [
                "因为只有医生下班后才能看到提醒",
                "因为临床干预必须在医生做出决策的关键时刻送达才能被及时采纳，事后提醒难以改变已开医嘱",
                "因为间隔一个月提醒最节省内存",
                "因为所有提醒都必须延迟 24 小时"
              ],
              "answer": 1,
              "explain": "RT（right time）强调在正确的时间点（临床决策当下）提供支持；P24 案例对应“当场反馈给医务人员”。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P24",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "针对“皮肤病 AI 诊断偏见”所代表的医学 AI 伦理风险，下列应对措施属于**制度层面规范**的是（　）。",
              "options": [
                "改进训练算法减少偏见",
                "明确医疗责任、完善患者知情同意",
                "增加 GPU 显存",
                "在门诊增加一台打印机"
              ],
              "answer": 1,
              "explain": "P40 将应对分为三层：技术层面（减少偏见、保障数据安全）、制度层面（明确责任、完善知情同意）、临床层面（AI 是助手而非替代者）。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P40",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "在临床智能辅助诊断中，AI 的最终定位是替代医生独立承担诊疗决策与责任。",
              "answer": false,
              "explain": "错误。P40 临床层面共识明确指出“AI 永远是‘医生的助手’，而非‘替代者’”，“让技术服务于医疗，而非替代医疗”。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P40",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "根据课件 P40，临床智能辅诊伦理与隐私安全治理应涵盖哪些层面？（　）",
              "options": [
                "技术层面的优化（减少偏见、保障数据安全）",
                "制度层面的规范（明确责任、完善知情同意）",
                "临床层面的共识（坚持 AI 为助手）",
                "彻底取消医生参与并回避伦理讨论"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "A、B、C 正是 P40 三个并列层面；D 违背“以患者为中心”的伦理底线。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P40",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "“五个正确”英文缩写分别为 RI（正确的信息）、RP（正确的人员）、RIF（正确的____）、RC（正确的____）和 RT（正确的时间）。",
              "answerPoints": [
                "第 1 空：形式",
                "第 2 空：渠道"
              ],
              "explain": "P22 原文：RIF = right intervention format（正确的干预形式），RC = right channel（正确的渠道）。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P22",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "诊断效果量化评估：四格表、敏感度特异度、ROC 曲线与 AUC",
          "summary": "诊断效能以四格表为基础计算敏感度（TPR）、特异度（TNR）与 ACC；ROC 曲线展示不同阈值下 TPR 与 FPR 的权衡，AUC 衡量总体区分能力并划分 Poor 到 Excellent 等级。",
          "tags": [
            "混淆矩阵",
            "TP FP FN TN",
            "敏感度",
            "特异度",
            "ROC曲线",
            "AUC",
            "阈值"
          ],
          "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P26–P37、P43–P44",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-8-临床智能辅助诊断-轨道4(2).pptx》，课件标题标识「第八章」（标题页见 P2，题名《临床智能辅助诊断》），主讲教师：刘天帅；对应课程教学课次第 8 次「临床智能辅助诊断」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P28–P37。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-8-临床智能辅助诊断-轨道4(2).pptx。本知识点正文严格依据该课堂课件整理。 诊断效果量化评估策略（本章难点）；总结指标见 P43，课后手绘 ROC 练习见 P44（附完整标准计算）。相关概念简答引出见 P26。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、诊断预测四格表（混淆矩阵）与基本概念（P28）"
            },
            {
              "type": "table",
              "head": [
                "检验结果 \\ 真实状态（金标准）",
                "患病（Disease）",
                "未患病（Health）",
                "行总计"
              ],
              "rows": [
                [
                  "**检验阳性**（Positive）",
                  "**TP（真阳性）**",
                  "**FP（假阳性）**",
                  "TP + FP"
                ],
                [
                  "**检验阴性**（Negative）",
                  "**FN（假阴性）**",
                  "**TN（真阴性）**",
                  "FN + TN"
                ],
                [
                  "列总计（真实人数）",
                  "TP + FN（患病总数）",
                  "FP + TN（未患病总数）",
                  "All = TP+FP+FN+TN"
                ]
              ]
            },
            {
              "type": "list",
              "items": [
                "**真阳性 TP**：患有该疾病的患者得到阳性检验结果；**真阴性 TN**：未患该疾病的患者得到阴性检验结果。",
                "**假阳性 FP**：未患该疾病的患者得到阳性检验结果（俗称“**误诊**”——没病判成有病）；**假阴性 FN**：患有该疾病的患者得到阴性检验结果（俗称“**漏诊**”——有病判成没病）。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、核心评价指标公式与定义（P29、P43）"
            },
            {
              "type": "table",
              "head": [
                "指标",
                "英文/中文名",
                "条件概率与四格表公式",
                "临床意义"
              ],
              "rows": [
                [
                  "**敏感度**",
                  "Sensitivity = **真阳性率 TPR**",
                  "<code>TPR = P(检验阳性 | 患病) = TP / (TP + FN)</code>",
                  "真正患病的人中被正确检出阳性的比例（越高越不容易**漏诊**）"
                ],
                [
                  "**特异度**",
                  "Specificity = **真阴性率 TNR**",
                  "<code>TNR = P(检验阴性 | 未患病) = TN / (TN + FP)</code>",
                  "真正未患病的人中被正确判为阴性的比例（越高越不容易**误诊**）"
                ],
                [
                  "**假阳率**",
                  "FPR = 1 − 特异度",
                  "<code>FPR = FP / (FP + TN) = 1 − TNR</code>",
                  "健康人中被误判为阳性的比例（ROC 横轴）"
                ],
                [
                  "**假阴率**",
                  "FNR = 1 − 敏感度",
                  "<code>FNR = FN / (FN + TP) = 1 − TPR</code>",
                  "患者中被漏诊为阴性的比例"
                ],
                [
                  "**正确率/准确率**",
                  "Accuracy（**ACC**）",
                  "<code>ACC = (TP + TN) / (TP + FP + FN + TN)</code>",
                  "全部样本中判断正确的总体比例"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "【P30 随堂案例精算】300 名前列腺增生症状患者 MRI-AI 辅诊对比穿刺活检",
              "text": "四格表（据 P30 公式分母反推并由合计 300 验证）：TP = **160**，FN = **20**（穿刺证实癌变共 160+20 = **180** 人）；FP = **10**，TN = **110**（未癌变共 10+110 = **120** 人），合计 180+120 = **300** 人。\n- **敏感度 TPR** = 160 / (160+20) = 160/180 ≈ **0.8889（88.89%，8/9）**\n- **特异度 TNR** = 110 / (110+10) = 110/120 ≈ **0.9167（91.67%，11/12）**\n- **假阳率 FPR** = 10 / 120 ≈ **0.0833（8.33%）**；**假阴率 FNR** = 20 / 180 ≈ **0.1111（11.11%）**\n- **正确率 ACC** = (160+110)/300 = 270/300 = **90%**。（课件 P30 直接给出四个分式 <code>160/(160+20)</code>、<code>110/(110+10)</code>、<code>10/(110+10)</code>、<code>20/(160+20)</code> 与 <code>(160+110)/300</code>，全部吻合）"
            },
            {
              "type": "p",
              "text": "**思考（P31）：既然 ACC 能表征全局准确度，为何还需要敏感度和特异度？**"
            },
            {
              "type": "list",
              "items": [
                "① **类别不平衡时 ACC 会严重失真**：若筛查人群患病率很低（如 1000 人中仅 10 人患癌），模型把所有人都判阴性也能拿到 99% 的 ACC，但敏感度为 **0**（漏掉全部病人），毫无临床价值。",
                "② **漏诊与误诊的临床代价不同**：癌症筛查中漏诊（FN）可能延误治疗危及生命，假阳性（FP）通常只带来复查焦虑与额外检查成本；敏感度和特异度分别独立刻画“防漏诊”与“防误诊”能力。",
                "③ **单一阈值下的局限**：ACC、敏感度、特异度都依赖人为设定的**判定阈值（cutoff）**，改变阈值三者就会同时变化，因此需要 ROC 曲线在**所有可能阈值**下综合评价模型。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、ROC 曲线的绘制原理与课堂实例（P32–P35）"
            },
            {
              "type": "p",
              "text": "**绘制方法（P33）**：将患病组（P）与未患病/对照组（N）的预测概率合并后**从大到小排序**，**依次以每个患者的概率值作为判定阈值（cutoff，概率 ≥ 阈值判阳性）**，计算当前阈值下的**敏感度 TPR（纵轴）**与**假阳率 FPR = 1 − 特异度（横轴）**，在平面直角坐标系描点连线即得 ROC 曲线（另加起点 <code>(0, 0)</code>，即阈值高于所有概率时 TPR=0、FPR=0）。"
            },
            {
              "type": "p",
              "text": "**课件 P32 原始数据表（10 名前列腺癌 P + 10 名前列腺增生非癌 N）**："
            },
            {
              "type": "table",
              "head": [
                "组别",
                "Inst1",
                "Inst2",
                "Inst3",
                "Inst4",
                "Inst5",
                "Inst6",
                "Inst7",
                "Inst8",
                "Inst9",
                "Inst10"
              ],
              "rows": [
                [
                  "**P（癌）**",
                  "0.6",
                  "0.8",
                  "0.55",
                  "0.9",
                  "0.54",
                  "0.51",
                  "0.4",
                  "0.38",
                  "0.34",
                  "0.30"
                ],
                [
                  "**N（增生）**",
                  "0.70",
                  "0.10",
                  "0.53",
                  "0.52",
                  "0.505",
                  "0.35",
                  "0.36",
                  "0.37",
                  "0.39",
                  "0.33"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**完整阈值—ROC 坐标表**（已用程序逐阈值精确核算，对应 P34 图上的星号点 <code>.9, .8, .7(即0.70), .6, .55, .54, .53, .52, .51, .505, .4, .39, .38, .37, .36, .35, .34, .33, .3, .1</code>）："
            },
            {
              "type": "code",
              "text": "阈值t      TPR(敏感度)   FPR(1-特异度)   特异度TNR\n初始(inf)    0.0            0.0              1.0\n0.90         0.1            0.0              1.0\n0.80         0.2            0.0              1.0\n0.70         0.2            0.1              0.9\n0.60         0.3            0.1              0.9\n0.55         0.4            0.1              0.9\n0.54         0.5            0.1              0.9\n0.53         0.5            0.2              0.8\n0.52         0.5            0.3              0.7\n0.51         0.6            0.3              0.7\n0.505        0.6            0.4              0.6   ← 对应 P36 示例 Sensitivity=0.6, Specificity=0.6\n0.40         0.7            0.4              0.6\n0.39         0.7            0.5              0.5\n0.38         0.8            0.5              0.5\n0.37         0.8            0.6              0.4\n0.36         0.8            0.7              0.3\n0.35         0.8            0.8              0.2\n0.34         0.9            0.8              0.2\n0.33         0.9            0.9              0.1\n0.30         1.0            0.9              0.1\n0.10         1.0            1.0              0.0"
            },
            {
              "type": "p",
              "text": "**AUC 精确核算**：对上述坐标点用梯形法则求面积（或等价用 Mann–Whitney U 秩次统计），得 **AUC = 0.68**——这正是 P35 课件图上标注的 **<code>AUC = 0.68</code>**，两者完全吻合！"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "ROC 曲线与 AUC 核心概念（P35）",
              "text": "ROC（**Receiver Operating Characteristic，受试者操作特性**）曲线是**真阳性率（TPR，sensitivity）和假阳性率（FPR，1 − Specificity）之间权衡的图形表示**，这种权衡是在**不同阈值下**进行的。曲线上的每个点代表分类器在特定阈值下的性能。**ROC 曲线越接近左上角，表示性能越好**（意味着更高的 TPR 和更低的 FPR，也就是更高的 Specificity）。AUC（**Area Under the Curve，曲线下面积**）量化检验总体区分能力。"
            },
            {
              "type": "p",
              "text": "**特定工作点复现（P36）**：当给出 Sensitivity = 0.6、Specificity = 0.6（即 FPR = 0.4）时，在上表中恰对应阈值 **t = 0.505**（或 t 落在 **0.4 < t ≤ 0.505** 区间，如取 cutoff = 0.5 同样成立：P 组 ≥0.5 有 6 例，N 组 ≥0.5 有 4 例）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、AUC 的临床解释与评价等级（P37）"
            },
            {
              "type": "p",
              "text": "文献依据：Hanley JA, et al., *Radiology*, 1982, 143: 29–36；Cook NR, *Circulation*, 2007, 115: 928–935。AUC 用于量化检验**区分两类（正常 vs 异常）的总体能力**。"
            },
            {
              "type": "table",
              "head": [
                "AUC 数值区间",
                "诊断试验评价等级（P37 英文原文）",
                "含义说明"
              ],
              "rows": [
                [
                  "**AUC < 0.5**",
                  "**Redefine the positive and negative**",
                  "判别方向反了（阳性预测值比健康人还低，表现不如随机猜测）→ **应反转/重新定义阳性与阴性方向**"
                ],
                [
                  "**0.5 ≤ AUC ≤ 0.69**（[0.5, 0.69]）",
                  "**Poor test**",
                  "较差/差的检验"
                ],
                [
                  "**0.7 ≤ AUC ≤ 0.79**（[0.7, 0.79]）",
                  "**Fair test**",
                  "尚可/一般的检验"
                ],
                [
                  "**0.8 ≤ AUC ≤ 0.89**（[0.8, 0.89]）",
                  "**Good test**",
                  "良好的检验"
                ],
                [
                  "**0.9 ≤ AUC ≤ 0.99**（[0.9, 0.99]）",
                  "**Excellent test**",
                  "极好的检验"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "五、课后练习标准解答：手绘 ROC 并计算 AUC（P44 原题）"
            },
            {
              "type": "p",
              "text": "**题目**：现有 10 名前列腺增生（N）与 10 名前列腺癌确诊患者（P），神经网络分析前列腺癌癌变概率如下："
            },
            {
              "type": "table",
              "head": [
                "组别",
                "Inst1",
                "Inst2",
                "Inst3",
                "Inst4",
                "Inst5",
                "Inst6",
                "Inst7",
                "Inst8",
                "Inst9",
                "Inst10"
              ],
              "rows": [
                [
                  "**P（癌）**",
                  "0.30",
                  "0.79",
                  "0.65",
                  "0.98",
                  "0.64",
                  "0.51",
                  "0.78",
                  "0.48",
                  "0.54",
                  "0.60"
                ],
                [
                  "**N（增生）**",
                  "0.89",
                  "0.10",
                  "0.23",
                  "0.44",
                  "0.50",
                  "0.16",
                  "0.23",
                  "0.37",
                  "0.34",
                  "0.47"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**第一步：合并降序排列并找关键点**：所有 20 个概率值从大到小为 0.98(P)、0.89(N)、0.79(P)、0.78(P)、0.65(P)、0.64(P)、0.60(P)、0.54(P)、0.51(P)、0.50(N)、0.48(P)、0.47(N)、0.44(N)、0.37(N)、0.34(N)、0.30(P)、0.23(N 两例并列)、0.16(N)、0.10(N)。"
            },
            {
              "type": "code",
              "text": "去重阈值 t（≥t 判阳性）   TPR（纵轴）   FPR（横轴）   累计矩形/梯形面积核对\n初始(>0.98)                0.0           0.0\n0.98                       0.1           0.0\n0.89                       0.1           0.1\n0.79                       0.2           0.1\n0.78                       0.3           0.1\n0.65                       0.4           0.1\n0.64                       0.5           0.1\n0.60                       0.6           0.1\n0.54                       0.7           0.1\n0.51                       0.8           0.1\n0.50                       0.8           0.2\n0.48                       0.9           0.2\n0.47                       0.9           0.3\n0.44                       0.9           0.4\n0.37                       0.9           0.5\n0.34                       0.9           0.6\n0.30                       1.0           0.6\n0.23（两例同值一步跳）       1.0           0.8\n0.16                       1.0           0.9\n0.10                       1.0           1.0"
            },
            {
              "type": "p",
              "text": "**第二步：计算 AUC**：用梯形公式 <code>S = Σ (FPR_{i+1} − FPR_i) × (TPR_{i+1} + TPR_i) / 2</code> 沿上述折线累加，或者用** Mann–Whitney 配对计数法**（对每一对 (P, N) 比较大小：100 对组合中 P 的预测概率大于 N 的组合共 **85** 对，无相等配对）→ **AUC = 85 / 100 = 0.85**。"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "本题结论与作图注意点",
              "text": "① **AUC = 0.85**，落在 <code>[0.8, 0.89]</code> 区间，属于 **Good test（良好的诊断试验）**；② 手绘 ROC 横轴标 **1 − Specificity (FPR)**、纵轴标 **Sensitivity (TPR)**，范围均为 0 到 1；注意 N 组有两个 **0.23** 并列阈值，应在该阈值处同时计入 2 个 FP 使曲线从 <code>(0.6, 1.0)</code> 斜跳至 <code>(0.8, 1.0)</code>，不要画成两段原地踏步点。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "在诊断预测四格表中，“未患该疾病的患者得到阳性检验结果”对应（　）。",
              "options": [
                "真阳性 TP",
                "真阴性 TN",
                "假阳性 FP（误诊）",
                "假阴性 FN（漏诊）"
              ],
              "answer": 2,
              "explain": "P28 定义：FP 为未患病得到阳性结果（误诊）；FN 为患病的得到阴性结果（漏诊）。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P28",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "【P30 案例计算】300 名前列腺增生症状患者中，MRI-AI 辅诊 TP=160、FN=20、FP=10、TN=110，下列指标计算正确的有（　）。",
              "options": [
                "敏感度 TPR = 160/(160+20) ≈ 88.89%",
                "特异度 TNR = 110/(110+10) ≈ 91.67%",
                "假阳率 FPR ≈ 8.33%、假阴率 FNR ≈ 11.11%",
                "正确率 ACC = (160+110)/300 = 90%"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "四项均与 P30 给出的分式公式一致（癌变总数 180、未癌变总数 120、总计 300）。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P30",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "敏感度（TPR）反映的是在未患病条件下检验呈阴性的概率。",
              "answer": false,
              "explain": "错误。P29 原文：敏感度是“患病的条件下检验呈阳性的概率”；“未患病条件下检验呈阴性的概率”是特异度（TNR）。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P29",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "既然正确率（ACC）能够表征全局准确度，为什么临床评价还需要敏感度和特异度？（P31 思考题）",
              "answerPoints": [
                "ACC 受样本患病率（类别比例）影响大：在患病率很低的不平衡数据中，把所有人都判阴性也能获得极高 ACC，但会漏诊所有患者",
                "漏诊（FN）与误诊（FP）的临床后果和代价不同：敏感度高意味漏诊少，特异度高意味误诊少，需分开权衡",
                "ACC、敏感度、特异度均依赖特定阈值，需结合不同阈值下的整体表现（如 ROC/AUC）全面评价"
              ],
              "explain": "结合 P31 思考问题及四格表指标定义作答。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P31",
              "freq": "高频",
              "level": "重点"
            },
            {
              "type": "single",
              "stem": "关于 ROC 曲线的横、纵坐标轴及曲线形态，正确的是（　）。",
              "options": [
                "横轴为 TPR（敏感度），纵轴为 FPR",
                "横轴为假阳率 FPR（1 − Specificity），纵轴为真阳性率 TPR（Sensitivity）；曲线越接近左上角性能越好",
                "横轴为特异度，纵轴为准确率 ACC；越靠近右下角越好",
                "横轴为年龄，纵轴为发病率"
              ],
              "answer": 1,
              "explain": "P34 图横轴标注 <code>1-Specificity (False Positive Rate)</code>，纵轴 <code>Sensitivity (True Positive Rate)</code>；P35 明确越接近左上角性能越好。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P35",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "【P32–P35 课堂例】当阈值取 t = 0.505（预测概率 ≥0.505 判为癌阳性）时，对 P 组 10 个值（0.6,0.8,0.55,0.9,0.54,0.51,0.4,0.38,0.34,0.30）与 N 组 10 个值（0.70,0.10,0.53,0.52,0.505,0.35,0.36,0.37,0.39,0.33），其敏感度与特异度为（　）。",
              "options": [
                "Sensitivity = 0.6，Specificity = 0.6",
                "Sensitivity = 0.5，Specificity = 0.7",
                "Sensitivity = 0.7，Specificity = 0.4",
                "Sensitivity = 0.9，Specificity = 0.1"
              ],
              "answer": 0,
              "explain": "P 组 ≥0.505 有 6 个（0.6,0.8,0.55,0.9,0.54,0.51）→ TPR=6/10=0.6；N 组 ≥0.505 有 4 个（0.70,0.53,0.52,0.505）→ FP=4，TNR=1−4/10=0.6。该点对应 P36 的 Sensitivity: 0.6, Specificity: 0.6，本数据集整体 AUC=0.68。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P32",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "根据课件 P37 的 AUC 评价分级标准，当 AUC = 0.85 时对应的诊断试验等级是（　）。",
              "options": [
                "Poor test",
                "Fair test",
                "Good test",
                "Excellent test"
              ],
              "answer": 2,
              "explain": "P37：[0.5,0.69] Poor、[0.7,0.79] Fair、[0.8,0.89] Good、[0.9,0.99] Excellent；0.85 属于 Good test。若 AUC<0.5 需重新定义阴阳性方向。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P37",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "ROC 曲线的英文全称为 Receiver Operating Characteristic（中文____曲线）；AUC 的英文全称为 Area Under the Curve，中文指____。",
              "answerPoints": [
                "第 1 空：受试者操作特性",
                "第 2 空：曲线下面积"
              ],
              "explain": "P35 标题与正文原文。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P35",
              "freq": "中频"
            },
            {
              "type": "essay",
              "stem": "【课后手绘 ROC 作业题，P44 原题】已知 P 组 10 例癌变概率为 [0.30, 0.79, 0.65, 0.98, 0.64, 0.51, 0.78, 0.48, 0.54, 0.60]，N 组 10 例为 [0.89, 0.10, 0.23, 0.44, 0.50, 0.16, 0.23, 0.37, 0.34, 0.47]，说明如何绘制 ROC 曲线、计算 AUC 并判断等级。",
              "answerPoints": [
                "把 20 个概率合并从大到小排序，依次以各概率值为阈值（≥阈值判阳性）计算 TPR 与 FPR",
                "起点 (0,0)：如 t=0.98 时 (FPR=0, TPR=0.1)；t=0.89 时 (0.1,0.1)；t=0.79 时 (0.1,0.2)；t=0.78 时 (0.1,0.3)；t=0.65 时 (0.1,0.4)；t=0.64 时 (0.1,0.5)；t=0.60 时 (0.1,0.6)；t=0.54 时 (0.1,0.7)；t=0.51 时 (0.1,0.8)",
                "中段：t=0.50 时 (0.2,0.8)；t=0.48 时 (0.2,0.9)；t=0.47 时 (0.3,0.9)；t=0.44 时 (0.4,0.9)；t=0.37 时 (0.5,0.9)；t=0.34 时 (0.6,0.9)；t=0.30 时 (0.6,1.0)",
                "末段（注意 0.23 并列两例合并跳步）：t=0.23 时 (0.8,1.0)；t=0.16 时 (0.9,1.0)；t=0.10 时 (1.0,1.0)。横轴画 FPR、纵轴画 TPR，依次连接各坐标点成阶梯状折线",
                "AUC 计算：梯形法则求和或 Mann–Whitney 计数（100 个 P-N 配对中 P 大于 N 有 85 对），得 AUC = 0.85；属 [0.8, 0.89] 区间，为 Good test（良好的诊断试验）"
              ],
              "explain": "本解答完全按 P44 题目数据计算并经脚本验证 AUC=0.85，坐标点顺序为 (FPR, TPR)，可直接用于手绘核对。",
              "source": "《大数据-8-临床智能辅助诊断-轨道4(2).pptx》（第八章）P44",
              "freq": "高频",
              "level": "重点",
              "tested": "课后练习"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c9",
      "title": "第9章 医学影像信息学",
      "desc": "依据戎军艳《医学影像信息学》（第九章，课次第 9 次）课堂课件整理：影像链与四大医学成像模态对比、数据量计算与多模态趋势、PACS/RIS/HIS 与窗宽窗位精算、AI/精准放疗/uAI 工作流与网络安全进展。",
      "knowledge": [
        {
          "title": "医学影像信息学基本概念、影像链与四大医学成像技术",
          "summary": "医学影像信息学用信息科学方法解决医学影像获取、处理、分析与利用问题；医学成像依赖能量源—人体—探测器—处理显示链，超声、CT、MRI 与核医学（PET）是四大常见医学成像。",
          "tags": [
            "医学影像信息学",
            "影像链",
            "医学成像",
            "超声",
            "CT",
            "MRI",
            "PET",
            "四大成像"
          ],
          "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P2、P4–P13、P49–P51",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-9-医学影像信息学(14).pptx》，课件标题标识「第九章」（标题页见 P1，题名《医学影像信息学》），主讲教师：戎军艳；对应课程教学课次第 9 次「医学影像信息学」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P4–P13。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-9-医学影像信息学(14).pptx。本知识点正文严格依据该课堂课件整理。 医学影像信息学基本概念、影像链与四大常见医学成像技术部分；教学目标见 P2（掌握基本概念、PACS 与窗技术；理解不同模态特点）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、医学影像信息学的定义与影像链"
            },
            {
              "type": "p",
              "text": "**定义（P4 原文）**：医学影像信息学（**imaging informatics**）是**医学影像学与信息科学**交叉的产物，是以**信息科学的方法解决医学影像学问题**的一门科学。它涉及医学影像的各个环节，目的在于**快速、准确地获取、处理、分析与利用医学影像**，**提高医学影像信息的使用价值**。"
            },
            {
              "type": "p",
              "text": "**影像链（Imaging Chain）的组成与三方面归类（P5、P50）**：医学影像信息学涉及影像链的各个环节。从数据流向看包括**图像和信号的原始数据获取 → 图像和信号的数据处理与分析 → 图像和信号的数据存储与传输**；概括归并为三个方面（P5 师备注）：① **图像生成**（图像获取：图像获取/生成原始信号）；② **图像处理/分析**（处理：数据信号处理与分析，图像分析：显示与分析解释）；③ **图像管理**（存储、管理、网络传输、显示共享）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、医学成像的定义、通用设备结构与七大分类"
            },
            {
              "type": "p",
              "text": "**医学成像定义（P6）**：医学成像是指**医学影像数据的形成过程**。"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 212\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"212\" fill=\"#f8fafc\"/><defs><marker id=\"bds21-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">医学成像共同特征五大环节（P6 原图链路）</text><rect x=\"22.0\" y=\"46.0\" width=\"108.0\" height=\"150.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"76.0\" y=\"91.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">能量发射源</text><text x=\"76.0\" y=\"111.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">发射 X 射线、γ </text><text x=\"76.0\" y=\"127.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">射线、射频波、</text><text x=\"76.0\" y=\"143.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">超声波或刺激电</text><text x=\"76.0\" y=\"159.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">流</text><rect x=\"154.0\" y=\"46.0\" width=\"108.0\" height=\"150.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"208.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">效应组织（人</text><text x=\"208.0\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">体）</text><text x=\"208.0\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">探测对象（人体</text><text x=\"208.0\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">组织与病灶对能</text><text x=\"208.0\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">量产生吸收、散</text><text x=\"208.0\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">射、弛豫等响应</text><text x=\"208.0\" y=\"176.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">）</text><rect x=\"286.0\" y=\"46.0\" width=\"108.0\" height=\"150.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"91.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">探测器</text><text x=\"340.0\" y=\"111.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">接收穿过/反射/</text><text x=\"340.0\" y=\"127.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">发射出的能量信</text><text x=\"340.0\" y=\"143.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">号，提取结构性</text><text x=\"340.0\" y=\"159.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">或功能性信息</text><rect x=\"418.0\" y=\"46.0\" width=\"108.0\" height=\"150.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"472.0\" y=\"99.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">处理器</text><text x=\"472.0\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">对采集信号进行</text><text x=\"472.0\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">重建、去噪与数</text><text x=\"472.0\" y=\"151.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">据计算处理</text><rect x=\"550.0\" y=\"46.0\" width=\"108.0\" height=\"150.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"604.0\" y=\"99.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">显示器</text><text x=\"604.0\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">将影像数据以可</text><text x=\"604.0\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">视化图像显示供</text><text x=\"604.0\" y=\"151.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">医师判读</text><line x1=\"132.0\" y1=\"121.0\" x2=\"152.0\" y2=\"121.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds21-arr)\"/><line x1=\"264.0\" y1=\"121.0\" x2=\"284.0\" y2=\"121.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds21-arr)\"/><line x1=\"396.0\" y1=\"121.0\" x2=\"416.0\" y2=\"121.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds21-arr)\"/><line x1=\"528.0\" y1=\"121.0\" x2=\"548.0\" y2=\"121.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds21-arr)\"/></svg>",
              "caption": "医学成像共同特征五大环节（P6 原图链路）"
            },
            {
              "type": "p",
              "text": "**医学成像七大分类（P6 原列）**：(1) X 射线摄影/CT；(2) 磁共振成像；(3) 核医学成像；(4) 超声成像——**前四种用途最广泛、容易推广普及，称为“四大医学成像”**；(5) 阻抗成像；(6) 热、微波成像；(7) 光学成像。探测器接收的信息可分为**结构性信息**与**功能性信息**。"
            },
            {
              "type": "p",
              "text": "**四大常见医学成像技术英文（P7 原图从左到右）**：医学超声（Medical ultrasound / US）、计算机断层扫描（CT，Computerized tomography，标准亦写 Computed Tomography）、磁共振成像（MRI，Magnetic resonance imaging）、正电子发射断层扫描（PET，Positron emission tomography）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、四大医学成像的原理要点、适用范围与缺点（P8–P11 详细对比）"
            },
            {
              "type": "table",
              "head": [
                "成像技术",
                "成像/物理原理要点",
                "适用检查范围（优点）",
                "主要缺点与禁忌（P8–P11 原文）"
              ],
              "rows": [
                [
                  "**超声 US**\n（P8 + P7–P8 备注）",
                  "声波在遇到不同组织的**分界面时会反射部分能量形成反射波**；将反射波用时间函数表示并已知波在介质中的**波速**，即可求得组织各位置信息；多普勒超声成像（DFI）评估血流",
                  "**腹盆腔脏器、甲状腺、乳腺、胎儿、心血管系统、体腔积液**等（图例：肝囊肿、脐带绕颈二周、彩色多普勒）",
                  "**易受气体与骨骼阻碍**：不适合含气脏器如**肺、消化道**以及**骨骼**的检查"
                ],
                [
                  "**X 线 DR / X-CT**\n（P9）",
                  "DR = Digital radiography（数字化 X 线摄影）；CT = Computed Tomography（计算机断层扫描），基于组织对 **X 线吸收/密度差异**断层重建",
                  "**解剖结构密度分辨成像**，适用于大多部位，特别是**骨与关节系统、呼吸系统、心血管系统、神经系统**等诊断和治疗后复查，也常用于**放疗定位**",
                  "**辐射剂量大**；对**密度差别较小的病灶或软组织**检测能力差（分辨率局限）"
                ],
                [
                  "**MRI**\n（P10 + P8 备注）",
                  "在匀强磁场中，氢质子（具有磁性的原子核）吸收射频脉冲能量发生**能级跃迁（磁共振）**；终止射频脉冲后释放能量恢复平衡的过程称**弛豫**，对应弛豫时间 T1/T2 形成对比",
                  "特别适用于**神经系统、肌肉系统、腹盆腔内脏器**等检查和复查（软组织分辨力高）",
                  "① 显示病灶**钙化及骨皮质差**，**不适合观察骨折**；② **体内有金属异物禁用**；③ **成像时间长**；④ **价格贵**"
                ],
                [
                  "**核医学（PET）**\n（P11–P12）",
                  "PET = Positron emission tomography（正电子发射断层扫描），利用放射性核素示踪剂探测组织器官**生理代谢功能**（功能成像）",
                  "**肿瘤病人**（良恶性判断）、**神经系统疾病和精神病患者**、**心血管疾病患者**（例如心肌缺血位置）",
                  "① 对肿瘤**病理性质的诊断仍有一定局限性**（**特异性有待提高**）；② **需经验**；③ **费用高**；④ 有**辐射**"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、不同成像方法横向特性大表（P13 原表完整复刻）"
            },
            {
              "type": "table",
              "head": [
                "成像方法",
                "图像信息",
                "成像速度",
                "图像分辨率",
                "有无放射性",
                "造价",
                "成像物理基础说明"
              ],
              "rows": [
                [
                  "**超声**",
                  "解剖",
                  "快",
                  "较低",
                  "**无**",
                  "较低",
                  "组织声阻抗变化"
                ],
                [
                  "**X-CT**",
                  "解剖",
                  "很快",
                  "高",
                  "**有**",
                  "较高",
                  "组织密度分布"
                ],
                [
                  "**PET / SPECT**",
                  "功能",
                  "慢",
                  "很低",
                  "**有**",
                  "很高",
                  "组织器官生理代谢功能"
                ],
                [
                  "**MRI**",
                  "解剖 / 功能",
                  "慢",
                  "高",
                  "**无**",
                  "很高",
                  "磁共振核密度分布及弛豫特征"
                ],
                [
                  "**荧光**",
                  "功能",
                  "快",
                  "较低",
                  "**无**",
                  "较低",
                  "细胞或分子代谢变化"
                ],
                [
                  "**光学成像**",
                  "其它",
                  "快",
                  "高",
                  "**无**",
                  "低",
                  "观察人体部分器官的形态"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "表内易混点速记",
              "text": "① **无放射性**：超声、MRI、荧光、光学成像；**有放射性**：X-CT、PET/SPECT。② **造价很高**：PET/SPECT 与 MRI；**造价低/较低**：光学成像、超声与荧光。③ **MRI 既可提供解剖信息也可提供功能信息**（解剖/功能），而 CT 与超声主要提供解剖信息，PET/SPECT 主要提供功能信息（注意 PET 分辨率“很低”，靠的是代谢敏感性）。"
            },
            {
              "type": "p",
              "text": "**传统图像特征与深度学习对比拓展（P51 学习资料）**：引用 Chartrand G. 等《Deep Learning: A Primer for Radiologists》（*RadioGraphics*, 2017, 37(7): 2113–2131），说明传统计算机视觉依赖人工设计特征（Intensity 灰度、Edges 边缘、Gabor filters、Texture descriptors 纹理描述子）配合传统分类器（K-nearest neighbor / K-Means、SVM、Random forest）或区域生长/主动轮廓等分割；深度学习则从数据中端到端自动学习复杂特征。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "关于医学影像信息学（imaging informatics）的定义与目的，下列说法正确的是（　）。",
              "options": [
                "它是医学影像学与信息科学交叉的产物，用信息科学方法解决医学影像学问题，快速准确获取、处理、分析与利用影像",
                "它只研究胶片冲洗化学药剂，与计算机无关",
                "它的唯一目的是把图像文件尽量压缩小，不考虑临床使用价值",
                "它只属于医院行政管理系统"
              ],
              "answer": 0,
              "explain": "P4 原文定义与目的：提高医学影像信息的使用价值。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P4",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "医学成像通用的五大组成部分按信号流向排列正确的是（　）。",
              "options": [
                "能量发射源 → 效应组织（人体）→ 探测器 → 处理器 → 显示器",
                "显示器 → 探测器 → 人体 → 处理器 → 能量发射源",
                "能量发射源 → 处理器 → 人体 → 显示器 → 探测器",
                "探测器 → 能量发射源 → 显示器 → 人体 → 处理器"
              ],
              "answer": 0,
              "explain": "P6 图与共同特征：能量发射源发射 X 射线/γ 射线/射频波/超声波/刺激电流 → 作用于人体 → 探测器接收 → 处理显示。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P6",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "下列属于课件所称“四大医学成像”（用途最广泛、容易推广普及）的有（　）。",
              "options": [
                "X 射线摄影/CT",
                "磁共振成像（MRI）",
                "核医学成像（如 PET）与超声成像",
                "微波成像与阻抗成像"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P6 明确前四种（X 射线摄影/CT、磁共振、核医学、超声）为四大医学成像；(5)阻抗、(6)热/微波、(7)光学属其他成像分类。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P6",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "患者体内植有金属异物（如非兼容金属内固定物）时，下列哪种检查属于课件明确列出的**禁用**情况（　）。",
              "options": [
                "超声检查",
                "X 线 CT 检查",
                "磁共振成像（MRI）",
                "普通光学检查"
              ],
              "answer": 2,
              "explain": "P10 MRI 缺点原文：“体内有金属异物禁用”，且显示钙化及骨皮质差、不适合观察骨折。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P10",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "关于超声检查的适用与局限性，下列说法正确的有（　）。",
              "options": [
                "适用于腹盆腔脏器、甲状腺、乳腺、胎儿、心血管系统及体腔积液",
                "易受气体与骨骼阻碍，不适合肺、消化道等含气脏器检查",
                "成像无放射性，速度较快，造价相对较低",
                "特别适合观察骨骼内部细微骨折，优于 CT"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "D 错误：超声易受骨骼阻碍，骨骼病变首选 X 线/CT。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P8",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "根据 P13“不同成像方法特性比较”原表，PET/SPECT 与 X-CT 相比，其典型特点组合是（　）。",
              "options": [
                "两者都是解剖成像，都无放射性",
                "PET/SPECT 主要提供功能信息、分辨率很低、有放射性、造价很高；X-CT 提供解剖信息、分辨率高、有放射性、速度很快",
                "PET/SPECT 无放射性且成像极快",
                "X-CT 无放射性、造价极低"
              ],
              "answer": 1,
              "explain": "严格对照 P13 原表两行：超声与 MRI 无放射性，X-CT 与 PET/SPECT 有放射性；PET/SPECT 分辨率为“很低”，图像信息为“功能”。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P13",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "MRI 成像中，氢质子在匀强磁场中吸收射频脉冲能量发生跃迁，终止射频脉冲后释放能量恢复平衡的过程称为____（对应参数称____时间），构成 MRI 图像对比的基础。",
              "answerPoints": [
                "第 1 空：弛豫",
                "第 2 空：弛豫"
              ],
              "explain": "P8 师备注原理与 P13 表“磁共振核密度分布及弛豫特征”。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P13",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "PET 反映的是器官组织的生理代谢功能变化（功能成像），而 CT 主要反映解剖结构的密度分布（形态学成像）。",
              "answer": true,
              "explain": "P11、P13、P20 一致说明：PET 功能成像（生理代谢），CT 形态/解剖成像（密度分布）。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P11",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "医学影像特点、发展趋势与图像数据量计算",
          "summary": "数字化医学影像由像素或体素构成，具有维数多、数据量大、信息量大三大特点；容量由行×列×位深×层数决定；发展趋势从单一模态形态成像走向多模态、多尺度与多信息融合。",
          "tags": [
            "像素体素",
            "二维三维四维",
            "数据量计算",
            "多模态融合",
            "PET/CT",
            "多尺度成像"
          ],
          "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P14–P21、P49",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-9-医学影像信息学(14).pptx》，课件标题标识「第九章」（标题页见 P1，题名《医学影像信息学》），主讲教师：戎军艳；对应课程教学课次第 9 次「医学影像信息学」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P14–P21。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-9-医学影像信息学(14).pptx。本知识点正文严格依据该课堂课件整理。 医学影像特点与发展趋势（P14 标“3.”小节，位于 PACS 之前的概述部分）；P17 随堂计算题答案经脚本核验为 B。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、医学影像与数字化医学影像（P14）"
            },
            {
              "type": "p",
              "text": "**医学影像**：医学成像技术中生成的图像，分为**模拟影像和数字影像**两大类。**数字化医学影像**：反映**解剖区域内部结构或内部功能**的图像，由一组图像元素——**像素（pixel，2D 二维图像元素）**或**体素/立体像素（voxel，3D 三维立体像素）**组成。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、医学影像的三大特点（P15–P18、P49 小结）"
            },
            {
              "type": "p",
              "text": "**特点 1：维数多（P15）**：医学影像包含**二维（2D）**、**三维（3D）**乃至**四维（4D）**数据（三维空间叠加时间维，如动态心脏运动或动态功能成像序列）。"
            },
            {
              "type": "p",
              "text": "**特点 2：数据量大（P16）**：医学影像检查动辄包含数十至数百层断层图像，单像素位深常为 8–16 bit，导致单个检查文件体量很大。换算关系：<code>1 Byte (1B) = 8 bits</code>，<code>1 KB = 1024 B</code>，<code>1 MB = 1024 KB</code>。"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "影像数据占用空间计算公式",
              "text": "**未压缩文件字节数（B） = 行像素数 × 列像素数 ×（每像素位数 bit ÷ 8）× 图像层数**\n再换算：**KB = 字节数 ÷ 1024**；**MB = KB ÷ 1024**。（注：像素数按“每行像素 × 每列像素”计，课件表头“512×512×12”中第三个数 12 是 **bit 位深**，不是层数！）"
            },
            {
              "type": "table",
              "head": [
                "图像类型（P16 原表）",
                "单层像素矩阵 × 位深",
                "单层字节/KB 精算",
                "课件原表已标“文件/检查 MB”数值核对"
              ],
              "rows": [
                [
                  "核医学",
                  "256 × 256，8 bit/像素",
                  "256×256×8/8 = 65,536 B = **64 KB/层**",
                  "原表标 **3.125 MB/检查**（若 1 MB=1024 KB，则 3.125 MB = 3200 KB，恰对应 50 层 64 KB 图像）"
                ],
                [
                  "磁共振 MRI",
                  "512 × 512，12 bit/像素",
                  "512×512×12/8 = 393,216 B = **384 KB/层**",
                  "原表标 **22.5 MB/检查**（22.5 × 1024 KB = 23,040 KB，恰对应 60 层 384 KB 图像）"
                ],
                [
                  "CT",
                  "512 × 512，12 bit/像素",
                  "**384 KB/层**",
                  "单层 0.375 MB；20 层即 P17 随堂题的 7680 KB（7.5 MB）"
                ],
                [
                  "超声",
                  "512 × 512，8 bit/像素",
                  "512×512×8/8 = 262,144 B = **256 KB/层**",
                  "实际超声常含多帧动态序列，按实际帧数累乘"
                ],
                [
                  "数字化 X 线摄影 DR",
                  "2048 × 2048，16 bit/像素",
                  "2048×2048×16/8 = 8,388,608 B = **8192 KB = 8 MB/幅**",
                  "单幅 DR 即达 8 MB（未压缩）"
                ],
                [
                  "数字化乳腺 X 线摄影",
                  "4096 × 4096，16 bit/像素",
                  "4096×4096×16/8 = 33,554,432 B = **32,768 KB = 32 MB/幅**",
                  "乳腺摄影矩阵最大，单幅未压缩达 32 MB"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "【P17 随堂计算题精算】答案 B（7680 KB）",
              "text": "题目：一套 CT 数据共 **20 层**，每层行、列各有 **512** 个像素，每个像素占 **12 位（bit）**，求占用空间（1 B = 8 bits，1 KB = 1024 B）。\n计算：单层字节数 = 512 × 512 × 12 ÷ 8 = **393,216 B**；换算 KB = 393,216 ÷ 1024 = **384 KB/层**；20 层总量 = 384 × 20 = **7680 KB**（即 7680 ÷ 1024 = **7.5 MB**）。故选 **B：7680 KB**（干扰项 A 5120、C 3840、D 2560 分别为漏乘位深系数或漏乘层数的错误结果）。"
            },
            {
              "type": "p",
              "text": "**特点 3：信息量大（P18）**：医学影像承载**与生命活动相关的结构、功能信息**（不仅是解剖形态照片，还隐含生理、功能、代谢和病理演变线索）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、医学成像发展趋势：多模态、多尺度、多信息融合（P19–P21）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 162\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"162\" fill=\"#f8fafc\"/><defs><marker id=\"bds22-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">医学成像发展趋势（P19 原图演进逻辑）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">传统起点：单一模态</text><text x=\"92.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">单纯形态信息、宏观成</text><text x=\"92.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">像（早期只看单一模态</text><text x=\"92.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">的结构）</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">多信息维度</text><text x=\"257.5\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">形态（结构）信息 + 生</text><text x=\"257.5\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">理、功能和代谢信息</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">多模态信息融合</text><text x=\"422.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">PET/CT、PET/MRI 等不</text><text x=\"422.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">同物理成像模态优势互</text><text x=\"422.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">补</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">多尺度成像</text><text x=\"587.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">宏观影像与微观（分子</text><text x=\"587.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">/细胞）信息融合，实</text><text x=\"587.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">现精准医学评估</text><line x1=\"165.0\" y1=\"96.0\" x2=\"185.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds22-arr)\"/><line x1=\"330.0\" y1=\"96.0\" x2=\"350.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds22-arr)\"/><line x1=\"495.0\" y1=\"96.0\" x2=\"515.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds22-arr)\"/></svg>",
              "caption": "医学成像发展趋势（P19 原图演进逻辑）"
            },
            {
              "type": "p",
              "text": "**典型多模态医学影像举例（P20–P21）**：**PET/CT 成像**——其中 **CT 反映头部的解剖学结构（形态学成像）**，**PET 反映脑功能的生理变化（功能成像）**，将两者融合到同一空间坐标下，既知道“病变在哪里（解剖定位）”，又知道“病变活性强不强（代谢/功能）”。P20 图还展示了 ⁶⁸Ga-DOTATATE PET/CT 与增强 T1 MRI 等多模态融合配准实例（应用于神经内分泌肿瘤受体显像与精细解剖定位结合）。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "在三维医学影像数据中，通常把三维立体图像的基本组成单元（3D 图像元素）称为（　）。",
              "options": [
                "像素（Pixel）",
                "体素/立体像素（Voxel）",
                "比特（bit）",
                "字节（Byte）"
              ],
              "answer": 1,
              "explain": "P14：数字医学图像由像素（2D）或立体像素（3D）组成；三维立体像素即体素（voxel）。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P14",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "【P17 随堂单选题】一套 CT 数据共 20 层，每层 512×512 像素，每像素 12 bit（1 B=8 bit，1 KB=1024 B），占用空间为（　）。",
              "options": [
                "5120 KB",
                "7680 KB",
                "3840 KB",
                "2560 KB"
              ],
              "answer": 1,
              "explain": "单层 512×512×12/8 = 393,216 B = 384 KB；20 层共 384×20 = 7680 KB = 7.5 MB，对应选项 B。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P17",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "数字化 X 线乳腺摄影图像大小为 4096×4096 像素，每像素 16 bit，在不压缩且仅含 1 幅图像的情况下，其原始数据大小约为（　）。",
              "options": [
                "256 KB",
                "8 MB",
                "32 MB",
                "128 MB"
              ],
              "answer": 2,
              "explain": "4096×4096×16÷8 = 33,554,432 B = 32 MB（对应 P16 表乳腺摄影 4096×4096×16 的高位深特点）。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P16",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "按课件 P15–P18，医学影像的三大特点包括（　）。",
              "options": [
                "维数多（二维、三维、四维）",
                "数据量大",
                "信息量大（含与生命活动相关的结构、功能信息）",
                "所有影像都只有单一灰度且没有功能信息"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "D 与“信息量大、多信息融合”矛盾。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P15",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "在医学影像数据量公式中，把“512×512×12”里的 12 当作图像层数来计算文件大小是正确的。",
              "answer": false,
              "explain": "错误。512×512 是行列像素矩阵，12 是每个像素的位深（12 bit）；层数是另外的检查切片数量（如 P17 的 20 层）。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P16",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "PET/CT 融合影像相比单纯 CT 或单纯 PET 的核心优势是（　）。",
              "options": [
                "PET/CT 完全没有辐射且只需 1 秒完成",
                "将 CT 提供的解剖结构（形态学）信息与 PET 提供的脑/组织生理代谢功能信息进行多模态融合，兼顾定位与定性",
                "只能观察体外皮肤表面形态",
                "使图像分辨率降到零"
              ],
              "answer": 1,
              "explain": "P19–P20：多模态信息融合取长补短，CT 形态学成像＋PET 功能成像实现结构与功能结合。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P20",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "医学影像发展趋势是从单一模态、单纯形态信息走向多信息（形态/功能等）、____（如 PET/CT）和____（宏观与微观融合）。",
              "answerPoints": [
                "第 1 空：多模态",
                "第 2 空：多尺度"
              ],
              "explain": "P19 发展趋势图原词：多信息、多模态、多尺度成像。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P19",
              "freq": "中频"
            }
          ]
        },
        {
          "title": "PACS 系统定义组成分类、RIS/HIS 关系与窗技术",
          "summary": "PACS 实现医学影像数字化采集、存储管理、高速传输、处理重现与信息集成；与 RIS、HIS 协同支撑放射科全流程；窗技术（窗宽窗位）把 12bit CT 值映射到 8bit 显示器，是本章必考重点。",
          "tags": [
            "PACS",
            "RIS",
            "HIS",
            "mini PACS",
            "区域PACS",
            "窗宽窗位",
            "WW",
            "WL",
            "肺窗",
            "纵隔窗",
            "骨窗"
          ],
          "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P15、P23–P37、P49",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-9-医学影像信息学(14).pptx》，课件标题标识「第九章」（标题页见 P1，题名《医学影像信息学》），主讲教师：戎军艳；对应课程教学课次第 9 次「医学影像信息学」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P23–P37。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-9-医学影像信息学(14).pptx。本知识点正文严格依据该课堂课件整理。 PACS 系统定义组成、与 RIS/HIS 关系及窗技术（本章重点，教学目标 P2 要求掌握）；PACS 软硬件说明引自 P15 师备注。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、PACS 定义与五大主要功能（P23）"
            },
            {
              "type": "p",
              "text": "**PACS 定义**：影像存储与通信系统（**picture archiving and communication systems**）是一个**影像医学、数字图像技术、计算机技术与通信技术**相结合的高技术复杂系统，也是一种提供**多模图像的经济存储和方便访问**的医学影像技术。"
            },
            {
              "type": "p",
              "text": "**PACS 五大主要功能（P23 原列）**：① **医学影像的采集和数字化**；② **图像的存储和管理**；③ **数字化医学图像高速传输**；④ **图像的数字化处理和重现**；⑤ **图像与其他信息的集成**（如与患者信息、电子病历集成）。概括说，PACS 是医学**数字图像的获取、存储、显示、传输**系统（P29）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、PACS 系统组成、软硬件与分类发展（P15 备注、P24–P26）"
            },
            {
              "type": "table",
              "head": [
                "组成板块（P24 结构图）",
                "具体设备与功能"
              ],
              "rows": [
                [
                  "**影像采集设备**",
                  "DR、MRI/CT、B 超（超声）、胃镜、乳腺热成像仪等多种影像设备；经 **HIS/RIS 登记工作站**登记患者信息（对应工作流第 1 步“图像采集”）"
                ],
                [
                  "**影像数据存储中心**",
                  "影像信息存储中心（集中存储归档影像数据与患者信息，对应第 2 步“传输存储”）"
                ],
                [
                  "**影像工作站**",
                  "**影像技师工作站**（摆位/采集质控/预处理）、**影像医生工作站**（调阅、处理分析、写图文报告，对应第 3 步“显示”与第 4 步“处理”）、**临床医生工作站**调阅与**远程浏览**"
                ],
                [
                  "**附属设备**",
                  "胶片打印机（胶片打印）、光盘刻录机（光盘刻录）、图文报告打印输出等（对应第 5 步“输出打印”）"
                ],
                [
                  "**工作流程中的两类数据流**",
                  "影像数据流（黑色/粗线流向存储与工作站）＋ 控制流、患者信息流（连接 HIS/RIS 与登记及各工作站）"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**PACS 软硬件构成（P15 师备注）**：**硬件系统**包括各种影像信息采集设备、大容量存储设备、高性能服务器、高速网络、各种诊断及应用工作站、打印机等；**软件系统**包括基于硬件系统的**网络操作系统（NOS，network operation system）**、**PACS 服务器应用软件**与**客户端应用软件**等。"
            },
            {
              "type": "table",
              "head": [
                "PACS 分类（P25）",
                "实施范围与特点"
              ],
              "rows": [
                [
                  "**科级 PACS（mini PACS）**",
                  "在医院某个部门（科室）内实施的 PACS 系统"
                ],
                [
                  "**院级 PACS**",
                  "在整个医院内实施的完整 PACS 系统，特点是**与 HIS 相融合**"
                ],
                [
                  "**区域级 PACS**",
                  "在某一个区域（跨多家医疗机构）实施的 PACS 系统，在此基础上发展了**远程放射学**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**横向与纵向发展（P25，引自谢哲博士论文《医学影像信息系统中的智能化报告技术研究》，2020）**：横向发展体现**应用规模、应用场景**扩大（影像科 PACS/RIS → 多科室 PACS/RIS → 全院 PACS/RIS → 区域 PACS/RIS → **云 PACS/RIS、数据网格**）；纵向发展体现**效率、安全、智能**深化（图像压缩、三维重建、计算机辅助诊断、**人工智能**）。P26 展示 PACS 与放射、核医学、病理、超声、内镜等科室级影像系统及 HIS、电子病历的全面整合。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、RIS 定义、功能与 9 步工作流程（P27–P29）"
            },
            {
              "type": "p",
              "text": "**RIS 定义**：放射信息系统（**Radiology Information System，RIS**）是基于医院**影像科室工作流程和任务执行过程管理**的计算机信息系统，主要实现医学影像学检查**工作流程的计算机网络化控制、管理和医学图文信息的共享**（P27）。RIS 还包括**患者安排系统、放射科管理系统**等，涵盖从患者进入放射科后的**全部文本信息记录、日常工作管理和病例统计**（P29）。"
            },
            {
              "type": "table",
              "head": [
                "RIS 两大部分功能（P27 原列）",
                "具体子功能（共 13 项）"
              ],
              "rows": [
                [
                  "**（1）影像处理部分（7 项）**",
                  "1）数据接收功能；2）图像处理功能；3）测量功能；4）保存功能；5）管理功能；6）远程医疗功能；7）系统参数设置功能"
                ],
                [
                  "**（2）报告管理部分（6 项）**",
                  "1）预约登记功能；2）分诊功能；3）诊断报告功能；4）模板功能；5）查询功能；6）统计功能"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**RIS 工作流程 9 步（P28 原编号顺序，考试重点流程）**："
            },
            {
              "type": "list",
              "items": [
                "（1）由**临床医生提出影像检查申请**，**护士确认医嘱**，将信息上传到 RIS；",
                "（2）**记账**；",
                "（3）**预约时间**；",
                "（4）患者去检查室，**护士确认患者身份**；",
                "（5）**影像技师从 RIS 中下载**申请及患者资料；",
                "（6）影像技师根据申请对患者行放射检查，**从设备中获取检查结果**；",
                "（7）**影像医师从 RIS/PACS 中审阅检查结果，并写出报告，送往 RIS，再送往 HIS**；",
                "（8）**放射科主任或授权医师进行二级确认**（报告审核双签制度）；",
                "（9）**临床医师在 HIS/RIS 工作站上调阅检查报告**。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、PACS 与 RIS、HIS 的关系及其他科室影像系统（P29–P30）"
            },
            {
              "type": "table",
              "head": [
                "系统",
                "英文全称与中文名",
                "核心定位与三者关系（P29）"
              ],
              "rows": [
                [
                  "**HIS**",
                  "Hospital Information System，**医院信息系统**",
                  "广义上统领医院信息化的综合管理系统：为医院及其所属各部门提供**病人诊疗信息**并进行**行政管理信息**的收集、处理；实现病人诊疗过程中信息的**全过程追踪和动态管理**。PACS 与 RIS 可与 HIS 互联（如 RIS 报告送 HIS、临床在 HIS 调阅）"
                ],
                [
                  "**RIS**",
                  "Radiology Information System，**放射信息系统**",
                  "聚焦**放射科工作流程与文本/报告管理**（预约、分诊、报告、统计等），是科室级流程管理核心"
                ],
                [
                  "**PACS**",
                  "Picture Archiving and Communication System，**影像存储与通信系统**",
                  "聚焦**医学数字图像（像素数据）的获取、存储、显示与传输**，与 RIS 的文本流程互补（RIS/PACS 常联合运行）"
                ]
              ]
            },
            {
              "type": "table",
              "head": [
                "科室/场景（P30 原表）",
                "涉及设备/检查",
                "影像信息系统缩写与英文全称",
                "中文名称"
              ],
              "rows": [
                [
                  "放射科",
                  "CT、X 线、磁共振等",
                  "**RIS**：Radiology information system",
                  "放射影像信息系统"
                ],
                [
                  "超声科",
                  "B 超、彩超等",
                  "**UIS**：ultrasound information system",
                  "超声影像信息系统"
                ],
                [
                  "核医学科",
                  "PET、PET/CT 等",
                  "**PET/CT information system**",
                  "PET/CT 影像信息系统"
                ],
                [
                  "病理科",
                  "显微、荧光成像等",
                  "**PIS**：Pathology information system",
                  "病理影像信息系统"
                ],
                [
                  "内科（心电图）",
                  "心电图",
                  "**ECGIS**：ECG (electrocardiogram) information system",
                  "心电影像信息系统"
                ],
                [
                  "内镜室",
                  "内窥镜检查",
                  "**EIS**：Endoscopy information system",
                  "内镜影像信息系统"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "五、PACS 影像显示技术：窗技术（本章核心重点，P31–P37）"
            },
            {
              "type": "p",
              "text": "**为什么需要窗技术（P31）**：大多数显示设备只有 **8 bits 的动态范围（0～255，共 256 级灰阶）**，而典型的 CT 重建图像为 **12 bits**（可达 4096 个灰阶值）。人眼与显示器无法同时分辨这么大范围的灰阶差异，**窗技术用于把（大范围）小范围强度映射到显示设备中**——它是医生用以观察**不同密度正常组织或病变**的一种显示技术，又称窗宽窗位调节或对比度调节技术（Window Technique）。"
            },
            {
              "type": "p",
              "text": "**窗宽与窗位的定义与调节规律（P32、P19–P21 师备注）**："
            },
            {
              "type": "table",
              "head": [
                "参数",
                "英文与定义",
                "增大时",
                "减小时/相关规律"
              ],
              "rows": [
                [
                  "**窗宽 WW**\n（Window Width）",
                  "CT 图像上**显示的 CT 值范围**（宽度）",
                  "**增大窗宽**：图像包含的 CT 值范围↑，可显示具有不同密度的**组织结构/解剖层次增多↑**，但各结构间**灰度级别差↓（灰阶差↓）→ 组织间对比度下降**",
                  "**减少窗宽**：显示 CT 值范围↓，显示的组织结构层次↓（减少），但各结构间灰度差↑ → **组织间对比度增加**"
                ],
                [
                  "**窗位 WL / WC**\n（Window Level / Window Center）",
                  "窗的**中心位置**（中心 CT 值）",
                  "**提高/升高窗位**：屏上显示的图像**变黑（变暗）**（因相同 CT 值离更高窗位中心偏左，被映射到更低灰阶）",
                  "**降低窗位**：图像**变白（变亮）**；当窗宽相同时，窗位不同则其所包含的 CT 值范围也不同"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**窗的显示 CT 值区间公式**（据 P33 三种标准窗数值严格反推并验证）："
            },
            {
              "type": "code",
              "text": "显示范围下限 CT_min = WL − WW/2\n显示范围上限 CT_max = WL + WW/2\n低于下限的 CT 值全部显示为黑（0），高于上限的全部显示为白（255）"
            },
            {
              "type": "table",
              "head": [
                "临床常用窗（P33 C/W 标注，C/W = 窗位/窗宽）",
                "窗位 WL (HU)",
                "窗宽 WW (HU)",
                "计算范围 [WL−WW/2, WL+WW/2]",
                "适用观察（组织密度特点）"
              ],
              "rows": [
                [
                  "**肺窗**",
                  "**−600**",
                  "**1700**",
                  "−600−850 = **−1450 HU** ～ −600+850 = **+250 HU**（与 P33 图下标注 −1450HU、+250HU 完全一致）",
                  "肺含气组织密度低（CT 值多在 −900～−500 HU），肺窗宽且中心偏负"
                ],
                [
                  "**纵隔窗**",
                  "**−50**",
                  "**400**",
                  "−50−200 = **−250 HU** ～ −50+200 = **+150 HU**（与 P33 标注 −250HU 及计算值 +150HU 一致）",
                  "软组织 CT 值约 20～60 HU，窄窗宽以提高软组织间对比度"
                ],
                [
                  "**骨窗**",
                  "**1000**",
                  "**2500**",
                  "1000−1250 = **−250 HU** ～ 1000+1250 = **+2250 HU**（与 P33 标注 −250HU、+2250HU 完全一致）",
                  "骨皮质 CT 值很高（数百至上千 HU），需极高窗位与超宽窗宽显示骨细节"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "课件随堂判断题两道（5 分，难易度中）",
              "text": "① **P34**：“PACS 中增大窗宽，图像上可显示的解剖结构增多，组织间对比度下降。” → **A 正确**（窗宽 500 调大到 1700 且窗位同为 −600 时，P35 ImageJ 演示图验证：结构层次变多、对比变灰变淡）。② **P36**：“PACS 中窗宽不变，窗位增高，影像中同一部位变亮。” → **B 错误**（P37 演示：窗宽同为 1700，窗位由 −600 升高至 −100 时图像**变暗**，即变亮是错误描述）。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "关于 PACS（影像存储与通信系统）的主要功能，下列哪项不属于 P23 列出的核心功能？（　）",
              "options": [
                "医学影像的采集和数字化",
                "图像的存储和管理与数字化图像高速传输",
                "图像的数字化处理和重现及与其他信息集成",
                "直接替代外科医生进行开腹手术切除病灶"
              ],
              "answer": 3,
              "explain": "P23 五大功能为采集数字化、存储管理、高速传输、数字化处理和重现、与其他信息集成；A、B、C 均在其中，D 显然错误。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P23",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "按实施范围从小到大排列，PACS 的正确分类顺序是（　）。",
              "options": [
                "区域级 PACS → 院级 PACS → 科级 PACS",
                "科级 PACS（mini PACS）→ 院级 PACS（与 HIS 融合）→ 区域级 PACS（发展远程放射学）",
                "院级 PACS → 区域级 PACS → 科级 PACS",
                "三者范围完全相同，没有区别"
              ],
              "answer": 1,
              "explain": "P25：科级 PACS 在某部门内实施（mini PACS）；院级 PACS 在全院实施并与 HIS 融合；区域级 PACS 在某区域实施并发展远程放射学。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P25",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在 RIS 的 9 步工作流程（P28）中，影像医师写出诊断报告后，下一步正确的流程是（　）。",
              "options": [
                "直接由患者本人签字确认并发给药房抓药",
                "报告送往 RIS 再送往 HIS，由放射科主任或授权医师进行二级确认后供临床医师调阅",
                "报告直接销毁只保留胶片",
                "跳过报告审核，立即进行下一次 CT 扫描"
              ],
              "answer": 1,
              "explain": "P28 第 7–9 步：报告送往 RIS 再送往 HIS → 放射科主任或授权医师二级确认 → 临床医师在 HIS/RIS 工作站调阅。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P28",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "按 P27 原表，下列属于 RIS“报告管理部分”功能的有（　）。",
              "options": [
                "预约登记功能、分诊功能",
                "诊断报告功能与模板功能",
                "查询功能与统计功能",
                "远程医疗功能与系统参数设置功能"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "D 中的远程医疗与系统参数设置属于 P27 第（1）部分“影像处理部分”的 7 项功能，其余 6 项归报告管理部分。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P27",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "MRI 图像矩阵为 512×512，某科室 PACS 显示设备动态范围为 8 bits（0~255），而 CT/MR 重建图像常为 12 bits。需要窗技术的根本原因是（　）。",
              "options": [
                "12 bits 图像像素数量更少",
                "显示器只能呈现 256 级灰阶，无法完整分辨 12 bits 重建图像丰富的灰阶范围，需将目标 CT 值区间映射到 0–255",
                "8 bits 显示器不能显示任何黑白颜色",
                "窗技术是用来改变病人实际组织 CT 值的"
              ],
              "answer": 1,
              "explain": "P31：大多数显示设备只有 8 bits（0~255）动态范围，典型重建图像为 12 bits，窗技术把目标强度范围映射到显示设备。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P31",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "在 PACS 中增大窗宽，图像上可显示的解剖结构增多，组织间对比度下降。",
              "answer": true,
              "explain": "P34 随堂判断题答案 A（正确）。增大窗宽后纳入的 CT 值范围扩大，层次增多，但灰阶差变小、对比度下降（P32、P35 演示）。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P34",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "judge",
              "stem": "在 PACS 中窗宽不变，窗位增高，影像中同一部位变亮。",
              "answer": false,
              "explain": "P36 随堂判断题答案 B（错误）。窗位升高图像变暗/变黑，降低窗位图像才变白/变亮（P19 备注与 P37 演示：窗位 −600 升至 −100 图像变暗）。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P36",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "纵隔窗参数 C/W（窗位/窗宽）为 −50 / 400（单位 HU），则该窗显示的 CT 值范围是（　）。",
              "options": [
                "[−250 HU, +150 HU]",
                "[−450 HU, +350 HU]",
                "[−50 HU, +400 HU]",
                "[−250 HU, +250 HU]"
              ],
              "answer": 0,
              "explain": "窗宽窗位范围公式 [WL−WW/2, WL+WW/2] = [−50−200, −50+200] = [−250, +150] HU，与 P33 图标注及计算完全一致。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P33",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "关于肺窗、纵隔窗与骨窗的典型参数及用途，下列对应正确的有（　）。",
              "options": [
                "肺窗 C/W ≈ −600/1700，显示范围 −1450～+250 HU",
                "骨窗 C/W ≈ 1000/2500，显示范围 −250～+2250 HU",
                "纵隔窗窗宽较窄（400 HU），有利于提高软组织间对比度",
                "骨窗窗位高达 1000 HU，是为了专门观察肺内空气密度"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "D 逻辑错误：骨窗高窗位宽窗宽是为了显示高密度骨质结构；肺内空气由肺窗观察。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P33",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "内镜室内窥镜检查对应的专科影像信息系统缩写及英文为（　）。",
              "options": [
                "PIS，Pathology information system",
                "EIS，Endoscopy information system",
                "ECGIS，ECG information system",
                "UIS，ultrasound information system"
              ],
              "answer": 1,
              "explain": "P30 对照表：内镜室 EIS（Endoscopy information system）；PIS 病理、ECGIS 心电、UIS 超声。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P30",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述广义 HIS、RIS 与 PACS 的定义侧重以及三者在放射检查流程中的协作关系。",
              "answerPoints": [
                "HIS（医院信息系统）是提供全院病人诊疗信息与行政管理信息收集处理、实现全过程追踪动态管理的综合系统",
                "RIS（放射信息系统）基于影像科室工作流程与任务执行管理，负责检查申请、预约、记账、分诊、报告与统计等流程和医学图文文本信息共享",
                "PACS 负责医学数字图像本身的获取、数字化、存储、高速传输、显示和处理重现",
                "协作链：临床在 HIS 提申请 → 传至 RIS 预约登记 → 技师从 RIS 下载资料并通过设备采集图像进入 PACS 存储 → 医师在 RIS/PACS 审图写报告，经二级确认后报告经 RIS 送 HIS，临床医师在 HIS/RIS 调阅图文结果"
              ],
              "explain": "综合 P27–P29 三者定义、P28 九步流程及 P26 系统集成关系。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P29",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "医学影像信息学进展：AI、多模态精准放疗、流程优化与数据安全",
          "summary": "医学影像信息学正向 AI 全流程赋能、多模态影像与精准放疗靶区勾画、智能扫描工作流优化及严格网络安全与隐私保护方向发展。",
          "tags": [
            "AI放射学",
            "多模态精准医学",
            "TPS生物靶区",
            "uAI",
            "患者摆位",
            "网络安全白皮书",
            "隐私保护"
          ],
          "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P39–P48",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-9-医学影像信息学(14).pptx》，课件标题标识「第九章」（标题页见 P1，题名《医学影像信息学》），主讲教师：戎军艳；对应课程教学课次第 9 次「医学影像信息学」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P39–P48。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-9-医学影像信息学(14).pptx。本知识点正文严格依据该课堂课件整理。 医学影像信息学进展部分；P41–P44 为 NPJ Digit Med 文献网页截图，按可辨识的摘要与方法标签如实摘录，未编造未显示数值。P48 为章节收束标题页。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、进展总览：四大方向（P39 原图）"
            },
            {
              "type": "p",
              "text": "医学影像信息学的主要进展集中在四个方面：**① 人工智能与深度学习技术的应用；② 多模态影像与精准医学；③ 影像工作流程的优化；④ 数据安全与隐私保护**。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、人工智能与深度学习技术应用（P40–P44）"
            },
            {
              "type": "p",
              "text": "**对放射科医师角色的重塑（P40）**：引用 Wichtmann B.D. 等发表于 *Eur Radiol*（2025）的观点：凭借在**自动化、准确性和客观性**方面的优势，AI 将深刻影响放射学实践的方方面面——从**工作流管理（workflow management）**，到**成像（imaging）、诊断（diagnostics）、报告（reporting）和数据驱动分析（data-driven analytics）**——从而使放射科医师能够**专注于价值驱动的任务，改善患者护理**。图中放射科全流程节点包括：患者准备、检查预约/医嘱、方案制定（Protocoling）、数据采集（Acquisition：X-ray、CT 含筛查等）、图像解读（Interpretation）、报告生成（Report generation）、沟通与数据管理/存储调度/排班管理等。"
            },
            {
              "type": "p",
              "text": "**前沿研究实例：胰腺囊性肿瘤（PCN）深度学习 CT 分层诊断（P41–P44）**：文献 Yuan X, et al., *Deep learning CT model for stratified diagnosis of pancreatic cystic neoplasms: multicenter development, validation, and real-world clinical impact*, **NPJ Digital Medicine**, 2025, 8(1): 609（doi: 10.1038/s41746-025-01970-y）。课件截图可核实的要点："
            },
            {
              "type": "list",
              "items": [
                "**任务目标**：针对胰腺囊性肿瘤（PCN），用深度学习 CT 模型做**分层诊断**，区分**非黏液性（Non-mucinous PCN，偏良性/低风险）**与**黏液性（Mucinous PCN，具癌前病变潜能）**，辅助临床决定是否手术干预。",
                "**训练样本构成（截图文字）**：训练集包含 **299 例癌前病变（precancerous，占 29.9%）和 214 例恶性（malignant）成分/病例**等标注样本。",
                "**输入影像与处理流程（截图标签）**：包含**配准（Registration）**对齐不同期相 CT——**非增强期（Non-enhanced phase）**与**门静脉期（Portal phase）**多期相图像；经**自动影像定量参数（Automated imaging quantification parameters）**提取后输入深度学习模型。",
                "**临床验证设计**：开展**多阅片者、多病例（MRMC）研究**——截图标注 **8 名不同年资阅片者（readers with different experience），MRMC 数据集 n = 500**，验证 AI 辅助对真实世界临床决策的影响（与正文“multicenter development, validation, and real-world clinical impact”对应）。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、多模态影像与精准医学（P45）"
            },
            {
              "type": "p",
              "text": "课件以**放射治疗靶区勾画**为例（原图标签：**坏死区、解剖定位靶区、生物活性靶区 → TPS 生物靶区**）：传统放疗主要依据 CT 解剖轮廓勾画“**解剖定位靶区**”（GTV/CTV 形态靶区）；现代精准放疗结合 PET、功能 MRI 等功能/多模态影像，识别肿瘤内部**生物活性靶区**（高代谢活性肿瘤区域）与**坏死区**，输入 **TPS（Treatment Planning System，放射治疗计划系统）**构建**生物靶区（Biological Target Volume, BTV）**，实现“见解剖更见代谢活性”的个体化剂量雕刻。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、影像工作流程的优化：联影 uAI 智能设备与全栈方案（P46）"
            },
            {
              "type": "list",
              "items": [
                "**智能扫描前与扫描中感知技术（P46 左半图）**：基于 **2D/3D 摄像头**进行 **360° 人体 3D 建模** → **智能识别患者身高、体型等信息并精准推送扫描参数**；**自动识别病人摆位**、实时“遥控”扫描设备（自动进床/移床对位）；**实时监测患者运动**并提醒医生患者状态变化；**智能感知扫描间环境、防止扫描碰撞**；采用**嵌入式 AI 运算单元**，全模态设备通用。",
                "**uAI（联影智能）三大赋能方向**：① **uAI 赋能临床**：提供贯穿**成像、筛查、随访、区分/确诊、治疗、评估/预测**的全栈式 AI 解决方案（让 AI 成为用户的最佳伙伴）；② **uAI 赋能设备**：“追根溯源”，以 AI 从源头赋能全线医学影像设备，实现**智能数据获取、智能数据处理、智能诊疗应用**，大幅提升工作效率、助力精准诊疗；③ **uAI 赋能科研**：打造医学影像 AI 共享平台与生态系统，实现从技术、应用的自用到共享，跨界开放，加速临床科研成果落地与产业化。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "五、数据安全与隐私保护：ACR/SIIM 联合白皮书（P47）"
            },
            {
              "type": "p",
              "text": "**权威依据**：Chen P.H. et al., *Protecting Radiology Data and Devices Against Cybersecurity Threats: A Joint White Paper of the ACR and Society for Imaging Informatics in Medicine*（美国放射学会 ACR 与影像信息协会 SIIM 联合白皮书），*Journal of the American College of Radiology*, **2025**。"
            },
            {
              "type": "p",
              "text": "**放射科网络安全检查表十大类别（P47 框图）**：① 系统和设备安全；② 数据保护和隐私；③ 网络安全；④ 用户身份验证和管理；⑤ 供应商和第三方管理；⑥ 事件响应和业务连续性；⑦ 合规性和法律要求；⑧ 物理安全；⑨ 持续改进；另配套硬件设备盘点清单覆盖：软件和硬件设备清单、网络基础设施、数据存储和管理系统、软件应用、门禁系统、供应商特定信息、安全措施和协议、合规与审计、定期更新周期。"
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "检查表落地细节（P47 引文 Table 3 示例）",
              "text": "安全措施和协议（Security measures and protocols）具体检查：所有已安装的安全措施是否纳入清单（如**杀毒软件 antivirus software、防火墙 firewalls、入侵检测系统 intrusion detection systems**）？是否有书面的安全措施更新与漏洞响应流程？是否定期开展安全培训？——体现放射科数据安全是“技术＋制度＋盘点”的持续体系，而非一次性装机防护。"
            }
          ],
          "quiz": [
            {
              "type": "multiple",
              "stem": "课件 P39 归纳的医学影像信息学四大主要进展方向包括（　）。",
              "options": [
                "人工智能与深度学习技术的应用",
                "多模态影像与精准医学",
                "影像工作流程的优化",
                "数据安全与隐私保护"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P39 原图四个方框即为 A、B、C、D 四项。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P39",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "根据 Eur Radiol 2025 文献引文（P40），AI 深刻影响放射学实践的最终落脚点是（　）。",
              "options": [
                "彻底取代放射科医师并取消其岗位",
                "从工作流管理到成像、诊断、报告和数据分析全流程发挥作用，使放射科医师专注价值驱动任务、改善患者护理",
                "只用于增加胶片打印量",
                "限制多模态数据的使用"
              ],
              "answer": 1,
              "explain": "P40 英文引文结尾：“freeing radiologists to focus on value-driven tasks that improve patient care”。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P40",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在 NPJ Digital Medicine 2025 胰腺囊性肿瘤 CT 深度学习研究（P41–P44）中，模型主要帮助临床区分的两类病变倾向是（　）。",
              "options": [
                "骨折与脱位",
                "非黏液性（Non-mucinous）与黏液性（Mucinous）胰腺囊性肿瘤",
                "近视眼与远视眼",
                "牙周炎与牙龈炎"
              ],
              "answer": 1,
              "explain": "截图标签明确含 Non-mucinous PC 与 Mucinous PC 分类输出，研究题名聚焦胰腺囊性肿瘤分层诊断。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P43",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在精准放疗多模态靶区勾画中，TPS 生物靶区形成时综合考虑的内部区域包括（　）。",
              "options": [
                "坏死区、解剖定位靶区、生物活性靶区",
                "仅患者姓名缩写区",
                "仅床位编号区",
                "与病灶无关的体表外空气区"
              ],
              "answer": 0,
              "explain": "P45 图内三个标签：坏死区、解剖定位靶区、生物活性靶区汇入“TPS 生物靶区”。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P45",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据联影 uAI 影像工作流优化案例（P46），嵌入式 AI 与 2D/3D 摄像头在扫描设备上可实现的功能有（　）。",
              "options": [
                "360° 人体 3D 建模并智能识别身高体型、精准推送参数",
                "自动识别摆位并实时遥控扫描设备",
                "实时监测患者运动并提醒状态变化、防止扫描碰撞",
                "完全取消辐射防护要求"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "A、B、C 为 P46 左图明确列出的智能功能；D 在课件中不存在且违背医疗安全常识。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P46",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "ACR 与 SIIM 2025 联合白皮书建议放射科只做好防火墙即可，无需用户身份验证、供应商管理和事件响应计划。",
              "answer": false,
              "explain": "错误。P47 网络安全检查表涵盖系统和设备安全、数据保护隐私、网络安全、用户身份验证和管理、供应商和第三方管理、事件响应与业务连续性、合规法律、物理安全等完整体系。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P47",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "医学影像网络安全检查表中提到的三类常见终端/网络安全防护措施软件系统是杀毒软件（antivirus）、____（firewall）和入侵检测系统（____ system）。",
              "answerPoints": [
                "第 1 空：防火墙",
                "第 2 空：intrusion detection（入侵检测）"
              ],
              "explain": "P47 引文 Table 3 Security measures and protocols 原文举例。",
              "source": "《大数据-9-医学影像信息学(14).pptx》（第九章）P47",
              "freq": "中频"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c10",
      "title": "第10章 医学影像智能分析",
      "desc": "依据戎军艳老师课堂课件《医学影像智能分析》（封面第十章，P5）整理：涵盖影像组学概念与流程、形态/一阶/纹理特征提取、特征筛选与建模及局限、深度学习分割与平扫 CT 胰腺癌三阶段筛查。",
      "knowledge": [
        {
          "title": "影像组学的概念、发展历程与四步流程",
          "summary": "影像组学从常规医学影像中高通量挖掘特征用于疾病定量表征，目标是实现个体化诊疗及预后评估；2008 年 Gillies 与 Lambin 的相遇催生该领域，标准流程为感兴趣区分割→特征提取→特征筛选→建模评估。",
          "tags": [
            "影像组学",
            "测量即知",
            "Lambin",
            "Gillies",
            "列线图",
            "个体化诊疗"
          ],
          "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P5、P8–P16、P43",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-10-医学影像智能分析-轨4-Add(3).pptx》，课件标题标识「第十章」（标题页见 P5，题名《医学影像智能分析》），主讲教师：戎军艳；对应课程教学课次第 10 次「医学影像智能分析」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P8–P16。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-10-医学影像智能分析-轨4-Add(3).pptx。本知识点正文严格依据该课堂课件整理。 封面标识“第十章”见 P5，主讲戎军艳；影像组学概念、起源、文献与临床应用见 P8–P15，随堂单选 P16，三大局限 P43。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、从定性判断到定量评估：影像组学的提出背景"
            },
            {
              "type": "p",
              "text": "传统医学影像诊断主要做**定性判断**（判断疾病“有无”），而临床还需要**定量评估**疾病的发展状态。荷兰马斯特里赫特大学 **Philip Lambin** 教授强调名言 **“Meten is weten”（测量即知）**，定量评估最早用于**肿瘤诊断**（P8–P9）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、学科起源与关键文献时间线"
            },
            {
              "type": "table",
              "head": [
                "时间/文献",
                "核心事件或贡献"
              ],
              "rows": [
                [
                  "**2008 年**（P9）",
                  "美国 Moffitt 癌症中心 **Robert J. Gillies**（2008 年 TEFAF Chair）与马斯特里赫特大学 **Philip Lambin**（Visiting scholar）在学术访问中偶然相遇，交流中催生了**影像组学（Radiomics）**研究思想"
                ],
                [
                  "**Eur J Cancer 2012, 48:441–446**",
                  "Lambin 等发表影像组学奠基性论文，系统提出从影像中高通量提取特征并用于预后/表型解码的范式"
                ],
                [
                  "**Nat Commun 2014, 5:4006**",
                  "影像组学特征解码肿瘤表型的代表性研究"
                ],
                [
                  "**Nat Rev Clin Oncol 2017, 14(12):749–762**",
                  "影像组学临床转化综述，阐述从图像到临床决策的路径"
                ],
                [
                  "**Nat Rev Clin Oncol 2023, 20(2):69–82** 与 **2022, 19(2):132–146**",
                  "领域进展与标准化/可重复性挑战综述（P10、P43 引用）；中文参考教材为田捷等《影像组学基础》（科学出版社）"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "影像组学定义（P10 中英文对照，必背）",
              "text": "**中文定义**：从常规医学影像中充分挖掘**高通量特征**，用于**疾病定量表征**，并据此**构建预测模型**，实现疾病的**个体化诊疗及预后评估**。英文核心对应 Radiomics — high-throughput extraction of quantitative imaging features for individualized diagnosis/treatment and prognosis assessment。"
            },
            {
              "type": "p",
              "text": "**课内随堂测 1（P16，单选“不正确的是”）**：A“从常规医学影像中充分挖掘高通量特征属于影像组学范畴”、B“影像组学的目的之一即为测量即知”、D“在预测建模中，通常基于机器学习方法进行”均符合课件；**C“影像组学的最终目标是疾病诊断”错误**——P10 明确最终目标是**个体化诊疗及预后评估**，疾病诊断只是其中一个环节。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、影像组学的典型临床应用（P11–P15）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 272\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"272\" fill=\"#f8fafc\"/><defs><marker id=\"bds23-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">影像组学四大临床应用方向（P11–P15）</text><rect x=\"20.0\" y=\"42.0\" width=\"311.0\" height=\"99.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"42.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"175.5\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">病理分型与诊断</text><text x=\"33.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 基于术前影像特征区分肿瘤良恶性与分子/病理亚型</text><text x=\"33.0\" y=\"116.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 辅助无创病理替代评估</text><rect x=\"349.0\" y=\"42.0\" width=\"311.0\" height=\"99.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><rect x=\"349.0\" y=\"42.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"504.5\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">转移术前预测</text><text x=\"362.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 如结直肠癌淋巴结转移术前预测</text><text x=\"362.0\" y=\"116.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 构建 Tumor + Radscore 列线图辅助临床决策</text><rect x=\"20.0\" y=\"159.0\" width=\"311.0\" height=\"99.0\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"159.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#b45309\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"175.5\" y=\"179.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">疗效评估与降阶梯治疗</text><text x=\"33.0\" y=\"210.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 预测放化疗/靶向治疗反应</text><text x=\"33.0\" y=\"233.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 识别低获益人群，避免过度治疗</text><rect x=\"349.0\" y=\"159.0\" width=\"311.0\" height=\"99.0\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><rect x=\"349.0\" y=\"159.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#7c3aed\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><text x=\"504.5\" y=\"179.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">生存期与预后预测</text><text x=\"362.0\" y=\"210.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 预测总生存期（OS）等终点</text><text x=\"362.0\" y=\"233.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 指导术后随访强度与个体化干预</text></svg>",
              "caption": "依据戎军艳《医学影像智能分析》P11–P15 整理"
            },
            {
              "type": "p",
              "text": "**列线图（Nomogram）量化研究实例（P15）**：一项将 **Tumor stalk（肿瘤蒂）临床征象**与 **Radscore（影像组学评分）**结合的列线图模型（Eur Radiol 2020;30(9):4816–4827），其**训练集准确率 Acc = 0.872、AUC = 0.924**；**验证集 Acc = 0.848、AUC = 0.877**。可见验证集指标较训练集略有回落，提示建模后必须在独立验证集中检验泛化能力。"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 146\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"146\" fill=\"#f8fafc\"/><defs><marker id=\"bds24-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">影像组学研究四步标准流程（P13）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 感兴趣区分割</text><text x=\"92.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">ROI Segmentation</text><text x=\"92.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">勾画病灶边界</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 特征提取</text><text x=\"257.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Feature Extraction</text><text x=\"257.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">形态/一阶/纹理</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ 特征筛选</text><text x=\"422.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Feature Selection</text><text x=\"422.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">去冗余、降维</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">④ 建模评估</text><text x=\"587.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Modeling &amp; Evaluation</text><text x=\"587.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">预测与验证</text><line x1=\"165.0\" y1=\"88.0\" x2=\"185.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds24-arr)\"/><line x1=\"330.0\" y1=\"88.0\" x2=\"350.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds24-arr)\"/><line x1=\"495.0\" y1=\"88.0\" x2=\"515.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds24-arr)\"/></svg>",
              "caption": "P13 流程图：分割 → 提取 → 筛选 → 建模评估"
            },
            {
              "type": "p",
              "text": "流程说明（P13）：先由人工或自动算法分割出**感兴趣区（ROI）**；随后提取高通量定量特征；再通过统计与机器学习方法筛选与结局最相关、冗余度最低的特征子集；最后建立预测模型（常用 Logistic 回归、支持向量机、列线图等）并评估效能。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "【P16 随堂单选】以下关于影像组学的论述，不正确的是（　）。",
              "options": [
                "从常规医学影像中充分挖掘高通量特征属于影像组学范畴",
                "影像组学的目的之一即为测量即知",
                "影像组学的最终目标是疾病诊断",
                "在预测建模中，通常基于机器学习方法进行"
              ],
              "answer": 2,
              "explain": "P16 原题，正确选项为 C。影像组学的最终目标是 P10 定义的“实现疾病的个体化诊疗及预后评估”，而非仅局限于疾病诊断。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P16",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "Lambin 教授名言“Meten is weten”的含义与影像组学思想起源的关键年份分别是（　）。",
              "options": [
                "“眼见为实”；1998 年",
                "“测量即知”；2008 年 Gillies 与 Lambin 的相遇交流",
                "“计算即真理”；1973 年",
                "“数据即模型”；2012 年"
              ],
              "answer": 1,
              "explain": "P8–P9：Lambin 强调“Meten is weten”（测量即知）；2008 年 Moffitt 癌症中心 Robert J. Gillies 与 Lambin 相遇交流催生影像组学。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P8–P9",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "影像组学的标准研究流程依次为：感兴趣区____ → 特征____ → 特征____ → 建模评估。",
              "answerPoints": [
                "第 1 空：分割",
                "第 2 空：提取",
                "第 3 空：筛选"
              ],
              "explain": "P13 流程图四步：ROI 分割、特征提取、特征筛选、建模评估。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P13",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "P15 所示 Tumor stalk + Radscore 列线图研究中，模型在训练集与验证集的 AUC 分别为（　）。",
              "options": [
                "0.872 与 0.848",
                "0.924 与 0.877",
                "0.848 与 0.872",
                "0.877 与 0.924"
              ],
              "answer": 1,
              "explain": "P15：训练集 Acc=0.872、AUC=0.924；验证集 Acc=0.848、AUC=0.877。注意区分准确率 Acc 与曲线下面积 AUC。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P15",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P11–P15 课件，影像组学在肿瘤诊疗中的典型应用包括（　）。",
              "options": [
                "病理分型与诊断辅助",
                "癌症转移的术前预测（如结直肠淋巴结转移列线图）",
                "疗效评估与避免过度治疗",
                "总生存期与治疗预后预测",
                "完全替代病理活检并在无任何验证下直接开药"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P11–P15 列举了病理分型/诊断、转移术前预测、疗效评估、生存期与预后预测；E 项违背辅助定位和个体化诊疗原则。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P11–P15",
              "freq": "中频"
            },
            {
              "type": "term",
              "stem": "影像组学（Radiomics）",
              "explain": "从常规医学影像中充分挖掘高通量定量特征，用于疾病定量表征，并据此构建预测模型，实现疾病个体化诊疗及预后评估的交叉学科方向。其思想强调“测量即知”，标准流程包括感兴趣区分割、特征提取、特征筛选与建模评估四步。",
              "explainBrief": "高通量提取常规医学影像定量特征并建模，实现疾病定量表征与个体化诊疗及预后评估。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P10",
              "freq": "高频",
              "level": "重点"
            },
            {
              "type": "short",
              "stem": "简述影像组学“测量即知”理念与临床定性诊断之间的互补关系。",
              "answerPoints": [
                "传统影像诊断侧重定性判断疾病的有无，难以精确刻画肿瘤内部异质性与发展状态",
                "影像组学把医学影像中肉眼难以识别的灰度、纹理与形态信息转化为高通量定量指标，体现“测量即知”",
                "通过特征筛选与机器学习建模，将定量特征映射到病理分型、转移风险、疗效和生存预后等临床终点，服务个体化诊疗"
              ],
              "explain": "综合 P8–P13 内容，强调定量表型与个体化预测模型，而不是否定医生诊断。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P8–P13",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "影像组学特征提取：形态、一阶灰度与纹理特征（GLCM 精算）",
          "summary": "形态特征描述 ROI 大小与形状、与灰度无关；一阶特征基于灰度直方分布；二阶纹理以 Haralick GLCM 为代表，沿 0°/45°/90°/135° 统计灰度共生关系并汇总 P(i,j)，另含 GLRLM、GLSZM、NGTDM、GLGLM 等矩阵。",
          "tags": [
            "形态特征",
            "一阶特征",
            "纹理特征",
            "GLCM",
            "Haralick",
            "灰度直方图",
            "方向叠加"
          ],
          "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P17–P37",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-10-医学影像智能分析-轨4-Add(3).pptx》，课件标题标识「第十章」（标题页见 P5，题名《医学影像智能分析》），主讲教师：戎军艳；对应课程教学课次第 10 次「医学影像智能分析」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P17–P37。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-10-医学影像智能分析-轨4-Add(3).pptx。本知识点正文严格依据该课堂课件整理。 特征提取部分：形态特征 P18–P22、一阶灰度特征 P23–P26、纹理矩阵与 Haralick GLCM P27–P37。GLCM 方向与矩阵页图片已经逐张核对。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、三大类特征对比总览（P18–P28）"
            },
            {
              "type": "table",
              "head": [
                "特征类别",
                "统计层级与物理含义",
                "代表指标（课件列举）",
                "关键辨析"
              ],
              "rows": [
                [
                  "**形态特征**（Shape，P18–P21）",
                  "描述感兴趣区几何尺寸与轮廓形态",
                  "长径、短径、公称直径、面积/体积、形状指数、弯曲度",
                  "**与图像灰度无关**，与目标区域大小和形状有关"
                ],
                [
                  "**一阶特征**（First-order，P23–P25）",
                  "只统计单个像素灰度值的**直方分布**，不考虑像素间空间位置关系",
                  "Maximum、Minimum、Median、Mean（均值）、SD（标准差）、Entropy（熵）、Smoothness（平滑度）、Skewness（偏度）、Third moment（三阶矩）、Kurtosis（峰度）",
                  "灰度标准差、均值均属于此类；示例 Mean=111.4923"
                ],
                [
                  "**二阶/高阶纹理特征**（Texture，P27–P28）",
                  "刻画灰度在空间邻域中的**相互依赖与排列规律（纹路）**",
                  "矩阵类型：**GLCM**（灰度共生矩阵）、**GLRLM**（灰度游程长度矩阵）、**GLSZM**（灰度区域大小矩阵）、**NGTDM**（邻域灰度差矩阵）、**GLGLM**（灰度依赖矩阵）",
                  "反映粗糙度、对比度、异质性等“纹路”信息"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "info",
              "title": "课内随堂测 2（P22 单选“不正确的是”）与测 3（P26 单选“正确的是”）",
              "text": "**P22 答案 C**：“形态学特征与目标区域的纹路有关”错误——与纹路有关的是**纹理特征**；形态特征与图像灰度无关、与形状和大小有关（A、B、D 正确）。\n**P26 答案 B**：“灰度标准差属于灰度直方分布特征”正确；A“最大长径尺度属于该类别”错误（长径属于形态特征），C“灰度均值不属于该类型”错误（均值属于一阶统计），D“与目标区域的大小有关”混淆了形态尺寸特征与灰度分布特征。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、形态特征尺寸换算示例与课件口径校注（P21）"
            },
            {
              "type": "p",
              "text": "P21 在像素间距标注为 **pixel spacing = 5 mm** 的示意图旁给出三个公式：长径 <code>13×5 = 65 mm</code>、短径 <code>6×5 = 30 mm</code>、面积 <code>(6×13−13)×0.25 = 16.25 mm²</code>。"
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "口径校注（忠实引用课件＋医学计量常识提示）",
              "text": "P21 页面同时写有 <code>pixel spacing=5mm</code> 与面积公式中的 <code>×0.25</code> 系数，两者计量口径并不一致（若像素间距为 5 mm，单像素面积应为 25 mm²；若面积为 16.25 mm²，0.25 mm² 对应的是 0.5 mm 间距）。学习时应**掌握“物理长度 = 像素数 × 像素间距、ROI 面积 = 像素计数 × 单像素面积”的原理**，计算考试题时以题目明确给出的像素间距或公式系数为准。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、Haralick GLCM：四个扫描方向与多方向叠加"
            },
            {
              "type": "p",
              "text": "GLCM 由 **Robert M. Haralick** 等于 **1973 年**提出（*IEEE Transactions on Systems, Man, and Cybernetics*, 1973, **SMC-3(6): 610–621**，论文《Textural Features for Image Classification》，P28–P29）。以中心像素 <code>I(i,j)</code> 为基准，其 8 邻域位置与方向对应关系如下（P29）："
            },
            {
              "type": "table",
              "head": [
                "方向",
                "邻接步长位置（行 r 向下增大、列 c 向右增大）",
                "P30–P33 对应矩阵页"
              ],
              "rows": [
                [
                  "**0°**",
                  "水平向右：<code>I(i, j+1)</code>",
                  "P30"
                ],
                [
                  "**45°**",
                  "右上对角：<code>I(i−1, j+1)</code>（课件 P29 将 <code>I(i−1,j+1)</code> 格标注为 45°）",
                  "P31"
                ],
                [
                  "**90°**",
                  "垂直向下：<code>I(i+1, j)</code>",
                  "P32"
                ],
                [
                  "**135°**",
                  "左下对角：<code>I(i+1, j−1)</code>",
                  "P33"
                ]
              ]
            },
            {
              "type": "p",
              "text": "四个方向的矩阵相加得到综合共生关系 <code>P(i,j) = 0°GLCM + 45°GLCM + 90°GLCM + 135°GLCM</code>（P34），再据此计算 **contrast（对比度）、autocorrelation（自相关）、cluster prominence（簇突出度）、cluster tendency（簇倾向）、difference average（差平均）、difference entropy（差熵）** 等共 **26 个定量指标**（P37）。"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "【课堂随堂第 5 题】45° GLCM 标红缺失格精算（P36，答案 = 2）",
              "text": "**题目（P36）**：已知 6×6 数字图像 <code>I</code>，则右侧 45° GLCM（5×5，灰度级 1～5）矩阵左上角红色缺失格的值是多少？\n\n图像矩阵 I：\n<code>1 2 2 1 5 4</code>\n<code>2 1 4 2 4 5</code>\n<code>1 2 3 5 1 3</code>\n<code>1 1 5 5 3 1</code>\n<code>4 1 2 3 1 2</code>\n<code>5 1 1 2 1 4</code>\n\n右侧 GLCM 除左上角红外其余元素为：第 1 行其余为 4、1、0、1；第 2 行 1、1、0、1、2；第 3 行 0、0、2、0、0；第 4 行 2、0、0、1、0；第 5 行 2、0、0、1、1。\n\n**解答**：45° 方向按课件 P29 取当前像素 <code>(r, c)</code> 与其**右上方**邻接像素 <code>(r−1, c+1)</code> 配对，只统计矩阵内部有效配对。对 6×6 图像沿 <code>(r, c) → (r−1, c+1)</code> 遍历所有有效位置，**灰度对 <code>(1, 1)</code> 共出现 2 次**，故红格值为 **2**（该数值与 P36 原生形状叠放的答案数字“2”位置一致）。\n\n**校注**：经脚本逐项复核，P36 给出的其余 24 个已知格中有 3 格（如第 1 行第 3 列）与纯单向 <code>(r,c)→(r−1,c+1)</code> 计数存在不一致，属于原课件矩阵手工填写瑕疵；但**标红格 <code>(1,1)</code> 的精确计数与教师答案标注均为 2**，可放心掌握其统计方法。"
            },
            {
              "type": "p",
              "text": "**课堂自练（自编干净小矩阵，方向约定同上：右上 45° <code>I(r,c) → I(r−1,c+1)</code> 单向统计，灰度级 1～3）**：设 4×4 图像为 <code>[[1,2,2,3],[1,1,2,2],[2,1,1,3],[3,2,1,1]]</code>，内部有效配对共 <code>3×3 = 9</code> 对，按行顺序依次为 <code>(1,2)、(1,2)、(2,3)、(2,1)、(1,2)、(1,2)、(3,1)、(2,1)、(1,3)</code>。由此得到的精确 3×3 GLCM 如下（已经程序复核）："
            },
            {
              "type": "table",
              "head": [
                "自练 4×4 图像的 45° GLCM（行=当前灰度，列=右上邻接灰度）",
                "灰度 1",
                "灰度 2",
                "灰度 3"
              ],
              "rows": [
                [
                  "**当前灰度 1**",
                  "0",
                  "**4**",
                  "1"
                ],
                [
                  "**当前灰度 2**",
                  "2",
                  "0",
                  "1"
                ],
                [
                  "**当前灰度 3**",
                  "1",
                  "0",
                  "0"
                ]
              ]
            },
            {
              "type": "p",
              "text": "可见 <code>(1,2)</code> 配对出现 **4 次**，矩阵总和为 9（等于 4×4 图像的右上邻接对数 <code>3×3</code>）。考试按**“固定方向、逐像素找对应邻居、累计灰度对出现次数”**三步执行即可。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "【P22 随堂单选】以下关于形态学特征的说法，不正确的是（　）。",
              "options": [
                "与图像灰度无关",
                "与图像目标区域形状有关",
                "与目标区域的纹路有关",
                "与目标区域的大小有关"
              ],
              "answer": 2,
              "explain": "P22 原题答案 C：纹路/纹理属于纹理特征范畴，不属于形态学特征。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P22",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "【P26 随堂单选】关于灰度直方分布（一阶）特征，说法正确的是（　）。",
              "options": [
                "最大长径尺度属于该特征类别",
                "灰度标准差属于该特征类别",
                "灰度均值不属于该特征类型",
                "与目标区域的大小有关"
              ],
              "answer": 1,
              "explain": "P26 原题答案 B：Mean（均值）和 SD（灰度标准差）均在 P23–P25 一阶特征列表中；最大长径属于形态特征。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P23–P26",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "【P36 随堂第 5 题】对 6×6 图像沿右上方 45° 邻接方向统计灰度共生矩阵，灰度级 (1,1) 配对的共生次数（即矩阵左上角红格）为（　）。",
              "options": [
                "0",
                "1",
                "2",
                "5"
              ],
              "answer": 2,
              "explain": "P36 教师叠放答案数字为 2；按 P29 的 45° 位置 I(i−1,j+1) 对图像逐格统计，(1,1) 有效配对共出现 2 次。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P29–P36",
              "freq": "中频",
              "tested": "课内随堂测"
            },
            {
              "type": "multiple",
              "stem": "下列属于课件列出的二阶/高阶纹理特征矩阵或统计类型的有（　）。",
              "options": [
                "GLCM（灰度共生矩阵）",
                "GLRLM（灰度游程长度矩阵）",
                "GLSZM（灰度区域大小矩阵）",
                "NGTDM 与 GLGLM",
                "最大短径与弯曲度"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P27–P28 列出 GLCM、GLRLM、GLSZM、NGTDM、GLGLM；E 项最大短径与弯曲度属于形态特征。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P27–P28",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "Haralick 等提出 GLCM 纹理分析经典论文的发表年份与期刊卷页信息是（　）。",
              "options": [
                "1965 年，Nature",
                "1973 年，IEEE T SMC-3(6): 610–621",
                "2008 年，Science",
                "2015 年，MICCAI"
              ],
              "answer": 1,
              "explain": "P28–P29 文献信息：Robert M. Haralick 等，1973 年，IEEE Transactions on Systems, Man, and Cybernetics, SMC-3(6):610–621。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P28–P29",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "一阶灰度特征（如均值、偏度、峰度、熵）在计算时需要考虑每个像素与周围邻居像素的空间位置关系。",
              "answer": false,
              "explain": "错误。一阶特征只基于 ROI 内像素灰度值的直方分布统计；考虑空间灰度依赖关系的是 GLCM 等二阶/高阶纹理特征。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P23–P28",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "Haralick 在 GLCM 基础上按方向提取的常用角度为 ____°、____°、____° 和 135°；综合矩阵记为四个方向矩阵叠加后的 P(i,j)。",
              "answerPoints": [
                "第 1 空：0",
                "第 2 空：45",
                "第 3 空：90"
              ],
              "explain": "P29 九宫格标注 0°、45°、90°、135° 四个方向；P34 展示四方向 GLCM 相加成 P(i,j)。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P29–P34",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述 GLCM 从原始灰度图像到纹理定量指标的构建思路，并说明为什么常对多个方向矩阵求和。",
              "answerPoints": [
                "确定 ROI 内灰度级范围，构造灰度级×灰度级的共生矩阵，统计特定方向与距离邻接灰度对出现的频数",
                "按 0°、45°、90°、135° 四个方向分别构建矩阵并叠加为 P(i,j)，弱化单一扫描方向带来的偶然性",
                "由共生矩阵计算 contrast、autocorrelation、cluster prominence 等共 26 个定量指标表征纹理粗糙度、对比度与复杂度"
              ],
              "explain": "依据 P28–P37 整理。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P28–P37",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "特征筛选、数据分析建模类型与影像组学的三大局限",
          "summary": "特征筛选可减少冗余便于计算并提取有效信息；回归与分类建模涵盖 LASSO、SVM、决策树、神经网络等；传统影像组学受数据集有限、采集与标注依赖、临床实践效率低三大瓶颈制约。",
          "tags": [
            "特征筛选",
            "描述性分析",
            "诊断性分析",
            "预测性分析",
            "回归",
            "LASSO",
            "影像组学局限"
          ],
          "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P38–P43",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-10-医学影像智能分析-轨4-Add(3).pptx》，课件标题标识「第十章」（标题页见 P5，题名《医学影像智能分析》），主讲教师：戎军艳；对应课程教学课次第 10 次「医学影像智能分析」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P38–P43。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-10-医学影像智能分析-轨4-Add(3).pptx。本知识点正文严格依据该课堂课件整理。 特征筛选意义 P38、数据分析类型表 P39、回归定义与线性方程 P40–P41、影像组学三大局限 P43（引 Nat Rev Clin Oncol 2022;19(2):132–146）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、为什么要做特征筛选（P38）"
            },
            {
              "type": "list",
              "items": [
                "高通量提取会产生成百上千个特征，彼此高度相关；**大幅减少特征数量**便于后续计算与可视化。",
                "更深层意义在于**提取有效信息、摒弃无用信息**，降低过拟合风险，提高模型稳健性与可解释性。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、数据分析类型总表（P39 原表复刻）"
            },
            {
              "type": "table",
              "head": [
                "数据分析类型",
                "具体任务",
                "课件列举的代表算法"
              ],
              "rows": [
                [
                  "**描述性分析**",
                  "关联规则挖掘",
                  "**Apriori、FP Growth**"
                ],
                [
                  "（同上）",
                  "聚类分析",
                  "**k-均值（K-Means）、近邻传播（Affinity Propagation）、层次聚类**"
                ],
                [
                  "**诊断性分析**",
                  "回归建模",
                  "**LASSO、线性回归、多项式回归、岭回归（Ridge）、支持向量回归（SVR）**"
                ],
                [
                  "（同上）",
                  "分类建模",
                  "**决策树、KNN（K 近邻）、朴素贝叶斯、SVM（支持向量机）**"
                ],
                [
                  "**预测性分析**",
                  "时间趋势与结局预测",
                  "**神经网络、时间序列分析、马尔科夫预测、回归**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**回归（Regression）的定义与基本式（P40–P41）**：回归分析研究自变量（特征）与因变量（连续结局或风险值）之间的定量依赖关系，最基础的一元线性回归表达式为 **<code>y = ax + b</code>**。在影像组学中，将筛选出的影像特征代入回归/分类函数可输出连续风险评分（如 Radscore）或分类概率。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、传统影像组学的三大局限（P43）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 240\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"240\" fill=\"#f8fafc\"/><defs><marker id=\"bds25-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">传统影像组学三大瓶颈（P43）</text><rect x=\"22.0\" y=\"42.0\" width=\"170.0\" height=\"48.0\" rx=\"8\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"70.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">局限 1：数据集有限</text><rect x=\"200.0\" y=\"42.0\" width=\"458.0\" height=\"48.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"69.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">高质量临床随访数据集收集困难、样本量有限，多中心数据难共享</text><rect x=\"22.0\" y=\"100.0\" width=\"170.0\" height=\"60.0\" rx=\"8\" fill=\"#0e7490\" stroke=\"#0e7490\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"134.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">局限 2：采集与标注敏感</text><rect x=\"200.0\" y=\"100.0\" width=\"458.0\" height=\"60.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"124.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">特征易受扫描仪型号、扫描参数及重建算法影响，且严格受 ROI 人工勾画标注的</text><text x=\"212.0\" y=\"142.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">制约</text><rect x=\"22.0\" y=\"170.0\" width=\"170.0\" height=\"60.0\" rx=\"8\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"204.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">局限 3：临床效率偏低</text><rect x=\"200.0\" y=\"170.0\" width=\"458.0\" height=\"60.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"194.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">手工/半自动分割勾画耗时，特征工程流程繁琐，难以融入高节奏日常临床工作</text><text x=\"212.0\" y=\"212.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">流</text></svg>",
              "caption": "来源：P43 引用 Nat Rev Clin Oncol 2022, 19(2):132–146"
            },
            {
              "type": "p",
              "text": "正因为手工勾画 ROI 费时、特征依赖人工设计与扫描协议，影像分析策略自然演进到本章第二部分——**基于深度学习的影像智能分析策略**（P44 起）：利用卷积神经网络端到端自动学习特征，减少人工特征工程的约束。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "在 P39 数据分析类型表中，LASSO、岭回归（Ridge）和多项式回归被归入哪一类数据分析任务（　）。",
              "options": [
                "描述性分析中的关联规则任务",
                "诊断性分析中的回归任务",
                "描述性分析中的聚类任务",
                "预测性分析中的时间序列分析任务"
              ],
              "answer": 1,
              "explain": "P39 表格：诊断性分析下的“回归”行列出 LASSO、线性回归、多项式回归、岭回归、支持向量回归。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P39",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "Apriori 与 FP Growth 在 P39 数据分析类型表中属于（　）。",
              "options": [
                "描述性分析中的关联规则算法",
                "诊断性分析中的分类算法",
                "预测性分析中的神经网络算法",
                "形态学特征提取算法"
              ],
              "answer": 0,
              "explain": "P39 原表：描述性分析—关联规则对应 Apriori、FP Growth。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P39",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P39 原表，属于“描述性分析—聚类”任务的算法有（　）。",
              "options": [
                "k-均值（k-Means）",
                "近邻传播（Affinity Propagation）",
                "层次聚类",
                "朴素贝叶斯",
                "岭回归"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P39：聚类包括 k-均值、近邻传播、层次聚类；朴素贝叶斯属诊断性分类，岭回归属诊断性回归。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P39",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "下列哪项不属于 P43 所列传统影像组学的三大局限（　）。",
              "options": [
                "高质量数据集有限且收集困难",
                "特征易受扫描仪和扫描参数影响，并严格受数据标注制约",
                "临床实践效率低",
                "深度学习神经网络无法对任何医学图像进行卷积运算"
              ],
              "answer": 3,
              "explain": "P43 列出的三点正是数据集有限收集难、受扫描仪/参数/标注制约、临床实践效率低；D 项表述本身错误且不属于该列表。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P43",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "一元线性回归的基本表达式为 y = ax + ____；传统影像组学特征受扫描仪与参数影响，且严格受数据____的制约。",
              "answerPoints": [
                "第 1 空：b",
                "第 2 空：标注"
              ],
              "explain": "P41 公式 y=ax+b；P43 局限第 2 条。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P41–P43",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "特征筛选的唯一目的是让程序少存几个数字，与提取有效信息、去除无关信息无关。",
              "answer": false,
              "explain": "错误。P38 指出大幅减少特征便于计算可视化只是表层意义，更深层目的是提取有效信息、摒弃无用信息。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P38",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "结合 P38 与 P43，说明为什么传统手工特征影像组学模型容易在外院多中心数据上性能下降。",
              "answerPoints": [
                "不同医院扫描仪型号、场强、扫描参数和重建核不同，会系统性改变灰度分布与纹理数值，导致同一病灶特征不可直接比较",
                "ROI 人工勾画存在观察者间差异，特征严格受标注质量制约",
                "单中心小样本数据集容易筛出只对本地扫描协议敏感的伪相关特征，外部泛化差"
              ],
              "explain": "综合 P38 特征冗余/P43 数据集有限及扫描仪敏感性推导，紧扣课件两点局限。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P38–P43",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "基于深度学习的影像智能分析：CNN/U-Net 演进与平扫 CT 胰腺癌筛查",
          "summary": "深度学习以 Hinton 2006 研究为里程碑，CNN 在 ILSVRC 中推动 Top-5 错误率大幅下降，U-Net 成为医学图像分割核心架构；平扫 CT 胰腺癌早期筛查采用“UNet 分割→多任务 CNN 肿瘤检测→双通道 Transformer 分型”三阶段级联。",
          "tags": [
            "深度学习",
            "Hinton",
            "U-Net",
            "渐进膨胀卷积",
            "胰腺癌筛查",
            "多任务CNN",
            "双通道Transformer",
            "PCN"
          ],
          "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P44–P60",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-10-医学影像智能分析-轨4-Add(3).pptx》，课件标题标识「第十章」（标题页见 P5，题名《医学影像智能分析》），主讲教师：戎军艳；对应课程教学课次第 10 次「医学影像智能分析」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P44–P60。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-10-医学影像智能分析-轨4-Add(3).pptx。本知识点正文严格依据该课堂课件整理。 深度学习策略部分：Hinton 2006 与经典 CNN 网络 P44–P48，U-Net P49，膀胱癌分割 P50–P53，平扫 CT 胰腺癌三阶段级联筛查 P54–P55，PCN 分层诊断 P56–P59。P54–P55 流程图文字已核对。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、深度学习技术演进与医学影像骨干网络（P44–P49）"
            },
            {
              "type": "list",
              "items": [
                "**深度学习标志性起点（P44）**：**2006 年 Geoffrey Hinton** 团队在 *Science* 发表利用深度自编码网络进行高维数据降维的研究，并在 *Neural Computation* 发表**深度置信网络（DBN）快速学习算法**，开启深度学习浪潮。",
                "**卷积网络家族（P46–P48）**：从 **LeNet-5** 到 ImageNet 竞赛中的 **AlexNet、ZFNet、GoogLeNet、VGG、ResNet、DenseNet**。P48 展示 ILSVRC **Top-5 分类错误率下降约 10 个百分点**（从约 25% 以上快速降至个位数）的突破性历程。",
                "**U-Net 医学图像分割（P49）**：**Ronneberger 等 2015 年发表于 MICCAI**。采用对称“编码器下采样提取语义＋解码器上采样恢复分辨率”的 **U 型结构**，并通过**跳跃连接（Skip Connection）**拼接浅层高分辨率细节，特别适合医学影像小样本精细分割。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、器官精细分割改进实例：膀胱癌渐进膨胀卷积与 CSAN（P50–P53）"
            },
            {
              "type": "table",
              "head": [
                "研究阶段",
                "方法要点",
                "课件报告的分割精度"
              ],
              "rows": [
                [
                  "**膀胱癌渐进膨胀卷积网络**（2018，P50–P51）",
                  "针对膀胱壁薄、肿瘤边界弱对比特点，引入渐进式膨胀卷积扩大感受野以捕捉多尺度上下文",
                  "**内壁 DSC = 0.98**、**外壁 DSC = 0.84**、**肿瘤 DSC = 0.69**（肿瘤分割明显难于规则壁层）"
                ],
                [
                  "**CSAN 方法**（2022，P52–P53）",
                  "进一步引入上下文/语义注意力改进策略处理边界模糊区域",
                  "膀胱**肿瘤分割精度提高到 84%**（相对 0.69 的基线大幅提升）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、平扫（非增强）CT 胰腺癌早期筛查：三阶段级联框架（P54–P55，重点）"
            },
            {
              "type": "p",
              "text": "胰腺癌早期症状隐匿，增强 CT 虽常用但受辐射/造影剂与可及性限制。Cao K. 等在 **Nature Medicine 2023**（doi: <code>10.1038/s41591-023-02640-w</code>）提出基于**平扫 CT（非增强 CT）**的大规模胰腺癌早筛深度学习框架，包含**三级级联模型**："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 180\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"180\" fill=\"#f8fafc\"/><defs><marker id=\"bds26-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">平扫 CT 胰腺癌早筛三阶段级联流程（P54–P55）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"118.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">第 1 阶段：胰腺定位</text><text x=\"92.5\" y=\"100.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">分割</text><text x=\"92.5\" y=\"120.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">UNet 分割胰腺</text><text x=\"92.5\" y=\"136.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">裁剪胰腺 ROI 区域</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"118.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">第 2 阶段：多任务 C</text><text x=\"257.5\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">NN 检测</text><text x=\"257.5\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">联合胰腺 &amp; PDAC &amp;</text><text x=\"257.5\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">non-PDAC 分割</text><text x=\"257.5\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">输出肿瘤概率</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"118.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"83.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">肿瘤概率阈值判断</text><text x=\"422.5\" y=\"103.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">若 概率 &gt; p ?</text><text x=\"422.5\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">进入下一步分型</text><text x=\"422.5\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">否则判为“无肿瘤”</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"118.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">第 3 阶段：双通道 T</text><text x=\"587.5\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">ransformer</text><text x=\"587.5\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">2×Conv3D + Global Po</text><text x=\"587.5\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">oling + FC</text><text x=\"587.5\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">交叉注意力 &amp; 自注意力</text><line x1=\"165.0\" y1=\"105.0\" x2=\"185.0\" y2=\"105.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds26-arr)\"/><line x1=\"330.0\" y1=\"105.0\" x2=\"350.0\" y2=\"105.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds26-arr)\"/><line x1=\"495.0\" y1=\"105.0\" x2=\"515.0\" y2=\"105.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds26-arr)\"/></svg>",
              "caption": "依据 Cao K. et al., Nature Medicine 2023（P54–P55）原图整理"
            },
            {
              "type": "table",
              "head": [
                "级联环节",
                "核心网络结构",
                "输入/输出与判别逻辑"
              ],
              "rows": [
                [
                  "**第一级**",
                  "**UNet** 胰腺分割网络",
                  "从非增强 CT 体数据分割出胰腺轮廓并裁剪出局部 **ROI**"
                ],
                [
                  "**第二级**",
                  "**多任务 CNN**（胰腺分割 & PDAC 分割 & non-PDAC 分割）",
                  "输出**肿瘤概率**；若 **概率 ≤ p** 直接输出“**无肿瘤**”，若 **概率 > p** 进入第三级精细判别"
                ],
                [
                  "**第三级**",
                  "**双通道 Transformer**（2×Conv3D、Global Pooling、FC、交叉注意力 & 自注意力）",
                  "对疑似病灶输出 **8 类病理/病变标签概率**：<code>PDAC</code>（胰腺导管腺癌）、<code>PNET</code>（胰腺神经内分泌肿瘤）、<code>SPT</code>（实性假乳头状瘤）、<code>IPMN</code>（导管内乳头状黏液瘤）、<code>MCN</code>（黏液性囊腺瘤）、<code>CP</code>（慢性胰腺炎）、<code>SCN</code>（浆液性囊腺瘤）、<code>Others (non-PDAC)</code>（其他非 PDAC）"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "易错辨析：CP、IPMN、MCN 是癌前或炎症病变还是 PDAC？",
              "text": "在 P55 的 8 类标签中，**PDAC 只是其中一类**；<code>IPMN</code>（导管内乳头状黏液瘤）和 <code>MCN</code>（黏液性囊腺瘤）属于胰腺囊性肿瘤（部分具有恶变潜能，与 PCN 研究主题相关），<code>CP</code> 为慢性胰腺炎（炎症性病变），<code>Others (non-PDAC)</code> 汇总其他非 PDAC 病变。模型因此实现“**先筛有无肿瘤，再细分具体类型**”的级联决策。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、延伸研究：胰腺囊性肿瘤（PCN）危险分层（P56–P59）"
            },
            {
              "type": "p",
              "text": "P56–P59 引用 **NPJ Digital Medicine 2025** 关于 **PCN（胰腺囊性肿瘤）分层**的研究：队列包含 **299 例癌前病变相关病例（占 29.9%）与 214 例恶性病例**等；方法上采用**非增强期与门静脉期 CT 图像配准**、自动定量参数提取，并设计 **8 名阅片者的 MRMC（多阅片者多病例）研究（n = 500）** 验证 AI 分层系统能否提升放射科医生对高危囊性肿瘤的判断一致性。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "2006 年被视为深度学习复兴里程碑的研究工作（*Science* 降维与深度置信网快速学习论文）的主要作者是（　）。",
              "options": [
                "Geoffrey Hinton",
                "Robert Haralick",
                "Philip Lambin",
                "Ronneberger"
              ],
              "answer": 0,
              "explain": "P44：Hinton 2006 年 Science 高维数据降维与 Neural Computation 深度置信网快速学习。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P44",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "U-Net 最初发表于哪一年哪个会议，其核心结构特点是（　）。",
              "options": [
                "2012 年 NeurIPS；纯全连接网络",
                "2015 年 MICCAI；对称编码-解码 U 型结构与跳跃连接",
                "2017 年 CVPR；自注意力替代所有卷积",
                "2023 年 Nature；扩散模型"
              ],
              "answer": 1,
              "explain": "P49：U-Net（Ronneberger 等，MICCAI 2015）采用 U 型下采样/上采样与跳跃拼接传递空间细节。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P49",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在平扫 CT 胰腺癌早期筛查三阶段级联模型（Cao K. et al., Nature Medicine 2023）中，三个阶段依次使用的核心模型是（　）。",
              "options": [
                "K-Means 聚类 → 朴素贝叶斯 → 线性回归",
                "UNet 胰腺分割 → 多任务 CNN（胰腺 & PDAC & non-PDAC 分割）→ 双通道 Transformer",
                "GLCM 特征提取 → Logistic 回归 → SVM",
                "ViT 编码 → LSTM → GAN 判别器"
              ],
              "answer": 1,
              "explain": "P54–P55 原图：第一步 UNet 分割胰腺 ROI；第二步多任务 CNN 分割并给出肿瘤概率与阈值 p 判断；第三步双通道 Transformer 输出 8 类概率。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P54–P55",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在上述胰腺癌筛查模型中，若第二级多任务 CNN 输出肿瘤概率未超过阈值 p，系统将（　）。",
              "options": [
                "直接进入双通道 Transformer 做 8 分类",
                "判定为“无肿瘤”",
                "判定为慢性胰腺炎 CP",
                "重新勾画 ROI 并做 K-Means 聚类"
              ],
              "answer": 1,
              "explain": "P55 流程图菱形判断框：概率 > p? 不满足（否分支）输出“无肿瘤”，满足才进入第三级双通道 Transformer。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P55",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "根据 P55 双通道 Transformer 输出的标签列表，以下属于其 8 类输出标签的有（　）。",
              "options": [
                "PDAC（胰腺导管腺癌）",
                "PNET（胰腺神经内分泌肿瘤）",
                "IPMN 与 MCN",
                "CP（慢性胰腺炎）与 SCN（浆液性囊腺瘤）",
                "肝细胞癌 HCC 与胶质母细胞瘤 GBM"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P55 的 8 类为 PDAC、PNET、SPT、IPMN、MCN、CP、SCN、Others(non-PDAC)；HCC 与 GBM 不在胰腺病变标签中。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P55",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "膀胱癌精细分割研究中，2018 年渐进膨胀卷积模型对内壁、外壁、肿瘤的 DSC 分别为（　）。",
              "options": [
                "0.98、0.84、0.69",
                "0.69、0.84、0.98",
                "0.84、0.98、0.69",
                "0.95、0.95、0.95"
              ],
              "answer": 0,
              "explain": "P50–P51：内壁 DSC 0.98、外壁 0.84、肿瘤 0.69；P52–P53 介绍 2022 年 CSAN 将肿瘤精度提高到 84%。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P50–P53",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "深度学习影像分析能够端到端自动学习判别特征，从而缓解传统影像组学手工特征工程繁琐与过度依赖人工标注勾画的痛点。",
              "answer": true,
              "explain": "P44–P53 深度学习策略利用 CNN/U-Net 自动提取图像特征并做端到端预测/分割，与 P43 传统组学局限形成对照。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P43–P53",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述平扫 CT 胰腺癌早筛采用“三阶段级联”而非一个端到端大网络直接输出 8 类结果的优势（结合流程设计分析）。",
              "answerPoints": [
                "第一级 UNet 先定位并裁剪胰腺 ROI，大幅压缩背景与无关腹腔结构干扰，让后续模型聚焦胰腺区域",
                "第二级多任务 CNN 联合正常胰腺、PDAC 与非 PDAC 分割先解决“有无肿瘤”的高灵敏筛查问题，低概率样本直接排除为无肿瘤，提高效率",
                "第三级仅对可疑阳性样本用双通道 Transformer 的交叉注意力与自注意力做 8 类精细分型，降低阴性样本带来的类别极不均衡与误诊干扰"
              ],
              "explain": "依据 P54–P55 三阶段结构功能分工总结。",
              "source": "《大数据-10-医学影像智能分析-轨4-Add(3).pptx》（第十章）P54–P55",
              "freq": "中频",
              "level": "重点"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c11",
      "title": "第11章 生物信息与智能分析",
      "desc": "依据张文立老师课堂课件《生物信息与智能分析》（封面第11章，P1）整理：涵盖生物信息学定义/发展史/组学数据、同源性与序列比对及 LCS 动态规划精算、多模态肿瘤精准治疗/MRD/多癌早筛。",
      "knowledge": [
        {
          "title": "生物信息学概述：定义、发展历程、三大任务与组学数据",
          "summary": "生物信息学融合生物学、数学、信息学与计算机科学；经历概念提出、人类基因组计划到高通量与 AI 时代，承担数据收集管理、工具软件开发和数据知识发掘三大任务，研究对象涵盖基因组、转录组与蛋白质组等组学数据。",
          "tags": [
            "生物信息学",
            "人类基因组计划",
            "生物信息学命名",
            "基因组装",
            "基因组",
            "转录组",
            "蛋白质组",
            "OLC"
          ],
          "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P2、P4–P24",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第11讲生物信息与智能分析(1).pptx》，课件标题标识「第11章」（标题页见 P1，题名《生物信息与智能分析》），主讲教师：张文立；对应课程教学课次第 11 次「生物信息与智能分析」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P4–P24。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第11讲生物信息与智能分析(1).pptx。本知识点正文严格依据该课堂课件整理。 第 I 部分“生物信息学概述”：定义 P4–P6，研究对象 P7，发展历程 P8–P13，主要任务 P14–P20（P14 任务框架图已渲染核对），应用领域 P21（原图已核对），组学数据 P22–P24。导入案例 P2。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、什么是生物信息学：交叉学科与多层次定义"
            },
            {
              "type": "p",
              "text": "**交叉学科属性（P4）**：生物信息学（bioinformatics）是**生物学（biology）、信息学（informatics）和数学（math）**相结合的学科，即应用**数学、信息学、统计学和计算机科学**的方法研究生物学问题的学科。课程导入数据（P2，Ostroverkhova 等综述）显示：癌症驱动突变研究涉及 **66 种癌症、28,076 个肿瘤样本、568 个癌症驱动基因**，正体现了高通量生命数据对计算分析的刚需。"
            },
            {
              "type": "table",
              "head": [
                "定义口径",
                "课件原文要点"
              ],
              "rows": [
                [
                  "**狭义定义（P5）**",
                  "应用信息科学的理论、方法和技术，**管理、分析和利用生物分子数据**（原文作“生物分析数据”）"
                ],
                [
                  "**广义定义（P5）**",
                  "应用信息科学的方法和技术，研究生物体系和生物过程中信息的**存储、信息的内涵和信息的传递**，研究和分析生物体细胞、组织、器官的生理、病理、药理过程中的各种生物信息；因此生物信息学也可认为是**生命科学中的信息科学**"
                ],
                [
                  "**美国人类基因组计划定义（P6）**",
                  "一门交叉学科，包含生物信息的**获取、加工、存储、分配、分析、解释**等在内的所有方面，综合运用计算机科学、数学和生物学的各种工具来**阐述和理解大量生物数据所包含的生物学意义**"
                ],
                [
                  "**NIH 定义（P6）**",
                  "研究、开发及应用相应的**计算工具**，用于处理分析生物学、医学、行为或健康方面的数据，包括这些数据的**获取、存储、组织、归档、分析以及可视化**"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、发展历程关键节点（P8–P15）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 162\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"162\" fill=\"#f8fafc\"/><defs><marker id=\"bds27-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">生物信息学发展历程主轴（P8–P10）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">1953 年</text><text x=\"92.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">沃森与克里克发现 DNA </text><text x=\"92.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">双螺旋</text><text x=\"92.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">奠定分子生物学基础</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">1956 / 1987 年</text><text x=\"257.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">1956 首次提出概念</text><text x=\"257.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">1987 Dr. Lin 正式命名 </text><text x=\"257.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Bioinformatics</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">1990–2003 年</text><text x=\"422.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">人类基因组计划(HGP)</text><text x=\"422.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">2000 草图 / 2003 完成</text><text x=\"422.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">图</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">21 世纪初至今</text><text x=\"587.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">高通量测序技术</text><text x=\"587.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">多学科融合与人工智能</text><text x=\"587.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">应用</text><line x1=\"165.0\" y1=\"96.0\" x2=\"185.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds27-arr)\"/><line x1=\"330.0\" y1=\"96.0\" x2=\"350.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds27-arr)\"/><line x1=\"495.0\" y1=\"96.0\" x2=\"515.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds27-arr)\"/></svg>",
              "caption": "依据张文立《生物信息与智能分析》P8–P13 整理"
            },
            {
              "type": "list",
              "items": [
                "**数据库与工具奠基（P9）**：20 世纪 80–90 年代数据库初步建立（如 PIR、NCBI 维护的 **GenBank**、欧洲 EMBL 等）、算法和工具出现；20 世纪 90 年代–21 世纪初 HGP 推动学科体系逐渐完善。",
                "**人类基因组计划（HGP）里程碑（P10）**：由美、英、日、德、法、中 **6 个国家 16 个研究组 3000 多位科学工作者**组成的国际人类基因组测序联合体与塞莱拉基因组公司，于 **2000 年 6 月 26 日**同时宣布完成人类基因组**草图**，次年发表“工作框架图”；**2003 年 4 月 15 日**六国共同宣布人类基因组**序列图完成**，所有目标全部实现，**比原计划提前 2 年**。",
                "**后 HGP 时代补齐与泛基因组（P12–P13）**：**20 年后**端粒到端粒（T2T）研究补齐人类基因组完整序列（P12，*Science* Vol.376, Nurk S. 等《The complete sequence of a human genome》）；**2023 年 5 月 11 日** *Nature* 发表首个人类**泛基因组参考图谱**（数据来自 **47 个个体**，更好反映人类遗传多样性，P13）。",
                "**测序技术与组装技术演进（P15）**：**1977 年** Sanger 发明 **DNA 双脱氧链终止法测序** → 早期完成人类线粒体基因组与细菌（流感嗜血杆菌）、真核生物（酿酒酵母）基因组测序 → **2005 年** Roche 发布第一台二代测序仪 **454 GS20** → **PacBio RS 三代测序平台**与 **ONT MinION 纳米孔测序平台**相继推出；微生物组研究有 **MetaHIT 计划**与**人类微生物组计划（HMP/iHMP）**推进。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、生物信息学的三大主要任务与基因组装（P14–P21）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 214\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"214\" fill=\"#f8fafc\"/><defs><marker id=\"bds28-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">生物信息学三大主要任务（P14 原图复刻）</text><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"158.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"50.0\" rx=\"9\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.7\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">任务 1：收集和管理生物分子</text><text x=\"120.7\" y=\"81.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">数据</text><text x=\"33.0\" y=\"112.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 建立和维护序列/组学数据库</text><text x=\"33.0\" y=\"135.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 测序原始数据质控、归档与共享</text><text x=\"33.0\" y=\"158.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 如 GenBank、国家基因组科学数</text><text x=\"33.0\" y=\"175.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  据中心 NGDC</text><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"158.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"50.0\" rx=\"9\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">任务 2：开发生物数据分析工</text><text x=\"340.0\" y=\"81.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">具和应用软件</text><text x=\"252.3\" y=\"112.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 序列比对、拼接组装算法</text><text x=\"252.3\" y=\"135.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 变异检测与注释工具</text><text x=\"252.3\" y=\"158.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 可视化与统计软件包</text><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"158.0\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.5\"/><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"50.0\" rx=\"9\" fill=\"#b45309\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"559.3\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">任务 3：数据分析和生物知识</text><text x=\"559.3\" y=\"81.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">发掘</text><text x=\"471.7\" y=\"112.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 在生物数据基础上挖掘规律</text><text x=\"471.7\" y=\"135.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 解析疾病发生机制与驱动基因</text><text x=\"471.7\" y=\"158.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 服务医学基础与临床研究</text></svg>",
              "caption": "P14 阶梯图：收集和管理生物分子数据 → 开发工具软件 → 数据分析和知识发掘"
            },
            {
              "type": "p",
              "text": "**基因组装（Gene Assembly）的 OLC 三步法（P17–P20）**：高通量测序一次只能读出短片段（**Reads，测序片段**），需要通过 **Overlap（重叠识别）→ Layout（布局/重叠拼接规划）→ Consensus（一致性序列生成）** 三步还原未知原始序列。OLC 分别对应：找出读段间的重叠区、根据重叠关系构建读段排布路径、在多个读段不一致处按投票/质量值确定共识碱基。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、五大应用领域与三类核心组学数据"
            },
            {
              "type": "p",
              "text": "**五大应用领域（P21）**：① **医学基础研究**；② **临床医学**；③ **药物研发**；④ **建立与医学有关的生物信息学数据库**；⑤ **疾病相关基因的发现**。"
            },
            {
              "type": "table",
              "head": [
                "组学类型（P22–P24）",
                "核心定义",
                "关键内涵与代表资源"
              ],
              "rows": [
                [
                  "**基因组（Genome）/ 基因组学**",
                  "指有机体的一组**完整的基因**，由 **DNA 的全序列**决定",
                  "代表数据库：我国**国家基因组科学数据中心（NGDC）**、美国 NCBI 建立维护的 **GenBank**"
                ],
                [
                  "**转录组（Transcriptome）/ 转录组学**",
                  "在**特定条件下表达**的一组完整的基因，是细胞内**所有转录产物的集合**",
                  "包括**编码的 mRNA 和非编码的 RNA**；转录组测序对象是特定细胞在某一功能状态下转录出的所有 RNA（主要为成熟 mRNA 和非编码 RNA）"
                ],
                [
                  "**蛋白质组（Proteome）/ 蛋白质组学**",
                  "由全部基因组编码的一组蛋白质，或一个细胞、组织中产生的**全部蛋白质的总和**",
                  "大规模研究**表达水平、翻译后修饰、蛋白与蛋白相互作用**，获得细胞代谢与疾病发生过程的整体认识"
                ]
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "正式命名“生物信息学（Bioinformatics）”一词的年份与人物是（　）。",
              "options": [
                "1953 年 Watson 和 Crick",
                "1987 年 Dr. Lin",
                "1977 年 Sanger",
                "2003 年国际人类基因组测序联合体"
              ],
              "answer": 1,
              "explain": "P8 时间轴：1956 年首次提出生物信息学的概念，1987 年 Dr. Lin 正式命名生物信息学（Bioinformatics）。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P8",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "关于人类基因组计划（HGP）的时间节点，下列说法正确的是（　）。",
              "options": [
                "2003 年 6 月宣布完成草图，2000 年完成全部序列",
                "2000 年 6 月 26 日六国宣布完成草图，2003 年 4 月 15 日共同宣布人类基因组序列图完成且提前 2 年实现目标",
                "仅由美国和英国两国完成",
                "2023 年才首次启动测序"
              ],
              "answer": 1,
              "explain": "P10 原文：美、英、日、德、法、中 6 国 16 个研究组 3000 多位科学工作者参与；2000-06-26 完成草图，2003-04-15 完成序列图，提前 2 年。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P10",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "生物信息学在 P14 中概括的三大主要任务，其正确组合是（　）。",
              "options": [
                "收集和管理生物分子数据；开发生物数据分析工具和相关应用软件；在生物数据基础上进行数据分析和生物知识发掘",
                "临床手术；药物合成；医学影像扫描",
                "基因编辑；胚胎培养；器官移植",
                "模型训练；伦理审查；医院收费结算"
              ],
              "answer": 0,
              "explain": "P14 三框原文：收集和管理生物分子数据 → 开发生物数据分析工具和相关应用软件 → 在生物数据的基础上进行数据分析和生物知识发掘。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P14",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "测序读段（Reads）组装还原原始序列的 OLC 流程，三个步骤依次是（　）。",
              "options": [
                "Overlap（重叠）→ Layout（布局）→ Consensus（一致性序列）",
                "Layout → Consensus → Overlap",
                "Consensus → Overlap → Layout",
                "测序 → 比对 → 临床诊断"
              ],
              "answer": 0,
              "explain": "P17–P20 图注明确：(1) Overlap (2) Layout (3) Consensus。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P17–P20",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P23 课件，关于“转录组（transcriptome）”的描述正确的有（　）。",
              "options": [
                "是在特定条件下表达的一组完整的基因",
                "是细胞内所有转录产物的集合",
                "包括编码的 mRNA 和非编码的 RNA",
                "等同于细胞内全部 DNA 序列且不受细胞功能状态影响",
                "转录组测序研究对象主要包括成熟 mRNA 和非编码 RNA"
              ],
              "answer": [
                0,
                1,
                2,
                4
              ],
              "explain": "D 项混淆了基因组（DNA 全序列）与转录组（特定状态表达的 RNA 集合）。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P22–P23",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "P21 列出的生物信息学应用领域包括（　）。",
              "options": [
                "医学基础研究与临床医学",
                "药物研发",
                "建立与医学有关的生物信息学数据库",
                "疾病相关基因的发现",
                "汽车自动驾驶路径规划"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P21 五个蓝框：医学基础研究、临床医学、药物研发、建立与医学有关的生物信息学数据库、疾病相关基因的发现。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P21",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "蛋白质组学只关注蛋白质的氨基酸序列，而不涉及翻译后修饰或蛋白质之间的相互作用。",
              "answer": false,
              "explain": "错误。P24 明确蛋白质组学研究包括蛋白质表达水平、翻译后修饰、蛋白与蛋白之间的相互作用等。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P24",
              "freq": "中频"
            },
            {
              "type": "term",
              "stem": "生物信息学（Bioinformatics）",
              "explain": "融合生物学、数学、信息学、统计学和计算机科学的交叉学科。狭义上应用信息科学理论、方法和技术管理、分析和利用生物分子数据；广义上研究生命体系中信息的存储、内涵与传递，是“生命科学中的信息科学”。NIH 将其定义为研究开发获取、存储、组织、归档、分析和可视化生物医学数据计算工具的学科。",
              "explainBrief": "应用数学、信息学和计算机方法研究生命信息存储、传递与规律，并开发相应计算工具的交叉学科。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P4–P6",
              "freq": "高频",
              "level": "重点"
            },
            {
              "type": "short",
              "stem": "区分基因组、转录组和蛋白质组三者在“稳定性/状态依赖性”和“研究对象”上的核心差异。",
              "answerPoints": [
                "基因组由 DNA 全序列决定，在个体细胞间相对恒定，代表资源有 NGDC 和 GenBank",
                "转录组是特定条件下表达的完整基因转录产物集合，强烈依赖细胞类型与功能状态，包含 mRNA 与非编码 RNA",
                "蛋白质组是全部基因组编码或细胞组织内全部蛋白质总和，研究表达水平、翻译后修饰与互作，直接反映执行生命功能的分子状态"
              ],
              "explain": "依据 P22–P24 三页定义归纳。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P22–P24",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "生物序列相似性比对：同源性、比对类型、打分矩阵与 Needleman-Wunsch LCS 精算",
          "summary": "序列比对以同源假设为前提，需区分直系同源与旁系同源；需掌握 SNP/插入/缺失三类变异、逐位打分（1/0 或 0.8/0.2）以及课件版 LCS 递推、矩阵计算和回溯拼接规则。",
          "tags": [
            "SNP",
            "INSERT",
            "DELETION",
            "同源",
            "直系同源",
            "旁系同源",
            "序列比对",
            "Needleman-Wunsch",
            "LCS",
            "回溯"
          ],
          "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P26–P50",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第11讲生物信息与智能分析(1).pptx》，课件标题标识「第11章」（标题页见 P1，题名《生物信息与智能分析》），主讲教师：张文立；对应课程教学课次第 11 次「生物信息与智能分析」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P26–P50。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第11讲生物信息与智能分析(1).pptx。本知识点正文严格依据该课堂课件整理。 第 II 部分“生物序列相似性比对”：复制错误 P26/P35（P35 分类图已渲染核对），比对定义与同源 P28–P31，比对分类树 P32（原图已核对），打分矩阵 P33–P34（渲染核对三段得分），Needleman-Wunsch LCS P36–P50，随堂题 P41（答案 C=6 高亮）、P46（答案 A 高亮）、P49（答案 C 高亮）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、DNA 复制和测序过程中的三类常见错误/变异（P26、P35）"
            },
            {
              "type": "table",
              "head": [
                "类型",
                "缩写/英文",
                "课件示例（P26）",
                "含义"
              ],
              "rows": [
                [
                  "**单核苷酸多态性**",
                  "**SNP**",
                  "<code>AGGCT → AGCCT</code>（第 3 位 G 变为 C）",
                  "单个碱基替换，长度不变"
                ],
                [
                  "**插入**",
                  "**INSERT**",
                  "<code>AGGCT → AGGCCT</code>（多出一个 C）",
                  "序列中插入额外碱基"
                ],
                [
                  "**缺失**",
                  "**DELETION**（P26 图示简写 DELET）",
                  "<code>AGGCT → AG-CT</code>（<code>-</code> 表示空位/缺失位）",
                  "序列丢失碱基，比对时用 <code>-</code> 对齐"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、序列比对定义、根本任务与同源假设"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "序列比对（Sequence Alignment）定义（P28）",
              "text": "又称**序列联配、序列排列和序列配对**，用来比较两个或多个序列之间**相似性或差异性**的方法，通常根据一定的**记分方法**进行比较。根本任务是发现序列**相似性**、找出**共同区域**，辨别差异（可能是核酸或氨基酸序列相似、**结构相似**或**功能相似**）。"
            },
            {
              "type": "p",
              "text": "**核心前提与重要命题（P28）**：序列比对的前提是**假设两个比对序列为同源**。牢记辨析口诀：**“同源一定相似，相似不一定同源”**（趋同进化可造成序列相似但无共同祖先，而同源序列在长期进化积累突变后可能相似度降低）。"
            },
            {
              "type": "p",
              "text": "**比较基因组学理论依据（P29）**：序列比对是对全基因组核苷酸序列整体比较分析的重要策略；认为**所有生物的基因组都有共同进化史**，进化上的共性是比较基因组学的理论依据。同源关系分为两大类（P30–P31）："
            },
            {
              "type": "table",
              "head": [
                "同源类型",
                "英文",
                "进化来源（P30 原文）",
                "功能特点"
              ],
              "rows": [
                [
                  "**直系同源**",
                  "**Orthology**",
                  "来自**不同物种**、由**垂直家系（物种形成）**进化而来的基因",
                  "典型保留与原始基因**相同的功能**"
                ],
                [
                  "**旁系同源**",
                  "**Paralogy**",
                  "在**同一物种**中来源于**基因复制**的基因",
                  "可能进化出**新的但与原功能相关**的功能"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、序列比对的分类与打分矩阵"
            },
            {
              "type": "p",
              "text": "按分类树（P32 原图）：按**序列数量**分为**双序列比对**与**多序列比对**；按**比对方式**分为**部分比对（局部比对）**与**全部比对（全局比对）**。"
            },
            {
              "type": "p",
              "text": "**逐位匹配打分函数 <code>p(a,b)</code>（P33–P34）**：设两条序列已对齐等长排列："
            },
            {
              "type": "code",
              "text": "Sequence 1 = ATC | AGGCT | GCTAGCTA\nSequence 2 = TAC | ACCTT | CGTGAGCA"
            },
            {
              "type": "table",
              "head": [
                "打分规则（公式图已核对）",
                "三段各自得分（课件红字标注）",
                "总分"
              ],
              "rows": [
                [
                  "**规则 1（P33）**：<code>p(a,b) = 1</code>（<code>a=b</code>）；<code>p(a,b) = 0</code>（<code>a≠b</code>）",
                  "ATC 对 TAC → 1（仅 C=C）；AGGCT 对 ACCTT → 2（A=A、T=T）；GCTAGCTA 对 CGTGAGCA → 2",
                  "<code>1 + 2 + 2 = 5</code>"
                ],
                [
                  "**规则 2（P34）**：<code>p(a,b) = 0.8</code>（<code>a=b</code>）；<code>p(a,b) = 0.2</code>（<code>a≠b</code>）",
                  "段 1（1 匹配 2 不匹配）：<code>0.8+0.4=1.2</code>；段 2（2 匹配 3 不匹配）：<code>1.6+0.6=2.2</code>；段 3（2 匹配 6 不匹配）：<code>1.6+1.2=2.8</code>",
                  "<code>1.2 + 2.2 + 2.8 = 6.2</code>（或 <code>5×0.8 + 11×0.2</code>）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、Needleman–Wunsch 算法在课件中的 LCS 计算（P36–P50，重点）"
            },
            {
              "type": "p",
              "text": "课件将 Needleman–Wunsch 动态规划矩阵用于求最长公共子序列（LCS）：设序列 A 长度 <code>len(A)=n</code>（<code>a₁…aₙ</code>），序列 B 长度 <code>len(B)=m</code>（<code>b₁…bₘ</code>）。定义 <code>LCS(i, j) = LCS(a₁,…,aᵢ ; b₁,…,bⱼ)</code>，<code>0 ≤ i ≤ n, 0 ≤ j ≤ m</code>（校注：P37/P39 文本右端把 B 序列下标误印成 <code>bₘ</code>，应为 <code>bⱼ</code>）。"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 178\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"178\" fill=\"#f8fafc\"/><defs><marker id=\"bds29-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">课件版 LCS 动态规划四步流程（P38–P48）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">第一步：初始化矩阵</text><text x=\"92.5\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">构造 (n+1)×(m+1) 矩阵</text><text x=\"92.5\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">第 0 行、第 0 列全部置</text><text x=\"92.5\" y=\"134.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\"> 0</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">第二步：递推填矩阵</text><text x=\"257.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">ai=bj → LCS(i−1,j−1</text><text x=\"257.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">)+1</text><text x=\"257.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">ai≠bj → Max(左上, </text><text x=\"257.5\" y=\"142.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">上, 左)</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"81.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">第三步：读出 LCS </text><text x=\"422.5\" y=\"99.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">值</text><text x=\"422.5\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">右下角终点 LCS(n,m)</text><text x=\"422.5\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">例题为 6</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">第四步：回溯与拼接</text><text x=\"587.5\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">优先左上→上边→左边</text><text x=\"587.5\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">匹配字母或补“_”后</text><text x=\"587.5\" y=\"134.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">反转</text><line x1=\"165.0\" y1=\"104.0\" x2=\"185.0\" y2=\"104.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds29-arr)\"/><line x1=\"330.0\" y1=\"104.0\" x2=\"350.0\" y2=\"104.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds29-arr)\"/><line x1=\"495.0\" y1=\"104.0\" x2=\"515.0\" y2=\"104.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds29-arr)\"/></svg>",
              "caption": "注意递推公式与回溯优先级均以本课件 P39、P45 原文为准"
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "【本课必考公式与校注】递推规则（P39 原文）",
              "text": "**若 <code>aᵢ = bⱼ</code>，则 <code>LCS(i, j) = LCS(i−1, j−1) + 1</code>；**\n**若 <code>aᵢ ≠ bⱼ</code>，则 <code>LCS(i, j) = Max( LCS(i−1, j−1), LCS(i, j−1), LCS(i−1, j) )</code>**。\n\n**特别校注**：经典教材求 LCS 在 <code>aᵢ≠bⱼ</code> 时只取 <code>Max(上方, 左方)</code> 两项，但**本课件 P39 公式与 P42/P46 矩阵明确将左上角 <code>LCS(i−1, j−1)</code> 也纳入三者取 Max**。按课件公式逐格计算的结果与 P42、P46（正确选项 A 矩阵）完全一致。参加本课考试请严格按课件三者取 Max 公式执行！"
            },
            {
              "type": "p",
              "text": "**课件完整算例（P40–P50）**：<code>A = GGATCGA</code>（<code>n = 7</code>），<code>B = GAATTCAGTTA</code>（<code>m = 11</code>）。按上述递推公式（<code>aᵢ≠bⱼ</code> 取三者 Max）生成矩阵："
            },
            {
              "type": "table",
              "head": [
                "i \\ j（行=A 前缀，列=B 前缀 G A A T T C A G T T A）",
                "0",
                "G",
                "A",
                "A",
                "T",
                "T",
                "C",
                "A",
                "G",
                "T",
                "T",
                "A"
              ],
              "rows": [
                [
                  "**0（首行全 0）**",
                  "0",
                  "0",
                  "0",
                  "0",
                  "0",
                  "0",
                  "0",
                  "0",
                  "0",
                  "0",
                  "0",
                  "0"
                ],
                [
                  "**1 G**",
                  "0",
                  "1",
                  "1",
                  "1",
                  "1",
                  "1",
                  "1",
                  "1",
                  "1",
                  "1",
                  "1",
                  "1"
                ],
                [
                  "**2 G**",
                  "0",
                  "1",
                  "1",
                  "1",
                  "1",
                  "1",
                  "1",
                  "1",
                  "2",
                  "2",
                  "2",
                  "2"
                ],
                [
                  "**3 A**",
                  "0",
                  "1",
                  "2",
                  "2",
                  "2",
                  "2",
                  "2",
                  "2",
                  "2",
                  "2",
                  "2",
                  "3"
                ],
                [
                  "**4 T**",
                  "0",
                  "1",
                  "2",
                  "2",
                  "3",
                  "3",
                  "3",
                  "3",
                  "3",
                  "3",
                  "3",
                  "3"
                ],
                [
                  "**5 C**",
                  "0",
                  "1",
                  "2",
                  "2",
                  "3",
                  "3",
                  "4",
                  "4",
                  "4",
                  "4",
                  "4",
                  "4"
                ],
                [
                  "**6 G**",
                  "0",
                  "1",
                  "2",
                  "2",
                  "3",
                  "3",
                  "4",
                  "4",
                  "5",
                  "5",
                  "5",
                  "5"
                ],
                [
                  "**7 A**",
                  "0",
                  "1",
                  "2",
                  "3",
                  "3",
                  "3",
                  "4",
                  "4",
                  "5",
                  "5",
                  "5",
                  "**6**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**课内随堂测（P41）**：LCS 评分为 **6**，选项 A.4 / B.5 / **C.6（课件青色高亮答案）** / D.7。"
            },
            {
              "type": "list",
              "items": [
                "**回溯路径规则（P45）**：若 <code>aᵢ = bⱼ</code>，回溯到**左上角**单元格；若 <code>aᵢ ≠ bⱼ</code>，回溯到左上角、上边、左边中**值最大**的单元格，若有相同最大值，优先级严格按 **左上角 → 上边 → 左边** 排列。",
                "**课内随堂测（P46，“LCS 矩阵回溯正确的是”）**：选项 A 的黄色高亮路径从右下角 <code>6</code> 出发依次沿 <code>(6)→(5)→(5 横移)→(4)→(4)→(3)→(2)→(1 纵移)→(1)→(1)→(0)</code> 回溯（优先左上对角），为正确选项 **A**（课件高亮确认）。",
                "**回溯字符拼接规则（P48）**：回溯到左上对角格 → 将 <code>aᵢ</code> 加入 A 串、将 <code>bⱼ</code> 加入 B 串；回溯到**上边**单元格（只消耗 A）→ 将 <code>aᵢ</code> 加入 A 串、将 <code>_</code> 加入 B 串；回溯到**左边**单元格（只消耗 B）→ 将 <code>_</code> 加入 A 串、将 <code>bⱼ</code> 加入 B 串。（校注：P48 正文首句写“从右上角第一个单元格起算”，但按其随后生成的 P50 标准结果与 P46/P49 选项可知，实际回溯起点是右下角终点矩阵单元格 <code>(n, m)</code>，回溯到首行/首列后逆序读出。）",
                "**最终匹配结果（P50）**：",
                "A: <code>G G A _ T C _ G _ _ A</code>\nB: <code>G A A T T C A G T T A</code>（其中完全匹配的 6 个碱基以蓝色标出，<code>_</code> 表示插入或删除的编辑操作）",
                "**课内随堂测（P49，“根据 LCS 矩阵，字符串匹配正确的是”）**：选项 **C**（<code>A: GGA_TC_G__A</code> / <code>B: GAATTCAGTTA</code>）为课件青色高亮正确答案；A 选项多一个错位（<code>GGAT_C_G__A</code>），B 选项 <code>GGATC_G__A</code> 与 <code>G_AATTCAGTTA</code> 与回溯规则不符。"
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "【P41 随堂题】根据课件 LCS 递推公式计算 A=GGATCGA 与 B=GAATTCAGTTA 两个序列的 LCS 评分，正确的是（　）。",
              "options": [
                "4",
                "5",
                "6",
                "7"
              ],
              "answer": 2,
              "explain": "P41 选项 A=4, B=5, C=6, D=7，课件将 C 标为高亮正确项；P43 亦明确写出 LCS(A,B)=6。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P41–P43",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "【P49 随堂题】根据上述 LCS 矩阵及回溯规则，字符串匹配正确的是（　）。",
              "options": [
                "A: GGAT_C_G__A；B: GAATTCAGTTA",
                "A: GGATC_G__A；B: G_AATTCAGTTA",
                "A: GGA_TC_G__A；B: GAATTCAGTTA",
                "A: GGATCGA___；B: ___GAATTCA"
              ],
              "answer": 2,
              "explain": "P49 课件青色高亮正确选项 C：A 链为 GGA_TC_G__A，B 链为 GAATTCAGTTA（与 P50 结果一致）。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P49–P50",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "同源序列中的“旁系同源（Paralogy）”是指（　）。",
              "options": [
                "来自不同物种由物种形成垂直进化而来、功能通常不变的同源基因",
                "在同一物种中来源于基因复制、可能进化出新但与原功能相关功能的基因",
                "完全没有共同祖先但表型相似的基因",
                "仅存在于病毒中的基因"
              ],
              "answer": 1,
              "explain": "P30 定义：旁系同源在同一物种中由基因复制产生；A 描述的是直系同源（Orthology）。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P30",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于同源性与相似性的关系（P28），正确的表述是（　）。",
              "options": [
                "相似一定同源",
                "同源一定相似，相似不一定同源",
                "同源与相似完全无关",
                "序列相似度为 0 才能判定同源"
              ],
              "answer": 1,
              "explain": "P28 原文：“前提：假设两个比对序列为同源。同源一定相似，相似不一定同源。”",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P28",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "若采用 P34 打分规则 p(a,b)=0.8 (a=b), 0.2 (a≠b)，对齐片段 ATC 与 TAC 的得分为（　）。",
              "options": [
                "1.0",
                "1.2",
                "0.8",
                "1.4"
              ],
              "answer": 1,
              "explain": "ATC 与 TAC 只有第 3 位 C=C 匹配（1×0.8），其余 2 位不匹配（2×0.2=0.4），合计 1.2；P34 页红字第一段即为 1.2。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P33–P34",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "DNA 复制和测序过程中常见的错误/变异类型包括（　）。",
              "options": [
                "SNP（单核苷酸多态性）",
                "INSERT（插入）",
                "DELETION（缺失）",
                "模态对齐",
                "模型量化"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P26 与 P35 图：DNA 复制和测序过程中常见的错误分为 SNP 单核苷酸多态性、INSERT、DELETION。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P26–P35",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P32 序列比对分类树，按“比对方式”可将序列比对分为（　）。",
              "options": [
                "双序列比对",
                "多序列比对",
                "部分比对（局部）",
                "全部比对（全局）",
                "无序列比对"
              ],
              "answer": [
                2,
                3
              ],
              "explain": "P32 分类树：按序列数量分为双序列/多序列比对；按比对方式分为部分比对/全部比对。A、B 属于按序列数量分类。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P32",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "LCS 矩阵回溯时，若 aᵢ ≠ bⱼ 且三个候选格数值相等，回溯优先级为：____（对角）→ ____ → ____。",
              "answerPoints": [
                "第 1 空：左上角",
                "第 2 空：上边",
                "第 3 空：左边"
              ],
              "explain": "P45 原文：左上角、上边、左边中值最大的单元格，若相同最大值，优先级按照左上角、上边、左边的顺序。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P45",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述 Needleman–Wunsch 矩阵回溯得到对齐字符串的三种移动方向及各自应写入两个对齐串的字符（以序列 A 对应行 i、序列 B 对应列 j 为准）。",
              "answerPoints": [
                "回溯到左上对角格：将当前碱基 aᵢ 写入 A 对齐串，bⱼ 写入 B 对齐串",
                "回溯到上边单元格（i 减 1，只消耗 A）：将 aᵢ 写入 A 对齐串，将空位符号“_”写入 B 对齐串",
                "回溯到左边单元格（j 减 1，只消耗 B）：将空位符号“_”写入 A 对齐串，将 bⱼ 写入 B 对齐串；全部回溯完成后逆序排列即得最终对齐串"
              ],
              "explain": "依据 P48 回溯拼接规则整理。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P48–P50",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "生物信息智能分析：多模态整合、肿瘤 MRD 监测与多癌早筛",
          "summary": "整合组学、影像和临床数据并借助 AI 驱动肿瘤精准治疗；Tempus AI 代表数据驱动诊疗平台；ctDNA 动态监测结合 MRD 与 AI 可将复发预警转化为量化决策指标；液体活检结合甲基化测序与机器学习实现多癌早筛和癌种溯源。",
          "tags": [
            "多模态整合",
            "多组学",
            "Tempus AI",
            "MRD",
            "ctDNA",
            "微小残留病灶",
            "多癌早筛",
            "甲基化",
            "癌症信号溯源"
          ],
          "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P52–P57",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第11讲生物信息与智能分析(1).pptx》，课件标题标识「第11章」（标题页见 P1，题名《生物信息与智能分析》），主讲教师：张文立；对应课程教学课次第 11 次「生物信息与智能分析」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P52–P57。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第11讲生物信息与智能分析(1).pptx。本知识点正文严格依据该课堂课件整理。 第 III 部分“生物信息智能分析”：多模态数据整合 P52–P54（Tempus AI 平台），肿瘤 MRD 与 ctDNA 监测 P55–P56，AI+多组学多癌早筛 P57。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、多模态数据整合驱动肿瘤精准治疗（P52–P54）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 146\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"146\" fill=\"#f8fafc\"/><defs><marker id=\"bds30-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">多模态数据整合驱动肿瘤精准诊疗（P52 流程图）</text><rect x=\"22.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">三类输入数据</text><text x=\"120.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">组学数据 + 影像数据</text><text x=\"120.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">+ 临床数据</text><rect x=\"242.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">AI 算法整合</text><text x=\"340.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">跨模态特征提取与融合</text><text x=\"340.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">挖掘驱动机制与关联</text><rect x=\"462.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">精准诊疗输出</text><text x=\"560.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">肿瘤临床精准诊疗</text><text x=\"560.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">辅助决策与个体化干预</text><line x1=\"220.0\" y1=\"88.0\" x2=\"240.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds30-arr)\"/><line x1=\"440.0\" y1=\"88.0\" x2=\"460.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds30-arr)\"/></svg>",
              "caption": "P52：组学/影像/临床多模态数据经 AI 算法融合用于肿瘤临床精准诊疗"
            },
            {
              "type": "p",
              "text": "**数据规模挑战（P53）**：随着测序成本下降，多组学将产生海量基因数据——课件以 LLaMA 405B 训练 Token 量与 **UK Biobank**、美国/全球新生儿测序乃至“每年测序十亿人（A Billion People Per Year）”情景下的 Token 预测规模做数量级对比，说明组学数据体量已远超传统生物信息手工分析能力，必须依赖 AI。"
            },
            {
              "type": "p",
              "text": "**代表平台：Tempus AI（P54）**：其业务架构涵盖 **Genomics（基因组学诊断检测 Diagnostic Testing）**、**Analytics（分析与算法工具）** 和 **Data Applications（数据应用：去标识多模态记录授权、临床试验匹配 Therapy/Trial Matching、衍生洞察）**，把“诊断检测—数据积累—AI 分析—临床匹配”串成闭环。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、肿瘤 MRD（微小残留病灶）与 ctDNA 动态监测（P55–P56）"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "MRD 与 ctDNA 基本概念",
              "text": "**MRD（Minimal Residual Disease，微小残留病灶/微小残留病变）**指经过根治性治疗（如手术切除）后，影像学等传统检查无法发现、但体内仍残留极少量肿瘤细胞的状态。**ctDNA（循环肿瘤 DNA，circulating tumor DNA）**是肿瘤细胞释放进入外周血循环的 DNA 片段，是液体活检检测 MRD 的核心标志物。"
            },
            {
              "type": "table",
              "head": [
                "治疗与监测时间轴节点（P55 图）",
                "对应 ctDNA / MRD 检测任务"
              ],
              "rows": [
                [
                  "可切除肿瘤（Resectable Tumor）→ **新辅助治疗（Neoadjuvant）**",
                  "治疗前测定**基础 ctDNA 水平（Baseline ctDNA）**，作为个体化参考基线"
                ],
                [
                  "手术切除（Surgical Resection）",
                  "**术后首次 MRD 检测**（图中 Landmark MRD assessment，里程碑式评估），判断术后残留风险"
                ],
                [
                  "辅助治疗（Adjuvant Therapy）",
                  "结合后续治疗评估**治疗有效性（Treatment effectiveness）**"
                ],
                [
                  "长期随访（Longitudinal monitoring）与复发（Relapse）风险",
                  "**长期监测评估**：在术后、辅助治疗开始、**3 个月、6 个月、9 个月**等时间点动态追踪 ctDNA 变化"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**MRD + AI 的价值（P56 原文）**：“MRD + AI 大幅提升检测灵敏度，从**模糊预警**转化为**可量化决策指标**。”其实现链路为：基于患者肿瘤组织突变构建**个性化肿瘤血液检测（Personalized Tumor Blood Test）**，锁定该患者特有的 **DNA Signature（DNA 特征谱）** → 临床血样采集 → **Mutation Calling（体细胞突变检出）**与正常对照比对 → 计算 **Tumor Fraction（肿瘤分数，图中测量精度随 AI 信号处理提升）** → 经 **AI 与高级信号处理（AI & Advanced Signal Processing）**放大微弱肿瘤信号，输出 **Detected（检出）** 或 **Not Detected（未检出）** 结论。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、AI + 多组学多癌早筛与癌症信号溯源（P57）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 178\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"178\" fill=\"#f8fafc\"/><defs><marker id=\"bds31-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">AI + 多组学多癌早筛流程（P57 原图整理）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"90.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 肿瘤脱落入血</text><text x=\"92.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">肿瘤释放 cfDNA 片段</text><text x=\"92.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">进入外周血循环</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"90.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 血浆提取 cfDNA</text><text x=\"257.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">采集 Blood plasma</text><text x=\"257.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">分离纯化游离 DNA 片段</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ 靶向甲基化测序</text><text x=\"422.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Targeted methylatio</text><text x=\"422.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">n</text><text x=\"422.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">序列比对 mapping &amp; 对</text><text x=\"422.5\" y=\"142.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">齐</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"90.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">④ 机器学习分类器</text><text x=\"587.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">输出癌症信号有无</text><text x=\"587.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">+ 预测癌症组织来源</text><line x1=\"165.0\" y1=\"104.0\" x2=\"185.0\" y2=\"104.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds31-arr)\"/><line x1=\"330.0\" y1=\"104.0\" x2=\"350.0\" y2=\"104.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds31-arr)\"/><line x1=\"495.0\" y1=\"104.0\" x2=\"515.0\" y2=\"104.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds31-arr)\"/></svg>",
              "caption": "依据 P57 靶向甲基化＋机器学习分类流程整理"
            },
            {
              "type": "p",
              "text": "P57 输出端两种结果：若未检出特征信号则报告 **Cancer signal not detected（未检测到癌症信号）**；若检出则报告 **Cancer signal detected（检测到癌症信号）**，并进一步给出 **Cancer signal origin prediction（癌症信号来源预测）**，提示可能的原发癌种/组织部位，从而把“早筛阳性”导向后续的精准定位检查。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "在肿瘤 MRD 监测时间轴（P55）中，“术后首次 MRD 检测（Landmark assessment）”位于哪两个环节之间（　）。",
              "options": [
                "新辅助治疗与手术切除之间",
                "手术切除（Surgical Resection）之后、辅助治疗与长期监测阶段",
                "初诊发现肿瘤之前",
                "确诊复发并再次化疗之后"
              ],
              "answer": 1,
              "explain": "P55 时间轴顺序：可切除肿瘤 → 新辅助治疗 → 手术切除 → 辅助治疗 → 复发；Landmark MRD 检测位于手术切除后进入长期评估的位置。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P55",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "MRD + AI 相比传统 MRD 预警的核心提升是（　）。",
              "options": [
                "完全不再需要采集血液样本",
                "大幅提升检测灵敏度，并将“模糊预警”转化为“可量化决策指标”",
                "直接替代手术切除肿瘤",
                "只检测外周血白细胞计数而不涉及 DNA"
              ],
              "answer": 1,
              "explain": "P56 原文：“MRD+AI 大幅提升检测灵敏度，从模糊预警转化为可量化决策指标”。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P56",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 P57 多癌早筛流程中，机器学习分类器处理的核心检测数据来自哪项技术（　）。",
              "options": [
                "血液常规红细胞计数",
                "靶向甲基化（Targeted methylation）测序、序列比对（mapping/alignment）后的 cfDNA 片段信息",
                "胸部 X 线胶片灰度值",
                "心电图 QRS 波群宽度"
              ],
              "answer": 1,
              "explain": "P57 流程：血浆分析 cfDNA → 靶向甲基化测序、mapping/alignment → 机器学习分类器判别癌症信号与来源。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P57",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "P52 所示“多模态数据整合驱动肿瘤精准治疗”框架中，输入到 AI 算法的数据模态包括（　）。",
              "options": [
                "组学数据",
                "影像数据",
                "临床数据",
                "AI 算法",
                "房屋建筑施工图纸"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P52 左侧三个并列输入框为“组学数据、影像数据、临床数据”，中间是“AI 算法”，右侧输出为“肿瘤临床精准诊疗”。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P52",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P56 个性化肿瘤血液检测与 MRD+AI 流程图，涉及的步骤或指标有（　）。",
              "options": [
                "个体化肿瘤 DNA Signature（特征谱）",
                "临床样本的 Mutation Calling（突变检出）",
                "Tumor Fraction（肿瘤分数）测量",
                "AI 与高级信号处理后判定 Detected / Not Detected",
                "仅依靠患者主观疼痛评分判断"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P56 图完整展示 DNA Signature → 临床样本 → 突变检出/肿瘤分数 → AI 信号处理 → 检出/未检出。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P56",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "MRD 的中文全称是____（也称微小残留病变），血液液体活检中用于反映肿瘤负荷与复发的核心游离核酸标志物简称是____。",
              "answerPoints": [
                "第 1 空：微小残留病灶",
                "第 2 空：ctDNA"
              ],
              "explain": "P55–P56 标题与图中 ctDNA level、Tumor Fraction 概念。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P55–P56",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "在 Tempus AI 平台架构（P54）中，除基因组学诊断检测外，还包含数据分析算法工具、去标识多模态数据授权以及临床试验匹配（Therapy/Trial Matching）等应用。",
              "answer": true,
              "explain": "P54 图明确列出 Genomics (Diagnostic Testing)、Analytics 与 Data Applications（含 Therapy/Trial Matching）。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P54",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "说明在 P57 多癌早筛中，“Cancer signal detected”之后为什么还要给出“Cancer signal origin prediction（癌症信号来源预测）”。",
              "answerPoints": [
                "早筛只回答体内是否存在肿瘤相关信号，不能直接告诉临床该做哪一个部位的进一步确诊检查",
                "不同癌种治疗方案截然不同，通过甲基化等组织特异性特征预测癌症来源可缩小定位范围",
                "癌种溯源把阳性筛查结果转化为定向影像、内镜或活检建议，减少全身盲目检查与延误"
              ],
              "explain": "结合 P57 双分支输出逻辑与临床早筛定位需求归纳。",
              "source": "《第11讲生物信息与智能分析(1).pptx》（第11章）P57",
              "freq": "中频",
              "level": "重点"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c12",
      "title": "第12章 人工智能与药物研发",
      "desc": "依据张文立老师课堂课件《人工智能与药物研发》（封面第12讲，P1；课次表第12次课称“智能药物研发”）整理：涵盖药物研发流程与双十困境、大数据与 AI 靶点筛选、自/双向靶点识别与从头分子生成、AlphaFold 与诺贝尔奖、ADMET 与临床验证前景。",
      "knowledge": [
        {
          "title": "药物种类、新药研发全流程与“双十”困境",
          "summary": "药物按类型分为小分子化学药与抗体、多肽、核酸等生物制品；新药研发历经靶标选择、先导化合物发现与优化、临床前研究、I–III 期临床试验与注册上市，面临周期长、成本高、失败率高的“双十”困境。",
          "tags": [
            "小分子药",
            "抗体药",
            "核酸药",
            "先导化合物",
            "青蒿素",
            "喜树碱",
            "临床试验分期",
            "双十困境"
          ],
          "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P2、P6–P18、P82",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第12讲-人工智能与药物研发-轨道4.pptx》，课件标题标识「第12讲」（标题页见 P1，题名《人工智能与药物研发》），主讲教师：张文立；对应课程教学课次第 12 次「智能药物研发」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P6–P18。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第12讲-人工智能与药物研发-轨道4.pptx。本知识点正文严格依据该课堂课件整理。 注：课次安排表第 12 次课写作「智能药物研发」，课件封面题名为「人工智能与药物研发」，为同一次课。 第 I 部分“药物研发过程及其挑战”：药物种类 P6–P7，新药发现与开发流程 P9–P16，临床前研究与临床试验分期表 P17（原表已渲染核对），三大挑战 P18，导入“双十”困境 P2，课堂小结 P82。封面题名《人工智能与药物研发》（课次表称“智能药物研发”，P5 将其列为重点难点）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、药物的种类（P6–P7）"
            },
            {
              "type": "table",
              "head": [
                "大类",
                "具体类型",
                "代表特点/举例"
              ],
              "rows": [
                [
                  "**化学药**",
                  "**小分子药**",
                  "分子量较小，如传统化学合成药物"
                ],
                [
                  "**生物制品**",
                  "**抗体药、多肽药、核酸药**",
                  "核酸药包括反义寡核苷酸（Antisense）、siRNA、miRNA、适配体（Aptamer）、shRNA、CRISPR sgRNA 等（P6 分类表），作用于 mRNA、miRNA 或蛋白等不同靶标"
                ],
                [
                  "**物理类药物治疗**（P7）",
                  "非化学分子实体类干预",
                  "如基于物理能量/物理场的治疗方式"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、新药发现阶段：从靶标到先导化合物与候选化合物（P10–P15）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 178\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"178\" fill=\"#f8fafc\"/><defs><marker id=\"bds32-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">新药发现阶段主线（P10–P15 流程图整理）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">靶标选择</text><text x=\"92.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">疾病源于内源性物质异</text><text x=\"92.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">常</text><text x=\"92.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">靶标：离子通道/酶/受</text><text x=\"92.5\" y=\"142.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">体/核酸</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">先导化合物鉴别</text><text x=\"257.5\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">多源于天然活性物质</text><text x=\"257.5\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">植物/动物/微生物/矿</text><text x=\"257.5\" y=\"134.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">物质</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"90.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">先导化合物优化</text><text x=\"422.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">药物设计与结构修饰</text><text x=\"422.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">改善活性/溶解度/毒性</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"116.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"90.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">候选化合物</text><text x=\"587.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">早期药物发现阶段终点</text><text x=\"587.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">进入后续开发阶段</text><line x1=\"165.0\" y1=\"104.0\" x2=\"185.0\" y2=\"104.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds32-arr)\"/><line x1=\"330.0\" y1=\"104.0\" x2=\"350.0\" y2=\"104.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds32-arr)\"/><line x1=\"495.0\" y1=\"104.0\" x2=\"515.0\" y2=\"104.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds32-arr)\"/></svg>",
              "caption": "早期药物发现流程：靶标选择 → 先导化合物鉴别 → 先导化合物优化 → 候选化合物"
            },
            {
              "type": "p",
              "text": "**靶标生物学基础（P10）**：疾病的发生发展是由于人体内源性物质的**表达异常或状态改变**引起，直接或间接影响这些内源性物质的生物大分子即可作为疾病诊疗靶标，包括**离子通道、酶、受体、核酸**等。"
            },
            {
              "type": "p",
              "text": "**先导化合物优化经典案例（P12–P14）**：先导化合物优化设计是借助药物化学、分子生物学、结构生物学、生物信息学、药物代谢/分子药理学、计算化学、数学与统计学等多学科手段进行结构修饰："
            },
            {
              "type": "list",
              "items": [
                "**青蒿素系列（P12）**：从**黄花蒿（Artemisia annua）**中提取的**青蒿素（Artemisinin）**存在**生物利用度较低**的问题，经结构修饰衍生出**蒿甲醚（Artemether）**等更优衍生物。",
                "**喜树碱系列（P13，师备注补充药理背景）**：从**喜树（Camptotheca acuminata）**中提取的**喜树碱（Camptothecin）**对胃肠道和头颈部癌有一定疗效，但存在**水溶性较差、毒性大**（如部分患者出现尿血副作用）的缺陷；经优化得到**10-羟基喜树碱（Hydroxycamptothecin）**与**拓扑替康（Topotecan）**。"
              ]
            },
            {
              "type": "p",
              "text": "**早期发现阶段的投入与产出（P15 原生数字）**：通常从 **10,000 多个化合物**中筛选出约 **250 个先导化合物**进入后续测试阶段，耗时 **3~6 年**，耗费 **3.5~7 亿美元**。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、新药开发阶段：临床前研究与临床试验分期（P16–P17）"
            },
            {
              "type": "p",
              "text": "开发阶段全链条为：早期药物发现 → **临床前研究** → **临床 I 期 → 临床 II 期 → 临床 III 期** → **新药注册上市** → **临床 IV 期**（上市后监测）。临床前研究包括**药理学、药物代谢、毒理学、处方前研究**（P17）。"
            },
            {
              "type": "table",
              "head": [
                "临床试验分期",
                "病例数",
                "持续时间",
                "主要目的（P17 原表）",
                "成功比例（P17 原表）"
              ],
              "rows": [
                [
                  "**I 期临床**",
                  "20 ~ 100",
                  "几个月",
                  "**安全性为主**",
                  "**45%**"
                ],
                [
                  "**II 期临床**",
                  "几百",
                  "几个月到 2 年",
                  "某些短期安全性，**主要是有效性**",
                  "**30%**"
                ],
                [
                  "**III 期临床**",
                  "几百 ~ 几千",
                  "1 ~ 4 年",
                  "**安全性、有效性和剂量**",
                  "**5~10%**"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、药物研发三大挑战与“双十”困境（P2、P18、P82）"
            },
            {
              "type": "p",
              "text": "**三大主要挑战（P18）**：① **研发周期长**——即便现阶段拥有诸多成熟技术，新药研发的平均周期仍是 **10~15 年**；② **研发成本巨大**——当前研发一种新药平均耗费 **15 亿美元**，且伴随耐药性等问题难度不断增大；③ **失败率高**——以上任何一个环节失败，都有可能导致药物研发停滞或推倒重来（I–III 期成功率从 45% 降至 5~10% 即体现转化漏斗的残酷）。课件 P2 与小结 P82 将其概括为药物研发的**“双十”困境：费时、费钱、成功率低**。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "根据 P17 临床试验分期原表，II 期临床试验的病例数、主要目的和成功比例是（　）。",
              "options": [
                "20~100；安全性为主；45%",
                "几百；某些短期安全性、主要是有效性；30%",
                "几百~几千；安全有效和剂量；5~10%",
                "几万人；只做药物合成；100%"
              ],
              "answer": 1,
              "explain": "P17 原表已渲染核对：II 期病例数几百，时间几个月到 2 年，目的某些短期安全性主要是有效性，成功比例 30%。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P17",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "早期药物发现阶段从化合物库到先导化合物的典型筛选规模与耗时为（　）。",
              "options": [
                "从约 10,000 多个化合物筛出约 250 个先导化合物，耗时 3~6 年、耗费 3.5~7 亿美元",
                "从 100 个化合物直接得到 50 个上市新药",
                "从 10 个分子 1 天即可获批上市",
                "无需筛选，直接从植物提取液口服验证"
              ],
              "answer": 0,
              "explain": "P15 原生文字：通常从 10000 多个化合物中筛选出 250 个先导化合物进入测试阶段，耗时 3~6 年，耗费 3.5~7 亿美元。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P15",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "青蒿素经结构修饰得到蒿甲醚，主要改善的是原药的哪项不足？而喜树碱优化成 10-羟基喜树碱/拓扑替康主要针对其哪项缺陷（　）。",
              "options": [
                "生物利用度较低；水溶性较差、毒性大",
                "气味不佳；颜色太深",
                "半衰期太长；不含氮元素",
                "价格太低；熔点太高"
              ],
              "answer": 0,
              "explain": "P12 青蒿素“生物利用度较低”→蒿甲醚；P13 喜树碱“水溶性较差、毒性大”→10-羟基喜树碱→拓扑替康。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P12–P13",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "根据 P10 课件，可作为疾病诊疗靶标的生物大分子类型包括（　）。",
              "options": [
                "离子通道",
                "酶",
                "受体",
                "核酸",
                "玻璃杯"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P10 原文：靶标包括离子通道、酶、受体、核酸等。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P10",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "临床前研究（P17）涵盖的研究内容有（　）。",
              "options": [
                "药理学",
                "药物代谢",
                "毒理学",
                "处方前研究",
                "大规模 III 期双盲临床入组"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P17 临床前研究下列出药理学、药物代谢、毒理学、处方前研究四项；大规模临床入组属于临床试验阶段。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P17",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "当前新药研发的平均周期约为 ____~____ 年，研发一种新药平均耗费约 ____ 亿美元。",
              "answerPoints": [
                "第 1 空：10",
                "第 2 空：15",
                "第 3 空：15"
              ],
              "explain": "P18 三大挑战：平均周期 10~15 年，平均耗费 15 亿美元。注意第一空填 10、第二空填 15、第三空填 15。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P18",
              "freq": "高频"
            },
            {
              "type": "judge",
              "stem": "临床试验的成功比例随期别推进而提高，III 期临床成功率通常高于 I 期。",
              "answer": false,
              "explain": "错误。P17 原表 I 期成功率 45%、II 期 30%、III 期仅 5~10%，成功比例随后期试验推进明显降低。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P17",
              "freq": "高频"
            },
            {
              "type": "short",
              "stem": "概括传统药物研发“双十”困境的三大表现，并指出先导化合物主要来源于哪些天然活性物质。",
              "answerPoints": [
                "三大困境：研发周期长（费时，平均 10~15 年）、研发成本巨大（费钱，平均约 15 亿美元）、失败率高（成功率低，任一环节失败均可能前功尽弃）",
                "先导化合物多来源于天然活性物质，如植物（如黄花蒿、喜树）、动物、微生物和矿物质等"
              ],
              "explain": "依据 P11、P18 与 P82 小结整理。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P11–P18",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "药物研发大数据与 AI 辅助靶点筛选技术",
          "summary": "靶点、化合物、药性毒性与临床四类数据库构成智能药物研发底座；AI 融合多组学与网络/机器学习技术（模块检测、决策树/随机森林、GCN/GAN、WGCNA）实现潜在疾病靶点高效筛选。",
          "tags": [
            "靶点数据库",
            "化合物数据库",
            "DrugBank",
            "SIDER",
            "WGCNA",
            "模块度Q",
            "决策树剪枝",
            "GCN",
            "P-tau217"
          ],
          "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P20–P33",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第12讲-人工智能与药物研发-轨道4.pptx》，课件标题标识「第12讲」（标题页见 P1，题名《人工智能与药物研发》），主讲教师：张文立；对应课程教学课次第 12 次「智能药物研发」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P20–P33。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第12讲-人工智能与药物研发-轨道4.pptx。本知识点正文严格依据该课堂课件整理。 注：课次安排表第 12 次课写作「智能药物研发」，课件封面题名为「人工智能与药物研发」，为同一次课。 第 II 部分智能药物研发之“药物研发大数据”与“靶点筛选”：AI 辅助定义 P20，四类数据库 P21，智能辅助技术总览 P22，多组学靶点筛选 P23–P26，模块检测/决策树/深度学习/WGCNA P28–P33（页面引文 Hassabis, Demis, Jumper, John, Nature, 2024 为模板页脚标注，正文算法名称按各页图/原文整理）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、AI 赋能药物研发的目标与大数据底座"
            },
            {
              "type": "p",
              "text": "**人工智能 + 药物研发（P20 原文）**：通过**机器学习、深度学习、大数据分析**等手段模拟药物研发过程，**预测药物效果，精简实验过程，提高临床试验成功率，加速药物研发进程，降低成本**。P22/P82 给出 AI 智能辅助技术的四大环节：**靶点筛选 → 化合物设计优化 → 药性毒性预测 → 临床验证**。"
            },
            {
              "type": "table",
              "head": [
                "数据库类别（P21）",
                "课件列举的代表数据库",
                "用途要点"
              ],
              "rows": [
                [
                  "**靶点数据库**",
                  "**RCSB PDB**（原幻灯片拼写 RSCB-PDB）、**UniProt**、**BindingDB**、**SuperTarget**",
                  "提供蛋白三维结构、序列注释与蛋白-配体结合亲和力信息"
                ],
                [
                  "**化合物数据库**",
                  "**PubChem**、**ChEMBL**、**ZINC**",
                  "海量小分子结构、生物活性与可购买/筛选分子库"
                ],
                [
                  "**药性/毒性数据库**",
                  "**DrugBank**、PKPB-DB、**pkCSM**、DrugMatrix、**SIDER**、T3DB",
                  "药物相互作用、药代参数与副作用/毒性记录（如 SIDER 收集药物副作用表型）"
                ],
                [
                  "**临床数据库**",
                  "**ClinicalTrials.gov**、EORTC Clinical Trials Database、PharmGKB（原写 PharmaGKB）、Exposome-Explorer",
                  "临床试验方案与结果、药物基因组关联及环境暴露数据"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、AI 辅助多组学靶点筛选：从网络到深度学习（P23–P33）"
            },
            {
              "type": "p",
              "text": "传统生物信息学方法已无法满足**表观遗传组学、基因组学、蛋白质组学、代谢组学**等多组学数据的联合分析（P23），AI 辅助多组学分析能够更精准、快速地筛选疾病潜在靶点（P25）。**临床多模态预测实例（P26）**：Palmqvist 等（*Nature Medicine* 2021）联合血浆磷酸化 tau（**Plasma P-tau217**）与可及测量指标（年龄/人口学、APOE、血浆 NfL、MRI 皮层厚度、认知域测试等）预测未来阿尔茨海默病痴呆，课件列出的最佳模型 **AUC 达 0.92（95% CI 0.89–0.95）**，精简模型 AUC 也达 0.91。"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 246\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"246\" fill=\"#f8fafc\"/><defs><marker id=\"bds33-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">AI 靶点筛选三大算法路线（P24–P33）</text><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"190.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"31.0\" rx=\"9\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.7\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">网络与模块方法</text><text x=\"33.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 度中心性 Degree centrality、</text><text x=\"33.0\" y=\"110.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  介数中心性 Betweenness cent</text><text x=\"33.0\" y=\"127.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  rality、最短路径算法</text><text x=\"33.0\" y=\"150.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 模块检测 Louvain / DIAMOnD </text><text x=\"33.0\" y=\"167.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  最大化模块度 Q</text><text x=\"33.0\" y=\"190.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 识别共调控功能子网，降低假阳</text><text x=\"33.0\" y=\"207.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  性</text><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"190.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"31.0\" rx=\"9\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">决策树与集成学习</text><text x=\"252.3\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 流程：特征选择 → 决策树生成 </text><text x=\"252.3\" y=\"110.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  → 表型关联分类</text><text x=\"252.3\" y=\"133.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 特征过多易过拟合</text><text x=\"252.3\" y=\"156.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 对策：降维、剪枝或随机森林</text><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"190.0\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.5\"/><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"31.0\" rx=\"9\" fill=\"#b45309\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"559.3\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">图深度学习（GCN/GAN）</text><text x=\"471.7\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 输入：网络拓扑特征 + 生物特征</text><text x=\"471.7\" y=\"110.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  （表达、突变频率）</text><text x=\"471.7\" y=\"133.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 多层神经网络迭代更新超参数</text><text x=\"471.7\" y=\"156.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 学习靶点与非靶点差异模式做精</text><text x=\"471.7\" y=\"173.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  准预测</text></svg>",
              "caption": "依据 P24–P33 各页原图与正文整理"
            },
            {
              "type": "list",
              "items": [
                "**模块检测算法（P28）**：通过 **Louvain 或 DIAMOnD** 算法最大化**模块度 Q**（公式输入网络 G，Q 为模块度，M 为网络总边数，k 为节点度），识别功能紧密子网从而发现共调控基因群，**提高靶点功能一致性并降低假阳性**。",
                "**决策树算法（P29–P31 原文）**：路径为“**特征选择 → 决策树生成 → 表型关联分类**”；当特征过多时易发生**过拟合**，可通过**降维、剪枝或随机森林算法**解决（决策树按特征阈值如 <code>x ≤ a₁ / x > a₁</code>、<code>y ≤ a₂</code> 逐级分裂成 Group1/Group2 类别）。",
                "**深度学习算法（P32）**：构建多层神经网络（如 **GCN 图卷积网络、GAN 生成对抗网络**），以**生物网络拓扑特征**（节点连接、模块结构）和**生物特征**（基因表达、突变频率）为输入，通过迭代更新超参数学习靶点与非靶点差异模式，用于基因-基因链接预测与蛋白互作预测。",
                "**WGCNA 加权基因共表达网络分析流程（P33）**：Step 1 差异表达分析（logFC、<code>-log10(FDR)</code>，区分 DEGs 差异基因与 DEMs 差异 miRNA）→ Step 2 **识别共表达模块（Identify coexpressed modules）** → Step 3 **模块保守性分析（Module preservation analysis）** → Step 4 **模块-性状关系分析（Module-trait relationships analysis）**。"
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "下列数据库与 P21 所属类别的对应关系正确的是（　）。",
              "options": [
                "PubChem、ChEMBL、ZINC 属于化合物数据库",
                "ClinicalTrials.gov 属于靶点三维结构数据库",
                "SIDER、T3DB 属于临床试验招募平台",
                "UniProt 属于药性毒性不良反应数据库"
              ],
              "answer": 0,
              "explain": "P21 原分类：化合物数据库列 PubChem、ChEMBL、ZINC；UniProt 是靶点数据库，SIDER/T3DB 是毒性数据库，ClinicalTrials.gov 是临床数据库。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P21",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "模块检测算法 Louvain 或 DIAMOnD 的核心优化目标是（　）。",
              "options": [
                "最大化模块度 Q 以识别功能紧密子网、提高靶点功能一致性并降低假阳性",
                "最大化所有边的随机交叉",
                "把网络中所有节点合并成一个点",
                "只计算蛋白质分子量"
              ],
              "answer": 0,
              "explain": "P28 原文：模块检测以 Louvain 或 DIAMOnD 最大化模块度 Q，识别功能紧密子网，提高靶点功能一致性并降低假阳性。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P28",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "针对决策树在靶点表型分类中“特征过多易过拟合”的问题，P29 明确给出的解决手段是（　）。",
              "options": [
                "增加更多无关特征",
                "降维、剪枝或随机森林算法",
                "取消训练标签",
                "把所有样本强行分成一类"
              ],
              "answer": 1,
              "explain": "P29–P31 原文：“特征过多时易过拟合，可通过降维、剪枝或随机森林算法解决”。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P29–P31",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 P33 所示 WGCNA 分析流程中，紧邻“差异表达分析（Step 1）”之后的第二步是（　）。",
              "options": [
                "模块-性状关系分析",
                "识别共表达模块（Identify coexpressed modules）",
                "临床试验招募",
                "自动化有机合成"
              ],
              "answer": 1,
              "explain": "P33 图步骤顺序：Step1 Differential expression analysis → Step2 Identify coexpressed modules → Step3 Module preservation analysis → Step4 Module-trait relationships analysis。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P33",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P32 深度学习靶点筛选图与正文，输入多层神经网络（如 GCN、GAN）的特征包括（　）。",
              "options": [
                "生物网络拓扑特征（节点连接、模块结构）",
                "基因表达、突变频率等生物特征",
                "蛋白质三维结构/序列特征（图左 Expression Profile、Sequence、Structure）",
                "随机瞎填的姓名拼音",
                "与疾病毫无关系的股票指数"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P32 正文与左侧图列出 Expression Profile、Sequence、Structure、Biological Networks 等拓扑与生物特征。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P32",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "属于 P21 课件列出的“靶点数据库”的有（　）。",
              "options": [
                "UniProt",
                "BindingDB",
                "SuperTarget",
                "RCSB PDB（课件拼写 RSCB-PDB）",
                "SIDER"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "SIDER 与 T3DB 在 P21 归入药性毒性数据库，前四项属于靶点数据库。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P21",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "网络模块检测（如 Louvain）能把网络中联系紧密的节点群聚成模块，有助于减少孤立分析单个基因带来的高假阳性率。",
              "answer": true,
              "explain": "P28：识别功能紧密子网，发现共调控基因群，提高靶点功能一致性并降低假阳性。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P28",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "按顺序写出 P33 展示的基因/miRNA 靶点挖掘（WGCNA 思路）四个分析步骤。",
              "answerPoints": [
                "Step 1：差异表达分析（计算 logFC、-log10(FDR)，筛选 DEGs/DEMs）",
                "Step 2：识别共表达模块（Identify coexpressed modules）",
                "Step 3：模块保守性分析（Module preservation analysis）",
                "Step 4：模块-性状（疾病表型）关系分析（Module-trait relationships analysis）"
              ],
              "explain": "P33 原图 Step 1–Step 4 标题。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P33",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "药物靶点识别的双向路径、从头设计与 AI 分子生成实践",
          "summary": "靶点识别分自上而下（副作用/表型到靶点）与自下而上（分子结构到靶点）两条路线；从头药物设计融合深度学习互作组、GAN 抗菌肽生成、SMILES 化学语言模型与 AI 逆向合成，形成设计—实验—反馈闭环。",
          "tags": [
            "自上而下",
            "自下而上",
            "副作用相似性",
            "Campillos",
            "卤菌素",
            "从头药物设计",
            "GAN",
            "逆向合成",
            "SMILES"
          ],
          "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P35–P42、P56–P66",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第12讲-人工智能与药物研发-轨道4.pptx》，课件标题标识「第12讲」（标题页见 P1，题名《人工智能与药物研发》），主讲教师：张文立；对应课程教学课次第 12 次「智能药物研发」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P35–P42。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第12讲-人工智能与药物研发-轨道4.pptx。本知识点正文严格依据该课堂课件整理。 注：课次安排表第 12 次课写作「智能药物研发」，课件封面题名为「人工智能与药物研发」，为同一次课。 自上而下/自下而上对比与案例 P35–P40（P36 原图、P37–P40 文献已核对），从头药物设计（PPAR-γ 配体生成与多肽 GAN 设计）P41–P42、P56–P61，AI 逆向合成 P62，化学语言模型与 DrugFlow 平台 P63–P66。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、已知靶点求成分/相互作用：自上而下 vs 自下而上（P35–P36）"
            },
            {
              "type": "p",
              "text": "P35 提出问题：“在已知药物作用靶点的前提下，如何确定药物的成分？”可借助**口袋可成药性预测**（输入潜在靶点并选择估算方法 → 计算结合口袋的理化性质：疏水性、芳香性、几何形状等 → 输出可成药性概率 druggability probability）。寻找药物与靶点相互作用的两条哲学路线相反（P36 对比图）："
            },
            {
              "type": "table",
              "head": [
                "路线",
                "起点 → 终点方向（P36）",
                "代表研究（课件实例）"
              ],
              "rows": [
                [
                  "**自上而下（Top-down）**",
                  "从**可观察到的特征**（如药物**副作用**或药物治疗的疾病表型）→ 推导**相互作用/分子靶点**",
                  "**Campillos 等，Science 2008**《Drug Target Identification Using Side-Effect Similarity》：利用**副作用相似性**推断药物共享靶点（如**西地那非**副作用案例）"
                ],
                [
                  "**自下而上（Bottom-up）**",
                  "从**分子特征**（如**蛋白质三维结构**、分子化学结构）→ 推导**相互作用**",
                  "**从头药物设计（De novo Drug Design）**与基于深度学习的抗菌分子/多肽从头生成"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "自上而下经典研究数据（P37–P39 及师备注补充，按原页与备注整理）",
              "text": "Campillos 等分析 **746 种市售药物**的副作用谱，构建包含副作用的药物-药物相互作用网络（分析 **277,885 对**潜在共享蛋白靶标组合），证实**表型副作用相似可揭示不相关药物间的共同蛋白靶点**。课件 P39 与师备注：意外发现 **20 种**药物间相互作用并实验测试，体外结合实验确认了其中 **13 种**药物-靶点关系，其中 **11 种**抑制常数低于 10 μmol（10 μM）（如多奈哌齐-文拉法辛作用于 5HTT 等）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、自下而上 AI 发现小分子抗菌药：卤菌素（Halicin）"
            },
            {
              "type": "p",
              "text": "**Stokes 等，Cell 2020**《A Deep Learning Approach to Antibiotic Discovery》（P40）：训练能够预测抗菌活性分子的**深度神经网络**（P27 师备注补充：从多个化学库大规模预测，发现结构与传统抗生素截然不同的**卤菌素分子**，对**结核分枝杆菌、碳青霉烯类耐药肠杆菌科**等多种病原体表现杀菌活性，在小鼠模型中对艰难梭菌和泛耐药鲍曼不动杆菌感染有效；另从 ZINC15 筛选候选分子）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、从头药物设计（De novo Drug Design）三大生成式实例"
            },
            {
              "type": "list",
              "items": [
                "**基于互作组深度学习设计小分子（P41–P42）**：Atz 等（*Nature Communications* 2024，deep interactome learning）结合**配体和结构特征**生成类药物分子，生成了 **10 种**人类**过氧化物酶体增殖物激活受体 PPAR-γ** 亚型结合位点的潜在新型配体，并经分子对接分析关键残基相互作用（如 His323、Ser289、Tyr473、His449）。",
                "**GAN + AMPredictor 从头设计抗菌/抗病毒多肽（P56–P61，重点案例链）**：框架由 **Generator（生成器，输入噪声生成肽图结构）**与 **Discriminator（判别器，基于 GCN 层与接触图 Contact map 区分真实抗菌肽 Real AMPs 与生成肽）**对抗训练，再用 **AMPredictor** 预测抗菌活性（输入含 **ESM 蛋白语言模型嵌入**与 RDKit 分子特征）。",
                "**AI 逆向合成分析（P62）**：目标分子 → AI 逆向拆解成反应路径 1 / 反应路径 2 → **反应条件优化** → **最优合成方案**；实验结果持续反馈更新“知识库、数据库、AI 模型”。",
                "**基于化学语言学习的生成模型（P63）**：把分子 SMILES 字符串（如 <code>Nc1ccc(O)c(C(O)=O)c1</code>）当作“化学语言”输入化学语言模型（**CLM**），按下一个字符/Token 的条件概率（<code>P(next | previous)</code>）逐步生成新分子并打分筛选。"
              ]
            },
            {
              "type": "p",
              "text": "**多肽迭代优化完整闭环（P57–P61 具体数据）**："
            },
            {
              "type": "table",
              "head": [
                "轮次",
                "课件内容",
                "实验验证结论"
              ],
              "rows": [
                [
                  "第一轮：预测与初筛（P57）",
                  "AI 初步预测 **3 种肽链（P001、P002、P076）**：P001 序列长 27（预测 MIC 0.949 μM）、P002 长 22、P076 序列 <code>LKKLKWLAHRLKGMLKKYLKPTAASS</code> 长 26",
                  "完成 3 种肽链**最低抑菌浓度（MIC）实测**（P58 对 MDRPA、PAO1、MRSA 等菌株实测 MIC）"
                ],
                [
                  "第二轮：抗病毒拓展（P59–P60）",
                  "发现 **P076** 对多种病毒有抑制作用：**CHIKV（基孔肯雅热病毒）、HTNV（汉坦病毒）、DENV-2（登革病毒 2 型）、HSV-1（单纯疱疹病毒 1 型）、SARS-CoV-2**；将结果全部反馈 AI 生成 **10 条全新多肽**（如 P135 等）",
                  "进行抗病毒测试与纯度质检（合成肽纯度 >95%）"
                ],
                [
                  "第三轮：优选与权衡（P61）",
                  "对抗病毒测试结果比较",
                  "**P135 和 P244** 两条肽均具备**广谱抗病毒**性能（原文写“光谱”系笔误），但 **P135 具有一定毒性**，体现药效与毒性需同步优化的权衡"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、一站式平台：DrugFlow（P65–P66）"
            },
            {
              "type": "p",
              "text": "侯廷军（Hou Tingjun）团队发布的 **DrugFlow** 平台（*Nucleic Acids Research*, 2024）集成多项自研关键技术，P66 列出：**IGN**（J Med Chem 2021）、**MCMG**（Nat Mach Intell 2021）、**ResGen**（Nat Comput Sci 2023）、**KarmaDock / CarsiDock**（分子对接）、**SurfGen**（Nat Mach Intell 2023）、**FragGPT** 等，覆盖虚拟分子生成、打分与分子对接全流程。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "Campillos 等（Science 2008）利用药物副作用相似性推断共同蛋白靶点，属于 P36 中的哪条路径（　）。",
              "options": [
                "自上而下：从可观察表型特征（副作用）推导分子相互作用",
                "自下而上：从蛋白质三维原子坐标推导副作用",
                "纯粹的随机盲筛，不涉及任何数据模型",
                "AI 逆向合成反应路径优化"
              ],
              "answer": 0,
              "explain": "P36–P38：自上而下从可观察特征（副作用或由药物治疗的疾病）出发推导相互作用；Campillos 是该路线代表。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P35–P38",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在“自上而下”靶点验证研究中（Campillos 2008，P39 与师备注），实验确认的药物-靶点关系数量是（　）。",
              "options": [
                "对意外发现的 20 种药物相互作用，确认了其中 13 种药物-靶点关系",
                "共测试 2 种且全部失败",
                "一次性直接确认 746 种全部上市",
                "仅确认 1 种且未经实验"
              ],
              "answer": 0,
              "explain": "P39 原生文字：“意外发现20种药物，并确认了其中13种药物-靶点关系”；师备注补充其中 11 种抑制常数低于 10 μM。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P39",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "深度学习从头发现的新型抗生素分子“卤菌素（halicin）”出自哪项研究（　）。",
              "options": [
                "Stokes J. M. 等，Cell 2020，A Deep Learning Approach to Antibiotic Discovery",
                "Haralick 等，IEEE 1973",
                "Anfinsen，1972",
                "Lambin，EJC 2012"
              ],
              "answer": 0,
              "explain": "P40、P56–P58 均引 Stokes 等 Cell 2020；P27/P40 描述训练深度神经网络发现结构不同于传统抗生素的卤菌素分子。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P40",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "P56 抗菌肽生成模型框架中，GAN 的核心对抗双方以及用于预测生成肽抗菌活性的模块分别是（　）。",
              "options": [
                "Generator（生成器）与 Discriminator（判别器）；AMPredictor",
                "Encoder 与 Decoder；LCS 矩阵",
                "SVM 与 KNN；线性回归",
                "Apriori 与 FP Growth；模块度 Q"
              ],
              "answer": 0,
              "explain": "P56 图标注 Generator（Noise 输入经 GCN/肽图生成 Fake）与 Discriminator（判别 Real/Fake），右侧连接 AMPredictor 预测 Antimicrobial Activity。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P56",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于 P57–P61 多肽从头生成与多轮反馈实验的叙述，正确的是（　）。",
              "options": [
                "第一轮直接生成 100 万条并全部上市",
                "P076 对 CHIKV、SARS-CoV-2 等多种病毒有抑制作用；反馈生成新肽后 P135 与 P244 表现广谱抗病毒，但 P135 有一定毒性",
                "P076 对所有病毒均无效",
                "多肽生成不需要任何湿实验验证"
              ],
              "answer": 1,
              "explain": "P59 列出 P076 抑制五种病毒；P60–P61 反馈生成 10 条新肽，P135 和 P244 具广谱抗病毒性但 P135 有一定毒性。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P59–P61",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在化学语言模型（CLM，P63）设计分子的过程中，模型处理分子结构的基本文本形式是（　）。",
              "options": [
                "DICOM 头文件标签",
                "SMILES 分子线性字符串（如 Nc1ccc(O)c(C(O)=O)c1）",
                "CT 扫描原始投影正弦图",
                "医嘱自由语音"
              ],
              "answer": 1,
              "explain": "P63 图中输入输出均为 SMILES 字符串及 next-token 概率计算（Score 为条件概率连乘）。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P63",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "P36 中“自下而上”策略是指从蛋白质三维结构、分子化学结构等分子特征出发去推导药物-靶点相互作用。",
              "answer": true,
              "explain": "P36 原生文字：“自下而上：从分子特征，如蛋白质结构，到相互作用。”",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P36",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "结合 P62 流程图，描述 AI 逆向合成分析如何实现闭环优化。",
              "answerPoints": [
                "以目标分子为起点，由 AI 逆向分析拆解出多条候选反应路径（反应路径 1、路径 2 等）",
                "对各路径进行反应条件优化并比较选择最优合成方案",
                "将合成验证结果反馈更新底层知识库、数据库与 AI 模型，使后续逆合成预测越来越准确"
              ],
              "explain": "P62 闭环图：目标分子 → AI逆向合成分析 → 反应路径 → 反应条件优化 → 最优合成方案 → 知识库/数据库/AI模型更新。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P62",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "蛋白质三维结构预测革命：AlphaFold 系列、诺贝尔奖与从头蛋白设计",
          "summary": "Anfinsen 提出氨基酸序列决定三维结构的假说；CASP 竞赛见证 AlphaFold-1/2 的跨越式发展；AlphaFold-3 以扩散架构预测蛋白质、DNA、RNA、配体等生命分子互作结构，并推动 2024 年诺贝尔化学奖授予 AI 蛋白质科学。",
          "tags": [
            "Anfinsen",
            "CASP",
            "AlphaFold-1",
            "AlphaFold-2",
            "AlphaFold-3",
            "2024诺贝尔化学奖",
            "David Baker",
            "deep network hallucination",
            "颜宁 GLUT1"
          ],
          "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P3、P4、P43–P55",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第12讲-人工智能与药物研发-轨道4.pptx》，课件标题标识「第12讲」（标题页见 P1，题名《人工智能与药物研发》），主讲教师：张文立；对应课程教学课次第 12 次「智能药物研发」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P3–P55。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第12讲-人工智能与药物研发-轨道4.pptx。本知识点正文严格依据该课堂课件整理。 注：课次安排表第 12 次课写作「智能药物研发」，课件封面题名为「人工智能与药物研发」，为同一次课。 跨章导入与本章专题：AlphaFold-3 发布及 2024 诺贝尔奖引言 P3–P4；蛋白质结构科学史与实验测定 P43–P44；CASP 评估竞赛 P45/P49；AlphaFold-1/2/3 与 Baker 从头蛋白设计 P46–P55（关键页已渲染核对论文标题与结构）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、为什么蛋白质三维结构如此重要（P43–P44）"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "Christian B. Anfinsen（1972 年诺贝尔化学奖得主，P43）",
              "text": "**科学发现**：蛋白质由氨基酸序列组成，但真正决定蛋白质作用的是它的 **3D 结构**，即**氨基酸序列折叠方式**。\n**科学假说**：**“给定一个氨基酸序列，理论上能预测出蛋白质的 3D 结构。”** 蛋白质结构既是药物作用的**靶点**，也是药物作用的**载体**。"
            },
            {
              "type": "p",
              "text": "**结构生物学实验突破（P44）**：结构解析长期极其困难。**颜宁（Nieng Yan）等 2014 年发表于 *Nature*** 的研究《Crystal structure of the human glucose transporter GLUT1》，借助冷冻电镜等结构技术（原文标“利用冷冻电镜 FEI”）揭示**人类葡萄糖转运蛋白 GLUT1** 三维晶体结构，解决了困扰结构生物学领域 **40 年**的难题，阐明其将葡萄糖转运到细胞内的分子机理。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、CASP 竞赛与 AlphaFold-1 / AlphaFold-2 的飞跃（P45–P50）"
            },
            {
              "type": "p",
              "text": "**CASP（Critical Assessment of protein Structure Prediction，蛋白质结构预测技术关键评估大赛）**是检验计算预测结构能力的国际权威盲测竞赛（2006 CASP7 至 2020 CASP14 横轴，纵轴 Median Free-Modelling Accuracy 自由建模中位准确率/GDT）。课件 P45 标注早期传统方法 Free-Modelling 准确率仅约 **20%** 量级，长期停滞；AlphaFold 的介入使准确率曲线出现跃升（P49 标出 **20% → 28%** 等早期对比节点）。"
            },
            {
              "type": "table",
              "head": [
                "模型与文献",
                "核心团队/时间",
                "课件展示的技术特征"
              ],
              "rows": [
                [
                  "**AlphaFold-1**（Senior, Andrew W. … Hassabis, Demis，*Nature*, **2020**，P46–P47）",
                  "DeepMind 的 **John Jumper** 与 **Demis Hassabis** 团队",
                  "引入深度学习进行接触图/距离预测并优化折叠；P47 图展示 **Multiple sequence alignment（多序列比对，MSA）**信息输入"
                ],
                [
                  "**AlphaFold-2**（Jumper, John … Hassabis, Demis，*Nature*, **2021**，P48–P50）",
                  "同团队，2021 年发表",
                  "利用 **MSA 多序列比对**协同演化信息与深度注意力结构模块端到端预测原子级三维结构，在 CASP14 达到接近实验精度的里程碑（P45 曲线 AlphaFold 2 逼近顶端）"
                ],
                [
                  "**AlphaFold-3**（Hassabis, Demis & Jumper, John 等，*Nature*, **2024**，P54–P55）",
                  "2024 年 5 月 Google DeepMind 发布，论文题名 *Accurate structure prediction of biomolecular interactions with AlphaFold 3*；doi: <code>10.1038/s41586-024-07487-w</code>",
                  "采用**大幅更新的基于扩散（diffusion-based）架构**预测生物分子复合物相互作用，能以前所未有精确度（P3 标 **90.1 GDT**）成功预测**所有生命分子（蛋白质、DNA、RNA、配体等）**的结构与相互作用"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "开放共享推动基础研究（P51 原文金句）",
              "text": "AlphaFold-3 团队于 **11 月（2024 年 11 月）**如约开放了算法源代码，在 AI、计算机科学、化学、分子生物学领域赢得广泛赞誉。课件 P51 寄语：**“独木难成舟，开放共享才能推动科技与基础研究飞速发展。”**"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、2024 年诺贝尔化学奖与 David Baker 的从头蛋白设计（P4、P52–P53）"
            },
            {
              "type": "table",
              "head": [
                "获奖人（P4 官方插图：Hassabis 48 岁 / Baker 62 岁 / Jumper 39 岁，年份标注人物生年）",
                "获奖贡献（P4 颁奖词原文）",
                "经典工作"
              ],
              "rows": [
                [
                  "**David Baker**（计算蛋白质设计）",
                  "“for **computational protein design**”（计算蛋白质设计，获一半奖金）",
                  "*Nature* **2021**：**De novo protein design by deep network hallucination（基于深度网络幻觉的从头蛋白质设计，P52–P53）**——不依赖天然模板，让深度网络在序列空间“做梦”生成全新蛋白质骨架。师备注（P2）称赞其快速构建完全不同于自然界新蛋白的开创性方法"
                ],
                [
                  "**Demis Hassabis** 与 **John M. Jumper**（蛋白质结构预测）",
                  "“for **protein structure prediction**”（蛋白质结构预测，共享另一半奖金）",
                  "**AlphaFold-2 / AlphaFold-3**：从氨基酸序列到三维空间结构，再到生物分子复合物相互作用的高精度预测"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**总结对比（考试易考）**：AlphaFold 系列核心解决的是**“已知序列 → 预测天然结构”**；David Baker 的计算蛋白设计（deep network hallucination 等）核心解决的是**“按需设计自然界不存在的新序列 → 折叠出新功能蛋白”**，二者一“测结构”一“造蛋白”，共同推动智能药物研发。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "Anfinsen 提出的分子生物学核心假说（P43）是（　）。",
              "options": [
                "给定一个氨基酸序列，理论上能预测出蛋白质的 3D 结构",
                "蛋白质的氨基酸序列与三维结构毫无关系",
                "只有活细胞才能完成蛋白质折叠",
                "所有蛋白质都呈完全相同的球状"
              ],
              "answer": 0,
              "explain": "P43 原文科学假说：“给定一个氨基酸序列，理论上能预测出蛋白质的3D结构”。Anfinsen 获 1972 年诺贝尔化学奖。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P43",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "2024 年诺贝尔化学奖的授予方向与获奖者的对应关系正确的是（　）。",
              "options": [
                "全部授予 mRNA 疫苗",
                "David Baker 因“计算蛋白质设计（computational protein design）”获奖，Demis Hassabis 与 John M. Jumper 因“蛋白质结构预测（protein structure prediction）”获奖",
                "仅授予了图灵本人",
                "授予了 CRISPR 基因编辑剪刀发现者"
              ],
              "answer": 1,
              "explain": "P4 诺贝尔奖官方图注：Baker — for computational protein design；Hassabis & Jumper — for protein structure prediction。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P4",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于 AlphaFold-3 相较于 AlphaFold-2 的扩展能力，下列说法符合 P3 与 P54–P55 的是（　）。",
              "options": [
                "只能预测单条孤立蛋白质的序列",
                "采用大幅更新的扩散（diffusion-based）架构，可预测蛋白质、DNA、RNA、配体等所有生命分子的结构与相互作用",
                "不能处理配体小分子",
                "于 2012 年发表"
              ],
              "answer": 1,
              "explain": "P3 明确列出蛋白质、DNA、RNA、配体等所有生命分子；P54 论文摘要写 substantially updated diffusion-based architecture capable of predicting joint structure of biomolecular interactions。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P3、P54–P55",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "颜宁等 2014 年发表于 *Nature* 的结构生物学代表性成果（P44）是解析了（　）。",
              "options": [
                "人类葡萄糖转运蛋白 GLUT1 的晶体结构，解决困扰领域 40 年的难题",
                "DNA 双螺旋结构",
                "核糖体大亚基全部功能",
                "新冠病毒外壳全部变异"
              ],
              "answer": 0,
              "explain": "P44：Crystal structure of the human glucose transporter GLUT1, Nature 2014，解决困扰结构生物学领域 40 年的难题。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P44",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "David Baker 团队 2021 年 *Nature* 从头蛋白质设计（P52–P53）使用的代表性技术概念是（　）。",
              "options": [
                "deep network hallucination（深度网络幻觉）",
                "灰度共生矩阵 GLCM",
                "K-Means 无监督聚类",
                "传统手算最小二乘法"
              ],
              "answer": 0,
              "explain": "P52–P53 原页标题：De novo protein design by deep network hallucination（幻觉）。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P52–P53",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P46–P55，下列关于 AlphaFold 演进与开放共享的说法正确的有（　）。",
              "options": [
                "AlphaFold-1 论文发表于 Nature 2020，AlphaFold-2 论文发表于 Nature 2021",
                "多序列比对（Multiple sequence alignment, MSA）是 AlphaFold 结构预测利用的重要进化信息",
                "CASP 是评估蛋白质结构预测技术的国际竞赛",
                "AlphaFold-3 团队于 2024 年 11 月开放了算法源代码",
                "AlphaFold-3 于 2015 年发布并仅限预测 RNA"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P45–P51 时间线与文献信息明确支持 A–D；E 年份与能力范围均错误。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P45–P51",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "2024 年 5 月发布的 AlphaFold-3 论文发表于 ____ 期刊；同年 11 月团队开放了算法____。",
              "answerPoints": [
                "第 1 空：Nature",
                "第 2 空：源代码"
              ],
              "explain": "P54–P55 期刊为 Nature 2024；P51 原文“11月 AlphaFold3团队如约开放了算法源代码”。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P51–P54",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "从“序列与结构的关系”角度比较 AlphaFold 预测与 David Baker 计算蛋白设计的不同任务方向。",
              "answerPoints": [
                "AlphaFold 属于结构预测任务：给定已知天然蛋白质的氨基酸序列，利用进化信息（MSA）和深度网络推断其折叠形成的三维结构",
                "David Baker 的计算蛋白质设计属于逆向生成任务：先指定想要的功能与结构目标，通过深度网络幻觉等方法反向设计出能实现该结构/功能的新氨基酸序列",
                "二者方向相反但互补：前者把序列映射到结构，后者把功能需求映射到新序列，共同构成智能药物设计的结构基础"
              ],
              "explain": "依据 P43 Anfinsen 假说、P46–P50 AlphaFold 与 P52–P53 Baker 对比归纳。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P43–P53",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "AI 合成与药性毒性预测（ADMET）、临床验证与发展前景",
          "summary": "ADMETlab 2.0 与深度学习模型批量预测吸收、分布、代谢、排泄和毒性指标；AI 患者-试验匹配缓解被试招募困境；虚拟细胞与数字孪生人代表未来方向，AI 也延伸至药品供应、调配、审方与个体化给药。",
          "tags": [
            "ADMET",
            "ADMETlab 2.0",
            "Lipinski",
            "CYP450",
            "hERG",
            "DILI",
            "被试招募",
            "Deep 6 AI",
            "虚拟细胞",
            "数字孪生人"
          ],
          "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P62–P66、P68–P82",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第12讲-人工智能与药物研发-轨道4.pptx》，课件标题标识「第12讲」（标题页见 P1，题名《人工智能与药物研发》），主讲教师：张文立；对应课程教学课次第 12 次「智能药物研发」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P68–P82。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第12讲-人工智能与药物研发-轨道4.pptx。本知识点正文严格依据该课堂课件整理。 注：课次安排表第 12 次课写作「智能药物研发」，课件封面题名为「人工智能与药物研发」，为同一次课。 药性毒性预测 ADMETlab 2.0 P68–P70（平台指标表与性能柱状图已渲染核对），AI 赋能全流程闭环 P71，临床验证被试招募 P72–P75（Deep 6 AI 图已核对），虚拟细胞 P76–P78，数字孪生人与医院药学前景 P79–P82。AI 逆向合成与 DrugFlow 详见前一知识点（P62–P66）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、药性毒性预测：ADMET 与 ADMETlab 2.0（P68–P70）"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "ADMET 五大类性质（必背缩写展开）",
              "text": "**ADMET** = **A**bsorption（**吸收**）、**D**istribution（**分布**）、**M**etabolism（**代谢**）、**E**xcretion（**排泄**）和 **T**oxicity（**毒性**）。**ADMETlab 2.0** 是一个用于准确且全面预测药物 ADMET 特性的**集成在线平台**（Hou Tingjun 等，*Nucleic Acids Research*, 2021，P68）。"
            },
            {
              "type": "p",
              "text": "ADMETlab 平台输入为一个**分子（Molecule）或数据集（Dataset）**（可输入分子二维结构式等），平台抽取**物理化学描述符**进行机器学习建模，输出每一类 ADMET 终点的定量预测与概率（P69–P70）："
            },
            {
              "type": "table",
              "head": [
                "性质大类（P69–P70 图）",
                "课件原表列举的具体指标（选摘）"
              ],
              "rows": [
                [
                  "**Physicochemical property**（理化性质）",
                  "Molecular Weight（分子量）、Volume（体积）、Density（密度）、nHA（氢键受体数）、nHD（氢键给体数）、nRot（可旋转键数）、nRing、MaxRing、nHet、fChar、logP、logS、熔点/沸点等"
                ],
                [
                  "**Medicinal Chemistry**（药物化学规则）",
                  "**QED**（定量类药性估计）、SAScore（合成可达性）、Fsp³、MCE-18、NPscore、**Lipinski Rule（Lipinski 五规则）**、Pfizer Rule（辉瑞规则）"
                ],
                [
                  "**Absorption**（吸收）",
                  "**Caco-2 Permeability**、MDCK Permeability、Pgp-inhibitor / Pgp-substrate、**HIA（人肠吸收）**、F20%、F30%"
                ],
                [
                  "**Distribution**（分布）",
                  "**PPB（血浆蛋白结合率）**、VD（表观分布容积）、**BBB Penetration（血脑屏障穿透）**、Fu（游离分数）"
                ],
                [
                  "**Metabolism**（代谢）",
                  "**CYP1A2、CYP2C9、CYP2C19、CYP2D6、CYP3A4** 的 inhibitor（抑制剂）与 substrate（底物）预测"
                ],
                [
                  "**Excretion**（排泄）",
                  "半衰期 T1/2、清除率 CL 等（P70 图含 HL/M Stability 肝微粒体稳定性等）"
                ],
                [
                  "**Toxicity**（毒性）",
                  "**hERG Blockers**（心脏钾通道阻滞/心脏毒性风险）、**DILI（药物性肝损伤）**、**AMES Toxicity**（Ames 致突变试验毒性）、Skin Sensitization（皮肤致敏）、Carcinogenicity（致癌性）、Eye Corrosion 等"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**模型评估指标（P69 表头）**：分类模型常用 **AUC、ACC（准确率）、MCC（马修斯相关系数）、Specificity（特异度）、Sensitivity（灵敏度）**；P70 对比了 **DMPNN-Des、DMPNN、MGA** 三种模型在吸收/代谢/毒性任务上的 AUC 和回归任务上的 **R²** 表现，图中 **DMPNN-Des（加入描述符的特征增强方向消息传递神经网络）在多数任务上表现领先**。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、AI 赋能药物研发全流程与临床验证（P71–P75）"
            },
            {
              "type": "p",
              "text": "**闭环路径（P71 图）**：靶标发现 → 先导化合物发现 → 先导化合物优化 → **自动化合成与自动化实验** → 生物实验（体外实验）与临床实验，由 **AI 辅助药物设计优化**贯穿其中，针对传统范式的**研发周期长、研发成本巨大、失败率高**三大痛点给出系统性解决方案。"
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "临床验证的首要瓶颈：被试招募难（P72–P73）",
              "text": "课件引用**拜耳制药研究数据**：**90%** 的临床试验均无法在原定时间内招募到足够数量的被试，**27%** 的药物临床试验因没能招募足够的被试而最终搁浅。\n**AI 解决方案（P73）**：以 **Deep 6 AI** 平台为代表的 **AI-enabled patient-trial matching（AI 赋能患者-临床试验智能匹配）**，自动解析医院（Hospitals）、药企（Biopharma）与 CRO 的试验入排标准并与患者病历特征匹配，连接 **HOSPITALS、BIOPHARMA、CROs、PATIENTS** 四方，让临床验证更高效、快捷、省时省力（P74）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、智能药物研发的发展前景（P76–P82）"
            },
            {
              "type": "list",
              "items": [
                "**虚拟细胞（Virtual Cell，P76–P78）**：Bunne, Charlotte 等 *Cell* 2024 观点文章《How to build the virtual cell with artificial intelligence: priorities and opportunities》——构建可模拟细胞状态与扰动响应的 AI 虚拟细胞模型，在计算空间预测试验药物反应，减少盲目湿实验。",
                "**数字孪生人（Digital Twin Human，P79–P80）**：从虚拟细胞、虚拟器官进一步扩展到“数字孪生人”尺度，模拟药物在特定个体全身的代谢、分布与疗效/毒性，推动个体化精准试药。",
                "**医院药学与临床用药全流程 AI 辅助（P81）**：① AI 辅助**药品供应**；② AI 辅助**药品调配**；③ AI 辅助**处方审核**；④ AI 辅助**个体化给药**；⑤ AI 辅助**被试不良反应监测**。",
                "**本章课堂小结（P82 原文框架）**：传统困境为“双十”困境（**费钱、费时、成功率低**）；人工智能赋能全流程四环节为**靶点筛选、药物设计、药物合成、临床试验**；未来发展核心方向为**生成式人工智能**。回扣 P5 目录页：**智能药物研发是本讲的“重点，难点”**。"
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "ADMET 中的五个字母依次代表（　）。",
              "options": [
                "吸收、分布、代谢、排泄和毒性",
                "准确性、多样性、模块度、熵与温度",
                "算法、数据、模型、伦理与技术",
                "分析、诊断、监测、评估与治疗"
              ],
              "answer": 0,
              "explain": "P68 原文：ADMET 即吸收、分布、代谢、排泄和毒性（Absorption, Distribution, Metabolism, Excretion, Toxicity）。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P68",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于 ADMETlab 2.0（P68）的描述正确的是（　）。",
              "options": [
                "专门用于 PCR 引物设计的离线命令行软件",
                "用于准确且全面预测药物吸收、分布、代谢、排泄和毒性（ADMET）特性的集成在线平台",
                "只能预测 CT 影像肺结节的软件",
                "仅供临床试验志愿者签到使用的 App"
              ],
              "answer": 1,
              "explain": "P68 原文：ADMETlab 2.0：一个用于准确且全面预测药物吸收、分布、代谢、排泄和毒性（ADMET）特性的集成在线平台。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P68",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 ADMETlab 指标体系中，BBB Penetration（血脑屏障穿透）和 PPB（血浆蛋白结合率）属于哪一大类（　）。",
              "options": [
                "吸收 Absorption",
                "分布 Distribution",
                "代谢 Metabolism",
                "毒性 Toxicity"
              ],
              "answer": 1,
              "explain": "P69–P70 图中 BBB Penetration、PPB、VD、Fu 均列在 Distribution（分布）类别下。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P69–P70",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "CYP1A2 inhibitor、CYP2C9 substrate 和 CYP3A4 inhibitor 等指标属于 ADMET 的（　）环节。",
              "options": [
                "理化性质 Physicochemical",
                "吸收 Absorption",
                "代谢 Metabolism（细胞色素 P450 酶系介导）",
                "医学伦理"
              ],
              "answer": 2,
              "explain": "P69–P70 表把 CYP1A2/CYP2C19/CYP2C9/CYP2D6/CYP3A4 inhibitor/substrate 列在 Metabolism（代谢）类。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P69–P70",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "根据拜耳制药研究数据（P72），临床试验被试招募困境的严峻程度表现为（　）。",
              "options": [
                "90% 的临床试验无法在原定时间内招募到足够被试，27% 的药物临床试验因招募不足最终搁浅",
                "所有试验 100% 提前超额完成招募",
                "仅 1% 的试验存在招募问题",
                "招募成功率高达 99.9%"
              ],
              "answer": 0,
              "explain": "P72 原生数字：90% 未按时足量招募，27% 因招募不足最终搁浅。P73 以 Deep 6 AI 患者-试验匹配应对。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P72–P73",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P81 课件，医院与临床端“AI 辅助”的未来应用方向包括（　）。",
              "options": [
                "AI 辅助药品供应与药品调配",
                "AI 辅助处方审核",
                "AI 辅助个体化给药",
                "AI 辅助被试不良反应监测",
                "AI 完全取消执业医师资格"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P81 五个并列模块：药品供应、药品调配、处方审核、个体化给药、被试不良反应监测。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P81",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "在 P69 所示 ADMET 毒性预测表中，属于毒性（Toxicity）终点的指标有（　）。",
              "options": [
                "hERG Blockers",
                "DILI（药物性肝损伤）",
                "AMES Toxicity（致突变毒性）",
                "Carcinogenicity（致癌性）与 Skin Sensitization",
                "分子量 Molecular Weight"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "分子量属于理化性质，其余四项均在 P69 毒性类别列表中。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P69",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "在 P70 的模型对比中，引入分子描述符的 DMPNN-Des 在多数性质预测任务上的 AUC 或 R² 优于单纯 DMPNN 或 MGA。",
              "answer": true,
              "explain": "P70 柱状图深蓝柱（DMPNN-Des）在 logS、logP、CYP 抑制/底物、BBB 等大多数指标上高于浅蓝 DMPNN 和浅灰 MGA。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P70",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "写出本章 P82 课堂小结概括的“传统困境—AI 赋能四环节—未来方向”三层要点。",
              "answerPoints": [
                "传统药物研发“双十”困境：费钱、费时、成功率低",
                "人工智能赋能药物研发全流程四环节：靶点筛选、药物设计、药物合成、临床试验",
                "未来发展核心方向：生成式人工智能（并可结合 P76–P80 补充虚拟细胞与数字孪生人愿景）"
              ],
              "explain": "P82 原页三大层级文字。",
              "source": "《第12讲-人工智能与药物研发-轨道4.pptx》（第12讲）P82",
              "freq": "中频",
              "level": "重点"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c13",
      "title": "第13章 智能健康管理",
      "desc": "依据张文立老师课堂课件《智能健康管理》（封面第13讲，P1）整理：涵盖健康管理内涵与我国公共卫生、IoMT 三层架构与可穿戴缺陷、非接触体温/心率/呼吸/血氧与多模态网络、非接触心理监测与大五人格评估。",
      "knowledge": [
        {
          "title": "健康管理的内涵、发展源流、我国公共卫生体系与基本流程",
          "summary": "健康是肉体、精神和社会生活的完好状态；健康管理涵盖全面监测、分析、评估、咨询指导与危险因素干预全过程，以健康体检为基础、评估为手段、干预为关键、促进为目的，正从被动管理走向基于 IoMT 的主动自我管理。",
          "tags": [
            "WHO健康定义",
            "健康管理师",
            "HMO",
            "公共卫生",
            "基本公共卫生服务",
            "人均财政补助",
            "健康体检",
            "健康干预"
          ],
          "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P3–P23",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第13讲-智能健康管理-轨道4(1).pptx》，课件标题标识「第13讲」（标题页见 P1，题名《智能健康管理》），主讲教师：张文立；对应课程教学课次第 13 次「智能健康管理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P3–P23。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第13讲-智能健康管理-轨道4(1).pptx。本知识点正文严格依据该课堂课件整理。 课程教学目标 P5；导入老龄化背景 P3；第 I 部分“健康管理的内涵” P6–P23（P14、P21 图表文字已核对，HMO 年份交叉问题已加校注）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、为什么要开展健康管理与教学目标（P3–P5）"
            },
            {
              "type": "p",
              "text": "**人口老龄化背景（P3）**：国家统计局预测 **2030 年**我国人口达到 **14.5 亿**峰值，老年人口占比达 **25%**，**空巢老人将超过 2 亿人**。老年人的养老与健康管理成为社会热点，驱动“能否通过某些手段或方法实现健康（尤其年长人群）的管理”这一核心问题（P4）。"
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "本讲教学目标（P5 原文）",
              "text": "① **掌握**健康管理与智能健康管理的基本内涵；② **理解**智能健康管理的主要应用、**医疗物联网（IoMT）**的基本内涵；③ **了解**医疗物联网的主要架构与典型应用。全课围绕三大主线展开：**健康管理的内涵 → 医疗物联网的内涵（在健康管理中的应用）→ 非接触健康监测 → 非接触心理监测**（P6）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、健康与健康管理的权威定义（P7–P10）"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "两个必须精准记忆的定义",
              "text": "① **健康（Health）——《WHO 宪章》（P8）**：“**健康是肉体、精神和社会生活的完好状态，而不仅仅是没有疾病或不虚弱。**”\n② **健康管理（Health Management）——《健康管理师》（陈君石、黄建始主编，卫生部职业技能鉴定指导中心，P10）**：“**对个人或群体的健康进行全面监测、分析、评估，并提供健康咨询和指导，以及对健康危险因素进行干预的全过程**”。"
            },
            {
              "type": "p",
              "text": "（校注：P10 原图作者名为陈君石、黄建始，课件正文 OCR 显示“黄始建”为 OCR 字序误识，引用时可写教材名《健康管理师》即可。）"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、健康管理的来源与发展及我国现状（P11–P20）"
            },
            {
              "type": "table",
              "head": [
                "阶段/年份标识",
                "课件叙述的事件（P11–P15）"
              ],
              "rows": [
                [
                  "**1918**",
                  "一战后美国大企业纷纷给员工购买医疗保险，保险公司为减少支出主动承担企业员工健康管理服务，使其少生病"
                ],
                [
                  "**1929**",
                  "美国**蓝十字蓝盾**医保组织成立，在开展医疗保险业务同时探索疾病与健康管理，**首次提出健康管理的概念**"
                ],
                [
                  "**HMO 纳入与立法阶段**（P13–P14 时间轴标签出现 1969/1971/1918 交叉错位）",
                  "美国政府将健康维护组织 **HMO（Health Maintenance Organization）**纳入国家医保体系（**凯撒医疗集团**是美国最大的 HMO）；随后**对 HMO 进行立法**，将健康管理正式纳入法律条款，使其成为全球医疗卫生保健研究热点"
                ],
                [
                  "**2001–2005（中国）**",
                  "**2001 年**国内第一家健康管理公司注册成立，理念传入我国；**2005 年**劳动与社会保障部首次将**健康管理师**纳入当年度第四批**新职业**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "（**校注**：P13 左侧时间轴标签同时印有 <code>1918</code> 与 <code>1969</code>，P14 印有 <code>1969</code> 与 <code>1971</code>，存在原课件模板复制错位；学习时按**事件逻辑顺序**：企业保险健康管理 → 蓝十字蓝盾 1929 → HMO 纳入医保与立法 → 中国 2001/2005 记忆即可，不必死记 P13–P14 重叠错位数字。）"
            },
            {
              "type": "p",
              "text": "**公共卫生与我国基本公共卫生服务（P16–P20）**："
            },
            {
              "type": "list",
              "items": [
                "**公共卫生定义（P16）**：关系到一国或一个地区人民健康的公共事业，包括对重大疾病尤其是传染病（结核、艾滋病、SARS、新冠肺炎等）的预防、监控和治疗，对食品、药品、公共环境卫生的监督管制，以及相关卫生宣传、健康教育、免疫接种等（关联环境卫生、传染病、慢性病、职业病、心理健康等领域）。",
                "**社区医学定义（P17）**：以群体为中心，以人为本、以全体人群为对象、以社区为基础、以政策为手段的一种社会管理职能，目标是**疾病预防、健康促进、提高生命质量**。公共卫生服务通过有组织的社会努力改善环境卫生、控制地区性疾病、教育个人卫生、组织医护力量早期诊断预防治疗，建立保障社会每一成员的社会体制（P18）。",
                "**国家基本公共卫生服务项目（P18–P19 图）**：包括居民健康档案管理、健康教育、预防接种、0–6 岁儿童健康管理、孕产妇健康管理、老年人健康管理、慢性病患者（高血压/2 型糖尿病）健康管理、严重精神障碍患者管理、肺结核患者健康管理、中医药健康管理、传染病及突发公共卫生事件报告和处理、卫生计生监督协管、免费提供避孕药具、健康素养促进行动等，**人人免费享受**。",
                "**基本公共卫生服务经费人均财政补助标准（P20 原生数字）**：从 **25 元/人（2010 年以前）→ 40 元/人（2011–2016）→ 94 元/人（2024）**；政策方向为明确增加经费使用途径、丰富服务内容、提升服务质效。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、健康管理的基本流程与发展趋势（P21–P23）"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "健康管理四句话核心（P21 必背）",
              "text": "**健康体检是基础，健康评估是手段，健康干预是关键，健康促进是目的。**"
            },
            {
              "type": "p",
              "text": "**系统化服务流程（P22 大图）**：健康管理划分为**专业机构管理环节（健康状况评估预测 → 健康管理方案制定 → 健康干预 → 健康评价/健康促进）**与**自我管理环节（居民及家属自主监测、健康信息自测）**；专业团队包括患者诊疗保健团队、行为生活方式指导团队、家庭健康管理团队，通过健康咨询、疾病随访、健康指导形成“干预措施—信息反馈”闭环；人群状态沿**健康状态 → 亚健康状态 → 疾病状态（就诊）**动态转化。管理阶段呈**系统化管理 → 精细化管理 → 个性化管理**演进。P22 英文结论指出：当前健康管理正在经历**从被动管理（passive）向主动自我管理（active self-management）的转型，其中医疗物联网（IoMT）发挥重要作用**（引出 P23 思考题）。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "《WHO 宪章》对“健康”的定义是（　）。",
              "options": [
                "没有高血压和糖尿病",
                "肉体、精神和社会生活的完好状态，而不仅仅是没有疾病或不虚弱",
                "只要体检指标正常就是健康",
                "能正常工作劳动的状态"
              ],
              "answer": 1,
              "explain": "P8 原文引用《WHO 宪章》：“健康是肉体、精神和社会生活的完好状态，而不仅仅是没有疾病或不虚弱”。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P8",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于健康管理基本流程的定位，下列配对完全正确的是（　）。",
              "options": [
                "健康体检是基础，健康评估是手段，健康干预是关键，健康促进是目的",
                "健康体检是目的，健康干预是手段",
                "健康评估是基础，健康促进是关键",
                "健康档案是目的，疾病治疗是唯一手段"
              ],
              "answer": 0,
              "explain": "P21 四个原句：健康体检是基础 / 健康评估是手段 / 健康干预是关键 / 健康促进是目的。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P21",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "首次提出“健康管理”概念的组织与我国首次将健康管理师纳入新职业的年份分别是（　）。",
              "options": [
                "1929 年美国蓝十字蓝盾医保组织；2005 年",
                "1918 年世界卫生组织；2010 年",
                "1969 年凯撒医疗；1999 年",
                "2001 年 NHS；2024 年"
              ],
              "answer": 0,
              "explain": "P12：1929 年美国蓝十字蓝盾首次提出健康管理概念；P15：2005 年劳动与社会保障部将健康管理师纳入第四批新职业（2001 年国内首家健康管理公司注册）。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P12–P15",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "我国基本公共卫生服务经费人均财政补助标准在 2024 年达到（　），而 2010 年以前为 25 元/人。",
              "options": [
                "40 元/人",
                "60 元/人",
                "94 元/人",
                "500 元/人"
              ],
              "answer": 2,
              "explain": "P20 原生数字：25元/人（2010年以前）→40元/人（2011-2016）→94元/人（2024）。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P20",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "属于国家基本公共卫生服务项目（免费向居民提供）的有（　）。",
              "options": [
                "居民健康档案管理与健康教育",
                "预防接种与 0–6 岁儿童/孕产妇健康管理",
                "老年人及高血压、2 型糖尿病等慢性病患者健康管理",
                "严重精神障碍患者与肺结核患者健康管理、卫生计生监督协管",
                "高端私立医美整形项目"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P18–P19 国家基本公共卫生服务项目图明确列出上述服务，均免费提供。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P18–P19",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "健康管理仅仅面向已经患病的病人，健康人群不需要进行健康管理。",
              "answer": false,
              "explain": "错误。P10 定义面向“个人或群体”，P22 流程图覆盖健康状态、亚健康状态、疾病状态的连续监测与促进。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P10–P22",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "写出《健康管理师》教材对健康管理全过程的定义，并说明 P22 中健康管理正经历怎样的转型。",
              "answerPoints": [
                "定义：对个人或群体的健康进行全面监测、分析、评估，并提供健康咨询和指导，以及对健康危险因素进行干预的全过程",
                "转型趋势：从被动管理（passive management）向主动自我管理（active self-management）转变",
                "医疗物联网（IoMT）在这一转型中发挥重要作用，支撑居家自主监测、远程信息传输和连续健康管理"
              ],
              "explain": "P10、P22 文字与英文结论句。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P10–P22",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "医疗物联网（IoMT）的内涵、三层架构与可穿戴设备",
          "summary": "IoMT 由医疗设备、软件应用与医疗卫生健康服务系统组成连接基础设施，分感知层、传输层、应用层三层；可穿戴设备支撑连续体征监测但存在续航、接触安全和功能集成三大缺陷，催生非接触监测需求。",
          "tags": [
            "IoMT",
            "5G与IoT",
            "感知层",
            "传输层",
            "应用层",
            "RFID",
            "可穿戴设备",
            "智能穿戴缺陷"
          ],
          "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P25–P38",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第13讲-智能健康管理-轨道4(1).pptx》，课件标题标识「第13讲」（标题页见 P1，题名《智能健康管理》），主讲教师：张文立；对应课程教学课次第 13 次「智能健康管理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P25–P38。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第13讲-智能健康管理-轨道4(1).pptx。本知识点正文严格依据该课堂课件整理。 第 II 部分“医疗物联网在健康管理中的应用”：IoMT 概念导入 P25–P26，定义 P27，感知层/传输层/应用层架构图与文字 P28–P33，可穿戴设备代表产品 P34 与学生汇报过渡页 P35–P36，可穿戴缺陷 P37–P38。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、医疗物联网（IoMT）的定义与典型场景（P25–P27）"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "IoMT 定义（P27 原文，必背）",
              "text": "**医疗物联网（Internet of Medical Things, IoMT）是在 5G 与 IoT 技术的基础上发展起来的，由医疗设备、软件应用程序、医疗卫生与健康服务系统组成的连接基础设施。**"
            },
            {
              "type": "p",
              "text": "IoMT 覆盖的典型应用形态包括**可穿戴设备、环境监控调节、移动医疗、远程医疗、智能辅诊技术**等（P25–P26）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、医疗物联网的三层体系架构（P28–P33 架构图复刻）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 306\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"306\" fill=\"#f8fafc\"/><defs><marker id=\"bds34-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">IoMT 三层架构：自下而上 感知层 → 传输层 → 应用层</text><rect x=\"22.0\" y=\"42.0\" width=\"170.0\" height=\"78.0\" rx=\"8\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"85.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">应用层（数据应用）</text><rect x=\"200.0\" y=\"42.0\" width=\"458.0\" height=\"78.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"66.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">数据分析处理：体征监测、急救调度、人员定位、医疗救护、医患沟通、健康指</text><text x=\"212.0\" y=\"84.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">导、药品管理、冷链运输、医废追溯；集健康监测、健康咨询、医疗诊断、治疗</text><text x=\"212.0\" y=\"102.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">决策、预后监测于一体</text><rect x=\"22.0\" y=\"130.0\" width=\"170.0\" height=\"78.0\" rx=\"8\" fill=\"#0e7490\" stroke=\"#0e7490\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"173.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">传输层（数据传输）</text><rect x=\"200.0\" y=\"130.0\" width=\"458.0\" height=\"78.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"154.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">数据通信环节：有线网络（专线、有线局域网）与无线网络（主流）：广域 4G/</text><text x=\"212.0\" y=\"172.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">5G、局域 Wi-Fi/WLAN、蓝牙 Bluetooth、星闪、ZigBee、LoRa、LPWAN、FSK </text><text x=\"212.0\" y=\"190.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">等</text><rect x=\"22.0\" y=\"218.0\" width=\"170.0\" height=\"78.0\" rx=\"8\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"107.0\" y=\"261.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">感知层（数据采集）</text><rect x=\"200.0\" y=\"218.0\" width=\"458.0\" height=\"78.0\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"212.0\" y=\"242.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">数据基础：光学技术、压敏技术和 RFID（无源/有源 RFID 标签）；终端包括可</text><text x=\"212.0\" y=\"260.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">穿戴设备、紧急求助按钮、有效监测终端；用户可用手机/PDA 读取数据，医护</text><text x=\"212.0\" y=\"278.5\" font-size=\"12.5\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">用 PDA 记录报送急救伤病信息</text></svg>",
              "caption": "依据 P28–P33 逐步叠加的架构原图整理（图中自上而下展示为应用层—传输层—感知层）"
            },
            {
              "type": "list",
              "items": [
                "**感知层（P28–P29）**：主要技术包括**光学技术、压敏技术和 RFID**。护士站/PDA 应用（图示例）实现患者腕带扫码核对医嘱、输液执行、入院评估与体温单记录，医护人员可在急救途中提前报送伤病信息做好抢救准备。",
                "**传输层（P30–P31）**：包括**有线网络与无线网络，后者占据主流**。常用无线方式包括 **4G/5G、Wi-Fi、星闪、Bluetooth（蓝牙）、ZigBee、LoRa、FSK** 等，在**速度、距离、安全保密性**方面各有优势（如 5G 高速低时延、LoRa/LPWAN 低功耗远距离、蓝牙/ZigBee 适合短距低功耗穿戴设备）。",
                "**应用层（P32–P33）**：执行 IoMT 的**数据分析处理**，集健康监测、健康咨询、医疗诊断、治疗决策、预后监测于一体，实现医疗健康的**移动化、数字化、智能化**。示例设备含助听器与脑电监测、连续血糖监测 **CGM**、体温与皮肤电反应传感器、药物微泵（Micropumps）等。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、可穿戴设备实例与三大缺陷（P34–P38）"
            },
            {
              "type": "p",
              "text": "**代表产品（P34）**：华为 **Watch D/D2**（腕部血压/心率监测）、金亿帝血压手表、**Dexcom G6** 连续血糖监测系统、动态心电图监测仪（Holter）等。"
            },
            {
              "type": "p",
              "text": "**课内讨论（P36）**：“医疗物联网可穿戴设备在健康管理中存在哪些缺陷？”——直接引出下一页三大缺陷，也是课堂引出**非接触健康监测**的逻辑桥梁（P38“如何能够解决？”）。"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 191\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"191\" fill=\"#f8fafc\"/><defs><marker id=\"bds35-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">可穿戴智能设备的三大缺陷（P37 原文）</text><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"135.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"31.0\" rx=\"9\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.7\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">缺陷 1：电池续航问题</text><text x=\"33.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 持续传感与无线传输耗电</text><text x=\"33.0\" y=\"116.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 需频繁充电影响长期连续佩戴与</text><text x=\"33.0\" y=\"133.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  夜间监测</text><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"135.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"50.0\" rx=\"9\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">缺陷 2：日常接触的安全性问</text><text x=\"340.0\" y=\"81.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">题</text><text x=\"252.3\" y=\"112.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 与皮肤长期直接接触</text><text x=\"252.3\" y=\"135.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 可能引发接触过敏、刺激或院感</text><text x=\"252.3\" y=\"152.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  交叉感染顾虑</text><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"135.0\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.5\"/><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"50.0\" rx=\"9\" fill=\"#b45309\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"559.3\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">缺陷 3：产品的功能集成有待</text><text x=\"559.3\" y=\"81.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">提高</text><text x=\"471.7\" y=\"112.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 单一设备常只测一两种指标</text><text x=\"471.7\" y=\"135.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 多参数同步集成与协同分析能力</text><text x=\"471.7\" y=\"152.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  仍需提升</text></svg>",
              "caption": "P37：电池续航、日常接触安全性、功能集成——由此导向非接触监测"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "医疗物联网（IoMT）的定义中，其赖以发展的两项基础技术是（　）。",
              "options": [
                "5G 与 IoT（物联网）技术",
                "蒸汽机与内燃机",
                "PCR 与基因芯片",
                "纸质病历与传真"
              ],
              "answer": 0,
              "explain": "P27 原文：IoMT 是在 5G 与 IoT 技术的基础上发展起来的，由医疗设备、软件应用程序、医疗卫生与健康服务系统组成。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P27",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 P28–P33 IoMT 三层架构中，负责“数据采集”、采用光学技术、压敏技术和 RFID 标签/可穿戴终端的是（　）。",
              "options": [
                "应用层",
                "传输层",
                "感知层",
                "决策层"
              ],
              "answer": 2,
              "explain": "P28–P29：感知层是数据基础，主要技术包括光学技术、压敏技术和 RFID，终端含 RFID 标签、紧急求助按钮、可穿戴设备。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P28–P29",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于 IoMT 传输层（P30–P31）的叙述，正确的是（　）。",
              "options": [
                "只允许有线专线传输，禁止无线网络",
                "包括有线网络与无线网络且无线占据主流，常见无线方式含 4G/5G、Wi-Fi、星闪、蓝牙、ZigBee、LoRa 等，在速度、距离、安全保密性方面各有优势",
                "传输层负责给患者做手术",
                "蓝牙与 5G 的传输距离、功耗完全相同"
              ],
              "answer": 1,
              "explain": "P31 原文：传输层是数据通信环节，包括有线与无线（无线占主流），列举多种无线协议并指出各自优劣。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P30–P31",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "下列哪项不属于 P37 列出的可穿戴智能设备三大缺陷（　）。",
              "options": [
                "电池续航问题",
                "日常接触的安全性问题",
                "产品的功能集成有待提高",
                "必须依赖有线光缆直连电脑才能显示时间"
              ],
              "answer": 3,
              "explain": "P37 明确列出 1.电池续航问题 2.日常接触的安全性问题 3.产品的功能集成有待提高。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P37",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "属于 IoMT 应用层典型应用（P32–P33）的有（　）。",
              "options": [
                "体征监测、健康监测与健康咨询",
                "急救调度与人员定位、医疗救护",
                "药品管理与冷链运输、医废追溯",
                "医疗诊断、治疗决策与预后监测",
                "生产钢铁的冶炼炉温度控制"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P32 应用层框图列出体征监测、急救调度、人员定位、医疗救护、医患沟通、健康指导、药品管理、冷链运输、医废追溯等。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P32–P33",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "在 IoMT 架构中，____层是数据基础，____层是数据通信环节，____层执行数据分析处理。",
              "answerPoints": [
                "第 1 空：感知",
                "第 2 空：传输",
                "第 3 空：应用"
              ],
              "explain": "P29 感知层数据基础、P31 传输层数据通信环节、P33 应用层数据分析处理。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P29–P33",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "结合可穿戴设备的三大缺陷，说明为什么非接触健康监测成为智能健康管理的重要发展方向。",
              "answerPoints": [
                "可穿戴设备需要电池持续供电，频繁充电导致监测中断（续航问题）",
                "电极/腕带与皮肤直接接触可能带来皮肤过敏与感染风险，老年人和重症患者依从性差（接触安全性）",
                "单设备功能分散难以同步集成多项生命体征（功能集成不足）",
                "非接触监测（红外热成像、普通摄像头/多光谱视觉等）无需佩戴电极或接触皮肤，实现无感、连续、多参数同步测量"
              ],
              "explain": "依据 P37–P39 承上启下逻辑归纳。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P37–P40",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "非接触生理监测（上）：体表温度测量与心率评估（ECG/PPG/rPPG 与深度学习）",
          "summary": "非接触红外测温安全快速；心率监测从接触式 ECG 和光电 PPG 发展到远程 rPPG；Yu 等的时空网络端到端恢复脉搏波用于平均心率、HRV、房颤与情绪识别，Jaiswal 等以时空图像加 ResNet-18 迁移学习估计心率。",
          "tags": [
            "非接触红外测温",
            "ECG",
            "PPG",
            "rPPG",
            "时空网络",
            "峰值检测",
            "心率变异性",
            "STI",
            "迁移学习"
          ],
          "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P40–P55",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第13讲-智能健康管理-轨道4(1).pptx》，课件标题标识「第13讲」（标题页见 P1，题名《智能健康管理》），主讲教师：张文立；对应课程教学课次第 13 次「智能健康管理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P40–P55。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第13讲-智能健康管理-轨道4(1).pptx。本知识点正文严格依据该课堂课件整理。 第 III 部分“非接触式健康监测”前半：非接触体表温度 P41–P42，心率评估原理 ECG/PPG P43–P44，rPPG 假设与 Yu Z. CVPR 2019 时空网络方法 P45–P53（关键论文图已从原始嵌入高清图核对），Jaiswal & Meenpal 2022 时空图迁移学习方法 P54–P55（Fig.3/Fig.4 已核对）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、非接触式体表温度测量（P41–P42）"
            },
            {
              "type": "p",
              "text": "**设备形态（P41）**：额温枪（Forehead Thermometer）、门式测温仪（Gate Thermometer）与**热红外测温仪（Thermal infrared thermometer）**。特点：一键测量、非接触（如对准额头中心 ≤3 cm、0.5 秒快速读数）、红外通道阵列式体温筛查（疫情防控期间用于无感快速测温）。"
            },
            {
              "type": "p",
              "text": "**临床对照验证（P42，Foster J. 等, *Temperature*, 2021, 8(4):306–319）**：通过热成像对比 **10 岁健康男孩（a）**与 **10 岁发热 39℃ 男孩（b）**的非接触红外皮肤温度分布，说明体表温度热图能够直观反映发热状态，但测量的是**体表/皮肤温度**，受环境温度、血流与皮肤蒸发影响，判读需结合生理基准。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、心率评估的三条技术路线：ECG → PPG → rPPG（P43–P45）"
            },
            {
              "type": "table",
              "head": [
                "路线",
                "物理/生理原理",
                "接触性与特点"
              ],
              "rows": [
                [
                  "**基于心电图（ECG）的心率评估**（P43）",
                  "记录心肌电活动电势差波形，典型波形包含 **P 波、QRS 复合波（PR 间期、QT 间期）、T 波**以及 P-R 段、S-T 段（纵轴 mV，常用 5 mm 格标定）",
                  "临床“金标准”级精度，需电极片接触体表"
                ],
                [
                  "**基于光电容积脉搏波（PPG）的心率评估**（P44）",
                  "利用 LED 光源与光电传感器检测外周毛细血管容积随动脉压力波（Arterial Pressure Wave）舒张/收缩变化的光吸收脉动，经时间与频率区间分析提取心率",
                  "智能手机闪光灯/指端夹即可采集，但仍需贴近传感器"
                ],
                [
                  "**远程光电容积脉搏波 rPPG（Remote PPG）**（P45）",
                  "核心假设：**远程光电容积脉搏波可以从人类视频数据中评估**——普通摄像头（如 RGB 相机，无需接触）捕捉面部皮肤微弱反光颜色变化，从中恢复 BVP/脉搏波信号",
                  "**完全非接触**，实现隔空心率测量"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、代表研究 1：Yu Z. 等时空网络 rPPG 框架（CVPR 2019，P45–P53）"
            },
            {
              "type": "p",
              "text": "文献：*Remote Photoplethysmograph Signal Measurement from Facial Videos Using Spatio-Temporal Networks*（Yu Z., Li X., Zhao G. 等）。课件 P47–P53 展示的论文原图揭示以下要点："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 162\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"162\" fill=\"#f8fafc\"/><defs><marker id=\"bds36-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">时空网络 rPPG 测量总体框架（论文 Fig.1，P47 嵌入图）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">面部视频输入</text><text x=\"92.5\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Facial Video</text><text x=\"92.5\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">多帧人脸序列</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">时空神经网络</text><text x=\"257.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Spatio-temporal Net</text><text x=\"257.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">works</text><text x=\"257.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">端到端恢复 rPPG 波形</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">峰值检测与搏动间期</text><text x=\"422.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Peak Detection</text><text x=\"422.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Interbeat Interval (I</text><text x=\"422.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">BI)</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">四大应用输出</text><text x=\"587.5\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">平均心率 / HRV 特征</text><text x=\"587.5\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">房颤检测 / 情绪识别</text><line x1=\"165.0\" y1=\"96.0\" x2=\"185.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds36-arr)\"/><line x1=\"330.0\" y1=\"96.0\" x2=\"350.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds36-arr)\"/><line x1=\"495.0\" y1=\"96.0\" x2=\"515.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds36-arr)\"/></svg>",
              "caption": "rPPG 恢复信号与 Ground Truth ECG 对照，经峰值与间期分析支撑四类下游应用"
            },
            {
              "type": "list",
              "items": [
                "**为什么强调恢复完整波形而不只回归平均心率（论文正文框）**：早期深度学习方法存在三点缺陷：① 把任务当作**单阶段回归**只输出平均 HR，丢失了**每次脉搏峰值（individual pulse peak）**信息，限制临床使用；② 不是**端到端系统**，仍需手工特征与预/后处理；③ 基于 **2D 空间神经网络**忽略时间维度。此外传统手工方法自选面部 ROI 基于纯经验，跨数据集泛化差。",
                "**时空网络性能对比（论文 Table 2，P50 嵌入图，评价指标 RMSE 越低越好、R 相关系数越大越好）**：在 HR(bpm) 估计上，<code>PhysNet64-3DCNN</code> 的 **RMSE = 2.143、R = 0.985**（配合 Negative Pearson 损失 NegPea），显著优于 2D 网络的 <code>PhysNet64-2DCNN</code>（**RMSE = 10.237、R = 0.928**）；加入编码解码结构 <code>PhysNet64-3DCNN-ED</code> 进一步达 **RMSE = 2.048、R = 0.989**。这定量证明**引入时间维度的 3D 卷积/时空建模对从视频恢复微弱脉搏信号至关重要**。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、代表研究 2：时空特征图像（STI）与 ResNet-18 迁移学习（Jaiswal & Meenpal，2022，P54–P55）"
            },
            {
              "type": "p",
              "text": "文献发表于 *Computers in Biology and Medicine*（2022）。论文 Fig.3 与 Fig.4 原图（P54–P55）展示一种把视频压缩成 2D 特征图再利用成熟图像骨干网络的做法："
            },
            {
              "type": "list",
              "items": [
                "**时空图像（Spatiotemporal Image / STI）生成**：利用**小波变换子带（HL 和 LH 子带）**将连续多帧视频帧的空间冗余压缩、时间信息保留，构建二维**时空特征图（Spatiotemporal feature Image）**（图中特征向量 <code>FV</code> 尺寸按尺度 <code>Σ 2(mⱼ + nⱼ)</code> 累加），<code>⊕</code> 符号表示向量拼接（vector concatenation）。",
                "**估计流程（Fig.4 原图）**：时空特征图像 → **CNN（主体为 ResNet-18 残差骨干）** → **以 ImageNet 预训练权重初始化（Initialized with ImageNet Pretraining）** → **迁移学习与微调（Transfer learning and fine tuning）** → 输出预测的**心率 Predicted HR**。优势是借助大规模图像预训练先验，缓解医学 rPPG 训练样本不足的问题。"
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "非接触式心率监测中，“rPPG”的核心基本假设是（　）。",
              "options": [
                "必须将电极植入心脏才能获得电信号",
                "远程光电容积脉搏波可以从人类视频数据中评估（即通过非接触面部视频反光变化恢复脉搏波）",
                "只有热红外相机才能测量心率",
                "心率和皮肤温度完全无关且无法从皮肤信号得到"
              ],
              "answer": 1,
              "explain": "P45 原生文字：“假设：远程光电容积脉搏波可以从人类视频数据中评估”。rPPG = Remote Photoplethysmograph。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P44–P45",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 Yu 等时空网络 rPPG 框架（论文 Fig.1，P47）中，从恢复出的 rPPG 波形进一步提取“搏动间期（Interbeat Interval）”与峰值位置后，不直接属于其四大典型应用的是（　）。",
              "options": [
                "平均心率（Average Heart Rate）与心率变异性特征（HRV）",
                "心房颤动检测（Atrial Fibrillation Detection）",
                "情绪识别（Emotion Recognition）",
                "骨骼三维重建"
              ],
              "answer": 3,
              "explain": "论文 Fig.1 Applications 四框：Average Heart Rate、Heart Rate Variability Features、Atrial Fibrillation Detection、Emotion Recognition。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P47",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "根据 P50 论文 Table 2，PhysNet64-3DCNN（NegPea）相比 PhysNet64-2DCNN 的心率估计改进说明（　）。",
              "options": [
                "3D 时空卷积 HR RMSE 约 2.143 bpm 远低于 2D 的 10.237 bpm、R 达 0.985，说明建模时间维度能显著提升视频心率估计精度",
                "2D 网络误差更小，3D 网络完全无用",
                "两者 RMSE 完全相同",
                "R 值越小越好"
              ],
              "answer": 0,
              "explain": "P50 Table 2 页眉注明“RMSE and bigger R values indicate better performance”；3DCNN RMSE 2.143/R 0.985，2DCNN RMSE 10.237/R 0.928。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P50",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "Jaiswal 与 Meenpal（2022）的非接触心率方法（P54–P55）采用的核心技术路线是（　）。",
              "options": [
                "小波子带生成时空图像（STI）→ ResNet-18/CNN（ImageNet 预训练初始化）→ 迁移学习微调预测心率",
                "纯手工数脉搏 → 查表法",
                "K-Means 聚类后直接输出血型",
                "纯随机森林预测肺部 CT 结节"
              ],
              "answer": 0,
              "explain": "论文 Fig.3/Fig.4 明确展示 HL、LH 小波子带拼接生成时空特征图，送入 ResNet-18 经 ImageNet 预训练与迁移微调输出 Predicted HR。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P54–P55",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "关于接触式 ECG 与 PPG 及非接触 rPPG 的对比（P43–P45），正确的有（　）。",
              "options": [
                "ECG 记录心脏电活动，包含 P 波、QRS 波群、T 波及 PR/QT 间期",
                "PPG 利用光电传感器检测动脉压力波引起的外周毛细血管容积变化",
                "rPPG 可用普通摄像头非接触获取面部视频中的微弱脉搏信号",
                "rPPG 与 PPG 一样都必须在皮肤上贴电极片才能工作",
                "PPG 信号可通过时间与频率区间分析评估心率"
              ],
              "answer": [
                0,
                1,
                2,
                4
              ],
              "explain": "rPPG 的 R 即 Remote（远程），恰恰无需皮肤接触电极，D 项错误。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P43–P45",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "在 Yu 等的论文讨论中，只用 2D 空间网络做单阶段平均心率回归的缺点是忽略了脉搏逐搏峰值信息和时间维度信息。",
              "answer": true,
              "explain": "P47 嵌入论文正文三点批评：丢失 individual pulse peak 信息、非端到端依赖手工处理、2D 空间网络未考虑 temporal 时间维度。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P47",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "非接触体表温度测量主要设备包括额温枪、门式测温仪和____（Thermal infrared thermometer）；Foster 等 2021 年研究对比了健康男孩与发热达____℃男孩的体表红外温度图。",
              "answerPoints": [
                "第 1 空：热红外测温仪",
                "第 2 空：39"
              ],
              "explain": "P41 设备名；P42 图注 A 10-year-old boy with fever of 39 ℃。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P41–P42",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "比较传统经验手工特征 rPPG 方法、2D 单阶段回归深度学习与端到端时空网络三类心率视频估计方法的特点。",
              "answerPoints": [
                "传统手工方法依赖经验选定面部 ROI 和手工滤波器，跨数据集泛化差且易丢失心跳信息",
                "部分深度学习方法只做单阶段回归输出平均心率，丢失每次脉搏峰值与逐搏间期信息，且非端到端、只用 2D 空间卷积忽视时间依赖",
                "Yu 等时空网络（PhysNet64-3DCNN 等）端到端直接从面部视频恢复连续 rPPG 波形，与真实 ECG 对照做峰值检测与搏动间期分析，进而支持平均心率、HRV、房颤检测和情绪识别"
              ],
              "explain": "综合 P45–P50 论文引言框、Fig.1 与 Table 2。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P45–P50",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "非接触生理监测（下）：呼吸频率、血氧饱和度原理与多模态多任务融合",
          "summary": "非接触呼吸率利用像素方差机器学习识别 ROI 结合 1D CNN 估计；双波长血氧基于 HbO2/Hb 吸光度比与 RR 线性模型；多源视觉系统（自然光/红光/蓝光/热红外）经 KLT 面部提取与三色彩时空谱、MVSS 与 Mamba 融合同步输出五项生理指标。",
          "tags": [
            "非接触呼吸率",
            "像素方差",
            "1D CNN 残差块",
            "SpO2",
            "HbO2",
            "AC/DC",
            "RR 比值比",
            "KLT 面部提取",
            "MVSS",
            "MSTM-VMF"
          ],
          "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P56–P70",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第13讲-智能健康管理-轨道4(1).pptx》，课件标题标识「第13讲」（标题页见 P1，题名《智能健康管理》），主讲教师：张文立；对应课程教学课次第 13 次「智能健康管理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P56–P70。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第13讲-智能健康管理-轨道4(1).pptx。本知识点正文严格依据该课堂课件整理。 非接触呼吸频率 P56–P60（Hwang 2021 Fig.1/Fig.2 高清原图已核对），非接触血氧饱和度 P61–P65（Shao 2016 公式 (1)、RR 与线性式高清原图已核对），多模态硬件传感器与多任务网络 P66–P70（技术路线、系统图及 MVSS/MSTM-VMF 结构图、MSE 数值已从原嵌入图核对）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、非接触呼吸频率评估（Hwang H. 等，Sensors 2021, 21:3456，P56–P60）"
            },
            {
              "type": "p",
              "text": "论文：*Non-Contact Respiration Measurement Method Based on RGB Camera Using 1D Convolutional Neural Networks*。P57 高清原图展示了两阶段模型："
            },
            {
              "type": "list",
              "items": [
                "**阶段一：用机器学习检测呼吸相关感兴趣区（Detecting the ROI Using Machine Learning）**：设时间窗 <code>l</code>（window size），取 **RGB 三通道（Channels = 3）**像素在时间窗内的**方差（variance）**作为输入信号，送入一个轻量分类器判断“每个像素的方差变化是否包含呼吸信息”。分类器由 **5 个 1D 残差块（Residual block 1–5）**串联而成：卷积核尺寸 <code>(1×1×3)</code>、旁路 Shortcut（1×1×1 投影），步长 <code>Stride=2</code>，输出通道依次为 **8 → 16 → 32 → 64 → 128**；随后经**全局平均池化（Global average pooling）→ 全连接层（通道数 1）→ Sigmoid 激活**输出“该像素方差与呼吸相关的概率”。",
                "**阶段二：运动分析与呼吸波形估计**：由 Fig.1 总体流程可见，先经**运动分析（Motion analysis / clustering）**筛选胸部等呼吸运动区域，再结合深度网络从估计的呼吸信号计算**呼吸频率（Estimated respiration signal / rate）**。",
                "**三组对照实验设计（P59 原生文字）**：Experiment 1（**without background noise**，无背景噪声）→ Experiment 2（**with background noise**，有背景噪声）→ Experiment 3（**respiratory rate frequently changes**，呼吸频率频繁变化），考察算法在干扰和动态变化条件下的鲁棒性。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、非接触血氧饱和度评估（Shao D. 等，IEEE Trans BME 2016，P61–P65）"
            },
            {
              "type": "p",
              "text": "文献：*Noncontact Monitoring of Blood Oxygen Saturation Using Camera and Dual-Wavelength Imaging System*（2016, 63(6):1091–1098）。**生理基础**：Hb 为**脱氧血红蛋白**，HbO₂ 为**氧合血红蛋白**，两者对不同波长光的吸收光谱不同；血氧饱和度定义式与测量链路如下（公式已按 P61 高清原图逐字核对）："
            },
            {
              "type": "code",
              "text": "SpO₂ = [HbO₂] / ([HbO₂] + [Hb]) × 100%              …… (1)\nR_λ1 = AC_λ1 / DC_λ1 ，  R_λ2 = AC_λ2 / DC_λ2\nRR = R_λ1 / R_λ2 = (AC_λ1 / DC_λ1) / (AC_λ2 / DC_λ2)\nSpO₂ = k × RR + b   （RR 与 SpO₂ 近似线性，k、b 为线性方程系数）"
            },
            {
              "type": "list",
              "items": [
                "**AC 与 DC 分量**：<code>AC</code> 为光强信号中随心脏搏动变化的**交流（搏动）分量**，<code>DC</code> 为不随搏动的**直流（组织背景吸收）分量**；双波长分别取红光与近红外/橙光波段（论文 Fig.2 同时测试了红光 <code>λ = 660 nm</code> 与橙光 <code>λ = 611 nm</code> LED，Fig.3 根据消光系数标定了 **610 nm 与 880 nm** 组合的 SpO₂-RR 关系并进一步考察了传统接触血氧仪常用的 940 nm LED 在反射式成像中的适用性）。",
                "**双波长比值法（Ratio of Ratios, RR）的优势**：<code>SpO₂ = k × RR + b</code>（标定图斜率为负值，图注标出 **Slope = −12.1** 的示例拟合线），通过两波长吸收比相除，使结果**不依赖于光程长度（light path length）和吸光血液成分浓度**，因此可采用**反射光成像**方式实现完全非接触无创连续监测（传统接触式脉搏血氧仪采用透射光，而本文用反射光）。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、多模态多生理指标一体化非接触测量系统（P66–P70，课程团队方案）"
            },
            {
              "type": "p",
              "text": "**多源传感器硬件系统（P66–P67）**：集成**热红外相机、TOF 相机、可见光-近红外相机（ZnS 分光镜分光）、多波长 LED 光源**的 RGB-N-T（可见光-近红外-热红外）传感单元，安装于三维云台与移动机器人平台（含移动供电模块），配**边缘计算单元、边缘存储单元与 4G/5G 交换机**及显示终端，实现多传感器数据高质量同步获取与边缘智能处理（4K USB Camera 现场监测示例）。"
            },
            {
              "type": "p",
              "text": "**端到端多任务生理测量流水线（P68 框图）**："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 162\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"162\" fill=\"#f8fafc\"/><defs><marker id=\"bds37-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">多光谱视频多生理指标测量总体流程（P68 原图）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 四模输入数据</text><text x=\"92.5\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">自然光 / 红光 / 蓝光 /</text><text x=\"92.5\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\"> 热红外</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 面部区域提取</text><text x=\"257.5\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">基于 KLT 算法</text><text x=\"257.5\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">的面部关键点区域提取</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ 时空特征谱生成</text><text x=\"422.5\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">RGB、YUV、YCrCb</text><text x=\"422.5\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">三色彩空间时空谱</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">④ 测量与五维输出</text><text x=\"587.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">生理测量网络 →</text><text x=\"587.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">心率/血压/呼吸/血氧/</text><text x=\"587.5\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">体温</text><line x1=\"165.0\" y1=\"96.0\" x2=\"185.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds37-arr)\"/><line x1=\"330.0\" y1=\"96.0\" x2=\"350.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds37-arr)\"/><line x1=\"495.0\" y1=\"96.0\" x2=\"515.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds37-arr)\"/></svg>",
              "caption": "P68 原图五个大框：输入数据 → 面部区域提取 → 时空特征谱生成 → 生理测量网络 → 结果输出"
            },
            {
              "type": "list",
              "items": [
                "**网络内部结构（P69 原图）**：RGB、YUV、YCrCb 三路时空特征谱各自先经 **SER 模块（Squeeze-Excitation Residual，挤压激励残差模块）**与**下采样（下采样核/通道扩展）**，再进入由 **4 个 MVSS（Multiscale Visual Space State，多尺度视觉状态空间）模块**构成的**多尺度稠密视觉状态空间模块**（含层内密集/残差跨层连接）；三路高维特征汇入**融合预测模块 MSTM-VMF**（Multiple Spatial-Temporal Map Visual Mamba Fusion，多时空图视觉 Mamba 融合），最后经 **MLP（多层感知机）**输出多生理指标预测值。设计思想（P66 文档截图原文）是**将生理信息和生物特征信息放在统一学习框架下，利用多任务之间的相关性提升测量性能和可靠性**。",
                "**预测误差表现（P70 原图各子图 MSE 标注）**：**脉搏率 MSE = 0.0782**（误差最小）、**舒张压 MSE = 0.1170**、**收缩压 MSE = 0.1826**、**血流灌注指数 MSE = 0.2826**、**体温 MSE = 0.3242**、**血氧饱和度 MSE = 0.4551**、**呼吸频率 MSE = 0.6299**（误差最大）；右侧柱状图给出**各项指标 MSE 平均值为 0.2957**。可见该多任务模型对心率类周期性信号拟合最好，对呼吸频率和血氧的归一化回归误差相对更大，仍有改进空间。"
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "Shao 等双波长非接触血氧测量中，血氧饱和度定义式 SpO₂ = [HbO₂]/([HbO₂]+[Hb]) × 100% 中的 [Hb] 代表（　）。",
              "options": [
                "氧合血红蛋白浓度",
                "脱氧血红蛋白浓度",
                "白细胞计数",
                "血小板浓度"
              ],
              "answer": 1,
              "explain": "P61 原生标注：Hb：脱氧血红蛋白，HbO₂：氧合血红蛋白；分母为两者浓度之和。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P61",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在双波长比值法 SpO₂ = k × RR + b 中，比值比（Ratio of Ratios, RR）的表达式是（　）。",
              "options": [
                "RR = (AC_λ1 / DC_λ1) / (AC_λ2 / DC_λ2)",
                "RR = DC_λ1 / AC_λ1",
                "RR = [Hb] / [HbO₂]",
                "RR = λ1 × λ2"
              ],
              "answer": 0,
              "explain": "P61 原图公式：R_λ1=AC_λ1/DC_λ1，R_λ2=AC_λ2/DC_λ2，RR=R_λ1/R_λ2=(AC_λ1/DC_λ1)/(AC_λ2/DC_λ2)。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P61",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "采用 AC/DC 比值比 RR 来推算 SpO₂ 的主要工程优势是（　）。",
              "options": [
                "完全不依赖任何波长",
                "RR 与 SpO₂ 近似线性，且消除了光程长度与吸光成分浓度的影响，使反射式非接触成像测量成为可能",
                "必须刺破手指采血才能计算",
                "可以直接测量血糖浓度"
              ],
              "answer": 1,
              "explain": "P61 原文：RR 与 SpO₂ 近似线性，SpO₂=k×RR+b，independent of both light path length and concentration of absorbing blood constituents；关键区别是使用反射光（reflected light）。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P61",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 Hwang 等 RGB 视频呼吸频率检测（P57 论文 Fig.2）中，第一阶段 ROI 分类模型的输入与输出是（　）。",
              "options": [
                "输入像素 RGB 值的均值，输出血压值",
                "输入时间窗内像素方差（Channels=3），输出该像素方差与呼吸相关的概率（Sigmoid 二分类）",
                "输入一整段 ECG，输出基因序列",
                "输入体温热图，直接输出姓名"
              ],
              "answer": 1,
              "explain": "Fig.2 图注：“The variance in pixels is the input and the probability that the variance is related to respiration is the output”；末端 Sigmoid，Channels=1。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P57",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "P68–P69 多模态非接触多指标测量网络中，三路时空特征谱使用的色彩空间组合以及核心多尺度状态空间模块缩写是（　）。",
              "options": [
                "RGB、YUV、YCrCb；MVSS（配合 SER 与 MSTM-VMF）",
                "HSL、CMYK、Lab；GLCM",
                "仅单通道灰度；GRU",
                "HSV、XYZ、Luv；LASSO"
              ],
              "answer": 0,
              "explain": "P68–P69 原图明确：RGB、YUV、YCrCb 三路 → SER 模块 → MVSS（Multiscale Visual Space State）→ MSTM-VMF → MLP。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P68–P69",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "根据 P70 多任务模型 MSE 结果图，下列指标中归一化预测均方误差（MSE）最大的是（　）。",
              "options": [
                "脉搏率（0.0782）",
                "舒张压（0.1170）",
                "血氧饱和度（0.4551）",
                "呼吸频率（0.6299）"
              ],
              "answer": 3,
              "explain": "P70 各子图与汇总柱状图：呼吸频率 MSE=0.6299 为最大，其次为血氧饱和度 0.4551；最小为脉搏率 0.0782，平均 MSE=0.2957。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P70",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "P68 总体流程中“输入数据”包含的四种光学/成像通道有（　）。",
              "options": [
                "自然光",
                "红光",
                "蓝光",
                "热红外",
                "伽马射线"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P68 输入数据栏自上而下为：自然光、红光、蓝光、热红外；随后基于 KLT 算法做面部区域提取。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P68",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "按顺序写出 P68 多模态非接触多生理测量系统的五个主流程环节，并列出最终输出的五项生理指标。",
              "answerPoints": [
                "五环节：输入数据 → 面部区域提取（基于 KLT 算法）→ 时空特征谱生成（RGB/YUV/YCrCb）→ 生理测量网络（多尺度稠密视觉状态空间模块＋融合预测模块）→ 结果输出",
                "五项输出指标：心率、血压、呼吸、血氧、体温"
              ],
              "explain": "P68 原图上方流程与右下角输出列表。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P68",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "非接触心理监测：类脑视觉启发、眼动追踪、VR 测评与人格预测",
          "summary": "以马惠敏教授团队类脑视觉智能感认知研究为代表，融合脑神经机制启发与 AI 模型，利用眼动轨迹、表情/头部姿态、语音、文字等多模态特征实现心理状态、情绪、认知能力与大五人格的非接触测评。",
          "tags": [
            "非接触心理监测",
            "类脑视觉",
            "脑功能分区",
            "眼动追踪",
            "OASIS情感图像库",
            "VR心理测评",
            "MMPI",
            "大五人格",
            "Transformer编码"
          ],
          "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P72–P80",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《第13讲-智能健康管理-轨道4(1).pptx》，课件标题标识「第13讲」（标题页见 P1，题名《智能健康管理》），主讲教师：张文立；对应课程教学课次第 13 次「智能健康管理」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P72–P80。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\第13讲-智能健康管理-轨道4(1).pptx。本知识点正文严格依据该课堂课件整理。 第 IV 部分“非接触式心理监测”：类脑视觉感认知研究背景与脑区功能 P72–P73，复杂网络/图论/社区检测基础映射 P74–P75，眼动认知评估 P76，OASIS 图像库测评 P77，VR 视频心理测评系统 P78，多特征人格预测框架与大五人格结果表 P79–P80（P80 指标表已核对 OCR 数值）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、类脑视觉智能感认知：从脑机制到心理测评（P72–P75）"
            },
            {
              "type": "p",
              "text": "**研究背景（P72）**：随着脑科学研究深入，基于**脑神经网络的特性和脑情感计算模型**的启发，**类脑视觉智能感认知算法**成为脑科学研究落地应用的主流，侧重应用于计算机视觉领域的**三维目标感知**和**视觉认知下的人格预测**等实际问题。课件介绍**中国生物医学工程学会秘书长、北京科技大学马惠敏教授研究团队**的工作：以“**舱内人认知**”与“**舱外物感知**”为应用牵引，研究**脑功能分区、脑网络结构与功能分析**，由**脑机制启发**推动**类脑智能算法落地**（P73）。"
            },
            {
              "type": "p",
              "text": "**脑功能分区示意（P73 图）**：**额叶区**（思维功能、精神功能相关）、**顶叶区**（体觉功能）、**枕叶区**（**视觉功能**）、**颞叶区**（**听觉功能**）及小脑等结构，解释为何视觉、听觉与运动轨迹可作为反映脑功能与心理状态的窗口。"
            },
            {
              "type": "p",
              "text": "**多模态心理特征提取技术栈（P73 总图）**：从输入信号（文本如“Oh, my god”、音频、眼动注视、头部姿态图像）分别提取："
            },
            {
              "type": "table",
              "head": [
                "输入模态",
                "特征提取方法",
                "下游预测模型/目标"
              ],
              "rows": [
                [
                  "文本语义",
                  "**词嵌入向量特征（Word Embedding）**",
                  "带注意力机制的 **CNN 模型** → **情绪状态（如 SA 情感分析）**；结合**情感知识图谱**与可解释模型算法"
                ],
                [
                  "图像/表情序列",
                  "**时空图卷积特征**（图结构构造、图卷积网络）",
                  "心理/情绪状态预测"
                ],
                [
                  "头部姿态、眼动注视等局部与全局特征",
                  "**Local Transformer Encoder（局部）+ Global Transformer Encoder（全局）**（Multi-Head Attention、Add & Norm、Feed Forward、Concatenate）",
                  "多特征融合编码 → **心理状态预测、情绪状态与大五人格预测**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**跨学科方法储备图（P74–P75）**：课件以“基于人工智能的蛋白质复合物检测”和“社交网络社区结构”为例说明**图论与数据结构、复杂网络、重叠社区检测算法**的通用性——重叠社区检测从把每个节点视为独立社区并初始化 <code>ΔQ</code>（模块度增量）开始，迭代更新节点隶属度与社区归并，思想同样可用于心理社交行为网络分析；同时引入**人工神经元/生物神经元对比、脉冲神经网络（SNN）与 Dropout 泛化机制、眼动热图**作为认知神经计算基础。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、基于眼动追踪的心理与认知能力测评（P75–P78）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 196\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"196\" fill=\"#f8fafc\"/><defs><marker id=\"bds38-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">眼动追踪驾驶员认知/心理状态评估框架（P76 原图）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"134.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 眼动数据采集预</text><text x=\"92.5\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">处理</text><text x=\"92.5\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">高精度眼动仪 → 眼动</text><text x=\"92.5\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">时空序列</text><text x=\"92.5\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">插值处理、异常数据处</text><text x=\"92.5\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">理</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"134.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"91.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 眼动特征提取</text><text x=\"257.5\" y=\"111.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">扫描路径长度、注视位</text><text x=\"257.5\" y=\"127.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">置</text><text x=\"257.5\" y=\"143.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">注视时长等特征</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"134.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"91.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ 多维融合建模</text><text x=\"422.5\" y=\"111.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">CNN / LSTM 融合网络</text><text x=\"422.5\" y=\"127.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">注意力 Transformer </text><text x=\"422.5\" y=\"143.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">特征融合</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"134.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"99.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">④ 状态输出</text><text x=\"587.5\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">情绪状态 / 认知能力</text><text x=\"587.5\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">压力状态评估</text><line x1=\"165.0\" y1=\"113.0\" x2=\"185.0\" y2=\"113.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds38-arr)\"/><line x1=\"330.0\" y1=\"113.0\" x2=\"350.0\" y2=\"113.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds38-arr)\"/><line x1=\"495.0\" y1=\"113.0\" x2=\"515.0\" y2=\"113.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds38-arr)\"/></svg>",
              "caption": "P76：预处理模块 + 特征提取模块 + 融合模型（含基于随机森林的心理状态评估模型）"
            },
            {
              "type": "p",
              "text": "**实验范式设计：OASIS 情感图像库测评（P77）**：流程为“**实验范式设计 → 情绪认知图像库刺激 → 提取眼动等特征与特征数据统计分析 → 人工智能模型训练 → 生成测评报告**”。图中选用的 **OASIS 情感图像库**分为 **Humans（人物）、Animals（动物）、Objects（物体）、Scenes（场景）4 大类**，**每类包含 20 组图片，包含正负两种属性，共 80 组图片**（每组平均效价/唤醒度数值不同，如 Humans 5.94/2.59 与 6.29/2.08 等）。模型侧展示 **DCNN 含空洞卷积（Atrous Conv rate 6/12/18）与池化、Concat 多尺度特征融合**用于区分 Non-depressed（非抑郁）与 Depressed（抑郁）倾向。"
            },
            {
              "type": "p",
              "text": "**基于 VR 视频和图像的心理与认知测评系统（P78）**：硬件采用 **Pico VR** 头显呈现视频实验模块（如基于 **MMPI（明尼苏达多项人格测验）**构建的情绪视频库，结合眼动采集研究**抑郁人群的负性注意偏向**）。系统由四个软件模块组成："
            },
            {
              "type": "table",
              "head": [
                "模块名称（P78 图）",
                "核心职责"
              ],
              "rows": [
                [
                  "**VR 端测评模块**",
                  "让测试者完成心理测试、管理设备连接，实时采集眼动数据、存储并评估眼动质量"
                ],
                [
                  "**PC 端管理模块**（PC 端 Win/Mac）",
                  "加工眼动数据、**提取高阶认知特征**（如注意转移次数及其分场景指标、正性凝视时长等）"
                ],
                [
                  "**Python 算法与数据分析模块**",
                  "运行机器学习算法输出检测结果、心理健康指数、敏感维度与综合建议"
                ],
                [
                  "**测评报告模块**（Web 看板/电子报告）",
                  "Web 看板可视化数据分布，生成可交互可视化结果与**电子测评报告**"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、多特征图结构融合的人格预测与大五人格结果（P79–P80）"
            },
            {
              "type": "p",
              "text": "**基于图结构和特征融合的人格预测模型框架（P79）**：输入**头部姿态特征**（关键点区域块 → 图结构构造 → 时空图卷积）、**眼动注视特征**、**音频特征**（预处理）与**文本词嵌入向量特征**；采用 **Local Transformer Encoder 与 Global Transformer Encoder** 结合 Multi-Head Attention 和特征拼接（Concatenate），兼顾局部与全局上下文，结合**情感知识图谱与基于可解释的模型算法**，输出**大五人格预测、心理状态预测与情绪状态**。"
            },
            {
              "type": "p",
              "text": "**大五人格（Big Five）五维度与测评结果（P80 表格）**：五个维度分别为——**宜人性 Agreeableness**（Authentic 真诚 / Self-interested 利己）、**尽责性 Conscientiousness**（Organized 有条理 / Sloppy 邋遢）、**外向性 Extraversion**（Friendly 友善 / Reserved 内向保守）、**神经质 Neuroticism**（Comfortable 自在 / Uneasy 不安）、**开放性 Openness**（Imaginative 富想象力 / Practical 务实）。表中各维度前两类得分指标约在 **0.9158～0.9791** 的高位区间（如 Openness 对应 0.9777/0.9582，Conscientiousness 0.9708/0.9514），显示该多模态框架对大五人格维度具备较高的区分/预测表现。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "课件中非接触心理监测（第 IV 部分）主要介绍的国内研究团队与类脑视觉方向是（　）。",
              "options": [
                "北京科技大学马惠敏教授研究团队（中国生物医学工程学会秘书长）",
                "费根鲍姆专家系统团队",
                "Haralick 纹理研究团队",
                "OpenAI 纯文本团队"
              ],
              "answer": 0,
              "explain": "P72–P73、P76 明确署名“中国生物医学工程学会秘书长北京科技大学马惠敏教授研究团队”，方向为类脑视觉智能感认知算法。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P72–P73",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "基于眼动追踪的心理状态评估流程（P76）中，不直接属于“眼动特征”范畴的是（　）。",
              "options": [
                "扫描路径长度",
                "眼动注视位置与注视时长",
                "眼动轨迹预处理后的时空序列特征",
                "血氧饱和度 HbO₂ 吸光度比"
              ],
              "answer": 3,
              "explain": "P76 眼动特征框：扫描路径长度、眼动注视位置、眼动注视时长等；HbO₂ 属于生理血氧指标而非眼动特征。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P76",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "P77 情感图像库刺激测评中使用 OASIS 图像库的组织方式是（　）。",
              "options": [
                "只有 1 张黑白图片反复播放",
                "分为 Humans、Animals、Objects、Scenes 共 4 类，每类包含 20 组图片（含正负两种属性），共 80 组图片",
                "共 10 万张电影截图不分组",
                "只用动物叫声不用图片"
              ],
              "answer": 1,
              "explain": "P77 原图标注：分为四类 Humans/Animals/Objects/Scenes，每类 20 组图片含正负两种属性，共 80 组。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P77",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在基于 VR 视频和图像的心理测评系统（P78）中，情绪视频库设计与数据分析重点关注的临床心理现象是（　）。",
              "options": [
                "基于 MMPI 的情绪视频库以及抑郁人群的“负性注意偏向”",
                "训练志愿者学习开战斗机",
                "测量骨折愈合速度",
                "分析肾小球滤过率"
              ],
              "answer": 0,
              "explain": "P78 视频实验模块标注：“基于 MMPI 的情绪视频库”与“抑郁人群的负性注意偏向”。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P78",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "属于“大五人格（Big Five）”五个维度的有（　）。",
              "options": [
                "宜人性（Agreeableness）与尽责性（Conscientiousness）",
                "外向性（Extraversion）",
                "神经质（Neuroticism）",
                "开放性（Openness）",
                "血红蛋白浓度（Hemoglobin）"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P80 原表五行：Agreeableness、Conscientiousness、Extraversion、Neuroticism、Openness。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P80",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P79 基于图结构和特征融合的人格预测框架，输入模型并参与特征编码的模态包括（　）。",
              "options": [
                "头部姿态特征（经关键点区域块与图结构构造、时空图卷积）",
                "眼动注视特征",
                "音频特征（预处理）",
                "文本词嵌入向量特征",
                "单纯的 X 线骨密度值"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P79 左侧输入支路明确为头部姿态特征、音频特征、眼动注视特征及文本词嵌入向量特征。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P79",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "非接触心理监测除了判断瞬时情绪外，还可以结合眼动与面部/头部特征评估驾驶员的认知能力和压力状态。",
              "answer": true,
              "explain": "P76 输出端明确列出情绪状态、认知能力、压力状态，应用场景为驾驶员认知能力评估。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P76",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "概括 VR 心理与认知测评系统四个软件模块的分工（P78）。",
              "answerPoints": [
                "VR 端测评模块：呈现心理测试、管理设备连接、采集/存储眼动数据并做眼动质量评估",
                "PC 端管理模块：加工眼动数据、提取高阶认知特征",
                "Python 算法与数据分析模块：调用机器学习算法输出检测结果、心理健康指数、敏感维度与综合建议",
                "测评报告模块：Web 看板可视化数据分布并生成电子测评报告"
              ],
              "explain": "P78 原图四个模块标题与要点。",
              "source": "《第13讲-智能健康管理-轨道4(1).pptx》（第13讲）P78",
              "freq": "中频",
              "level": "重点"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c14",
      "title": "第14章 大模型及其医学应用",
      "desc": "依据黄东老师课堂课件《大模型及其医学应用》（封面第十四章，P4）整理：涵盖大模型发展历程、Token 化与自注意力精算及自回归原理、预训练微调与 CLIP 模态对齐、医学大模型循证研究进展与垂类基础模型。",
      "knowledge": [
        {
          "title": "大模型发展历程：从 RNN/LSTM 到 Transformer、GPT 与医学大模型演进",
          "summary": "序列模型从 RNN/LSTM 的时序记忆困境发展到 2017 年 Transformer 自注意力并行架构，进而催生 GPT-1 至 GPT-4/ChatGPT、DeepSeek 等通用大模型；医学领域经历早期规则/单任务探索后，于 2023 年起进入多模态与推理大模型医疗应用期。",
          "tags": [
            "RNN",
            "LSTM",
            "Transformer 2017",
            "GPT-1",
            "GPT-3 1750亿",
            "ChatGPT",
            "DeepSeek",
            "Med-PaLM 2",
            "文心一言医疗版"
          ],
          "source": "《大数据-14-大模型(3).pptx》（第十四章）P1–P20、P62",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-14-大模型(3).pptx》，课件标题标识「第十四章」（标题页见 P4，题名《大模型及其医学应用》），主讲教师：黄东；对应课程教学课次第 14 次「大模型及其医学应用」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P1–P20。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-14-大模型(3).pptx。本知识点正文严格依据该课堂课件整理。 课程目录页 P5 标明四大板块：大模型发展历程、大模型理论框架及原理（重点）、大模型关键技术（难点）、大模型典型应用。第 I 部分发展历程 P7–P20；P4 封面“第十四章大模型及其医学应用”，主讲黄东。P6–P7 结构回顾题已核对原图。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、临床痛点与课程导入（P1–P4）"
            },
            {
              "type": "p",
              "text": "**三大临床痛点（P3）**：① **门诊痛点**——门诊病历书写平均耗时 **30 分钟/例**；② **影像痛点**——早期微小病灶（如 **5 mm** 肺结节）漏诊率约 **15%**；③ **知识痛点**——**罕见病诊疗知识覆盖不足**。由此引出核心追问：在临床场景下大模型能做什么？为什么能做这些工作？P1–P2 通过随堂讨论/简答题（“大家用到听到的大模型有哪些”，1 分难易度中）导入 DeepSeek、智谱清言、豆包等常见模型。"
            },
            {
              "type": "p",
              "text": "**学前结构回顾（P6–P7）**：P6 单选展示相邻层密集连接的前馈网络图（Input cell → 多个 Hidden/橙色中间层 → Output cell），P7 给出判别特征“**相邻层之间连接，没有跨层连接**”，与第 3 章全连接**多层感知机（MLP）**结构特征一致（多层感知机层内/跨层无跳跃，区别于带残差跨层连接的深层网络）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、早期探索阶段（1986–2016）：RNN 与 LSTM 的贡献及瓶颈（P8–P11）"
            },
            {
              "type": "table",
              "head": [
                "模型",
                "核心机制与优势",
                "局限（P8、P11 原文）"
              ],
              "rows": [
                [
                  "**循环神经网络 RNN**（Jordan M. I., 1986 报告，P8–P9）",
                  "人类思维具有连续性（不会每次都从零开始思考）：隐藏状态递推式 **<code>h_t = Tanh(h_{t−1}, x_t)</code>**，引入 Context signal 处理输入间的时间关联性，用于序列任务如“What time is it?”",
                  "**长序列依赖性差，易发生梯度爆炸，不易训练**"
                ],
                [
                  "**长短期记忆网络 LSTM**（Hochreiter S., Schmidhuber J., *Neural Computation*, **1997, 9(8)**，P10–P11）",
                  "引入记忆细胞状态 <code>C_t</code> 与门控机制：**遗忘门（Forget Gate）、输入门（Input Gate）、输出门（Output Gate）**与细胞状态更新，记忆长期依赖",
                  "① **数据的严格时序依赖性**：前后时序不衔接很难推理理解；② **顺序计算超过一定长度仍会出现梯度消失**；③ **难以有效利用全局和局部关键信息**引导网络自主分析重点"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**OpenAI 创立节点（P12）**：**2015 年 12 月**，OpenAI 作为初创公司成立（Sam Altman、Elon Musk、Greg Brockman 等），使命是 **AGI（Artificial General Intelligence，通用人工智能）**——“Our mission is to ensure that artificial general intelligence benefits all of humanity.”（确保通用人工智能造福全人类），当时未引起业内足够重视。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、起步阶段与快速发展阶段：Transformer 与 GPT 谱系（P13–P16）"
            },
            {
              "type": "p",
              "text": "**2017 年 Transformer 问世（P13，重点）**：Google 的 **Vaswani A. 等**发表 *Attention is all you need*，提出基于**自注意力机制（Self-Attention）**的 Transformer 架构（含 Input/Output Embedding、Positional Encoding、Multi-Head Attention、Masked Multi-Head Attention、Add & Norm、Feed Forward 与 Linear+Softmax）。**核心优势**：自注意力机制支持“**多线程阅读**”（并行同时处理文本多个部分），摆脱了逐词串行计算瓶颈，为大模型奠定架构基础。"
            },
            {
              "type": "note",
              "variant": "tip",
              "title": "GPT 发展历史与原始论文（P14–P16 时间表复刻）",
              "text": "**GPT = Generative Pre-trained Transformer（生成式预训练 Transformer）**。\n① **GPT-1**（**2018.06**）：*Improving Language Understanding by Generative Pre-Training*；\n② **GPT-2**（**2019.02**）：*Language Models are Unsupervised Multitask Learners*；\n③ **GPT-3**（**2020.05**）：*Language Models are Few-Shot Learners*，约 **1750 亿参数**（P16）；\n④ **InstructGPT**（**2022.01**）：*Training language models to follow instructions with human feedback*，引入**人类反馈**训练使模型学会遵循指令；\n⑤ **ChatGPT**（**2022.11**）：InstructGPT 的衍生产品（P16 指出参数量级约 **1750 亿**），将**人类反馈（RLHF）**纳入训练过程，使模型输出与用户意图更好对齐；\n⑥ **GPT-4**（**2023.03**，P14–P16）：P16 图注约“十万亿～百万亿参数”量级（原页估算口径，注意与官方未公开确切参数区分表述），数据源扩充、增加训练后处理和行为预测，**幻觉与安全问题下降明显**。随后多模态与推理模型演进至 SORA、GPT-4o、多模态模型与推理模型 **GPT-o1**（2024）、**DeepSeek（“国模之光”，2025）**（P18）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、医疗应用期：国内外医学大模型代表（P17、P19–P20）"
            },
            {
              "type": "table",
              "head": [
                "领域/方向",
                "课件列举的代表系统与成果（P17、P19–P20 原页数据）"
              ],
              "rows": [
                [
                  "早期医疗探索",
                  "**IBM Watson for Oncology（2020）**：提供癌症化疗方案建议，整合 **NCCN 指南**；**华为盘古医学大模型（2022）**：聚焦胸部 CT 影像诊断，**结节检出率 96%**"
                ],
                [
                  "国内（2023–2024）",
                  "**百度文心一言医疗版（2023）**：支持电子病历自动生成，**结构化率 98%**；**阿里通义千问医疗大模型（2024）**：辅助手术方案规划（如腹腔镜胆囊切除术步骤优化）"
                ],
                [
                  "国外（2023–2024）",
                  "课件原页列“微软 Med-PaLM 2（2023）”（校注：Med-PaLM 2 原始研发机构为 **Google**，原课件此处企业归属写为微软，引用时以 Google Med-PaLM 2 为准）→ 通过美国医师执照考试（**USMLE**），原页标注通过率 **85%**；**Google Gemini 医疗版（2024）**：**多模态会诊**（整合文本/影像/基因数据）"
                ]
              ]
            },
            {
              "type": "p",
              "text": "（**校注**：P20 原文写“微软 Med-PaLM 2（2023）”属课件表述笔误，Med-PaLM 系列由 Google 提出；P16 GPT-4 参数“约十万亿~百万亿”为网络流传估计而非 OpenAI 官方公布数字，学习时把 GPT-3/InstructGPT/ChatGPT 的 **1750 亿**与 GPT-4 能力特征区分记忆。）"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "2017 年使大模型实现“多线程阅读”（并行处理文本多个部分）的核心架构是（　）。",
              "options": [
                "传统单层感知机",
                "基于自注意力机制的 Transformer（Vaswani 等，Attention is all you need）",
                "纯 BP 全连接网络",
                "Sanger 测序算法"
              ],
              "answer": 1,
              "explain": "P13：2017 年 Transformer 问世，优势为自注意力机制充分运用可多线程同时处理文本多个部分，为大模型奠定基础。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P13",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "下列 GPT 系列模型与发布时间、论文标题对应错误的是（　）。",
              "options": [
                "GPT-1（2018.06）— Improving Language Understanding by Generative Pre-Training",
                "GPT-2（2019.02）— Language Models are Unsupervised Multitask Learners",
                "GPT-3（2020.05）— Language Models are Few-Shot Learners（约 1750 亿参数）",
                "ChatGPT（2022.11）— 完全不使用人类反馈的纯无监督初代 GPT-1 改名"
              ],
              "answer": 3,
              "explain": "P15–P16：ChatGPT 是 InstructGPT（2022.01 引入人类反馈遵循指令）的衍生产品，将人类反馈纳入训练使输出对齐用户意图。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P14–P16",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "LSTM 相比传统 RNN 的主要改进及仍存在的长序列局限是（　）。",
              "options": [
                "LSTM 取消了所有隐藏状态",
                "LSTM 通过遗忘门、输入门、输出门维护记忆细胞，但顺序计算超过一定长度仍会出现梯度消失且严格受时序依赖限制",
                "LSTM 使用卷积池化完全并行计算",
                "LSTM 不需要任何激活函数"
              ],
              "answer": 1,
              "explain": "P10–P11：LSTM 含 Forget/Input/Output Gate 与记忆细胞状态更新；Pitfalls 列时序依赖、长序列梯度消失与关键信息利用难。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P10–P11",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "OpenAI 成立的时间与立下的长期使命（AGI 宗旨）是（　）。",
              "options": [
                "2015 年 12 月成立，使命是确保通用人工智能（AGI）造福全人类",
                "1998 年成立，只做办公软件",
                "2023 年 3 月成立，只做影像分割",
                "2008 年成立，只做硬件芯片"
              ],
              "answer": 0,
              "explain": "P12：2015 年 12 月初创公司成立，AGI = Artificial General Intelligence，原句 Our mission is to ensure that artificial general intelligence benefits all of humanity。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P12",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P17、P19–P20 课件，属于医疗大模型探索与应用实例的有（　）。",
              "options": [
                "IBM Watson for Oncology 整合 NCCN 指南提供癌症化疗方案建议",
                "华为盘古医学大模型聚焦胸部 CT 影像诊断（原页标结节检出率 96%）",
                "百度文心一言医疗版支持电子病历自动生成（结构化率 98%）",
                "Google Gemini 医疗版进行整合文本/影像/基因数据的多模态会诊",
                "只用算盘进行手工病历统计"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "以上 A–D 均在 P17/P19/P20 明确列出；E 为干扰项。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P17–P20",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "大模型中的 GPT 英文全称为 ____ ____ ____（Generative Pre-trained Transformer）；2022 年 11 月发布的标志性对话产品是 ____。",
              "answerPoints": [
                "第 1 空：Generative",
                "第 2 空：Pre-trained",
                "第 3 空：Transformer",
                "第 4 空：ChatGPT"
              ],
              "explain": "P14 给出 Generative Pre-trained Transformer 缩写，P14 时间表标出 2022.11 ChatGPT。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P14",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "RNN 可以像 Transformer 一样无需顺序即可完全并行处理整条文本序列，且不存在梯度爆炸问题。",
              "answer": false,
              "explain": "P8–P9 显示 RNN 依赖 h_t = Tanh(h_{t−1}, x_t) 逐步递推，长序列依赖差且易梯度爆炸；并行处理是 P13 Transformer 自注意力的优势。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P8–P13",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述 RNN/LSTM 的顺序计算机制为什么限制了大模型处理长文本，而 Transformer 自注意力能突破这一限制。",
              "answerPoints": [
                "RNN/LSTM 必须按 t=1,2,3… 顺序递推隐藏状态 h_t = Tanh(h_{t−1}, x_t)，前后时序紧密耦合，无法像矩阵乘法那样并行处理所有词",
                "长序列下即使 LSTM 有门控，顺序传递过长仍会出现梯度消失，且难以直接抓住全局与局部关键信息",
                "Transformer 自注意力通过任意两个 Token 间直接计算注意力权重，支持多线程并行处理文本不同位置，为大参数规模训练奠基"
              ],
              "explain": "依据 P9–P11、P13 归纳。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P9–P13",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "大模型理论框架与工作原理：Token 化、自注意力精算与自回归生成",
          "summary": "大模型靠亿/十亿级参数与海量语料构建“超级大脑”，工作流分为输入“听懂”（Token 化与词嵌入）、计算“思考”（Transformer 缩放点积与多头注意力）和输出“表达”（LM Head 映射与自回归逐词生成）；本质是概率最大化而非事实核查，需警惕幻觉。",
          "tags": [
            "Token 化",
            "词嵌入",
            "Embedding Lookup",
            "缩放点积注意力",
            "多头注意力",
            "Softmax",
            "LM Head",
            "自回归",
            "幻觉"
          ],
          "source": "《大数据-14-大模型(3).pptx》（第十四章）P22–P37",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-14-大模型(3).pptx》，课件标题标识「第十四章」（标题页见 P4，题名《大模型及其医学应用》），主讲教师：黄东；对应课程教学课次第 14 次「大模型及其医学应用」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P22–P37。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-14-大模型(3).pptx。本知识点正文严格依据该课堂课件整理。 第 II 部分“大模型理论框架及工作原理”（目录页 P5 标为重点）：定义特点 P22–P24，输入 Token 化与向量化 P25–P27（含随堂多选 P26），Transformer 计算 P28–P33（注意力精算 112/96→14/12→0.88/0.12 及 Softmax 页已核对），LM Head 与自回归 P34–P35，简答题 P32、P36，原理与幻觉小结 P37。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、大模型的定义、三大特点与“听懂—思考—表达”框架"
            },
            {
              "type": "list",
              "items": [
                "**定义（P22）**：像一种“**超级大脑**”，用**海量数据“喂大”**，靠**亿级参数“支撑”**，能理解、思考和生成人类语言（及医学专业内容）的人工智能模型（如 GPT、Llama、Claude、Grok 等）。",
                "**三大特点类比（P23）**：**庞大参数量**像“脑细胞”（如 DeepSeek 有 **6710 亿**个参数，能存储海量知识）→ 存储海量知识；**海量训练数据**像“textbooks（教科书）”，涵盖医学典籍、文献、病例报告等；**超强计算能力**像“高速处理器”，瞬间完成复杂知识关联。",
                "**核心理论框架（P24）**：**输入（“听懂”）→ 计算（“思考”）→ 输出（“表达”）**。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、输入端“听懂”：Token 化、词嵌入与向量查询（P25–P27）"
            },
            {
              "type": "p",
              "text": "**Token 化（Tokenization）含义（P25）**：把语言拆成“积木”（词元），每一个词/子词都对应**词表（Vocabulary）中的 Token ID**。P25 真实词表片段示例：<code><|im_start|></code> ID=151644、<code>system</code> ID=8948、<code>\\n</code> ID=198、<code>You</code> ID=2610、<code>are</code> ID=525、<code>a</code> ID=264、<code>?</code> ID=11319、<code>青</code> 对应特定数字 ID 等。"
            },
            {
              "type": "p",
              "text": "**向量化完整五步（P27 原图序号）**：原始文本 → ① **分词（Tokenizer / Tokenizer-Free 方案）** → ② **查询词表** → ③ **返回 Token ID** → ④ **查询向量表（Embedding Lookup，查询向量表）** → ⑤ **返回向量**。词向量大小即**向量维度**（示例向量维度 **896**），返回的嵌入向量序列作为输入送入模型（Decoder 层方向）。"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "【课堂随堂多选（P26，1 分，难易度中）】",
              "text": "**题目**：“患者女，43 岁，右上腹间歇性疼痛 1 年”。这句话最可能拆分成哪些基础 Token？选项：A 患者；B 女；C 43岁；D 右上腹；E 间歇性；F 疼痛；G 1年。\n**解析参考**：按词级基础语义单元理解，最合理的基础 Token 为 **A（患者）、B（女）、D（右上腹）、E（间歇性）、F（疼痛）**；C“43岁”和 G“1年”是数字与量词复合，基础分词通常进一步拆为 <code>43</code>/<code>岁</code> 与 <code>1</code>/<code>年</code>（参考 P25 词表数字与汉字/单位各自对应独立 Token ID 的形式）。注：实际 Token 拆分严格取决于所用分词器的词表，此题考查“词/子词积木”概念而非固定唯一切分算法。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、计算端“思考”：Transformer 自注意力机制与数值精算（P28–P33）"
            },
            {
              "type": "p",
              "text": "每个输入 Token 向量 <code>X</code> 分别乘以三个可学习权重矩阵得到查询、键、值向量（P29 公式）：**<code>Q = X × W^Q</code>**（Queries）、**<code>K = X × W^K</code>**（Keys）、**<code>V = X × W^V</code>**（Values）。缩放点积注意力公式为："
            },
            {
              "type": "code",
              "text": "Attention(Q, K, V) = softmax( Q × K^T / √d_k ) × V"
            },
            {
              "type": "p",
              "text": "**P30 两 Token 自注意力示例（原图数值已核对）**：设输入两个 Token“脑裂/增…”（示例词 <code>Token1</code>、<code>Token2</code>）对应 <code>x₁, x₂</code>，经矩阵 <code>W^Q, W^K, W^V</code> 得 <code>q₁,q₂</code>、<code>k₁,k₂</code>、<code>v₁,v₂</code>："
            },
            {
              "type": "list",
              "items": [
                "**原始分数 Score**：<code>q₁ · k₁ = 112</code>，<code>q₁ · k₂ = 96</code>（<code>q₁</code> 与自身及另一 Token 的点积）。",
                "**缩放 Divide by 8（√d_k）**：除以 <code>√d_k = 8</code> → <code>112/8 = 14</code>，<code>96/8 = 12</code>。（除以 √d_k 防止高维点积过大导致 Softmax 进入饱和区。）",
                "**Softmax 归一化**：<code>e^14 / (e^14 + e^12) = e² / (e² + 1) ≈ 0.8808 → 0.88</code>，另一项为 <code>0.1192 → 0.12</code>（P30 原图黄字 <code>0.88</code>、<code>0.12</code>）。",
                "**加权求和输出**：将 Softmax 权重分别乘 <code>V</code>（Value）矩阵后求和（<code>Sum</code>）得到每个位置的新表示 <code>Z₁, Z₂</code>（即原图 <code>z₁ = 0.88 v₁ + 0.12 v₂</code> 的矩阵表达 <code>Z</code>）。"
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "【课内简答题（P32，5 分，难易度中）标准解答】",
              "text": "**题目**：模型需要关注“症状”与“诊断”的关联。查询向量 **Q（代表“疼痛”）= <code>[2, 1]</code>**，键向量 **K₁（代表“胆囊炎”）= <code>[1, 2]</code>**，**K₂（代表“肺炎”）= <code>[0, 1]</code>**，缩放因子 <code>√d = √2 ≈ 1.414</code>。计算：\n① **点积（原始分数）**：<code>Q·K₁ = 2×1 + 1×2 = 4</code>；<code>Q·K₂ = 2×0 + 1×1 = 1</code>。\n② **缩放（保留 1 位小数）**：<code>4 / 1.414 ≈ 2.8</code>；<code>1 / 1.414 ≈ 0.7</code>。\n③ **判断更关注哪个诊断及原因**：模型会**更关注 K₁（胆囊炎）**。因为 Q 与 K₁ 的原始点积（4）大于与 K₂ 的点积（1），缩放后分数 <code>2.8 > 0.7</code>，经 Softmax 计算注意力权重为 <code>softmax([2.83, 0.71]) ≈ [0.893, 0.107]</code>（约 **89.3%** 权重分给胆囊炎），明显高于肺炎（约 10.7%）；说明“疼痛”关键词的语义向量与“胆囊炎”键向量方向更接近、关联更强（结合医学常识右上腹/腹部疼痛与胆囊炎关联度高，而肺炎主要伴呼吸道症状），自注意力机制据此自动“抓重点”。"
            },
            {
              "type": "p",
              "text": "**多头注意力（P33）**：编码器每层并行包含多个独立注意力头（示例图 **Eight independent attention heads in each encoder layer**，8 个独立注意力头），让模型从不同子空间同时学习不同类型的关联（如症状—部位、病史—用药、时间—严重程度）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、输出端“表达”：LM Head、Softmax 与自回归循环（P31、P34–P37）"
            },
            {
              "type": "p",
              "text": "**语言模型头（LM Head，P34）**：负责将最后一层 **Decoder 输出的隐藏状态（Hidden States）**映射为输出词表的**逻辑值（Logits）**。示例中隐藏状态形状为 **<code>3 × 896</code>**，经 LM Head 输出形状为 **<code>3 × 151936</code>** 的 Logits（取**最后一个位置**的 Logits，如数值示例含 8.6、5.3 等），经 **Softmax 转为全词表概率分布**（示例候选词概率：“我” 0.34(P)，“怎么” 0.10 等），再通过**解码策略（选最大概率的贪婪解码/随机采样等）**预测下一个词元。"
            },
            {
              "type": "p",
              "text": "**Softmax 通用示例（P31）**：当逻辑值 <code>z₁ = 3, z₂ = 1, z₃ = −3</code> 时，代入 <code>softmax(z)_k = e^{z_k} / Σ_{i=1}^n e^{z_i}</code>，得 **<code>y₁ ≈ 0.88，y₂ ≈ 0.12，y₃ ≈ 0.00</code>**（精确值 0.8789、0.1189、0.0022）。"
            },
            {
              "type": "p",
              "text": "**自回归生成机制（P35 原图与原文）**：生成第一个词后，模型将**已生成文本重新作为输入**，重复执行以上全部步骤，**逐词预测**，直到完成（如遇到结束符 <code><EOS></code>）。P35 图示贪婪解码示例：输入“你是谁？”→ 预测“我” → 输入变为“你是谁？我” → 预测“是” → 输入“你是谁？我是” → 预测“大模型” → 输出“我是大模型。”（页下注：忽略 <code><EOS></code> 等特殊处理逻辑，仅以贪婪搜索解码为例）。自回归机制保证了输出在语义和语法上的连贯性。"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "【课内简答题（P36，2 分，难易度难）参考解答】",
              "text": "**题目**：已知输入上下文为“患者男，65 岁，胸痛 3 小时，初步考虑”，回答：\n1. **模型接下来最可能生成的 1–2 个词**：结合 65 岁老年男性、胸痛 3 小时的典型高危心血管症状，最可能生成 **“冠心病”或“急性心肌梗死”**（“心绞痛”等合理冠心病诊断方向亦属合理答案，原题说明“写出合理答案”）。\n2. **自回归输出的核心循环过程**：<code>输入（当前上下文：“…初步考虑”）→ 经 Transformer 计算与 LM Head Softmax 预测概率最高的下一个词元（生成“冠心”等）→ 把该新词元追加拼接回上下文形成新输入（“…初步考虑冠心”）→ 再次输入模型预测再下一个词元</code>；如此“**输入 → 生成 → 再输入 → 再生成**”循环往复，直至生成结束符或完整诊疗分析语句。"
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "医学生必须牢记的“幻觉”警示（P37 原理小结）",
              "text": "① 本质**不是死“算公式”而是“找关联”**——基于海量数据学习到的逻辑关联；② **自注意力机制是“抓重点”的关键**，决定回答针对性；③ 输出逻辑是**“概率最大化”**——说最可能符合需求的话；④ 因此模型可能**“一本正经地胡说”（幻觉）**，因为它只算“概率”，不算“事实”——这是医学生必须警惕的！思考示例：为什么大模型会把“不存在的医学研究”当成依据？正是因为文献题目、作者与结论在语言概率上高度连贯，模型缺乏事实真伪数据库自动校验。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "在大模型“听懂”阶段（P27），从分词得到的 Token ID 到高维向量序列的正确中间步骤是（　）。",
              "options": [
                "直接随机生成一个文字",
                "查询词表返回 Token ID 后，执行 Embedding Lookup（查询向量表）返回对应维度的词向量",
                "先做 CT 图像重建",
                "把 Token ID 直接当小数当作概率输出"
              ],
              "answer": 1,
              "explain": "P27 流程：分词 → 查询词表 → 返回 Token ID → 查询向量表（Embedding Lookup）→ 返回向量（示例维度 896）。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P27",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "自注意力公式 softmax(QK^T / √d_k) V 中，除以 √d_k（如 P30 除以 8）的主要作用是（　）。",
              "options": [
                "让分数变大到无穷大",
                "对原始点积分数进行缩放，防止数值过大使 Softmax 梯度过小/饱和，再经 Softmax 得到归一化权重",
                "替代所有 V 矩阵计算",
                "随机删除一半 Token"
              ],
              "answer": 1,
              "explain": "P30 原图步骤为 Score（112、96）→ Divide by 8（14、12）→ Softmax（0.88、0.12）→ 加权 V 求和。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P28–P30",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "【P32 课内简算改编】已知 Q(疼痛)=[2,1]、K₁(胆囊炎)=[1,2]、K₂(肺炎)=[0,1]，√d≈1.414，下列计算结果正确的是（　）。",
              "options": [
                "原始点积分别为 4 和 1，缩放后约为 2.8 和 0.7，模型更关注 K₁（胆囊炎）",
                "原始点积分别为 1 和 4，更关注肺炎",
                "缩放后分数为 4 和 1，且两者权重相等",
                "点积为 2 和 0，无法判断"
              ],
              "answer": 0,
              "explain": "Q·K₁=2+2=4，Q·K₂=0+1=1；除以 1.414 约得 2.8 与 0.7，K₁ 注意力权重约 89.3% 远高于 K₂，故更关注 K₁。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P32",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "当 LM Head 输出的逻辑值（Logits）为 z=[3, 1, −3] 时，经 Softmax 归一化后的概率向量约为（　）。",
              "options": [
                "[1.0, 0.0, 0.0]",
                "[0.88, 0.12, 0.00]",
                "[0.50, 0.30, 0.20]",
                "[3.0, 1.0, -3.0]"
              ],
              "answer": 1,
              "explain": "P31 原页给出 z₁=3,z₂=1,z₃=−3 → y₁=0.88, y₂=0.12, y₃≈0.00（精确值 0.8789/0.1189/0.0022）。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P31",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于大模型“幻觉”（Hallucination）成因的表述，符合 P37 原理小结的是（　）。",
              "options": [
                "模型内置了绝对真理数据库但故意说错",
                "模型输出遵循“概率最大化”（只算语言概率，不直接核查客观事实），因此可能一本正经地编造看似合理的假文献或假研究",
                "Transformer 完全没有任何关联计算能力",
                "幻觉只出现在数学公式而从不涉及医学文献"
              ],
              "answer": 1,
              "explain": "P37 原文：可能“一本正经地胡说”（幻觉），因为它只算“概率”，不算“事实”——这是医学生必须警惕的。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P37",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "【P36 随堂简答情境】输入上下文“患者男，65 岁，胸痛 3 小时，初步考虑”，自回归模型生成“冠心病”的下一步输入应当是（　）。",
              "options": [
                "丢弃此前所有病史，只输入“冠心病”",
                "将新生成的词元追加到原上下文，形成“患者男，65 岁，胸痛 3 小时，初步考虑冠心病”重新作为输入",
                "把输出改写成图像像素矩阵后清空缓存",
                "停止一切计算输出随机字符串"
              ],
              "answer": 1,
              "explain": "P35 自回归定义：生成第一个词后，将已生成文本（如“你是谁？我”）重新作为输入，重复全部步骤逐词预测直到完成。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P35–P36",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "multiple",
              "stem": "根据 P22–P24 与 P34，下列关于大模型结构与输出描述正确的有（　）。",
              "options": [
                "大模型由海量训练数据“喂大”并由庞大参数量支撑",
                "语言模型头（LM Head）将最后一层隐藏状态映射为与词表大小相同的 Logits 向量",
                "LM Head 输出的 Logits 经 Softmax 转为全词表概率分布",
                "自回归生成逐词进行并保证上下文连贯性",
                "大模型的参数规模与存储知识量完全无关"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P23 指出庞大参数量像“脑细胞”能存储海量知识；E 与课件直接矛盾。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P22–P24",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "按顺序写出大模型自回归生成一段完整医学回答的核心循环步骤（可结合 P35、P36 作答）。",
              "answerPoints": [
                "输入当前上下文 Token 序列（先分词查词表并转为嵌入向量）",
                "Transformer 通过自注意力等层计算当前序列的上下文表示（隐藏状态）",
                "LM Head 将最后一个位置的隐藏状态映射为全词表 Logits，经 Softmax 转为概率分布并按解码策略（如贪婪选最大概率或采样）生成下一个 Token",
                "将新生成 Token 拼接到已生成文本末尾重新作为输入，重复上述过程，直到生成完整内容或结束标记 EOS"
              ],
              "explain": "P34–P36 步骤完整串联。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P34–P36",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "大模型关键技术与提示词技巧：预训练—微调与多模态对齐（CLIP）",
          "summary": "预训练在海量无标签数据上学通用特征解决先验与标签稀缺问题，微调以全面微调或 LoRA/QLoRA 等参数高效微调把“通才”变“专才”；多模态对齐以 CLIP 为代表，通过 N×N 对比学习区分正样本对与负样本对，使模型跨模态“看懂”同一概念。",
          "tags": [
            "提示词黄金法则",
            "预训练",
            "微调",
            "PEFT",
            "LoRA",
            "QLoRA",
            "多模态对齐",
            "CLIP",
            "正样本对负样本对"
          ],
          "source": "《大数据-14-大模型(3).pptx》（第十四章）P38–P51",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-14-大模型(3).pptx》，课件标题标识「第十四章」（标题页见 P4，题名《大模型及其医学应用》），主讲教师：黄东；对应课程教学课次第 14 次「大模型及其医学应用」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P38–P51。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-14-大模型(3).pptx。本知识点正文严格依据该课堂课件整理。 实用技巧 1–2 P38–P40；第 III 部分大模型关键技术（目录页 P5 标为难点）P42–P51：预训练-微调 P42–P46（P45、P46 随堂单选），多模态对齐与 CLIP P47–P50（P50 随堂多选），关键技术总结 P51。CLIP N×N 矩阵图已从渲染原图核对。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、医学生使用大模型的两大实用技巧与提示词黄金法则（P38–P40）"
            },
            {
              "type": "p",
              "text": "**实用技巧 1：记忆、归纳、总结（P38）**三大典型场景：① 辅助知识学习——“用流程图展示心梗的急救流程”；② 辅助病例分析——输入完整病例后提问“请分析病例的诊断思路”；③ 辅助文献处理——上传英文文献摘要，提问“总结这篇文献的核心结论和研究方法”，节省检索时间。"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "实用技巧 2：提问方式详细、准确——提示词黄金法则三要素（P39）",
              "text": "① **明确身份**：开头加“作为临床医学学生，我需要…” 或指定回答者专业角色；② **信息完整**：病例提问必须包含**年龄、病史、检查结果**等关键要素；③ **指定形式**：明确要求“用表格总结”“分点说明”“结合最新指南”等输出格式与依据。"
            },
            {
              "type": "p",
              "text": "**P40 反面示例优化对比**：笼统提问“糖尿病怎么治？” → 优化后提示词：**“作为临床医学学生，我需要为以下糖尿病足病例制定治疗方案，请分‘基础治疗、局部处理、药物治疗’三部分说明，结合最新指南：患者，男，62 岁，2 型糖尿病病史 15 年，血糖控制不佳，近 1 月出现右足第一趾红肿、溃疡，伴疼痛，体温 36.8℃，右足背动脉搏动减弱，ABI 0.6”**。注意此处同时满足了黄金法则三要素（身份角色＋完整年龄/病史/ABI 检查＋三部分结构化格式与指南约束）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、预训练与微调：“通才”如何变成医学“专才”（P42–P46）"
            },
            {
              "type": "table",
              "head": [
                "阶段/方式",
                "定义与数据特点",
                "计算开销与解决问题（P42–P44）"
              ],
              "rows": [
                [
                  "**预训练（Pre-training）**",
                  "预先在**大量（海量无标签）数据**上训练模型以学习**通用特征**；通常是一个**无监督学习**过程（P42 师备注补充），如**屏蔽语言建模（Masked Language Modeling）**预测缺失词、捕获上下文关系，基于 **Transformer 框架**",
                  "**Computationally Demanding（计算量大、成本高）**。解决两大痛点（P42）：**标记数据稀缺性**（专业医学图像/文本标注昂贵耗时，从未标注大语料学通用特征可减少对标注依赖）与**先验知识问题**"
                ],
                [
                  "**全面微调（Full Fine-tuning）**",
                  "在新任务上调整模型的**全部参数**（P37 师备注补充定义）",
                  "需存储并更新全部权重与优化器状态，资源消耗较大"
                ],
                [
                  "**部分/参数高效微调（PEFT，Parameter-Efficient Fine-tuning）**",
                  "仅调整模型的部分参数，如添加可训练适配器（**adapters**）、前缀（prefixes）或微调少量参数；P44 图具体展示 **LoRA**（低秩适配器，16-bit Adapters 挂在 16-bit 冻结 Base Model 旁）与 **QLoRA**（基座模型量化为 **4-bit Transformer**，配合 Paging 页交换降低显存）",
                  "相比全参微调显著降低显存与算力需求；微调（Fine-tuning）整体是在**特定任务的小数据集**上优化性能（**Computationally Inexpensive** 相对预训练而言，P42）"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "info",
              "title": "【课内随堂单选 P45 与 P46（各 1 分）】",
              "text": "① P45：用 **100 万份无标签**的医学典籍、病例报告训练模型，让模型掌握基础医学知识 → 选 **A 预训练**。\n② P46：用 **500 份标注了“糖尿病足治疗方案”**的病例，优化模型在糖尿病足诊疗建议上的准确性 → 选 **B 微调**。判别口诀：看数据是否**大规模无标签通用知识**（预训练）还是**小规模特定任务带标签**（微调）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、多模态对齐（Multimodal Alignment）与 CLIP 对比预训练（P47–P51）"
            },
            {
              "type": "p",
              "text": "**模态对齐定义（P47 原文）**：让模型理解不同模态（如**文本、图像、音频**）的数据**所指代的是同一个概念或语义**。课件举例：文本 **“肺部 CT 显示患有肺结节”**、对应的**胸部 CT 影像**和**语音播报/音频描述**三者底层存储方式差别很大，但经过对齐的模型认识到这三者共享一个非常相似的**核心语义向量空间位置**。"
            },
            {
              "type": "p",
              "text": "**代表算法 CLIP（P48–P49）**：全称 **Contrastive Language-Image Pre-Training（对比语言-图像预训练）**，由 **OpenAI 于 2021 年**提出。架构含 **Text Encoder（文本编码器）**与 **Image Encoder（图像编码器，P41 备注指出预训练阶段 Text Encoder 用 Transformer、Image Encoder 可用 ViT）**，将文本和图像分别编码为特征向量后计算相似度矩阵："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 195\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"195\" fill=\"#f8fafc\"/><defs><marker id=\"bds39-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">CLIP 对比预训练的 N×N 相似度矩阵（P48 原图复刻）</text><rect x=\"20.0\" y=\"42.0\" width=\"311.0\" height=\"139.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"42.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"175.5\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">矩阵规模与正样本对</text><text x=\"33.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 输入 N 对配对好的图像与文本，形成 N×N 相似度矩</text><text x=\"33.0\" y=\"110.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  阵（元素为 I_i · T_j 相似度）</text><text x=\"33.0\" y=\"133.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 对角线位置 (I₁·T₁ … I_N·T_N) 为匹配的图文对</text><text x=\"33.0\" y=\"156.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 正样本对数量 = N 个</text><rect x=\"349.0\" y=\"42.0\" width=\"311.0\" height=\"139.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><rect x=\"349.0\" y=\"42.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"504.5\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">负样本对与训练目标</text><text x=\"362.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 矩阵中同一行/列非对角位置是图像 i 配到其他文本 </text><text x=\"362.0\" y=\"110.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  j 的不匹配组合</text><text x=\"362.0\" y=\"133.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 负样本对数量 = N × (N−1) 个</text><text x=\"362.0\" y=\"156.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 目标：拉近正样本对相似度，推远负样本对相似度</text></svg>",
              "caption": "P48 原图右侧三行结论：N*N 的矩阵、N 个正样本对、N*(N-1) 个负样本对"
            },
            {
              "type": "p",
              "text": "**能力意义（P49）**：CLIP 让图像不再只是一个离散的“标签”，而是能用自然语言描述图像、比较图像，甚至进行**跨模态搜索**（如用文字检索对应病灶影像），真正使 AI“**看懂**”世界。"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "【课内随堂多选（P50，2 分，难易度中）】",
              "text": "**题目**：4 个医学场景，选出属于“模态对齐”应用的选项：\nA. 模型同时接收“肺部 CT 影像”和文本“肺结节 5mm”，能识别两者描述的是同一个病灶 → **正确**（图像与文本跨模态指向同一实体/概念）；\nB. 模型根据文本病历“右上腹疼痛”，生成对应的腹部 B 超检查建议 → 属于文本条件下的推理/生成任务，不是判断两模态指代同一语义的对齐；\nC. 模型将英文医学文献“lung cancer diagnosis”翻译成中文“肺癌诊断” → 属于**文本与文本之间（同一文本模态）**的跨语言翻译，不是文本与图像/波形等不同模态的对齐；\nD. 模型接收“心电图波形图”和文本“窦性心律”，能判断两者指代的是同一种心率状态 → **正确**（波形图模态与文本模态对齐）。\n**参考答案：A、D。**"
            },
            {
              "type": "p",
              "text": "**关键技术一句话总结（P51）**：**预训练与微调：“通才” → “专才”；模态对齐：大模型“看懂”世界。**"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "【P45 随堂单选】用 100 万份无标签的医学典籍、病例报告训练模型，让模型掌握基础医学知识，属于（　）。",
              "options": [
                "预训练",
                "微调",
                "模型部署",
                "临床验证"
              ],
              "answer": 0,
              "explain": "P45 选项 A 预训练、B 微调；海量无标签通用语料学习通用特征对应预训练（P42 定义）。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P42–P45",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "【P46 随堂单选】用 500 份标注了“糖尿病足治疗方案”的病例，优化模型在糖尿病足诊疗建议上的准确性，属于（　）。",
              "options": [
                "预训练",
                "微调",
                "无监督聚类",
                "词表初始化"
              ],
              "answer": 1,
              "explain": "P46 选项 A 预训练、B 微调；特定任务小规模标注数据优化特定能力对应微调（P42 定义）。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P42–P46",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "在参数高效微调（PEFT）中，QLoRA 相比传统 16-bit LoRA 进一步降低显存占用的关键手段是（　）。",
              "options": [
                "把所有训练数据全部删掉",
                "将基座 Transformer 权重量化为 4-bit（4-bit Transformer）并配合适配器微调与 Paging 优化",
                "增加十亿个全连接参数",
                "每次训练都从零重训全部权重"
              ],
              "answer": 1,
              "explain": "P44 对比图展示 Full Finetuning、LoRA（16-bit Adapters）与 QLoRA（4-bit Transformer 基座 + Adapters + Paging）。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P44",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "CLIP（OpenAI, 2021）对比预训练在处理 N 对配对图文数据时，其 N×N 相似度矩阵中负样本对的数量是（　）。",
              "options": [
                "N 个",
                "N×(N−1) 个",
                "N² 个（全部格子）",
                "2N 个"
              ],
              "answer": 1,
              "explain": "P48 原图右侧明确写：N*N 的矩阵、N 个正样本对、N*(N-1) 个负样本对（对角线 N 格为正对，其余为负对）。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P48",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "【P50 随堂多选改编为单选判断】下列哪组场景**都属于** P47–P50 定义的跨模态“模态对齐”应用（　）。",
              "options": [
                "影像 CT 与文本“肺结节 5mm”匹配同一病灶；心电图波形图与文本“窦性心律”指代同一种心率状态",
                "中文文本翻译成英文文本；把文本摘要扩写成另一段文本",
                "纯文本生成一段文字建议；把一句话改写语序",
                "只计算矩阵乘法不接收图像或波形"
              ],
              "answer": 0,
              "explain": "P50 正确选项为 A 和 D，分别对应 CT 影像—文本与心电波形图—文本的跨模态同概念对齐；B/C 属于文本生成或文本内翻译。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P47–P50",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "multiple",
              "stem": "根据 P39 提示词黄金法则，优化医学提问（如 P40 糖尿病足提问）应包含的要素有（　）。",
              "options": [
                "明确身份角色（如“作为临床医学学生…”）",
                "信息完整（年龄、糖尿病病程、溃疡体征、ABI 检查结果等）",
                "指定形式（分基础治疗、局部处理、药物治疗三部分，结合最新指南）",
                "提问越模糊越好，最好只写四个字",
                "故意隐去关键检查结果让模型自由发挥"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P39 三要素为明确身份、信息完整、指定形式；P40 正面示例完整包含三项。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P39–P40",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "预训练主要依赖特定任务的小规模人工标注数据集，而微调通常在海量无标签语料上进行。",
              "answer": false,
              "explain": "恰好说反了。P42 与 P45–P46：预训练在海量无标签数据上学通用特征，微调在特定任务小数据集上优化性能。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P42–P46",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "用一句话概括预训练与微调、模态对齐各自解决的核心问题，并解释为什么医学生使用大模型时不能盲目迷信其输出。",
              "answerPoints": [
                "预训练在海量无标签语料上学习通用特征解决先验知识与标注稀缺问题，微调在特定任务小数据集上把“通才”训练为“专才”；模态对齐让不同模态数据指向同一语义概念，使大模型能跨模态“看懂”医学影像与文本",
                "因为模型输出基于概率最大化而非事实核查，缺乏天然的真实性保证，可能产生幻觉（如编造不存在的医学研究），涉及诊疗决策必须由医生结合指南与临床证据审核"
              ],
              "explain": "P42、P47、P51 与 P37 幻觉警示综合归纳。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P37–P51",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "大模型典型医学应用证据、局限与垂类基础模型演进",
          "summary": "综述证据显示医学 LLM 在 USMLE 等考试问答上可达专家水平，但实体抽取等判别任务上轻量微调模型仍有优势，非预设选项任务表现欠佳且缺乏大规模临床试验；DeepSeek-R1、GPT-5 与多模态模型持续推进推理和会诊能力，医学基础模型沿通用→模态→器官→任务特定分化。",
          "tags": [
            "Nat Rev Bioeng 2025",
            "判别型任务",
            "生成型任务",
            "Med-PaLM 2",
            "DeepSeek-R1 强化学习",
            "DeepSeek 医学评测",
            "GPT-5 多模态推理",
            "基础模型分类"
          ],
          "source": "《大数据-14-大模型(3).pptx》（第十四章）P53–P62",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-14-大模型(3).pptx》，课件标题标识「第十四章」（标题页见 P4，题名《大模型及其医学应用》），主讲教师：黄东；对应课程教学课次第 14 次「大模型及其医学应用」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P53–P62。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-14-大模型(3).pptx。本知识点正文严格依据该课堂课件整理。 第 IV 部分“大模型典型医学应用”：翻转课堂框架 P53（大模型辅助学习/辅助科研/医学应用），Nat Rev Bioeng 2025 综述 P54–P57，DeepSeek-R1 Nature 2025 P58，DeepSeek 医学多任务比较 Nat Med 2025 P59，GPT-5 多模态医学推理 arXiv 评估 P60，基础模型与垂类分层 P61，本章总结 P62。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、医学大语言模型（LLM）的整体证据图景（P54–P57，Nat Rev Bioeng 2025）"
            },
            {
              "type": "p",
              "text": "核心综述来源：Liu, Fenglin 等《Application of large language models in medicine》，***Nature Reviews Bioengineering*, 2025, 3:445–464**（doi: <code>10.1038/s44222-025-00279-5</code>，P54–P56）。课件摘录的关键结论（P54 原文）："
            },
            {
              "type": "list",
              "items": [
                "**参数规模跨度大（P54–P55）**：现有医学 LLM 参数数量从 **1.1 亿（110M）到 5200 亿（520B）**不等（P55 图含 GPT-4 unknown、MedPaLM 540B、GPT-3 175B、MedPaLM 2、PMC-LLaMA、Huatuo、BioGPT、BERT 等）。主要通过不同来源大规模**医学语料库的预训练、微调和提示（prompting）**开发。",
                "**擅长考试问答，但临床任务不全面（P54）**：其表现主要基于**考试式的问答任务**评估；结合微调和提示方法，LLM 可以取得**与专家相当甚至更好**的成绩（P56 指出 **GPT-4 在 USMLE、PubMedQA、MedMCQA 等复杂问答任务准确率与人类专家相当甚至略有领先**，P57 展示 GPT-4 + Medprompt、Med-Gemini、Med-PaLM2 等在 MedQA 上的演进曲线超越部分基线并逼近/超过 Human expert 参考线）。",
                "**判别型任务轻量微调模型仍占优（P56）**：在**实体抽取、关系抽取、医学文本分类、信息检索**等**判别型（discriminative）任务**中，经过专门**微调的轻量化模型仍占据优势**（指标含 Acc、F1、NDCG@10、ROUGE-1 等）。",
                "**真实临床落地三大短板（P54）**：① LLM 在**没有预设选项的非问答任务中表现不佳**，需进一步改进才能融入真正的临床决策过程；② 医学 LLM 正适应各种临床应用，但**仍然缺乏大规模的临床试验**；③ 需要**减轻幻觉**，建立可靠的**数据、基准和指标**，并通过**跨学科合作解决道德、安全和监管问题**。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、推理大模型与新一代多模态模型医学评测（P58–P60）"
            },
            {
              "type": "table",
              "head": [
                "研究文献",
                "模型与试验设计",
                "课件给出的核心结果"
              ],
              "rows": [
                [
                  "**DeepSeek-R1**（*Nature* 645, 633–638, **2025**，doi: <code>10.1038/s41586-025-09422-z</code>，P58）",
                  "论文题：*DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning*",
                  "通过**强化学习（Reinforcement Learning）**激励模型自我改进推理能力（推理链训练范式）"
                ],
                [
                  "**DeepSeek 医学多任务比较试验**（*Nat Med*. 2025 Aug;31(8):2550–2555，doi: <code>10.1038/s41591-025-03726-3</code>，P59）",
                  "在统一 **Azure 平台**部署调用三款模型确保公平：**DeepSeek-R1（671B，上下文 128K）、ChatGPT-o1（上下文 128K）、Llama 3.1-405B（405B，128K）**；测试 USMLE、文本病例（NEJM/BMJ 鉴别诊断与管理）、RECIST 1.1 分类、影像报告汇总等",
                  "① **DeepSeek 提供的诊断推理步骤被认为比 ChatGPT 和 Llama 3.1-405B 提供的步骤更准确**；② 但 **DeepSeek-R1 提供的汇总成像报告的整体质量低于 ChatGPT-o1 提供的报告**——提示推理强不等于所有临床写作子任务都最强"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**GPT-5 多模态医学推理评估（arXiv:2508.08224，《Capabilities of GPT-5 on Multimodal Medical Reasoning》，P60）**："
            },
            {
              "type": "list",
              "items": [
                "**能力定位**：系统评估 GPT-5 在文本问答和视觉问答任务中的**零样本链式思维（zero-shot CoT）推理**性能，展现多模态医学推理显著优势。",
                "**数据集与评估方法**：使用 **MedQA、MMLU、USMLE 自我评估、MedXpertQA** 等数据集；通过**标准化数据分割与提示设计**确保评估的一致性和可重复性，减少提示工程和数据集特异性干扰。",
                "**显著结果**：GPT-5 在多个基准表现突出，特别是在 **MedXpertQA MM**（多模态专业医学问答）上，**推理（reasoning）和理解（understanding）得分分别提高了 29.26% 和 26.18%**，显著超越人类专家基线。",
                "**临床前景定位**：有潜力作为**临床决策支持系统（CDSS）的可靠核心组件**，整合复杂文本和视觉信息流并生成有充分理由的建议（注意：评估结果仍属基准研究，真实临床部署仍需前瞻性验证与监管审批）。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、基础模型与医学大模型概念辨析及垂类分层（P61）"
            },
            {
              "type": "table",
              "head": [
                "概念",
                "定义（P61 原文）",
                "二者关系"
              ],
              "rows": [
                [
                  "**基础模型（Foundation Model）**",
                  "是一个**类别/范式**，指通过在大规模数据上预训练、能够适应广泛下游任务的模型范式；**它不一定非要“巨大”**",
                  "**大模型是基础模型的一个子集**——特指参数规模极大（通常达到数十亿、数万亿）、计算成本极高的基础模型"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**医学领域演进路径（P61 原图）**：**从通用领域 → 医学领域 → 诊疗领域 → 特定器官或医学影像的垂类领域**。对应架构层级为 **Vision Foundation Model → Medical Foundation Models → Modality-specific Foundation Models（特定模态如 CT/病理）→ Organ-specific Foundation Models（特定器官如肺/脑）→ Task-specific Foundation Models（特定任务如结节分割分级）**（引 Zhang S., Metaxas D., *Med Image Anal* 2024;91:102996）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、本章内容总结（P62 原文复习框架）"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "P62 课堂复习四大抓手",
              "text": "① 大模型的**发展：从单模态 → 多模态**；② 大模型的**理论框架：输入 → 计算 → 输出**，核心是 **Transformer 的计算过程**；③ 大模型的**关键技术：预训练—微调、模态对齐—CLIP 算法**；④ 大模型的**典型医学应用与证据/局限**（Nat Rev Bioeng 综述、推理大模型评测、垂类基础模型）。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "根据 Nat Rev Bioeng 2025 综述（P54、P56），医学大语言模型在下列哪类任务上仍存在明显短板或不及专门微调的轻量模型（　）。",
              "options": [
                "USMLE 有选项医学考试问答",
                "没有预设选项的非问答真实临床决策任务，以及实体抽取、关系抽取等判别型任务（轻量微调模型仍占优）",
                "PubMedQA 文献问答",
                "MedMCQA 考试题"
              ],
              "answer": 1,
              "explain": "P54 指出无预设选项的非问答任务表现不佳；P56 指出实体抽取、关系抽取、文本分类、信息检索等判别任务中专门微调的轻量化模型仍占优势。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P54–P56",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 *Nature Medicine* 2025 对 DeepSeek-R1、ChatGPT-o1 与 Llama 3.1-405B 的统一平台医学比较中（P59），下列结论正确的是（　）。",
              "options": [
                "DeepSeek-R1 所有指标都完胜其他两款模型",
                "DeepSeek 的诊断推理步骤被认为更准确，但 DeepSeek-R1 汇总成像报告的整体质量低于 ChatGPT-o1 的报告",
                "DeepSeek-R1 参数量为 405B，ChatGPT-o1 为 671B",
                "试验未统一运行平台"
              ],
              "answer": 1,
              "explain": "P59 原文两点结论：推理步骤 DeepSeek 更准确；汇总成像报告整体质量 DeepSeek-R1 低于 ChatGPT-o1。P59 表：DeepSeek-R1 671B，Llama3.1-405B 405B，均 128K 上下文。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P59",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "DeepSeek-R1 在 *Nature* 2025 发表的核心论文标题表明其激励模型推理能力提升的主要技术是（　）。",
              "options": [
                "强化学习（reinforcement learning）",
                "人工逐条手写全部推理规则",
                "灰度共生矩阵",
                "随机抽样不做训练"
              ],
              "answer": 0,
              "explain": "P58 论文标题：DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P58",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "关于“基础模型（Foundation Model）”与“大模型”的关系（P61），正确的说法是（　）。",
              "options": [
                "大模型包含所有基础模型，基础模型参数必须超过一万亿",
                "大模型是基础模型的一个子集；基础模型强调大规模预训练且适应广泛下游任务的范式，不一定非要“巨大”",
                "两者是完全对立毫无交集的概念",
                "基础模型只能处理图像"
              ],
              "answer": 1,
              "explain": "P61 原文：基础模型是类别/范式，不一定非要巨大；大模型是基础模型的子集，特指参数规模极大、计算成本极高的基础模型。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P61",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "P60 对 GPT-5 多模态医学推理的评估中，在 MedXpertQA MM 上得分提升的两项维度及幅度是（　）。",
              "options": [
                "推理和理解分别提高 29.26% 和 26.18%",
                "纯速度提高 100% 和 200%",
                "影像重建精度提高 1% 和 2%",
                "编码压缩率提高 50%"
              ],
              "answer": 0,
              "explain": "P60 原文：特别是在 MedXpertQA MM 上，推理和理解得分分别提高了 29.26% 和 26.18%，显著超越人类专家。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P60",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "医学垂类基础模型的分层演进（P61）包括下列哪些层级（　）。",
              "options": [
                "Medical Foundation Models（医学基础模型）",
                "Modality-specific（特定模态，如影像模态）基础模型",
                "Organ-specific（特定器官）基础模型",
                "Task-specific（特定任务）基础模型",
                "完全无训练的随机矩阵层"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P61 右侧递进框：Vision Foundation Model → Medical Foundation Models → Modality-specific → Organ-specific → Task-specific Foundation Models。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P61",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "P54 综述指出推动大模型与真实临床实践融合所需解决的问题包括（　）。",
              "options": [
                "减轻幻觉",
                "建立可靠的数据、基准和指标",
                "通过跨学科合作解决道德、安全和监管问题",
                "开展大规模临床试验并改善非预设选项任务能力",
                "隐瞒模型全部误差并跳过临床验证"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P54 最后两句完整对应 A–D；E 项违背患者安全与循证原则。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P54",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "为什么医学大模型在 USMLE 等考试选择题上接近甚至超过人类专家，却不能直接不受监督地独立做临床决策（至少答出课件中 3 点依据）？",
              "answerPoints": [
                "考试评估多为有预设选项的问答任务，而课件指出 LLM 在没有预设选项的非问答真实临床任务中表现不佳，真实患者病情开放复杂",
                "模型基于概率最大化生成语言，存在幻觉风险，可能编造不存在的医学研究或指南依据",
                "临床落地仍缺乏大规模前瞻性临床试验证据，且涉及算法偏见、责任归属、患者隐私与监管审批等未解决伦理与法规问题"
              ],
              "explain": "综合 P37、P54 原文要点。",
              "source": "《大数据-14-大模型(3).pptx》（第十四章）P37–P54",
              "freq": "中频",
              "level": "重点"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c15",
      "title": "第15章 具身智能",
      "desc": "依据刘洋老师课堂课件《具身智能》（封面第15章，P4）整理：涵盖具身智能定义/三要素/三学派、三阶段发展史、多模态大模型与世界模型实现之“道”、机器人硬件之“器”与挑战、医学临床与虚拟神经科学研究。",
      "knowledge": [
        {
          "title": "具身智能基础理论：定义、涌现、核心三要素与 AI 三大学派",
          "summary": "具身智能强调智能离不开身体、环境与实时交互，能够通过主动感知与认知物理世界做出符合人类预期的行为响应；核心三要素为感知、决策、行动，属于行为主义研究范畴并兼具连接主义与符号主义方法。",
          "tags": [
            "具身智能",
            "离身智能",
            "涌现",
            "约翰霍兰德",
            "感知决策行动",
            "符号主义",
            "连接主义",
            "行为主义",
            "强化学习"
          ],
          "source": "《大数据-15-具身智能(2).pptx》（第15章）P1–P3、P5–P17、P66",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-15-具身智能(2).pptx》，课件标题标识「第15章」（标题页见 P4，题名《具身智能》），主讲教师：刘洋；对应课程教学课次第 15 次「具身智能」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P1–P17。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-15-具身智能(2).pptx。本知识点正文严格依据该课堂课件整理。 导入思考与三大问题 P1–P3；第 I 部分“具身智能基础理论”（目录页 P5 标为重点）P6–P17：课堂摸笔小游戏 P6，随堂单选 P7，身体-环境-智能关系 P8，涌现概念 P9，定义 P11，跨学科基础 P12，核心三要素 P13，三大学派与行为主义关系 P14–P17。封面标识“第15章具身智能”在 P4，主讲刘洋，课程名《医学大数据与人工智能（基础）》。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、为什么需要具身智能：离身之困与摸笔游戏（P1–P8）"
            },
            {
              "type": "p",
              "text": "**核心命题（P1–P2）**：“**智能从来都不是大脑的独角戏，须通过与环境的实时交互来实现。**”理论上，**离身智能（Disembodied AI）**（如只处理纯文本/符号、没有物理身体与感官执行器的 AI）“永远无法理解物理世界的真实意义，哪怕是最基本的交互过程”。本讲聚焦三大问题（P3，重点/难点标注）：① 什么是具身智能（**重点**）？② 它和离身智能及传统机器人技术有何不同（**难点**）？③ 在医学与临床方面有怎样的应用前景？"
            },
            {
              "type": "p",
              "text": "**课堂小游戏（P6–P8）**：Step 1 左右交换座位 → Step 2 闭眼，左顺右逆转 2 圈 → Step 3 摸到桌上的笔。"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "【课内随堂单选（P7，1 分，难易度中）】",
              "text": "**题目**：无论是否成功摸到笔，刚才你经历了怎样的过程？\n选项：A 感知事物→认知环境→决策行动；B 感知环境→认知事物→决策行动；C 决策行动→认知环境→感知环境；D 感知环境→决策行动→认知事物。\n**参考答案：B**。闭眼旋转后身体失去方位参照，首先通过视觉/触觉/前庭觉**感知环境**（我在哪、空间方位如何），进而**认知事物**（辨认桌子与目标笔的位置和属性），最后**决策并实施行动**（迈步、伸手、抓握）。这一过程直观体现了 P8“**身体 — 环境 — 智能**”三者不可分割：智能不是孤立存在，而是身体作用于环境并在反馈中涌现的能力。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、哲学与复杂性科学基础：“涌现”现象（P9）"
            },
            {
              "type": "p",
              "text": "“涌现”理论主要奠基人**约翰·霍兰德（John Holland）**在《涌现：从混沌到秩序》中描述：蚂蚁社群、神经网络、免疫系统、互联网乃至世界经济中，**一个过程的整体行为远比构成它的部分复杂**，即可称为涌现。课件定义：通常指系统中**个体间预设的简单互动行为所造就的无法预知的复杂样态**的现象。**简而言之：小个体组成整体，整体属性却不同于个体累加之和——涌现是由简生繁的过程**。参考 PNAS 2025 Jan 7;122(1):e2414274121 与 Dai N. 等 *The Innovation* 2025;6(2):100752（IF 25.7）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、具身智能权威定义、跨学科属性与核心三要素"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "具身智能定义（P11 原文，必背，Dai N. et al., Innovation 2025）",
              "text": "**具身智能（Embodied Intelligence / AI）是指能够通过主动感知与认知物理世界，并做出符合人类预期行为响应的 AI 系统。它超越了被动数据处理，强调在环境中的自主交互与学习。**"
            },
            {
              "type": "p",
              "text": "**多学科交叉属性（P12）**：融合**认知科学与语言学、人工智能与机器人、心理学、神经科学**四大领域，共同研究**记忆、语言、感知、推理、社会认知、决策、情感、自我调节**等心智能力在具身交互中的实现。"
            },
            {
              "type": "p",
              "text": "**核心三要素（P13 原图）**：**感知（Perception）→ 决策（Decision-making）→ 行动（Action）**，并在环境反馈下形成闭环。支撑算法工具箱横跨 <code>CNN、DNN、RNN、LSTM、ViT、Transformer、VLM（视觉语言模型）、LLM（大语言模型）</code>。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、具身智能与 AI 三大学派的关系（P14–P17，本章重点逻辑）"
            },
            {
              "type": "table",
              "head": [
                "学派",
                "核心主张（P15–P16 及师备注）",
                "典型方法/代表"
              ],
              "rows": [
                [
                  "**符号主义（Symbolism）**",
                  "认为智能源于**符号、逻辑规则与知识推理**（费根鲍姆知识工程传统）",
                  "逻辑规则算法、专家系统、NLP 中的符号/语义推理"
                ],
                [
                  "**连接主义（Connectionism）**",
                  "模拟生物神经元网络连接，通过数据训练形成模式识别表征",
                  "神经网络、深度学习；在具身智能中提供 **CV（计算机视觉）**等感知方法"
                ],
                [
                  "**行为主义（Behaviorism）**",
                  "智能是与环境互动中**“做”出来的结果**，而非预设规则或内部表征；强调**行为与反馈**研究，通过训练和奖惩机制实现学习与进化",
                  "代表方法是**强化学习（RL）**：智能体在与环境的交互中通过奖励与惩罚不断优化策略，在游戏（如 **AlphaGo**）和机器人控制领域进展显著；1991 年 **Rodney Brooks**“包容架构”主张无需复杂内部表征，只需“**感知→行动**”闭环快速响应环境"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "三者关系一句话总结（P17 原图结论，高频考点）",
              "text": "**具身智能属于行为主义研究范畴，兼具连接主义（CV）与（或）符号主义（NLP）的核心方法。** 三者交汇构成“CV/NLP 提供感知与语言理解、行为主义强化学习提供交互行动策略”的融合范式（课件举例 MIT 早期六足机器人、2024.8.22 北京人形机器人创新中心“天工机器人 1.2”等硬件载体）。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "【P7 随堂情境】课堂“闭眼转圈后摸笔”小游戏体现了具身智能中哪一典型过程（　）。",
              "options": [
                "感知环境 → 认知事物 → 决策行动",
                "决策行动 → 认知环境 → 感知环境",
                "只做纯符号逻辑推理而无需感知",
                "先行动后感知再决定目标"
              ],
              "answer": 0,
              "explain": "P7 选项 A 感知事物→认知环境→决策行动，B 感知环境→认知事物→决策行动；旋转迷失方位后先感知环境、认知目标事物，再决策行动（对应 B）。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P6–P7",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "下列对具身智能（Embodied AI）定义的表述最准确的是（　）。",
              "options": [
                "只处理文本与数学公式、完全不需要物理交互的模型",
                "能够通过主动感知与认知物理世界，并做出符合人类预期行为响应的 AI 系统，超越被动数据处理，强调在环境中的自主交互与学习",
                "只要预先写入固定程序就永不改变的传统机械臂",
                "纯粹模拟人脑切片结构的静态生物模型"
              ],
              "answer": 1,
              "explain": "P11 定义原文（引 Dai N. et al., Innovation 2025）。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P11",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 AI 三大学派中，具身智能所属的主要研究范畴以及兼具的两类方法是（　）。",
              "options": [
                "纯符号主义范畴，与连接主义和行为主义完全无关",
                "属于行为主义研究范畴，兼具连接主义（CV）与（或）符号主义（NLP）的核心方法",
                "只属于连接主义，排斥强化学习与语言理解",
                "属于行为主义但绝不使用神经网络"
              ],
              "answer": 1,
              "explain": "P17 原图原句：“具身智能属于行为主义研究范畴，兼具连接主义(CV)与（或）符号主义(NLP)的核心方法”。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P15–P17",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "约翰·霍兰德阐述的“涌现”现象，其核心含义是（　）。",
              "options": [
                "整体行为简单等于个体行为直接相加",
                "个体间简单互动造就无法预知的复杂样态，整体属性不同于个体属性累加之和（由简生繁）",
                "个体能力越大整体一定越复杂",
                "系统内部完全没有任何相互作用"
              ],
              "answer": 1,
              "explain": "P9 原文：“小个体组成整体，整体属性却不同于个体累加之和。涌现是由简生繁的过程”，例子含蚁群、神经网络、免疫系统、互联网。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P9",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "行为主义学派认为智能源于与环境互动中的“做”和反馈，其主要代表性学习范式是（　）。",
              "options": [
                "强化学习（通过奖励与惩罚机制优化策略，如 AlphaGo 与机器人控制）",
                "纯粹的几何作图",
                "静态手工查表规则",
                "无需反馈的被动文件归档"
              ],
              "answer": 0,
              "explain": "P15–P16 原文：行为主义将智能视为“做”出来的结果，主要代表是强化学习，通过奖励与惩罚机制在交互中优化策略。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P15–P16",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "具身智能核心三要素及支撑模型对应正确的有（　）。",
              "options": [
                "感知（可借助 CNN、ViT 等视觉网络）",
                "决策（可借助强化学习与 LLM/VLM 推理）",
                "行动（通过执行机构对环境施加动作）",
                "核心三要素为“感知、决策、行动”",
                "核心三要素是“电费、房租、工资”"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P13 明确核心三要素为感知、决策、行动，并列出 CNN/DNN/RNN/LSTM/ViT/Transformer/VLM/LLM 等技术支撑。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P13",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "离身智能的英文为 ____ AI；具身智能的英文为 ____ AI（或 Embodied Intelligence）。",
              "answerPoints": [
                "第 1 空：Disembodied",
                "第 2 空：Embodied"
              ],
              "explain": "P2 出现 Disembodied AI，P11 出现 Embodied Intelligence/AI。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P2–P11",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "Brooks 1991 年“包容架构”强调智能体无需复杂内部表征，只需通过“感知→行动”闭环快速响应环境变化，这为具身智能奠定了行为主义理论基础。",
              "answer": true,
              "explain": "P16 师备注与 P31 正文一致：Brooks 反对复杂内部表征，主张感知-行动直接耦合与包容架构。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P16–P31",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述具身智能与离身智能的根本差异，并解释“智能不是大脑的独角戏”的含义。",
              "answerPoints": [
                "离身智能仅在抽象符号或数据空间处理信息（如纯文本大模型），缺乏物理身体、传感器和执行器与真实世界交互，难以理解重力、摩擦、力度等物理意义",
                "具身智能拥有（或模拟）物理身体，在“身体—环境—智能”闭环中通过主动感知获取反馈、做出决策并执行动作改变环境",
                "真实智能不仅依赖内部计算（大脑），还依赖身体形态结构与环境耦合共同塑造，在交互反馈中涌现认知与行为能力"
              ],
              "explain": "依据 P1–P2、P8、P11 归纳。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P1–P11",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "具身智能发展历程：三阶段演进、符号/连接/行为关键节点与 AI 三支柱",
          "summary": "按中国信通院《具身智能发展报告（2024年）》划分为早期萌芽（1950s–1990s）、技术积累（1990s–2020s）与技术突破（2022 至今）三阶段；需掌握 DENDRAL、感知机异或困境、BP 算法、Brooks、ImageNet 等关键节点。",
          "tags": [
            "具身智能发展报告2024",
            "DENDRAL",
            "感知机XOR",
            "XCON",
            "BP反向传播",
            "Brooks 1991",
            "ImageNet ILSVRC",
            "人形机器人"
          ],
          "source": "《大数据-15-具身智能(2).pptx》（第15章）P19–P34",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-15-具身智能(2).pptx》，课件标题标识「第15章」（标题页见 P4，题名《具身智能》），主讲教师：刘洋；对应课程教学课次第 15 次「具身智能」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P19–P34。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-15-具身智能(2).pptx。本知识点正文严格依据该课堂课件整理。 第 II 部分“具身智能发展历程”P19–P34：主时间线引中国信通院联合发布《具身智能发展报告（2024年）》（P19/P22/P26/P30/P32–P34 同一底图按阶段聚焦与 PDF 补充文本核对），知识工程与 DENDRAL P20–P21，Minsky 与感知机危机 P23，BP 网络 P24，早期机器人 P25–P26，AI 三支柱 P27，ILSVRC 错误率曲线 P28–P29，Brooks 里程碑论文 P31。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、中国信通院三阶段划分总览（P19、P22 大图）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 305\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"305\" fill=\"#f8fafc\"/><defs><marker id=\"bds40-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">具身智能发展三阶段（中国信通院《具身智能发展报告（2024年）》）</text><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"249.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"50.0\" rx=\"9\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.7\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">早期萌芽阶段（1950s–1990s</text><text x=\"120.7\" y=\"81.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">）</text><text x=\"33.0\" y=\"112.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 三大学派激烈争论分立，尚未形</text><text x=\"33.0\" y=\"129.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  成成熟智能理论</text><text x=\"33.0\" y=\"152.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 以符号主义逻辑规则算法用于机</text><text x=\"33.0\" y=\"169.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  器人</text><text x=\"33.0\" y=\"192.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• “逻辑规则算法 + 机器人”的早</text><text x=\"33.0\" y=\"209.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  期实验性尝试</text><text x=\"33.0\" y=\"232.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 代表：Shakey (1968)、WABOT-</text><text x=\"33.0\" y=\"249.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  1 (1973)</text><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"249.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"50.0\" rx=\"9\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">技术积累阶段（1990s–2020s</text><text x=\"340.0\" y=\"81.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">）</text><text x=\"252.3\" y=\"112.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 行为主义完善：强调身体是心智</text><text x=\"252.3\" y=\"129.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  的基础</text><text x=\"252.3\" y=\"152.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 仿生机器人模仿生物感官与运动</text><text x=\"252.3\" y=\"169.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  ，AI+机器人范式主流</text><text x=\"252.3\" y=\"192.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 深度学习、强化学习广泛应用，</text><text x=\"252.3\" y=\"209.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  算力与传感器突破</text><text x=\"252.3\" y=\"232.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 代表：爱宝机器狗 (1999)、Roo</text><text x=\"252.3\" y=\"249.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  mba (2002)、谷歌 Prius 自动</text><text x=\"252.3\" y=\"266.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  驾驶 (2009)、Kismet/Genghis</text><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"249.0\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.5\"/><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"31.0\" rx=\"9\" fill=\"#b45309\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"559.3\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">技术突破阶段（2022 至今）</text><text x=\"471.7\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 大模型技术突破推动通用人工智</text><text x=\"471.7\" y=\"110.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  能研究</text><text x=\"471.7\" y=\"133.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 具身智能打开 AI 从数字世界走</text><text x=\"471.7\" y=\"150.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  向物理世界窗口</text><text x=\"471.7\" y=\"173.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 人形机器人集中爆发，赋予实体</text><text x=\"471.7\" y=\"190.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  通用智能执行任务</text><text x=\"471.7\" y=\"213.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 代表：Figure×OpenAI、Apptro</text><text x=\"471.7\" y=\"230.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  nik Apollo、Unitree H1/Go2、</text><text x=\"471.7\" y=\"247.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  Mobile ALOHA 2、傅利叶 GR-1</text></svg>",
              "caption": "依据 P19 底图与 P26/P32/P33 PDF 补充文字整理"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、早期萌芽阶段细分时间轴与知识工程、神经网络史（P20–P26 PDF 补充图核对）"
            },
            {
              "type": "table",
              "head": [
                "年份",
                "事件与意义（P20–P26 原生/PDF 文本核对）"
              ],
              "rows": [
                [
                  "**1950 / 1956**",
                  "1950 **图灵论文**《Computing Machinery and Intelligence》已指出**离身和具身两种人工智能形式**；1956 达特茅斯会议（AI 奠基人 McCarthy、Minsky、Shannon 等合影 P23）与**逻辑理论家（Logic Theorist）**，符号主义主导早期 AI 发展"
                ],
                [
                  "**1957 / 1959**",
                  "1957 **感知机（Perceptron）**提出（Rosenblatt）；1959 **通用问题求解器（General Problem Solver）**"
                ],
                [
                  "**1965–1968 DENDRAL**（P21）",
                  "费根鲍姆（Edward Feigenbaum）与**卡尔·杰拉西（Carl Djerassi）、李德伯格（Joshua Lederberg）**合作：**根据给定有机化合物分子式和质谱图，从几千种可能分子结构中挑选出正确结构**（输入数据+化学知识+算法 → 输出化学结构），验证了知识工程理论正确性，为专家系统软件发展开辟道路"
                ],
                [
                  "**1968 / 1973**",
                  "1968 **斯坦福研究院（SRI）人工智能中心**研制世界上第一台移动机器人 **Shakey**（装有电视摄像机、测距仪、碰撞检测、驱动轮等，P25 结构图）；1973 **日本早稻田大学**研发会对话的人形机器人 **WABOT-1**（1984 年后续 WABOT-2）"
                ],
                [
                  "**1969 感知机危机**（P23）",
                  "**Marvin Minsky 与 Seymour Papert**发表《感知机（Perceptrons: An Introduction to Computational Geometry）》明确指出**单层感知机无法解决 XOR（异或）问题**；Rosenblatt 团队军方项目被停、经费削减、学生转方向，Frank Rosenblatt（1928–1971）猝然离世"
                ],
                [
                  "**1980 / 1986**",
                  "1980 **XCON 专家系统**展现商业价值（为迪吉多 DEC 公司节省 **4000 万美元**）；**1986 反向传播算法（BP）**——Rumelhart, Hinton & Williams 发表 *Learning representations by back-propagating errors*（*Nature* 323:533–536，P24），误差沿梯度反向传播训练多层前向网络（前向预测→计算误差→反向传播修正），克服单层感知机非线性局限"
                ],
                [
                  "**1986–1991 Brooks 转折**（P26、P31）",
                  "1986 Rodney Brooks 提出通过感知和动作驱动的环境交互设计智能机器；1990 MIT 制作仿人头部交互机器人 **Kismet**，1991 六腿自主行走机器人 **Genghis**；**1991 Brooks 在 *Artificial Intelligence* 47(1–3):139–159 发表《Intelligence without representation》（无表征的智能）**，反对主流“感觉-建模-计划-行动”框架，主张智能无需复杂内部表征只需“感知→行动”，提出**包容架构（Subsumption architecture）**提高环境适应性与鲁棒性"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、技术积累阶段：AI 三根支柱与深度学习驱动（P27–P29）"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "AI 领域的三根支柱（P27 原图）",
              "text": "**Algorithms（算法）＋ Computing power（算力）＋ Data（数据）**。三者协同进步支撑了深度学习的爆发（代表科学家 LeCun、Hinton、Bengio 深度学习三巨头）。"
            },
            {
              "type": "p",
              "text": "**ImageNet 与 ILSVRC 竞赛（P28–P29）**：**2010 年李飞飞（Fei-Fei Li）**发起 ILSVRC（ImageNet Large Scale Visual Recognition Challenges）大规模视觉识别挑战赛，助推计算机视觉飞速发展。Top-5 分类错误率曲线：早期特征工程方法约 **28%（2010）、26%（2011）** → **2012 年 AlexNet（卷积神经网络）骤降至 16.4%** → ZFNet **11.7%**、GoogLeNet/VGG **6.7%** 等 → **2015 年 ResNet 降至 3.5% 并继续到 3% / 2.3%**，低于图中人类水平参考线（约 5%，较特征工程时代累计**下降约 10 个百分点以上**）。深度视觉突破使具身机器人真正“看见环境”，结合强化学习实现更灵活运动控制（Kismet、Genghis、AIBO 1999、Roomba 2002、Google Prius 2009 等均落在此阶段）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、技术突破阶段与大模型具身里程碑补充（P19 师备注与 P20）"
            },
            {
              "type": "p",
              "text": "2022 年后大模型让人工智能开始关注通用人工智能（AGI），“如何为各种物体实体赋予通用智能、让其像人类一样执行任务”成为核心目标，人形机器人、四足机器狗、灵巧手与家务机器人集中爆发（如 **Unitree Go2、Unitree H1、Mobile ALOHA 2** 等）。"
            },
            {
              "type": "p",
              "text": "**P20 师备注补充的具身大模型演进链（极佳复习素材）**：从早期语言与行动关联的 **SayCan（2022）**、通用智能体 **GATO**、**RT-1**，到直接端到端控制的 **PaLM-E、RT-2**，再到支持开源和跨机器人的 **OpenVLA、Octo**，核心趋势是**模型越来越通用、能力越来越强、与物理世界的交互越来越直接和紧密**。而具身智能的终极目标呼应 P27 师备注：**2023 年 Nature 子刊由 Bengio、LeCun 等联名提出下一代 AI 挑战是通过“具身图灵测试”**，复现生物体感觉运动能力。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "根据 DENDRAL 系统（P21）的工作原理，它的输入与输出分别是（　）。",
              "options": [
                "输入心电波形，输出心脏病诊断",
                "根据有机化合物的分子式和质谱图，从几千种可能分子结构中挑选出正确的分子结构",
                "输入语音，输出机器人行走轨迹",
                "输入 CT 图像，输出肺部结节坐标"
              ],
              "answer": 1,
              "explain": "P21 原文：DENDRAL（1965–1968）由杰拉西、费根鲍姆、李德伯格等研究，输入数据+化学知识+算法，输出正确化学结构。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P21",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "1969 年 Minsky 与 Papert 在《感知机》一书中对当时单层感知机热潮的致命批评是（　）。",
              "options": [
                "感知机计算速度太快无法散热",
                "单层感知机存在认知陷阱，无法解决 XOR（异或）非线性可分问题",
                "感知机不能做任何矩阵乘法",
                "感知机只能识别黑白照片不能识别彩色"
              ],
              "answer": 1,
              "explain": "P23 与 P26 PDF 时间轴：1969 感知机无法解决异或（XOR）问题；随后军方项目停、经费砍。1986 年 BP 算法重新激活多层神经网络训练。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P23–P26",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "Rodney Brooks 于 1991 年发表的里程碑论文《Intelligence without representation》核心观点是（　）。",
              "options": [
                "智能必须依赖极其庞大精确的符号内部世界模型",
                "智能完全可以不需要复杂的内部表征，只需“感知→行动”耦合即可适应环境",
                "机器人只能通过事先硬编码执行固定轨迹",
                "行为主义应当彻底退出机器人研究"
              ],
              "answer": 1,
              "explain": "P31：Brooks 认为智能完全可以不需要复杂内部表征，只需感知→行动；包容架构使机器人快速响应环境变化，具更强适应性与鲁棒性。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P31",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "使深度学习在 ILSVRC 图像识别 Top-5 错误率从约 26% 骤降至 16.4% 的标志性年份与模型是（　）。",
              "options": [
                "2012 年 AlexNet（卷积神经网络）",
                "1980 年 XCON",
                "1968 年 Shakey",
                "1999 年爱宝机器狗"
              ],
              "answer": 0,
              "explain": "P28–P29：2010 李飞飞举办 ILSVRC；错误率 2010 28%、2011 26%，2012 AlexNet 16.4%，之后 ZFNet 11.7%、GoogLeNet 6.7%、ResNet 3.5%。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P28–P29",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "支撑人工智能（含具身智能）快速发展的“三根支柱”在 P27 中是（　）。",
              "options": [
                "算法（Algorithms）、算力（Computing power）、数据（Data）",
                "资金、广告、宣传",
                "芯片制造、屏幕显示、外壳塑料",
                "语文、数学、外语"
              ],
              "answer": 0,
              "explain": "P27 原图三栏：Algorithms、Computing power、Data。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P27",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "下列属于中国信通院《具身智能发展报告（2024年）》所划分三阶段的有（　）。",
              "options": [
                "早期萌芽阶段（1950s–1990s）",
                "技术积累阶段（1990s–2020s）",
                "技术突破阶段（2022–至今）",
                "蒸汽时代（1780s–1850s）",
                "电路发明阶段（1600s）"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P19 底图三阶段年份与名称明确：早期萌芽 1950s–1990s、技术积累 1990s–2020s、技术突破 2022–至今。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P19",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "Shakey 是 1973 年日本早稻田大学研发的人形机器人，而 WABOT-1 是 1968 年斯坦福研究院研发的移动机器人——把这两个归属互换后即正确。",
              "answer": false,
              "explain": "原句恰好把两者弄反了。P25–P26：Shakey 是 1968 年斯坦福研究院（SRI）研制的第一台移动机器人；WABOT-1 是 1973 年日本早稻田大学研发的会对话人形机器人。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P25–P26",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述 Brooks“包容架构”对传统“感觉—建模—计划—行动”框架的革新及其对具身智能的意义。",
              "answerPoints": [
                "传统主流框架先感知建一个复杂精确的完整世界内部模型，再据此做长期计划后行动，建模计算慢且在动态环境中易过时",
                "Brooks 认为智能完全可以不需要复杂内部表征，通过包容架构让不同层次的行为模块并行竞争、直接耦合感知与行动",
                "这使机器人能快速响应环境实时变化，具备更强环境适应性与运行鲁棒性，为行为主义驱动的具身智能奠定里程碑基础"
              ],
              "explain": "依据 P31 四个 bullet 点整理。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P31",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "具身智能之“道”（上）：多模态大模型实现路径与世界模型的思想起源",
          "summary": "“道”指算法与模型；具身“道”沿 CV/NLP/RL → LLMs/MLLMs → WMs 演进；基于 MLLMs 路径由多模态收集器、编码器、LLM 语义推理与任务分解、动作解码控制器构成，心智模型则为世界模型提供认知类比。",
          "tags": [
            "道与器",
            "CV/NLP/RL",
            "LLMs MLLMs",
            "Multimodal Collector",
            "Action Decoder",
            "SayCan",
            "RT-2",
            "OpenVLA",
            "心智模型",
            "游隼捕食"
          ],
          "source": "《大数据-15-具身智能(2).pptx》（第15章）P36–P44",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-15-具身智能(2).pptx》，课件标题标识「第15章」（标题页见 P4，题名《具身智能》），主讲教师：刘洋；对应课程教学课次第 15 次「具身智能」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P36–P44。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-15-具身智能(2).pptx。本知识点正文严格依据该课堂课件整理。 第 III 部分“具身智能研究方法”（目录页 P5 标为难点）“道”的前半：道与器出处 P36，实现路径演进 P37–P39，基于 LLMs/MLLMs 路径架构图 P40（已从渲染高清原图完整核对模块与底部时间轴），World Models 心智模型引入 P41–P44。主要文献引清华计算机系 Tongtong Feng, …, Wenwu Zhu（朱文武）等，arXiv preprint《Embodied AI: From LLMs to World Models》，2025 Sep。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、“道”与“器”的哲学划分与算法演进主轴（P36–P39）"
            },
            {
              "type": "p",
              "text": "《易经·系辞传》：“**形而上者谓之道，形而下者谓之器。**”（P36 原页互动填空：<code>道</code>、<code>器</code>）在具身智能中的具体映射：**“道”指算法与模型，“器”指硬件与机器人平台**。两者相辅相成：只有强大算法而无可靠身体平台是“纸上谈兵”，只有灵活机械身体而无智能模型是“盲目机器”。"
            },
            {
              "type": "p",
              "text": "**“道”的三级演进（P38–P39）**：从 **CV / NLP / RL → LLMs / MLLMs → WMs（World Models）**，实现**从文字智能到物理感知与物理推演**的跃迁。P19/P20 师备注概括五大基础技术支柱角色：让机器“看见”的 **CV**、“听懂/理解语言”的 **NLP**、“学会行动”的 **RL（强化学习）**，汇聚成高层次“思考”的 **LLMs/MLLMs（大语言/多模态大模型）**和能对物理世界进行“内心模拟”的 **World Models（世界模型）**。P37 同时区分了“**单一模态具身智能**”与“**多模态交互闭环具身智能**”（后者更能适应复杂真实世界）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、基于 LLMs / MLLMs 的具身智能实现路径（P40 架构图完整复刻）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 228\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"228\" fill=\"#f8fafc\"/><defs><marker id=\"bds41-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">基于 MLLMs 的具身智能架构（P40 原图“MLLMs for Embodied AI”）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 多模态指令与感</text><text x=\"92.5\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">知输入</text><text x=\"92.5\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Text, Audio, Visual, P</text><text x=\"92.5\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">oint Clouds,</text><text x=\"92.5\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Tactile, Thermal, Pro</text><text x=\"92.5\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">prioception</text><text x=\"92.5\" y=\"176.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">（本体感觉）→ Multim</text><text x=\"92.5\" y=\"192.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">odal Collector</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"99.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 分模态编码器</text><text x=\"257.5\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Text Encoder / Visua</text><text x=\"257.5\" y=\"135.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">l Encoder /</text><text x=\"257.5\" y=\"151.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Audio Encoder …</text><text x=\"257.5\" y=\"167.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">转为统一 Token 表征</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ 核心 LLM 认知推</text><text x=\"422.5\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">理</text><text x=\"422.5\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">LLM 内部两大核心功能</text><text x=\"422.5\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">：</text><text x=\"422.5\" y=\"144.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Semantic Reasoning（</text><text x=\"422.5\" y=\"160.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">语义推理）</text><text x=\"422.5\" y=\"176.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Task Decomposition（</text><text x=\"422.5\" y=\"192.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">任务分解）</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"166.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"98.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">④ 动作解码与物理</text><text x=\"587.5\" y=\"116.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">执行</text><text x=\"587.5\" y=\"136.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Action Decoder →</text><text x=\"587.5\" y=\"152.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Action Controller →</text><text x=\"587.5\" y=\"168.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">机器人抓取/移动操作</text><line x1=\"165.0\" y1=\"129.0\" x2=\"185.0\" y2=\"129.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds41-arr)\"/><line x1=\"330.0\" y1=\"129.0\" x2=\"350.0\" y2=\"129.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds41-arr)\"/><line x1=\"495.0\" y1=\"129.0\" x2=\"515.0\" y2=\"129.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds41-arr)\"/></svg>",
              "caption": "输入 7 类多模态信号经编码后进入 LLM 做语义推理与任务分解，再经 Action Decoder 与 Action Controller 驱动机械臂"
            },
            {
              "type": "p",
              "text": "架构要点解读（P40）：左侧输入不只是文本，还包括**点云（Point Clouds）、触觉（Tactile）、热成像（Thermal）、本体感受（Proprioception）**等物理交互信号——这是与纯文本离身 LLM 的本质区别！LLM 在其中承担**语义推理（理解用户想干什么）**和**任务分解（把复杂指令拆成可执行子步骤）**，再通过动作解码器与控制器输出连续机械臂动作。"
            },
            {
              "type": "p",
              "text": "**P40 底部代表模型时间轴（精确到年份与模型名，原图核对）**："
            },
            {
              "type": "table",
              "head": [
                "时间标签",
                "代表模型/系统",
                "核心贡献特点（结合图轴与 P20 师备注）"
              ],
              "rows": [
                [
                  "**2022– SayCan**",
                  "SayCan",
                  "早期将 LLM 与机器人能力联系：LLM 负责提出“**该做什么**”，机器人底层技能系统判断“**能做什么**”，开创语义与行动结合"
                ],
                [
                  "**2022– Gato**",
                  "Gato",
                  "**通用智能体模型**：一个模型处理看图、聊天、操控等多种任务，体现“一个模型统一一切”的早期思想"
                ],
                [
                  "**2022– RT-1**",
                  "RT-1",
                  "基于**大规模机器人数据训练**的视觉-语言-动作模型"
                ],
                [
                  "**2023– PaLM-E**",
                  "PaLM-E",
                  "具身多模态语言模型，融合视觉/本体状态与语言推理"
                ],
                [
                  "**2023– VoxPoser**",
                  "VoxPoser",
                  "利用 LLM/VLM 生成三维体素/价值图约束指导机械臂运动规划"
                ],
                [
                  "**2023– RT-2**",
                  "RT-2",
                  "**端到端视觉-语言-动作（VLA）控制**代表：直接将多模态理解映射为机器人动作 Token"
                ],
                [
                  "**2024– OpenVLA**",
                  "OpenVLA",
                  "**开源、跨机器人平台**的视觉-语言-动作模型"
                ],
                [
                  "**2024– π0**",
                  "π0（pi-zero）",
                  "通用机器人策略基础模型方向（原图最右端节点）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、世界模型（WMs）的思想起源：心智模型（Mental Model，P41–P44）"
            },
            {
              "type": "p",
              "text": "**为什么从 LLM 走向 WM？** LLM 擅长文本语义推理，但对三维物理空间的几何、受力与因果预测仍可能失真；而人类之所以能“未做先知”，是因为大脑内建有**心智模型（Mental Model）**。"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "心智模型的定义（P41–P42 原文）",
              "text": "心智模型通过**感知环境，预测接下来会发生的事，并根据预测做出行动**（P41 水杯快被推倒的例子：看到杯悬桌边 → 脑中预测“一定会把水杯推下去/掉地上” → 伸手护住）。\nP42 原文：“我们大脑中对于这个世界（对于世界）的认知不过是一个**简化的模型**，没有人能真正在脑海中完整地勾勒出整个世界政府、国家的全貌。我们所能做的只是**掌握一些关键概念，理解它们之间的联系**，用这种方式来理解和表达这个复杂的现实世界。”（配图 Jay W. Forrester 系统动力学著作）"
            },
            {
              "type": "p",
              "text": "**心智模型的两大特性（P43–P44）**："
            },
            {
              "type": "list",
              "items": [
                "**抓关键、忽略无关细节（抽象简化）**：P43 游隼（猛禽）捕捉猎物时，**只关注猎物移动速度与风速**（图中当前风速等几个简单参数：3.9 米/秒、16.7 米/秒等）而不考虑“云的颜色、地上有几棵树”等其他无关因素——证明高效心智/世界模型是对物理环境的高压缩关键表征，而非逐像素复制全部世界。",
                "**简化模型也会带来认知偏差（失真）**：P44 指出心智模型有时会影响判断——人对**静态图片**在特定排列/运动参照干扰下会产生“动起来”的错觉。启示：AI 内部世界模型也是简化近似模型，**既可用于安全预测，也可能存在偏差或幻觉**，需与真实环境反馈不断校准。"
              ]
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "在具身智能中，“道”与“器”分别对应（　）。",
              "options": [
                "“道”指硬件机械臂，“器”指语言大模型",
                "“道”指算法与模型，“器”指硬件与机器人平台",
                "两者都指道德伦理规范",
                "两者都指纯物理电源"
              ],
              "answer": 1,
              "explain": "P36 引用《易经·系辞传》“形而上者谓之道，形而下者谓之器”并明确：道=算法与模型，器=硬件与机器人平台。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P36",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "根据 P40 基于 LLMs/MLLMs 的具身智能架构图，在核心框 “MLLMs for Embodied AI” 内部，LLM 承担的两项核心职能是（　）。",
              "options": [
                "语义推理（Semantic Reasoning）与任务分解（Task Decomposition）",
                "图像像素池化与傅里叶变换",
                "电池充电与电机散热",
                "数据清洗与硬盘格式化"
              ],
              "answer": 0,
              "explain": "P40 原图中心橙色框内明确并列 Semantic Reasoning 与 Task Decomposition 两模块，下接多模态 Encoder，上接 Action Decoder。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P40",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "下列哪项不属于 P40 架构图左侧 “Instruction / Multimodal Collector” 中列举的多模态输入信号（　）。",
              "options": [
                "点云（Point Clouds）",
                "触觉（Tactile）",
                "本体感受（Proprioception）",
                "纯粹的会计账本科目借贷"
              ],
              "answer": 3,
              "explain": "P40 左侧原图七类输入：Text、Audio、Visual、Point Clouds、Tactile、Thermal、Proprioception。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P40",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "关于 SayCan（2022）与 RT-2（2023）的对比（结合 P20 师备注与 P40 时间轴），正确的说法是（　）。",
              "options": [
                "SayCan 中 LLM 提出“该做什么”、机器人系统判断“能做什么”；RT-2 走向端到端视觉语言动作控制",
                "SayCan 完全不懂语言，RT-2 只能做算术",
                "两者都是 1965 年专家系统",
                "SayCan 与 RT-2 均为纯文本聊天模型，不输出任何机器人动作"
              ],
              "answer": 0,
              "explain": "P20 师备注明确 SayCan 语义与行动分工及到 PaLM-E/RT-2 直接端到端控制的演进。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P20–P40",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "课件用“游隼捕猎只关注猎物速度与风速、忽略云的颜色和树的数量”来说明心智/世界模型的哪项特征（　）。",
              "options": [
                "需要把所有像素原样存储，不压缩",
                "心智模型是对真实世界的简化抽象模型，只提取对预测和决策至关重要的少数关键概念与变量关系",
                "游隼大脑完全不工作",
                "风速是捕食唯一影响因素"
              ],
              "answer": 1,
              "explain": "P43 正文案例与 P41–P42 心智模型定义一致：掌握关键概念与联系即可高效预测和行动。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P42–P43",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P40 时间轴与架构，属于基于 LLMs/MLLMs 具身智能代表模型/系统的有（　）。",
              "options": [
                "SayCan（2022）",
                "PaLM-E（2023）与 RT-2（2023）",
                "OpenVLA（2024）与 π0（2024）",
                "Gato（2022）与 VoxPoser（2023）",
                "DENDRAL（1965）"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P40 时间轴列出的 8 个标签为 SayCan、Gato、RT-1、PaLM-E、VoxPoser、RT-2、OpenVLA、π0；DENDRAL 是 1965 专家系统。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P40",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "心智模型是人对世界完整无缺的精确复刻，因此基于心智模型做出的判断永远不会出现偏差。",
              "answer": false,
              "explain": "P42 明确心智模型是简化模型；P44 专门指出心智模型有时会影响判断，如静态图片产生动态错觉的干扰。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P42–P44",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "对比 P40 基于 LLMs/MLLMs 的路径与传统单一模态具身智能在输入与决策上的不同。",
              "answerPoints": [
                "传统单一模态具身智能多依赖单一视觉或单一传感器输入与专门控制器，泛化与语言理解受限",
                "基于 LLMs/MLLMs 的路径通过 Multimodal Collector 接收文本指令、语音、视觉、点云、触觉、热成像和本体感受等七类多模态信息",
                "借助 LLM 内部的语义推理和任务分解能力把高层自然语言目标拆解为子任务，再由 Action Decoder/Controller 输出动作，具备更强的语义泛化与任务规划能力"
              ],
              "explain": "依据 P37、P40 架构图模块归纳。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P37–P40",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "具身智能之“道”（下）与“器”：世界模型三大流派、机器人演进与现实挑战",
          "summary": "世界模型通过无监督学习压缩高维感知预测未来状态，支持内部“梦境”规划；主要流派包括大模型派（GWMs/千问写代码）、LeCun 的 JEPA 与李飞飞空间智能（RTFM）；机器人从自动化走向自主具身智能仍面临仿真到现实差距等四大挑战。",
          "tags": [
            "World Models",
            "Ha & Schmidhuber 2018",
            "梦境规划",
            "GWMs",
            "JEPA",
            "Yann LeCun",
            "空间智能",
            "RTFM",
            "World Labs",
            "自动化与自主",
            "Sim2Real"
          ],
          "source": "《大数据-15-具身智能(2).pptx》（第15章）P45–P54",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-15-具身智能(2).pptx》，课件标题标识「第15章」（标题页见 P4，题名《具身智能》），主讲教师：刘洋；对应课程教学课次第 15 次「具身智能」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P45–P54。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-15-具身智能(2).pptx。本知识点正文严格依据该课堂课件整理。 世界模型定义 P45（Ha, David & Schmidhuber, Jurgen, World Model, 2018），主要流派 P46–P48，RTFM 与 WM 路径 P48–P50（P50 时间轴图已渲染核对），具身之“器”机器人三阶段 P51–P52，道器关系 P53，挑战 P54。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、世界模型（World Models）的定义与“内部梦境”机制（P45、P50）"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "世界模型定义（P45 原文，Ha & Schmidhuber, World Model, 2018）",
              "text": "世界模型旨在让智能体通过**无监督学习**将**高维感知压缩为低维抽象表示**，并基于此**预测未来状态**。该模型采用**感知、预测与决策相分离**的架构，使智能体能在学得的内部“**梦境**”中**高效、安全地进行规划**，大幅提升**样本效率与安全性**。"
            },
            {
              "type": "p",
              "text": "**为什么“梦境规划”极其重要？** 在真实机器人训练中，反复“试错”可能撞坏昂贵机械臂或伤害到患者（高风险、高样本成本）。有了世界模型，智能体可以先在内部模型生成的虚拟未来轨迹（“梦境”）里推演不同动作的后果（预测未来状态 → 评估代价/收益 → 选优动作），再到现实中执行，因而**大幅减少真实物理试错次数（高样本效率）并提升安全性**。"
            },
            {
              "type": "p",
              "text": "**P50 架构图细节（“World Models for Embodied AI”大脑模型框）**：外部视觉环境（室内、自动驾驶路况、城市街景）→ **Internal Representations of the External World（外部世界的内部表征）** → 进入模拟脑区的多模块协同：**Perception（感知）**连接 **Short-term memory（短时记忆）**、**World Model（世界模型）**、**Actor（行动者）**与 **Critic / Intrinsic Cost（评价者/内在代价）**，顶部有 **configurator（配置器）**调控目标；**Actor** 对外部世界输出 **<code>action</code>（动作）**，外部环境反馈 **<code>percept</code>（感知输入）**形成闭环 → 最终输出 **Future Predictions of the External World（外部世界的未来预测）**。底部模型演进时间轴：**2018– Mental Model → 2019– RSSM → 2023– JEPA → 2023– Transformer → 2024– Sora → 2024– Hierarchical → 2024– Diffusion**（涵盖循环状态空间模型 RSSM、联合嵌入预测架构 JEPA 与视频生成/扩散世界模拟模型）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、世界模型的三大主要流派（P46–P48）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 282\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"282\" fill=\"#f8fafc\"/><defs><marker id=\"bds42-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">世界模型三大主要流派（P46 原页三分栏）</text><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"226.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"42.0\" width=\"201.3\" height=\"50.0\" rx=\"9\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.7\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">流派 1：大模型派（GWMs / 世</text><text x=\"120.7\" y=\"81.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">界模拟器）</text><text x=\"33.0\" y=\"112.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 代表倡导者：Ilya Sutskever </text><text x=\"33.0\" y=\"129.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  等；时期 2020–2023</text><text x=\"33.0\" y=\"152.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 思路：用训练大语言模型构建通</text><text x=\"33.0\" y=\"169.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  用世界模型（GWMs）与世界模拟</text><text x=\"33.0\" y=\"186.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  器</text><text x=\"33.0\" y=\"209.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 例：千问理解“我渴了找点喝的</text><text x=\"33.0\" y=\"226.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  ”自动编写代码控制机器人找水</text><text x=\"33.0\" y=\"243.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  递送（P47）</text><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"226.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><rect x=\"239.3\" y=\"42.0\" width=\"201.3\" height=\"50.0\" rx=\"9\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">流派 2：JEPA 模型（Yann Le</text><text x=\"340.0\" y=\"81.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">Cun / 杨立昆）</text><text x=\"252.3\" y=\"112.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 2023 年提出（Joint Embeddin</text><text x=\"252.3\" y=\"129.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  g Predictive Architecture）</text><text x=\"252.3\" y=\"152.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 尽量关注对预测至关重要的抽象</text><text x=\"252.3\" y=\"169.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  像素/特征信息，强调“抓大放</text><text x=\"252.3\" y=\"186.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  小”</text><text x=\"252.3\" y=\"209.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 不预测全部细枝末节像素，强调</text><text x=\"252.3\" y=\"226.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  动作会影响预测结果</text><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"226.0\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.5\"/><rect x=\"458.7\" y=\"42.0\" width=\"201.3\" height=\"50.0\" rx=\"9\" fill=\"#b45309\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"559.3\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">流派 3：空间智能（李飞飞 Li</text><text x=\"559.3\" y=\"81.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\"> Feifei）</text><text x=\"471.7\" y=\"112.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• AI 不仅感知识别物体，还要推理</text><text x=\"471.7\" y=\"129.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  物体间相互作用和物理变化</text><text x=\"471.7\" y=\"152.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 理解、操作和推理三维空间关系</text><text x=\"471.7\" y=\"175.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 2025.10.17 World Labs 发布生</text><text x=\"471.7\" y=\"192.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  成式世界模型 RTFM</text></svg>",
              "caption": "依据 P46 三个代表人物框及师备注（JEPA 抽象表征预测、LLM 世界模拟器构想）整理"
            },
            {
              "type": "list",
              "items": [
                "**大模型派落地案例（P47 原文故事）**：工程师通过钉钉对话框向机器人说：“**我渴了，找点东西喝吧。**”千问大模型立即理解指令并回答“好的，我找找有什么喝的。”随后**千问大模型在后台自动编写一组代码发给机器人**，机器人识别周边环境、从附近桌上找到一瓶水，并自动完成**移动、抓取、配送**等动作递给工程师。体现“语言大模型理解意图 → 自动生成任务代码/计划 → 机器人执行”的路径。",
                "**JEPA 核心思想补充（P23 师备注）**：联合嵌入预测架构（JEPA）的核心是“**抓大放小**”的智慧——不关心下一帧完整图像的每个像素细节，而是在**抽象表征空间**预测世界状态变化，并考虑动作对结果的影响。",
                "**RTFM: A Real-Time Frame Model（P48–P49）**：**2025 年 10 月 17 日**，李飞飞创立的 **World Labs** 发布生成式世界模型 **RTFM**，特点是基于**扩散生成（Diffusion）原理**从上一帧画面持续生成/延展 **3D 场景**，让模型具备实时三维环境生成与推演能力。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、具身智能之“器”：机器人从自动化到自主的演进与现实挑战（P51–P54）"
            },
            {
              "type": "table",
              "head": [
                "阶段",
                "核心概念",
                "能力与局限（P51 原页对比文字）"
              ],
              "rows": [
                [
                  "**过去：自动化（Automation）**",
                  "事先编程的固定自动化",
                  "在**已知环境**中完成一系列动作，需要**精确控制、事先编程**；特征为“**0 智能 + 操作能力**”"
                ],
                [
                  "**现在：大模型 + 机器人**",
                  "大脑升级但身体未同步具身",
                  "具备大模型语义理解（“大脑”聪明），但物理执行笨拙——课件幽默比喻为“**20 岁大脑 + 1 岁的身体**”（P52 机器人咖啡机翻车现场视频截图：“烫到手了没拿稳，理解”——模型懂流程但精细力控/应变不足）"
                ],
                [
                  "**将来：具身智能 / 通用智能机器**",
                  "**自主（Autonomy）** → AGI",
                  "可**自主学习和处理问题**；当**环境变化或者不确定**时可**自动调整和规划系统**；最终走向**通用智能机器（AGI）**"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "机器人技术（具身之“器”）面临的四大挑战（P54 原文，必背）",
              "text": "① **Simulation-to-real Gap（仿真到现实差距，Sim-to-Real Gap）**：仿真器中学到的完美策略迁移到真实物理世界（摩擦、形变、噪声不同）时性能下降；\n② **数据稀疏性问题**：真实机器人交互数据采集昂贵困难、长尾危险场景样本极度稀缺；\n③ **Generalizability（泛化性）**：训练环境/物体上学到的策略难以泛化到未见的新环境、新物体与新任务；\n④ **可解释与安全性**：具身模型决策链条复杂，物理执行容错率极低，一旦出错可能造成碰撞伤人事故，且难以向人解释为何出错。"
            },
            {
              "type": "p",
              "text": "**“道”与“器”协同（P53）**：P53 原图把具身智能之“道”（算法模型）与“器”（机器人本体平台）放在统一闭环中——模型进步（如具身大脑）必须与本体硬件感知精度、执行器灵巧度、实时响应能力同步演进，才能真正跨越“20 岁大脑 + 1 岁身体”的落差。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "Ha 与 Schmidhuber（2018）提出的世界模型，其内部规划方式与核心优势是（　）。",
              "options": [
                "完全禁止模型做任何未来预测",
                "将高维感知无监督压缩为低维抽象表示，使智能体能在内部“梦境”中高效安全地规划，提升样本效率与安全性",
                "只能在真实物理世界反复碰撞试错",
                "采用感知、预测与决策完全不分家的单映射表"
              ],
              "answer": 1,
              "explain": "P45 定义原文：无监督学习压缩高维感知为低维表示并预测未来状态，采用感知、预测与决策相分离架构，在内部“梦境”中规划，提升样本效率与安全性。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P45",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "Yann LeCun（杨立昆）提出的 JEPA 模型在世界模型流派中的核心特点是（　）。",
              "options": [
                "逐像素精确预测未来画面中每一粒灰尘的位置",
                "尽量关注对预测至关重要的抽象表征信息（抓大放小），并强调动作会影响预测结果",
                "完全排除动作对预测结果的影响",
                "只用文本规则不包含视觉表征"
              ],
              "answer": 1,
              "explain": "P46 正文与师备注：JEPA 关注对预测至关重要的像素/抽象表征信息，强调动作影响预测，不预测无关像素细节。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P23–P46",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "关于李飞飞空间智能与 World Labs 于 2025 年 10 月 17 日发布的 RTFM（P46、P48–P49），下列描述正确的是（　）。",
              "options": [
                "RTFM 基于扩散生成原理，可从上一帧画面生成/延展 3D 场景；空间智能强调理解、操作和推理空间关系及物体物理交互",
                "RTFM 是一款传统算盘软件",
                "空间智能只要求识别物体名字，不关心物体怎样相互作用",
                "RTFM 于 1998 年发布"
              ],
              "answer": 0,
              "explain": "P46 空间智能定义与 P48 原文：2025年10月17日 World Labs 发布 RTFM: A Real-Time Frame Model，基于扩散生成原理从上一帧画面中生成3D场景。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P46、P48–P49",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "P51–P52 用“20 岁大脑 + 1 岁的身体”来形容当前“大模型 + 机器人”阶段，意指（　）。",
              "options": [
                "机器人大脑和肢体都非常成熟",
                "大模型赋予系统较强的语义认知能力（大脑成熟），但机器人在精细运动控制与物理操作上仍像幼儿一样笨拙易出错",
                "机器人只能做 1 岁小孩的语言问答",
                "机械身体完全没有任何传感器"
              ],
              "answer": 1,
              "explain": "P51 三阶段：过去自动化“0智能+操作能力”，现在大模型阶段“20岁大脑+1岁的身体”，将来具身智能自主调整与通用智能；P52 配咖啡机翻车例子。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P51–P52",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "P54 明确列出的机器人技术（具身智能之“器”）面临的挑战有（　）。",
              "options": [
                "Simulation-to-real Gap（仿真到现实差距）",
                "数据稀疏性问题",
                "Generalizability（泛化）问题",
                "可解释与安全性",
                "不存在任何挑战已经全面普及"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P54 四个并列红/蓝标题框即为这四项。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P54",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "属于世界模型定义（P45）中强调的架构与能力特点的有（　）。",
              "options": [
                "无监督学习压缩高维感知为低维抽象表示",
                "基于内部表示预测未来状态",
                "感知、预测与决策相分离的架构",
                "支持在内部“梦境”中规划以提高样本效率与安全性",
                "必须每做一次动作都先在真人患者身上试错"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "前四项均为 P45 原文，E 项与“梦境安全规划”宗旨相反。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P45",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "在具身智能机器人技术演进中，过去称为____（automation），将来强调____（autonomy，可自主学习和调整规划）。",
              "answerPoints": [
                "第 1 空：自动化",
                "第 2 空：自主"
              ],
              "explain": "P51 过去“自动 automation”→现在大模型→将来“自主 autonomy”。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P51",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "结合 P51 三阶段对比和 P54 四大挑战，说明为什么“拥有强大大语言模型的机器人”还不能直接称为成熟的具身智能体。",
              "answerPoints": [
                "当前大模型主要提升了“大脑”层面的语言理解与任务规划能力，而机器人本体仍停留在“1 岁身体”阶段，精细运动控制和力反馈不足",
                "自动化阶段是已知环境固定编程，当前阶段尚不能做到环境变化或不确定时的稳定自主学习与规划（自主 autonomy）",
                "从仿真训练走向真实世界存在 Sim-to-Real 差距、真实交互数据稀疏、跨环境/任务泛化不足以及可解释与安全风险四大障碍"
              ],
              "explain": "综合 P51–P54 原文归纳。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P51–P54",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "具身智能临床应用与神经科学验证：智能超声、具身手术室与虚拟啮齿动物",
          "summary": "具身智能在临床覆盖智能超声自主扫查、CARES Copilot 2.0 多模态手术大模型赋能的具身手术室及支气管镜导航；具身图灵测试与虚拟啮齿动物模型则通过物理仿真验证运动行为与神经活动机制。",
          "tags": [
            "智能超声",
            "CARES Copilot 2.0",
            "支气管镜导航",
            "具身图灵测试",
            "虚拟小鼠",
            "MuJoCo",
            "38自由度",
            "背外侧纹状体 DLS",
            "运动皮层 MC",
            "23关键点"
          ],
          "source": "《大数据-15-具身智能(2).pptx》（第15章）P55–P66",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-15-具身智能(2).pptx》，课件标题标识「第15章」（标题页见 P4，题名《具身智能》），主讲教师：刘洋；对应课程教学课次第 15 次「具身智能」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P55–P66。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-15-具身智能(2).pptx。本知识点正文严格依据该课堂课件整理。 第 IV 部分“具身智能临床应用”P56–P65：能力关键词 P56，智能超声 Nat Commun 2024 P57，具身手术室与 CARES Copilot 2.0 P58，支气管镜导航 2022/2023 论文 P59，具身图灵测试 P60，2019 虚拟小鼠 P61（及 P28 师备注 38 自由度 Mujoco 细节），2024 Nature 虚拟啮齿动物与神经活动研究 P62–P65，P66 本章总结。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、医学具身智能所需核心能力（P56）"
            },
            {
              "type": "p",
              "text": "临床应用页以“**智能感知**”为基底，列出相互支撑的能力模块：**感知、决策（智能决策）、行为（自主控制）**闭环，外加**三维场景构建、机器视觉、仿生精细控制**与**耗能低的大模型**（医学现场边缘部署要求实时、低功耗推理）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、三大临床与手术机器人前沿场景（P57–P59）"
            },
            {
              "type": "table",
              "head": [
                "场景与文献（P57–P59）",
                "系统/模型与机制（原页流程图与文字整理）",
                "解决的痛点"
              ],
              "rows": [
                [
                  "**智能超声检查**（*Nature Communications*, **2024**, 15(1):4004；doi: <code>10.1038/s41467-024-48421-y</code>，P57）",
                  "机器人超声自主扫查闭环：从起始任务（Begin）出发进行**纵向扫描（Longitudinal scanning）**与**在线图像分析（Online image analysis）**，利用**深度学习、弱监督预训练（Weakly supervised / Pretrained）**做**腺体分割（gland segmentation）、结节分割（nodule segmentation）与图像质量分析（image quality）**；用图像熵（lower entropy 高质量切面判定）与静态分析决策**角度调整（Angle adjustments）**；监测接触**力一致性（Force consistency detected?）**并执行**调整策略补偿（Evidence for adjustment strategy compensation）**，符合终止条件（Terminate）则结束",
                  "替代医生手持探头长时间扫查：自动调整探头角度与压力、保证接触力恒定安全并自动寻找高质量切面识别甲状腺结节"
                ],
                [
                  "**具身智能体手术室与 CARES Copilot 2.0**（P58）",
                  "课件标题“**人工智能体（Embodied AI）手术室**”，引入**中科院刘宏斌团队 CARES Copilot 2.0 多模态手术大模型**（融合多模态手术信息，充当手术室智能决策大脑，联动手术设备/机械臂协同）",
                  "从单纯离线术前辅助走向术中实时多模态感知、决策与具身设备协同"
                ],
                [
                  "**支气管镜介入智能导航**（*Int J Comput Assist Radiol Surg*. 2022;17(5):857–865 与 *IEEE J Biomed Health Inform*. 2023，P59）",
                  "针对气道介入轨迹规划：图 (a) 展示支气管镜从 **Start point（起点）**经气道树到 **Destination（目标）**的原理；图 (b) 指出 **airway leakages（气道瘘/漏气）会导致误导性目的地（Misleading destination）**；图 (c) 指出 **airway breakages（气道中断/闭塞）会导致轨迹中断（Interrupted trajectory）**；模型侧用 Ground Truth 与 Binary Result 等深度学习分割比对引导路径恢复",
                  "复杂分支气道中解剖变异、病变阻塞或瘘管使传统规划路线错误，具身视觉导航可动态纠偏"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、从临床到基础神经科学：具身图灵测试与虚拟啮齿动物（P60–P65）"
            },
            {
              "type": "p",
              "text": "**具身图灵测试（Embodied Turing test，P60 及 P27 师备注）**：区别于只测文字对话的传统图灵测试，具身图灵测试要求 AI/机器人在仿真或物理世界中**复现生物体的感觉运动能力**，包括**与世界互动、灵活的行为和高效的能源利用**等——AI 在围棋/象棋能赢人类却做不好动物天生就会的跑跳平衡，正说明身体交互能力之难。"
            },
            {
              "type": "p",
              "text": "**里程碑 1：2019 年虚拟小鼠（arxiv:1911.09451，P61 及 P28 师备注）**：研究者根据真实小鼠解剖结构，在物理仿真平台 **MuJoCo** 上构建包含 **38 个可控自由度**的**虚拟小鼠**；其**尾巴、脊椎和颈部**由多个带关节的部分组成，并由**共同激活多个关节的肌腱（tendons）**控制。虚拟小鼠可执行四项复杂运动任务：**跳过空隙、迷宫觅食、逃离丘陵和前爪精确击球**。"
            },
            {
              "type": "p",
              "text": "**里程碑 2：2024 年 *Nature*“虚拟啮齿动物预测跨行为神经活动结构”**（Aldarondo, D. 等，Merel、Marshall、Botvinick、Ölveczky 等，*Nature*. 2024 Aug;632(8025):594–602，doi: <code>10.1038/s41586-024-07633-4</code>，P62–P65）："
            },
            {
              "type": "list",
              "items": [
                "**实验数据采集（P62）**：研究者记录**六个摄像机**监控下自由行动的小鼠（论文亦对比真实大鼠），通过 **23 个关键点推断三维解剖轨迹（3D pose estimation）**；同时记录与运动控制和学习相关的两个脑区——**背外侧纹状体（DLS，Dorsolateral Striatum）**和**运动皮层（MC，Motor Cortex）**的**神经元活动**。随后用这些真实数据训练虚拟小鼠模仿真实行为（图框架含 Brain Body Behaviour、Representation / Forces / Kinematics 表征、逆向模型 Inverse model 与反馈控制 Feedback controller 对比状态轨迹）。",
                "**模型计算机制（P63）**：使用 **LSTM 解码器（Decoder）**根据当前状态产生实现参考轨迹所需的动作 <code>a_t</code>（框架含 Reference trajectory 采样 μ_t/σ_t、Encoder 编码隐变量 Z_t、加入噪声 Noise、Physics 物理仿真及 <code>s_{t+1}</code> 反馈环）。图中对比真实啮齿动物与虚拟模型关键点前后轴位置（AP position mm）与离地高度（Height）轨迹，两者运动曲线高度吻合。",
                "**泛化能力与神经预测双重结果（P64–P65 及师备注）**：① **行为泛化**——虚拟小鼠不仅能准确模仿训练集中的行为，在**未曾见过的测试集**上也表现出相似行为（跨快跑、慢走、梳理毛发等），显示良好泛化能力；② **神经活动对应**——在真实小鼠 **DLS 脑区**（原页写 DLC/DLS）神经元放电对应的时间点上，**虚拟小鼠的人工神经元（512 维 Latent mean 潜向量/隐藏单元活动，z-scored activity）也有明显的活动对应**（表征联合角度、关节角速度等计算特征，用 CV-LLR 评估）。这说明高仿真身体—环境交互训练出的模型，其内部人工神经元活动结构能反映真实生物神经群体的组织规律，为理解运动皮层与纹状体运动控制机制提供了计算平台。"
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、本章课堂总结核对（P66 原页四问答）"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "P66 本章复习四要点",
              "text": "1. **什么是具身智能（重点）**：定义、核心三要素（感知、决策、行动）及与 AI 三学派关系（行为主义为主兼具连接/符号）；\n2. **它和离身智能及传统机器人技术有何不同（难点）**：三阶段发展历程（自动化 0 智能→大模型过渡→自主具身），与固定编程自动化的本质区别；\n3. **研究方法“道”与“器”**：道=算法模型（心智模型、**世界模型、空间智能**），器=机器人硬件平台；\n4. **医学与临床应用前景**：智能超声、具身手术室、支气管导航与神经科学仿真。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "P57 智能超声机器人系统在扫查过程中监测“Force consistency detected?”（接触力一致性）并进行调整策略补偿，主要目的是（　）。",
              "options": [
                "保证机械探头与患者皮肤接触压力稳定安全，避免因用力不当造成不适或压迫伪影，同时配合图像质量反馈自动调整角度",
                "故意让探头压力无限增大以便穿透骨骼",
                "测量患者血压替代水银血压计",
                "使超声探头完全离开皮肤悬空扫查"
              ],
              "answer": 0,
              "explain": "P57 流程图含 Force consistency detected?、Evidence for adjustment strategy compensation、Angle adjustments 与 Online image analysis / nodule segmentation 闭环。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P57",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "在支气管镜介入导航研究（P59）中，“airway leakages（气道瘘/漏气）”与“airway breakages（气道中断/闭塞）”分别会导致（　）。",
              "options": [
                "均使导航速度加快无任何问题",
                "前者导致误导性目的地（Misleading destination），后者导致轨迹中断（Interrupted trajectory）",
                "两者分别只影响听力和视力",
                "前者导致气道完全消失，后者直接生成新药"
              ],
              "answer": 1,
              "explain": "P59 图注 (b) The airway leakages will cause misleading destination；(c) The airway breakages will lead to interrupted trajectory。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P59",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "2019 年虚拟小鼠模型（P61 与 P28 师备注）使用的物理仿真平台与可控自由度数量是（　）。",
              "options": [
                "MuJoCo 物理仿真平台，包含 38 个可控自由度",
                "Excel 表格，包含 1 个自由度",
                "Photoshop 软件，包含 300 个自由度",
                "纯文字模拟，不含任何物理关节"
              ],
              "answer": 0,
              "explain": "P28 师备注：在物理仿真平台 Mujoco 上构建包含 38 个可控自由度的虚拟小鼠，肌腱共同激活多关节控制尾、脊椎与颈部。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P28–P61",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "2024 年 *Nature* 虚拟啮齿动物研究（P62–P64）中，研究者同时记录并关联分析的两个脑区是（　）。",
              "options": [
                "视觉皮层 V1 和海马体 CA1",
                "背外侧纹状体（DLS）和运动皮层（MC）",
                "脑干延髓和小脑蚓部",
                "下丘脑和垂体"
              ],
              "answer": 1,
              "explain": "P62 原文明确：记录与运动控制和学习相关的两个大脑区域——背外侧纹状体（DLS）和运动皮层（MC）的神经元活动。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P62",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在上述 2024 年 *Nature* 研究中，虚拟模型内部人工神经元活动与真实动物脑区活动关系的重要发现是（　）。",
              "options": [
                "虚拟小鼠人工神经元活动完全随机，与任何生物神经元无关",
                "在真实小鼠 DLS 脑区神经元放电的对应时间点上，虚拟小鼠的人工神经元也表现出明显对应的（z-score 异常）活动",
                "虚拟模型只有肌肉没有人工神经网络",
                "研究者删除了所有脑区电生理数据只做动画"
              ],
              "answer": 1,
              "explain": "P64 原文：真实小鼠 DLS 脑区神经元放电对应时间点上，虚拟小鼠人工神经元也有明显的活动（表示差异程度的 z-score 异常）。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P64",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P60–P63，具身图灵测试与虚拟动物研究体现的思想包括（　）。",
              "options": [
                "具身图灵测试强调复现生物体的感觉运动能力、与世界互动及高效能源利用",
                "传统图灵测试主要测语言对话，具身图灵测试强调物理身体运动与交互能力",
                "虚拟小鼠通过 LSTM 解码器根据当前状态产生实现参考轨迹所需的动作，并与物理仿真器耦合",
                "虚拟啮齿动物对训练集外的行为任务也展现了一定泛化能力（师备注）",
                "虚拟模型完全不能用于研究真实神经机制"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "A–D 分别对应 P27 师备注、P60 图、P63 LSTM Decoder 图与 P30 师备注；E 与论文结论相反。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P60–P64",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "2024 年 *Nature* 虚拟啮齿动物研究中，在六个摄像机监控下通过 ____ 个关键点推断自由小鼠三维解剖轨迹，解码动作序列使用了 ____ 神经网络。",
              "answerPoints": [
                "第 1 空：23",
                "第 2 空：LSTM"
              ],
              "explain": "P62 通过 23 个关键点推断三维轨迹；P63 使用 LSTM 解码器产生动作。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P62–P63",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "简述构建“虚拟小鼠/虚拟大鼠”这类具身仿真模型对基础神经科学研究和医学机器人训练的双重价值。",
              "answerPoints": [
                "神经科学机制研究价值：在物理仿真器中精确控制身体形态、关节自由度与环境任务，用 LSTM 等模型同时预测行为轨迹与 DLS/MC 神经元活动结构，为验证运动控制理论提供可干预、可重复的计算实验平台",
                "具身 AI 训练价值：在低成本、零患者风险的虚拟环境中生成丰富的多任务交互数据并测试控制策略，缓解真实数据稀疏问题，再通过缩小 Sim-to-Real 差距辅助真实康复/手术机器人研发"
              ],
              "explain": "结合 P60–P65 与 P54 仿真挑战综合归纳。",
              "source": "《大数据-15-具身智能(2).pptx》（第15章）P54–P65",
              "freq": "中频",
              "level": "重点"
            }
          ]
        }
      ]
    },
    {
      "id": "bigdata-c17",
      "title": "第17章 医学可用人工智能",
      "desc": "依据黄东老师课堂课件《医学可用人工智能》（封面第十七章，P1）整理：涵盖医学 AI 产品全周期七阶段、可解释性理论（内在/事后与 SHAP/LIME/Grad-CAM 精算）及医学 AI 五大伦理问题与解决策略。",
      "knowledge": [
        {
          "title": "医学 AI 产品全周期：七大关键阶段、数据治理、注册审批与临床部署",
          "summary": "医学 AI 产品全周期包含需求分析、数据治理、模型开发、临床验证、注册审批、临床部署与持续监测七大阶段；需求必须量化明确，部署需跨越流程、技术、人力三类挑战，并以 MDT 多学科团队与医生最终把关为核心。",
          "tags": [
            "七大关键阶段",
            "需求分析三要素",
            "Kappa一致性",
            "回顾性验证",
            "前瞻性试验",
            "NMPA",
            "FDA",
            "SaMD",
            "DICOM",
            "HL7",
            "性能漂移",
            "MDT"
          ],
          "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P2–P16、P55",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-17-医学可用人工智能v1(4).pptx》，课件标题标识「第十七章」（标题页见 P1，题名《医学可用人工智能》），主讲教师：黄东；对应课程教学课次第 17 次「医学可用人工智能」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P2–P16。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-17-医学可用人工智能v1(4).pptx。本知识点正文严格依据该课堂课件整理。 封面“第十七章医学可用人工智能”（P1，黄东）与教学目标 P2（了解 7 大关键阶段、掌握可解释核心理论[难点]、理解伦理问题及策略[重点]）；导入投票与长沙案例 P3–P5；第 I 部分 P7–P16（P14 部署挑战脑图已渲染核对原框文字）。P55 总结再复习全周期图。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、课程导入：为什么医学 AI 容错空间接近零（P3–P5）"
            },
            {
              "type": "p",
              "text": "**课前两则课堂投票（P3–P4）**：P3 问“如果 AI 诊断准确率 95% 但无法解释，您会？（A 完全信任 / B 仅作参考 / C 拒绝使用 / D 看情况）”；P4 问“医生用 AI 辅助判断肺部检查结果，哪种情况让你更在意？（A 准确率只有 85% / B 医生没告诉你 AI 参与了诊断 / C 出结果花 10 分钟 / D 界面不清晰）”。这是了解同学们态度的投票题（无唯一强制答案），但自然引出本章核心立场：**AI 不能只靠高准确率黑箱决策，患者对知情权与透明度的关注极高**。"
            },
            {
              "type": "note",
              "variant": "warn",
              "title": "真实警示案例：长沙廖新花（化名）事件（P5）",
              "text": "**当事人**：长沙市民廖新花（化名）。**关键行为**：持续咳嗽 **8 个月**，未去正规就医，仅依赖 AI 问诊平台自我诊断、自行购药；服药后症状暂缓，停药即复发，陷入恶性循环。**最终诊断**：就医后经肺部 CT 检查，确诊为“**双肺多形性病灶并多发厚壁空洞形成**”，**高度怀疑继发性肺结核**，需住院系统治疗。\n**课件金句（P5、P4 备注）**：医学 AI 的容错空间是零（极小），每个环节都必须**可解释、可追溯、可问责**；AI 不能替代线下就医与医生面诊查体。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、产品全周期七大关键阶段（P7 闭环图）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 146\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"146\" fill=\"#f8fafc\"/><defs><marker id=\"bds43-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">医学 AI 产品全周期 7 阶段（上半环）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 需求分析</text><text x=\"92.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">临床痛点、用户画像</text><text x=\"92.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">明确量化指标</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 数据治理</text><text x=\"257.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">质量控制、隐私保护</text><text x=\"257.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">采集合规与脱敏</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ 模型开发</text><text x=\"422.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">算法选择</text><text x=\"422.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">可解释设计</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">④ 临床验证</text><text x=\"587.5\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">回顾性验证</text><text x=\"587.5\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">前瞻性试验</text><line x1=\"165.0\" y1=\"88.0\" x2=\"185.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds43-arr)\"/><line x1=\"330.0\" y1=\"88.0\" x2=\"350.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds43-arr)\"/><line x1=\"495.0\" y1=\"88.0\" x2=\"515.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds43-arr)\"/></svg>",
              "caption": "P7 完整闭环顺序：需求分析→数据治理→模型开发→临床验证→注册审批→临床部署→持续监测→反馈回到需求"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 146\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"146\" fill=\"#f8fafc\"/><defs><marker id=\"bds44-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">医学 AI 产品全周期 7 阶段（下半环，持续监测再反馈优化）</text><rect x=\"22.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">⑤ 注册审批</text><text x=\"120.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">法规路径、文档准备</text><text x=\"120.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">获监管机构批准</text><rect x=\"242.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">⑥ 临床部署</text><text x=\"340.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">系统集成、用户培训</text><text x=\"340.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">实施于医疗环境</text><rect x=\"462.0\" y=\"46.0\" width=\"196.0\" height=\"84.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">⑦ 持续监测</text><text x=\"560.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">跟踪设备性能与患者结果</text><text x=\"560.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">性能漂移与反馈闭环</text><line x1=\"220.0\" y1=\"88.0\" x2=\"240.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds44-arr)\"/><line x1=\"440.0\" y1=\"88.0\" x2=\"460.0\" y2=\"88.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds44-arr)\"/></svg>",
              "caption": "持续监测数据反馈回前端需求/模型迭代，形成全生命周期闭环"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、需求分析、数据治理与模型开发要点（P8–P11）"
            },
            {
              "type": "p",
              "text": "**需求分析：Good vs Bad（P8 原页对比）**："
            },
            {
              "type": "list",
              "items": [
                "**Bad 示例**：“开发一个诊断肺癌的 AI”——过于模糊，谁用、在哪用、做到什么标准全不清楚。",
                "**Good 示例**：“**针对县域医院放射科，辅助识别直径 5–30 mm 肺结节，敏感性 ≥ 95%，假阳性率 ≤ 2 个/扫描**”——人群、场景、病灶尺度、性能阈值全部可检验。",
                "**需求分析三要素**：**用户画像**（谁用？三甲专家 vs 基层医生）｜**场景约束**（什么环境？门诊 vs 急诊）｜**成功标准**（什么指标？临床终点 vs 技术指标）。"
              ]
            },
            {
              "type": "p",
              "text": "**课内场景讨论（P9 多选讨论：“判断是否适合开发 AI 产品并说明理由”）**：选项 A 急诊科脑出血快速分诊（**非常适合**：时间敏感、影像客观征象明确、AI 擅长快速定量出血体积辅助分诊）、C 罕见病基因序列分析（适合：海量序列变异筛查是 AI 强项，辅助罕见病致病位点筛选）、E 社区高血压慢病管理（适合：数据连续、量大、规则与风险预测明确）属于典型高价值 AI 场景；B 美容整形效果预测（主观审美偏好强，需限定客观测量维度，争议较大）；D 晚期癌症患者心理抚慰（AI 可做情绪陪伴辅助，但深度共情与人际关怀难替代人）、F 复杂医患纠纷调解（涉及法律、责任认定、情感与伦理博弈，**极不适合由 AI 做最终裁决**）。该题为开放讨论题，重在理解“**客观数据可量化、风险可控、AI 辅助而非替代人的核心价值**”的需求筛选标准。"
            },
            {
              "type": "p",
              "text": "**数据治理四步与合规要求（P10 图 + 师备注补充）**："
            },
            {
              "type": "table",
              "head": [
                "数据治理环节",
                "具体工作（P10 原图）"
              ],
              "rows": [
                [
                  "**采集合规性**",
                  "审查 **HIPAA**（美国健康保险流通与责任法案）、**GDPR**（欧盟通用数据保护条例）和我国《**个人信息保护法**》合规性"
                ],
                [
                  "**标注质量控制**",
                  "审核标注者**资质**和一致性校验（**Kappa 值**）——师备注公式：**<code>κ = (p_o − p_e) / (1 − p_e)</code>**，其中 <code>p_o</code> 为标注员之间观察一致性比例，<code>p_e</code> 为基于随机因素导致的一致性；κ 范围 **−1 到 1**，**0 表示随机一致性，1 表示完全一致**"
                ],
                [
                  "**清洗标准化**",
                  "**DICOM 格式统一和去伪影**"
                ],
                [
                  "**隐私保护**",
                  "**脱敏、联邦学习和差分隐私**（师备注补充：差分隐私通过在数据中/查询结果引入数学噪声保护个体隐私，同时保留群体统计特征）"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**模型开发可解释设计原则（P11）**：**透明、一致、可验证、可追溯**。模型选型对比：逻辑回归、决策树、注意力 CNN 等相对可解释路线 vs 纯黑箱深度学习/集成模型。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、临床验证、注册审批、部署与持续监测（P12–P16）"
            },
            {
              "type": "table",
              "head": [
                "临床验证对比（P12 原表）",
                "数据来源",
                "核心指标",
                "评估意义"
              ],
              "rows": [
                [
                  "**回顾性验证**",
                  "**历史数据**",
                  "**AUC、灵敏度、特异性**",
                  "评估模型在**历史数据**上的表现"
                ],
                [
                  "**前瞻性试验**",
                  "**真实临床环境**",
                  "**临床终点改善、医生决策改变率**",
                  "评估模型在真实临床环境中的实际影响"
                ]
              ]
            },
            {
              "type": "table",
              "head": [
                "注册审批对比（P13 原表，SaMD = Software as a Medical Device 医疗器械软件）",
                "NMPA（中国）",
                "FDA（美国）"
              ],
              "rows": [
                [
                  "适用法规",
                  "**《医疗器械软件审查指导原则》**",
                  "**SaMD Guidance**"
                ],
                [
                  "文档要求",
                  "**算法性能研究 + 临床评价 + 网络安全**",
                  "**预定的变更控制计划（PCCP）**"
                ],
                [
                  "平均周期",
                  "**12–18 个月**",
                  "**6–12 个月**"
                ],
                [
                  "典型产品",
                  "**科亚医疗 CT-FFR**",
                  "**IDx-DR 眼底诊断**"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**临床部署三类挑战（P14 原脑图核对）**：① **流程挑战**——AI 结果介入诊疗流程、**SOP（标准作业程序）制定**、工作流嵌入；② **技术挑战**——**HIS/PACS 系统对接**、**DICOM 标准**（医学影像归档与通信标准）、**HL7 协议**（师备注：HL7 = Health Level Seven，电子数据交换标准，实现不同医疗信息系统之间互操作性）；③ **人力挑战**——医生培训，做到**会操作、会判读**。"
            },
            {
              "type": "p",
              "text": "**持续监测（P15，“AI 也需要术后随访”）**：监测三项核心内容——① **性能漂移**（数据分布变化导致准确率下降，如原图从 85% 逐步衰减）；② **用法漂移**（医生使用方式与最初预期设计不符）；③ **安全事件**（漏诊/误诊上报系统与用户满意度追踪）。"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "全周期“人的作用”——黄金法则：多学科团队（MDT）模式（P16）",
              "text": "三个核心角色协同：**算法实现者（工程师）**负责实现算法、追求技术指标；**临床医生**提出需求、标注数据、充当最终用户与需求提出者；**患者**贡献数据，是最终服务对象。没有医生与患者深度参与的纯工程师闭门造车无法做出合格医学 AI。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "在 Good vs Bad 需求对比（P8）中，下列哪条需求描述属于合格的“Good 示例”（　）。",
              "options": [
                "开发一个很聪明的诊断肺癌 AI",
                "针对县域医院放射科，辅助识别直径 5–30 mm 肺结节，敏感性 ≥ 95%，假阳性率 ≤ 2 个/扫描",
                "做一个全世界最好的医学软件",
                "让每个医生都满意即可"
              ],
              "answer": 1,
              "explain": "P8 原文 Good 示例；清晰满足用户画像、场景约束与量化成功标准三要素。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P8",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "数据标注质量一致性校验中，Kappa 系数（Kappa = (p_o − p_e)/(1 − p_e)）的取值范围与“完全一致”对应值分别是（　）。",
              "options": [
                "0 到 1；0 表示完全一致",
                "−1 到 1；κ = 1 表示完全一致，κ = 0 表示随机一致性",
                "0 到 100；50 表示完全一致",
                "−∞ 到 +∞；0 表示完全一致"
              ],
              "answer": 1,
              "explain": "P9 师备注给出公式与范围：κ∈[−1,1]，0 随机一致性，1 完全一致。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P9–P10",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "关于回顾性验证与前瞻性试验（P12 原表），下列说法正确的是（　）。",
              "options": [
                "回顾性验证使用真实临床实时干预数据并主要看医生决策改变率",
                "回顾性验证基于历史数据看 AUC/灵敏度/特异性；前瞻性试验在真实临床环境评估临床终点改善和医生决策改变率",
                "两者数据来源和评价指标完全相同",
                "前瞻性试验不需要任何临床终点指标"
              ],
              "answer": 1,
              "explain": "P12 原表两行内容已核对。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P12",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "NMPA 与 FDA 注册审批周期及文档特点（P13）对应正确的是（　）。",
              "options": [
                "NMPA 平均 12–18 个月（要求算法性能研究+临床评价+网络安全）；FDA 平均 6–12 个月（预定变更控制计划）",
                "NMPA 平均 1 天，FDA 平均 10 年",
                "中国典型产品只有 IDx-DR，美国典型产品是 CT-FFR",
                "两者都无需任何临床评价文档"
              ],
              "answer": 0,
              "explain": "P13 原表已核对；科亚医疗 CT-FFR 为 NMPA 典型产品，IDx-DR 眼底诊断为 FDA 典型产品。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P13",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "医学 AI 临床部署的“技术挑战”（P14 原脑图）指的是（　）。",
              "options": [
                "AI 结果介入诊疗流程与 SOP 制定",
                "HIS/PACS 系统对接、DICOM 标准与 HL7 协议",
                "医生培训与会判读",
                "纯粹的患者挂号排队时间"
              ],
              "answer": 1,
              "explain": "P14 脑图：流程挑战（AI介入流程/SOP/工作流嵌入），技术挑战（HIS/PACS/DICOM/HL7），人力挑战（医生培训/会操作/会判读）。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P14",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "持续监测（P15“AI 也需要术后随访”）中需要重点监测的内容有（　）。",
              "options": [
                "性能漂移（数据分布变化导致准确率下降）",
                "用法漂移（医生使用方式与预期不符）",
                "漏诊/误诊等安全事件上报",
                "用户满意度与患者结果",
                "完全不用监测，获批后永久免检"
              ],
              "answer": [
                0,
                1,
                2,
                3
              ],
              "explain": "P15 列出性能漂移、用法漂移与安全事件监测，图框标注跟踪设备性能和患者结果。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P7–P15",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "在医学 AI 全周期 MDT 模式中，算法工程师只负责技术实现，临床医生承担提出需求、标注数据与最终用户把关的角色，患者是服务对象。",
              "answer": true,
              "explain": "P16 黄金法则原图：算法实现者（实现算法追求指标）、临床医生（提出需求标注数据最终用户）、患者（贡献数据服务对象）。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P16",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "用 Kappa 系数公式说明两位影像科医生对一批 CT 结节良恶性的标注一致性，为什么除了看简单一致百分比外还要看 Kappa，并解释其数值含义。",
              "answerPoints": [
                "简单一致率可能因随机碰巧一致而虚高，Kappa 通过扣除基于随机因素导致的一致性 p_e 来校正",
                "公式 κ=(p_o−p_e)/(1−p_e)，p_o 为观察一致性，p_e 为随机一致性",
                "κ 范围 −1 到 1：κ=0 表示仅为随机一致性，κ=1 表示完全一致，κ 越接近 1 说明标注者间真实一致性越高"
              ],
              "explain": "P10 Kappa 标注一致性要求及 P9 师备注公式补充。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P9–P10",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "可解释核心理论（上）：Explainable 与 Interpretable、法规依据与内在白盒模型",
          "summary": "NMPA、FDA 与个保法均要求临床 AI 决策透明可追溯；必须区分事后可解释 Explainable（黑箱+SHAP/LIME/Grad-CAM）与内在可理解 Interpretable（线性回归、决策树、CAM 白盒）；掌握急诊 Lasso 风险分层与决策树计算。",
          "tags": [
            "Explainable",
            "Interpretable",
            "白盒黑盒",
            "NMPA 6.3条",
            "个保法24条",
            "Lasso 回归",
            "心梗风险公式",
            "决策树深度4",
            "CAM",
            "脑肿瘤热图"
          ],
          "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P18–P25、P56",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-17-医学可用人工智能v1(4).pptx》，课件标题标识「第十七章」（标题页见 P1，题名《医学可用人工智能》），主讲教师：黄东；对应课程教学课次第 17 次「医学可用人工智能」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P18–P25。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-17-医学可用人工智能v1(4).pptx。本知识点正文严格依据该课堂课件整理。 第 II 部分“医学 AI 的可解释理论”（目录页 P6 标为难点）前半：法规与实例 P18，Explainable vs Interpretable 对比表 P19（P56 课堂总结重复该表），随堂单选 P20（深度4决策树）、P22（Lasso），内在模型 Lasso 风险分层 P21（原图公式已核对）、决策树头痛路径 P23、注意力/CAM 与六种脑肿瘤可视化 P24–P25。P20、P22 选项颜色统一无高亮，答案依 P19 定义推导明确。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、为什么“不可解释”在医疗 AI 中寸步难行：法规与监管依据（P18）"
            },
            {
              "type": "table",
              "head": [
                "法规/指导原则（P18）",
                "原文要求（课件引文）",
                "配套实例"
              ],
              "rows": [
                [
                  "**FDA《AI 软件预认证指南》2021**",
                  "“任何影响临床决策的 AI，若无法提供决策依据，不得用于 **III 类医疗器械**”",
                  "2023 年一款 AI 心衰预测产品因“**解释模块缺失**”被发补 **3 次**"
                ],
                [
                  "**NMPA《人工智能医疗器械注册审查指导原则》2022 版第 6.3 条**",
                  "“申请人应明确算法**可追溯性分析**的方法及输出形式”",
                  "**科亚医疗 CT-FFR** 需提交**梯度加权类激活映射图（Grad-CAM）**作为解释材料"
                ],
                [
                  "**《个人信息保护法》2021 第 24 条**",
                  "“利用个人信息进行自动化决策，应保证决策的**透明度**”",
                  "患者有权要求医院解释“为什么 AI 说我是高风险”。课件警示语：**不可解释的 AI = 非法医疗器械**（强调受监管高风险医疗器械范畴内的透明度底线）"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、核心区分：Explainable（事后可解释） vs Interpretable（内在可理解）（P19/P56 原表）"
            },
            {
              "type": "table",
              "head": [
                "对比维度",
                "Explainable（可解释性）——“事后打补丁 / 黑盒开盖”",
                "Interpretable（可理解性）——“内在透明 / 白色盒子”"
              ],
              "rows": [
                [
                  "本质",
                  "**黑箱模型 + 事后解释工具**",
                  "**模型本身就是白盒**"
                ],
                [
                  "代表方法",
                  "**SHAP / LIME / Grad-CAM**",
                  "**线性回归、决策树、CAM**"
                ],
                [
                  "临床类比",
                  "**医生诊断后写病历解释**",
                  "**医生边诊断边口述思路**"
                ],
                [
                  "性能特点",
                  "模型性能高（可用大模型/集成模型）",
                  "性能略低（受白盒模型表达容量限制）"
                ],
                [
                  "FDA 态度",
                  "允许，但**需验证解释稳定性**",
                  "**优先推荐，无需额外解释**"
                ],
                [
                  "适用场景",
                  "**筛查、辅助诊断**",
                  "**急诊、手术、危急值**（30 秒生死决策场景）"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "形象比喻与随堂题（P19、P20）",
              "text": "**Interpretable = 白色盒子**（透明但容量小）；**Explainable = 黑色盒子开盖**（容量大但开盖麻烦）。\n**【课内单选 P20（3 分，难易度难）】**：下列属于“Interpretable（内在可解释）”的是（　）：A 深度学习+Grad-CAM；B 随机森林+LIME；C **决策树模型（深度 = 4）**；D XGBoost+SHAP。\n**答案：C**。A、B、D 都是“黑箱/集成模型 + 事后解释工具”，只有**浅层决策树本身结构透明**，属于内在可理解（白盒）。注意 CAM 在 P19/P56 表中被列入内在透明方法一栏（其类激活图直接来自分类层权重加权），与 P24–P25 注意力机制可视化结合理解。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、内在可解释模型 1：线性模型（Lasso 急诊心梗风险分层精算，P21–P22）"
            },
            {
              "type": "p",
              "text": "**急诊场景（P21）**：胸痛患者 **30 秒内**完成心梗风险分层。模型为 **Lasso 回归（7 个变量示例给出其中主要 5 项权重公式）**——P21 原图公式："
            },
            {
              "type": "code",
              "text": "心梗风险 = 基线风险 0.10 + 0.31×ST段抬高 + 0.28×肌钙蛋白升高 + 0.15×(年龄>65)\n          + 0.12×糖尿病史 − 0.08×女性（保护因素）\n判定阈值：风险值 > 0.60 → 启动导管室"
            },
            {
              "type": "p",
              "text": "**公式含义与优势**：二分类变量阳性取 <code>1</code>、阴性取 <code>0</code>（如男性“女性”项取 <code>0</code>；68 岁满足“年龄>65”取 <code>1</code>）。优势是**透明、可调整系数、极速、计算量小、可控、变量贡献一目了然**，被称为“急诊室的透明计算器”；局限是线性表达**性能有限**。"
            },
            {
              "type": "note",
              "variant": "key",
              "title": "【P21 页内患者自测精算】",
              "text": "**患者情况**：男性，68 岁，有糖尿病史，ST 段抬高阳性，肌钙蛋白升高阳性。\n逐项代入（基线 0.10）：\n<code>风险 = 0.10 + 0.31×1(ST抬高) + 0.28×1(肌钙蛋白升) + 0.15×1(68>65) + 0.12×1(糖尿病) − 0.08×0(男性非女性)</code>\n<code>= 0.10 + 0.31 + 0.28 + 0.15 + 0.12 = 0.96</code>。\n因为 **<code>0.96 > 0.60</code>**，**超过阈值，应立即启动导管室（行急诊冠脉介入评估）**。同时医生能清楚指出风险主要来自 ST 段抬高（贡献 +0.31）与肌钙蛋白升高（+0.28），保护因素“女性”为 0 不扣分。"
            },
            {
              "type": "p",
              "text": "**【课内单选 P22（3 分，难易度难）】**：急诊要求 30 秒出结果且医生直接理解决策逻辑 → **答案 B（Lasso 回归，线性模型）**；A 深度学习集成模型为黑箱，C/D 需事后 SHAP/Grad-CAM 解释且计算链复杂，不符合直接理解逻辑的要求。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、内在可解释模型 2：决策树与模型 3：注意力/CAM 可视化（P23–P25）"
            },
            {
              "type": "p",
              "text": "**决策树（深度 = 4）——检查推荐的“路由器”（P23）**：场景为“头疼患者该做 CT 还是 MRI？”。优势：① **可追问**——医生点击“为什么做 CT？”，系统高亮路径如“**突发剧烈 + 呕吐 → 立即 CT**”；② **可修改**——可调整阈值（如“持续 > 1 周/2 周就 MRI”）。P23 分支图示例：头疼患者分两支——**突发剧烈 + 呕吐**支路走向**立即 CT**；**慢性隐痛 + 伴视力模糊/无神经体征**及**持续 > 2 周**分支分别导向**观察**或 **MRI**。局限：决策树太深（深度过大）会记不住，失去内在透明优势。"
            },
            {
              "type": "p",
              "text": "**注意力机制可视化 / CAM（类激活映射，P24–P25）**：课件把 CAM/注意力热图称为 AI 的“**目光**”追踪器。P24 原图以识别 Australian terrier（澳大利亚梗犬）为例展示 CAM 原理：最后一层卷积特征图 <code>CONV</code> 经全局平均池化（**GAP**）进入全连接权重 <code>W₁, W₂ … W_n</code>，取目标类别的权重向量 <code>W*</code> 与对应特征图加权线性组合（<code>W* · A</code>）得到该类别专属热力图（Class Activation Map）。P25 医学案例：**六种脑肿瘤分类**——**高级别胶质瘤（HGG）、低级别胶质瘤（LGG）、脑转移瘤（METS）、脑膜瘤（MEN）、垂体腺瘤（PA）与听神经瘤（AN，图中缩写 AM/听神经瘤文字）**（原始扫描序列标注 **T1c** 增强 T1 像及对应 **CAM** 热力图），让医生检查模型关注的是不是肿瘤病灶区域。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "【P20 课内单选（3 分）】下列模型中，属于“Interpretable（内在可解释/内在可理解）”类型的是（　）。",
              "options": [
                "深度学习模型 + Grad-CAM 事后解释",
                "随机森林模型 + LIME 局部解释",
                "决策树模型（深度 = 4）",
                "XGBoost 模型 + SHAP 特征贡献分析"
              ],
              "answer": 2,
              "explain": "P19 表将线性回归、决策树、CAM 列为模型本身白盒的内在可理解方法；A/B/D 均为黑箱加事后解释工具。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P19–P20",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "【P22 课内单选（3 分）】急诊需 30 秒内完成胸痛心梗风险分层且医生能直接理解决策逻辑，最适合的模型是（　）。",
              "options": [
                "深度学习集成模型",
                "Lasso 回归（线性模型）",
                "梯度提升树 + SHAP 解释",
                "卷积神经网络 + Grad-CAM"
              ],
              "answer": 1,
              "explain": "P21 说明 Lasso 线性模型透明、极速、变量贡献一目了然（“急诊室的透明计算器”）；P22 选项 B。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P21–P22",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "【P21 精算】按课件心梗风险公式（基线 0.10，ST 抬高权重 0.31、肌钙蛋白升 0.28、年龄>65 为 0.15、糖尿病史 0.12、女性 −0.08，阈值 >0.60 启动导管室），一名男性 68 岁、有糖尿病史、ST 段抬高阳性、肌钙蛋白升高阳性的患者最终风险值与处置是（　）。",
              "options": [
                "风险 0.61，观察即可",
                "风险 0.96，超过 0.60 阈值，启动导管室",
                "风险 0.49，低于阈值",
                "风险 0.88，无需导管室"
              ],
              "answer": 1,
              "explain": "0.10 + 0.31 + 0.28 + 0.15 + 0.12 − 0 = 0.96 > 0.60，故启动导管室。男性“女性”保护项为 0 而非 −0.08。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P21",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "按 P19/P56 原表，关于 Explainable 与 Interpretable 的 FDA 态度与适用场景，下列说法正确的是（　）。",
              "options": [
                "Interpretable 适用于急诊、手术、危急值且 FDA 优先推荐；Explainable 适用于筛查辅助诊断但需验证解释稳定性",
                "Explainable 模型本身是白盒无需解释",
                "Interpretable 性能总是比所有大模型高",
                "FDA 禁止使用任何决策树模型"
              ],
              "answer": 0,
              "explain": "P19/P56 原表逐行对比：FDA 对 Explainable“允许但需验证解释稳定性”，对 Interpretable“优先推荐无需额外解释”；适用场景急诊危急 vs 筛查辅助。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P19–P56",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "科亚医疗 CT-FFR 提交 NMPA 审查时需提交的模型解释材料（P18 实例）是（　）。",
              "options": [
                "梯度加权类激活映射图（Grad-CAM）",
                "一张手绘卡通图",
                "患者签名海报",
                "纯随机噪声图"
              ],
              "answer": 0,
              "explain": "P18 明确实例：科亚医疗 CT-FFR 需提交梯度加权类激活映射图（Grad-CAM）作为解释材料。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P18",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "在 P21 Lasso 心梗风险公式中，属于“增加心梗风险”正向贡献的变量有（　）。",
              "options": [
                "ST 段抬高（权重 +0.31）",
                "肌钙蛋白升高（权重 +0.28）",
                "年龄 > 65（权重 +0.15）与糖尿病史（权重 +0.12）",
                "女性（权重 −0.08，保护因素）",
                "男性（女性项取 0）"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "前四项正向指标为 A–C 中的四个危险变量；女性项权重为 −0.08 是保护因素，D 项若勾会扣减风险。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P21",
              "freq": "中频"
            },
            {
              "type": "judge",
              "stem": "在浅层决策树（如深度 = 4）中，医生可以追问“为什么建议做 CT”，系统通过高亮“突发剧烈 + 呕吐”等判定路径进行解释。",
              "answer": true,
              "explain": "P23 决策树优势原句：“可追问：医生点击‘为什么做CT？’→ 系统高亮路径‘突发剧烈+呕吐’”，同时可修改阈值。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P23",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "说明为什么在急诊、手术、危急值场景中课件更推荐 Interpretable 白盒模型，而在一般筛查辅助诊断中可接受 Explainable 模型。",
              "answerPoints": [
                "急诊/手术/危急值场景容错空间极小、决策时间极短（如心梗 30 秒分层），医生必须当场直接理解模型决策逻辑并快速干预，黑箱事后解释既慢又需额外验证",
                "Interpretable 模型（线性回归、浅层决策树）本身是白盒，医生可边诊断边理解变量权重或判定路径，FDA 亦优先推荐",
                "筛查与常规辅助诊断场景时间压力相对缓和，可使用高性能深度模型并由 SHAP/LIME/Grad-CAM 事后解释辅助，但需验证解释稳定性并由医生复核"
              ],
              "explain": "依据 P19 适用场景行与 P21–P23 临床类比归纳。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P19–P23",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "可解释核心理论（下）：SHAP、LIME、Grad-CAM 精算与解释局限",
          "summary": "SHAP 基于合作博弈 Shapley 值计算特征边际贡献加权平均，可解释单个预测正负推力；LIME 在预测邻域扰动样本训练局部可解释简化模型；Grad-CAM 用类别梯度反传加权卷积特征图并 ReLU；需掌握三者的计算与核心区别。",
          "tags": [
            "SHAP",
            "Shapley 值",
            "边际贡献",
            "蜂群图力图",
            "LIME",
            "局部线性近似",
            "扰动样本",
            "Grad-CAM",
            "Guided Grad-CAM",
            "解释悖论"
          ],
          "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P26–P36",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-17-医学可用人工智能v1(4).pptx》，课件标题标识「第十七章」（标题页见 P1，题名《医学可用人工智能》），主讲教师：黄东；对应课程教学课次第 17 次「医学可用人工智能」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P26–P36。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-17-医学可用人工智能v1(4).pptx。本知识点正文严格依据该课堂课件整理。 事后解释三大方法：SHAP 原理与力图/蜂群图 P26–P27（师备注补充 Shapley 值细节）、填空题 P28（原题已核对数值）；LIME 原理与流程 P29–P31（P29–P31 备注补充五步流程与扰动局部加权细节）；SHAP vs LIME 单选 P32；Grad-CAM P33–P34（P32 备注与 P33 流程图已核对）；可解释性局限与小结 P35–P36。填空计算结果已用 Python 核对。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、事后解释方法 1：SHAP（SHapley Additive exPlanation，P26–P28）"
            },
            {
              "type": "p",
              "text": "**博弈论起源（P25 师备注）**：SHAP 基于**合作博弈论中的 Shapley 值（由 L.S. Shapley 于 1953 年提出）**，构建加性解释模型，把**所有特征视为“贡献者”（合作联盟成员）**，计算各特征对模型输出的**边际贡献**，从全局与局部两个层面解释黑盒模型。"
            },
            {
              "type": "p",
              "text": "**SHAP 计算三步逻辑（P26 原文）**："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 162\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"162\" fill=\"#f8fafc\"/><defs><marker id=\"bds45-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">Shapley 值 / SHAP 计算原理（P26 原文）</text><rect x=\"22.0\" y=\"46.0\" width=\"196.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"120.0\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">① 枚举所有联盟子集</text><text x=\"120.0\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">所有可能的特征组合</text><text x=\"120.0\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">从没有特征到包含全部特征</text><rect x=\"242.0\" y=\"46.0\" width=\"196.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"340.0\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">② 计算单个特征边际贡献</text><text x=\"340.0\" y=\"94.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">比较“含特征 A 组合的预测值”</text><text x=\"340.0\" y=\"110.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">与“不含 A 其余相同组合的预测值</text><text x=\"340.0\" y=\"126.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">”之差</text><rect x=\"462.0\" y=\"46.0\" width=\"196.0\" height=\"100.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"560.0\" y=\"82.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">③ 所有组合加权平均</text><text x=\"560.0\" y=\"102.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">Shapley 值 = 该特征在所有</text><text x=\"560.0\" y=\"118.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">特征组合中边际贡献的加权平均</text><line x1=\"220.0\" y1=\"96.0\" x2=\"240.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds45-arr)\"/><line x1=\"440.0\" y1=\"96.0\" x2=\"460.0\" y2=\"96.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds45-arr)\"/></svg>",
              "caption": "SHAP 值既给出方向（正/负）又给出定量大小"
            },
            {
              "type": "list",
              "items": [
                "**局部单个预测的“推力”解释（P27 原文）**：SHAP 核心可解释**单个预测结果**。对某个样本预测，需要知道每个特征把预测结果从**基准值（base value，如 XGBoost 基线输出）**往“高”推了还是往“低”推了、推了多少——这个**推力的大小和方向就是该特征对该样本预测的 SHAP 值**。",
                "**读图规则（P27 力图/蜂群图）**：**SHAP 值为正**（右推，如 <code>+0.6</code> 方向）→ 提高模型输出（原健康评分示例中“提高健康评分（健康变差）”）；**SHAP 值为负** → 降低模型输出（向基准值反方向拉动）。示例 <code>base value</code> 出发叠加各特征正/负贡献后到达该样本预测值 <code>f(x)</code>（图中样本 f(x)=0.73，左侧基准线约 0.0 附近）。P26 蜂群图左侧还展示随机森林特征重要性（去年健康等级、入院脉搏、年龄、入院肺活量等）对比：特征重要性只看影响大小，**不告诉你对单个患者是往好推还是往坏推，SHAP 则定量指明每个特征对当前个体的贡献**。",
                "**应用场景前提（P32 备注补充）**：解释方法**不需要修改模型框架，是在模型训练好之后于测试阶段进行解释**（事后解释）。"
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "【课内填空题（P28，3 分，难易度中）完整解答】",
              "text": "**原题**：某 AI 模型预测患者术后并发症风险，**基准风险（所有特征为平均水平时）为 0.20**。某患者各特征 SHAP 值为：术前感染（有）<code>+0.35</code>；年龄 55 岁 <code>+0.12</code>；术后护理达标（是）<code>-0.18</code>；手术时长 90 分钟 <code>+0.05</code>。请计算①最终并发症预测风险值、②对风险影响最大的特征、③（正向/负向？）。\n\n**解答**：\n① **最终预测风险 = 基准风险 + 所有 SHAP 值之和**\n<code>= 0.20 + (+0.35) + (+0.12) + (−0.18) + (+0.05) = 0.54</code>（**0.54**，即约 54%）。\n② **影响最大的特征**：比较各 SHAP 值的**绝对值**——<code>|+0.35| = 0.35</code> 最大（其余为 0.18、0.12、0.05），故为 **术前感染（有）**。\n③ **影响方向**：<code>+0.35</code> 为正号，故为**正向**（将并发症风险相对基准值往上推高了 0.35；而“术后护理达标”的 <code>-0.18</code> 是负向推力，降低了风险）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、事后解释方法 2：LIME（Local Interpretable Model-Agnostic Explanations，P29–P31）"
            },
            {
              "type": "note",
              "variant": "info",
              "title": "LIME 核心思想（P29 原文类比）",
              "text": "复杂 AI 模型的整体行为很难理解，就像理解**自动驾驶汽车整个复杂系统**很难且耗时；LIME 的做法是**聚焦于特定时刻（特定预测实例）**，基于当时环境因素**创建一个简化的可解释模型**来近似复杂模型在局部的行为——如同理解汽车为什么在某一刻突然刹车，而不必先搞懂整个工厂全部零件。"
            },
            {
              "type": "p",
              "text": "**LIME 五步工作流程（P30 图 + 师备注完整版）**："
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 164\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"164\" fill=\"#f8fafc\"/><defs><marker id=\"bds46-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"27.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">LIME 五步工作流程（P30 原图五步标题＋师备注细节）</text><rect x=\"22.0\" y=\"46.0\" width=\"141.0\" height=\"102.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"92.5\" y=\"83.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">1. 选择预测实例</text><text x=\"92.5\" y=\"103.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">确定需要解释的</text><text x=\"92.5\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">特定 AI 预测样本 x</text><rect x=\"187.0\" y=\"46.0\" width=\"141.0\" height=\"102.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"257.5\" y=\"83.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">2. 生成扰动样本</text><text x=\"257.5\" y=\"103.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">在选定预测邻域生成</text><text x=\"257.5\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">略微改变的输入变体</text><rect x=\"352.0\" y=\"46.0\" width=\"141.0\" height=\"102.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"422.5\" y=\"83.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">3. 观察模型响应</text><text x=\"422.5\" y=\"103.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">记录原黑箱模型对</text><text x=\"422.5\" y=\"119.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">各扰动样本的预测</text><rect x=\"517.0\" y=\"46.0\" width=\"141.0\" height=\"102.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"587.5\" y=\"74.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">4–5. 局部加权建模</text><text x=\"587.5\" y=\"92.0\" font-size=\"13\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">与提取</text><text x=\"587.5\" y=\"112.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">构建可解释简化模型</text><text x=\"587.5\" y=\"128.5\" font-size=\"11.5\" fill=\"#334155\" font-weight=\"normal\" text-anchor=\"middle\">→ 提取最有影响力特征</text><line x1=\"165.0\" y1=\"97.0\" x2=\"185.0\" y2=\"97.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds46-arr)\"/><line x1=\"330.0\" y1=\"97.0\" x2=\"350.0\" y2=\"97.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds46-arr)\"/><line x1=\"495.0\" y1=\"97.0\" x2=\"515.0\" y2=\"97.0\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#bds46-arr)\"/></svg>",
              "caption": "局部加权：与原始样本越相似的扰动样本权重越大；图像上用灰度遮挡超像素生成扰动"
            },
            {
              "type": "p",
              "text": "**技术细节补充（P30–P31 图与师备注）**：对图像解释时通过**关闭（置灰）部分可解释组件（超像素 superpixels）**生成扰动实例数据集；对每个扰动实例得到模型（如识别“树蛙 tree frog”）的输出概率；然后训练一个**局部加权的简单线性回归模型（Locally weighted regression）**——**越接近原始图像的扰动实例权重越高**；最后将正权重最高的超像素作为解释高亮显示，其余部分置灰。P31 示例数值：扰动模型给出的概率（如扰动样本中 0.85 等）经局部加权回归拟合后，原查询图像的局部近似输出 **<code>P(tree frog) = 0.54</code>**，据此圈出解释区域（Explanation）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、事后解释方法 3：Grad-CAM（P32 备注、P33–P34）"
            },
            {
              "type": "p",
              "text": "**Grad-CAM（梯度加权类激活映射）流程（P32 备注 + P33 原图逐步核对）**：无需修改 CNN 内部结构，给定一张图像和感兴趣的类别 <code>c</code>（例如 **tiger cat**）："
            },
            {
              "type": "list",
              "items": [
                "① **前向传播**：图像进入模型 CNN 部分前向传播，经卷积层得到**卷积特征图 <code>A^k</code>**（Rectified Conv Feature Maps，k 为通道索引），再经全连接层得到 softmax 层**之前**的各类别分数 <code>y_c</code>；",
                "② **类别置 1 反向传播**：将目标类别分数 <code>y_c</code> 设为 1，其他类别的梯度设为 0；把 <code>y_c</code> **反向传播至卷积特征图 <code>A^k</code>**，计算每个特征图通道的梯度全局平均权重 **<code>w_k^c</code>**（反映通道 k 对类别 c 的重要程度）；",
                "③ **加权组合与 ReLU**：将权重 <code>w_k^c</code> 对各通道特征图加权求和 **<code>Σ w_k^c · A^k</code>**，再经过 **ReLU** 激活（只保留对目标类别有正向贡献的区域、滤掉负向抑制区域），即得粗糙的 **CAM/Grad-CAM 热力图**（叠加回原图显示红色高温区域，如老虎猫头部）。",
                "④ **Guided Grad-CAM（P33 图左半）**：将 **Guided Backpropagation（引导反向传播，保留高分辨率的细粒度像素梯度）** 与 **Grad-CAM** 热力图做点乘（图中 <code>⊗</code> 乘法圆点），融合“粗粒度类别定位 + 细粒度像素边缘”，生成更精细清晰的 **Guided Grad-CAM** 解释图。",
                "**医学应用实例（P34）**：Zheng, Yao 等 *UniVisNet: A Unified Visualization and Classification Network for accurate grading of gliomas from MRI*（*Computers in Biology and Medicine* 165, 2023:107332）对比展示 **Grad-CAM++、LayerCAM、AblationCAM 与 UniVisNet** 在脑胶质瘤（gliomas）MRI 分级上的可视化热力图覆盖效果（从 low 蓝色到 high 红黄色的注意力集中程度）。"
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "【课内单选（P32，1 分，难易度中）】SHAP 与 LIME 的核心区别",
              "text": "选项：A. SHAP 基于局部线性近似，LIME 基于特征边际贡献加权平均；B. SHAP 适用图像 AI，LIME 适用数值特征 AI；C. **SHAP 能计算每个特征对单个预测的定量贡献，LIME 聚焦局部简化模型解释**；D. SHAP 无需依赖原始模型，LIME 必须与原始模型绑定使用。\n**正确答案：C**。A 恰好把两者机制对调了；B 错在两者均可用于图像与表格特征（只是常用视角不同）；D 错在两者都属于事后解释，都需要查询原黑箱模型的预测输出。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "四、可解释性的两大深层局限与本节小结（P35–P36）"
            },
            {
              "type": "table",
              "head": [
                "局限",
                "课件表述（P35 原文数字与逻辑）",
                "临床后果"
              ],
              "rows": [
                [
                  "**不确定性原理（性能与解释精度的张力）**",
                  "“解释精度 vs 模型性能不可兼得”——课件给出的量化示例：**对同一模型，解释误差 ↓5% → 模型 AUC ↓2%**",
                  "“解释越精确，模型越‘笨’”（白盒高解释模型在复杂任务上可能牺牲预测判别力）"
                ],
                [
                  "**解释悖论（解释本身需要被解释）**",
                  "循环追问：**SHAP 值 → SHAP 值怎么算的？→ 参数解释 → 参数怎么选的？**",
                  "医生问“为什么 SHAP 是 0.3 不是 0.4？”时容易陷入无限追问，患者更难从解释中直接获益"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**本章可解释性小结（P36、P56）**：① 分清**内在可解释（Interpretable）**（模型本身可解释）与**事后可解释（Explainable）**（用技术方法解释复杂模型）；② **可解释性和模型性能往往不可兼得**，临床选型需在性能、透明度与场景风险之间权衡（P35 页顶设问“大模型可解释性强吗？”——大模型参数极多，既依赖事后解释工具，也面临解释悖论）。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "【P28 课内填空计算】某患者术后并发症基准风险为 0.20，各特征 SHAP 值为：术前感染 +0.35、年龄 +0.12、术后护理达标 −0.18、手术时长 +0.05。该患者最终预测风险值及对风险影响最大且方向为正的特征分别是（　）。",
              "options": [
                "0.54；术前感染（正向）",
                "0.32；术后护理达标（负向）",
                "0.74；年龄（正向）",
                "0.20；手术时长（正向）"
              ],
              "answer": 0,
              "explain": "0.20+0.35+0.12−0.18+0.05 = 0.54；绝对值最大 SHAP 为 +0.35（术前感染），正号表示正向推高并发症风险。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P28",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "【P32 课内单选】关于 SHAP 和 LIME 两种事后解释方法的核心区别，正确的是（　）。",
              "options": [
                "SHAP 基于局部线性近似，LIME 基于特征边际贡献加权平均",
                "SHAP 适用于图像类 AI，LIME 适用于数值型特征 AI",
                "SHAP 能计算每个特征对单个预测的定量贡献，LIME 聚焦局部简化模型解释",
                "SHAP 无需依赖原始模型，LIME 必须与原始模型绑定使用"
              ],
              "answer": 2,
              "explain": "A 项机制写反；B 限定使用模态错误；D 两者事后解释均需原模型输出响应；C 准确概括 P26–P31 原理。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P26–P32",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "SHAP 在解释单个样本预测时，某特征的 SHAP 值为 −0.18 意味着什么（　）。",
              "options": [
                "该特征使该样本的预测风险相对于基准值降低了 0.18（往低推了 0.18）",
                "该特征让风险增加了 0.18",
                "该特征完全没有任何影响",
                "该患者的基准值变成了 −0.18"
              ],
              "answer": 0,
              "explain": "P27 原文：特征把预测往高推还是往低推、推多少就是 SHAP 值；负值代表降低模型输出。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P27–P28",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在 LIME 对图像模型的局部解释（P30–P31 师备注与图）中，为了准确拟合原样本附近的局部决策边界，构建局部加权线性回归时应（　）。",
              "options": [
                "对所有扰动样本一视同仁等权重，不管离原图多远",
                "给与原始图像更相似的扰动实例更高权重（局部加权），图像扰动通过置灰关闭部分超像素生成",
                "完全忽略原模型的预测结果，只用标签真值训练",
                "用深度神经网络再建一个更复杂的黑箱来拟合"
              ],
              "answer": 1,
              "explain": "P30 师备注：关闭可解释组件生成扰动，得到树概率后学习局部加权的简单线性模型——更关注与原图更相似的实例；P30 流程第4步为构建简化可解释模型。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P30–P31",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "Grad-CAM 计算中，在将各通道权重 w_k^c 与对应卷积特征图加权求和后，为什么要加一步 ReLU（P33 流程图）？",
              "options": [
                "让所有像素都变成正无穷",
                "只保留对目标类别有正向贡献的神经元激活区域，滤除负向抑制区域，得到目标类别的定位热力图",
                "把卷积层变成决策树",
                "随机丢弃一半图像通道使图像变模糊"
              ],
              "answer": 1,
              "explain": "P33 原图明确画出权重求和进入 ReLU 模块后输出 Grad-CAM 热图；结合权重反传机制只保留正向响应。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P33",
              "freq": "中频"
            },
            {
              "type": "single",
              "stem": "P33 左侧展示 “Guided Grad-CAM” 的生成方式是将哪两者做逐像素点乘（⊗）？",
              "options": [
                "Guided Backpropagation（引导反向传播）与 Grad-CAM 热力图",
                "LIME 权重与 SHAP 值",
                "原始图像灰度均值与决策树概率",
                "Kappa 系数与 AUC"
              ],
              "answer": 0,
              "explain": "P33 原图左侧箭头：Guided Backpropagation 输出与下方 Grad-CAM 热图经乘法圆点 ⊗ 合成 Guided Grad-CAM 精细解释图。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P33",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "根据 P35 对可解释性局限的讨论，下列理解正确的有（　）。",
              "options": [
                "解释精度与模型性能之间往往存在张力（不确定性原理）",
                "课件示例量化关系为解释误差下降 5% 伴随模型 AUC 下降 2%，提示追求极致解释可能让模型“变笨”",
                "解释悖论指解释本身又需要被解释（如追问 SHAP 值怎么算的、参数怎么选的）",
                "完美解释不需要任何数学假设，也永远不会引发进一步追问",
                "医生面对 SHAP=0.3 而非 0.4 的进一步追问说明解释方法本身也存在理解成本"
              ],
              "answer": [
                0,
                1,
                2,
                4
              ],
              "explain": "P35 明确列出“不确定性原理”与“解释悖论”两块及对应示例；D 与解释悖论直接矛盾。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P35",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "比较 SHAP、LIME、Grad-CAM 三种事后解释方法各自的核心机制与最适合解释的输出形式。",
              "answerPoints": [
                "SHAP：基于博弈论 Shapley 值计算各特征在特征子集联盟中的边际贡献加权平均，输出每个特征对单个预测的定量正负贡献值（表格/数值特征解释突出，也有蜂群图/力图）",
                "LIME：在目标预测样本邻域生成扰动并查询黑箱输出，训练局部加权可解释简化模型（如线性回归），输出局部影响该预测的关键特征或关键超像素区域",
                "Grad-CAM：将目标类别分数梯度反向传播到 CNN 卷积特征图求通道权重并加权求和经 ReLU，输出空间定位的类激活热力图（图像病灶区域定位，如 CT-FFR 与脑胶质瘤分级）"
              ],
              "explain": "综合 P26–P34 三方法原理归纳。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P26–P34",
              "freq": "中频",
              "level": "重点"
            }
          ]
        },
        {
          "title": "医学 AI 伦理问题与五大解决策略：四原则、算法偏见、责任告知与人机协同",
          "summary": "医学伦理四原则在 AI 时代面临数据授权、算法偏见、责任归属、透明度告知与医生异化五大挑战；对应策略包括动态知情同意、公平性损失约束、强制责任保险、分层告知模型与按 AI 置信度分级的人机协同制度。",
          "tags": [
            "不伤害原则",
            "有利原则",
            "公正原则",
            "尊重自主原则",
            "知情同意伪命题",
            "算法偏见",
            "责任归属",
            "三种告知模式",
            "公平性惩罚项",
            "分层告知",
            "人机协同分级"
          ],
          "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P38–P54、P57",
          "content": [
            {
              "type": "note",
              "variant": "info",
              "title": "课件来源与课次",
              "text": "【课件来源与课次】课堂课件《大数据-17-医学可用人工智能v1(4).pptx》，课件标题标识「第十七章」（标题页见 P1，题名《医学可用人工智能》），主讲教师：黄东；对应课程教学课次第 17 次「医学可用人工智能」（课次安排表见 《大数据-5-自然语言处理-轨道4.pptx》（第五章）P62），本知识点对应幻灯片 P38–P57。文件位置：G:\\学习资料\\学习资料蒸馏\\大三上\\医学大数据与人工智能基础\\大数据ＰＰＴ.zip → 大数据ＰＰＴ\\大数据-17-医学可用人工智能v1(4).pptx。本知识点正文严格依据该课堂课件整理。 第 III 部分“医学 AI 的伦理问题”（目录页 P6 标为重点）P38–P48（P44、P47、P48 随堂单选答案依原页定义明确）与第 IV 部分“医学 AI 伦理的解决策略”P50–P54（五大策略逐条公式与数值已核对），P57 总结页列出五大策略清单。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "一、经典医学伦理四原则在 AI 时代的演进（P38–P39）"
            },
            {
              "type": "p",
              "text": "源头为 **Beauchamp & Childress 1979 年《贝尔蒙报告》传统经典医学伦理四原则**（P38 原图四框：Beneficence、Non-maleficence、Justice、Autonomy）："
            },
            {
              "type": "table",
              "head": [
                "原则",
                "AI 时代的新挑战与课件数据/现象"
              ],
              "rows": [
                [
                  "**不伤害原则（Non-maleficence）**",
                  "挑战：**算法偏见对特定人群的伤害**（如深肤色人群皮肤癌漏诊）；FDA **2024 年**审批多款 AI 产品的监管趋势要求申请人提供**跨人群性能数据**"
                ],
                [
                  "**有利原则（Beneficence）**",
                  "挑战：AI 提高三甲医院效率，但基层医院无钱购买而**加剧不公平**；AI 辅助诊断使三甲医院“**虹吸效应**”更强"
                ],
                [
                  "**公正原则（Justice）**",
                  "挑战：训练数据集中在大城市，偏远地区患者数据被忽视。课件引 2025 年 3 月《互联网周刊》报道：“**东部三甲医院影像数据标注完整度达 85%，而西部基层医院仅 32%**”"
                ],
                [
                  "**尊重自主原则（Respect for Autonomy）**",
                  "挑战：**患者是否知道 AI 参与了诊断？能否拒绝 AI 建议？**若 AI 对诊疗决策有实质性贡献，患者有权知道"
                ]
              ]
            },
            {
              "type": "h",
              "level": 3,
              "text": "二、五大伦理问题逐一拆解（P40–P48）"
            },
            {
              "type": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 414\" style=\"width:100%;max-width:100%;height:auto;display:block;border-radius:10px\" font-family=\"'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif\"><rect x=\"0\" y=\"0\" width=\"680\" height=\"414\" fill=\"#f8fafc\"/><defs><marker id=\"bds47-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 9 5 L 0 9 z\" fill=\"#475569\"/></marker></defs><text x=\"340.0\" y=\"25.0\" font-size=\"15\" fill=\"#0f172a\" font-weight=\"bold\" text-anchor=\"middle\">医学 AI 五大伦理痛点概览（P40–P45 原页要点）</text><rect x=\"20.0\" y=\"42.0\" width=\"311.0\" height=\"173.0\" rx=\"10\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"42.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#0f766e\" stroke=\"#0f766e\" stroke-width=\"1.5\"/><text x=\"175.5\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">问题 1：数据伦理</text><text x=\"33.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 知情同意的“伪命题”：入院协议只写“数据可用于</text><text x=\"33.0\" y=\"110.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  科研”很少单独告知 AI 训练</text><text x=\"33.0\" y=\"133.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 个保法第 13 条“公共利益”豁免争议：商业 AI 训练</text><text x=\"33.0\" y=\"150.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  是否算公益</text><text x=\"33.0\" y=\"173.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 数据永久性与撤回权：第 47 条有删除权，但已训练</text><text x=\"33.0\" y=\"190.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  进模型的数据技术上难删除</text><rect x=\"349.0\" y=\"42.0\" width=\"311.0\" height=\"173.0\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><rect x=\"349.0\" y=\"42.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#1d4ed8\" stroke=\"#1d4ed8\" stroke-width=\"1.5\"/><text x=\"504.5\" y=\"62.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">问题 2：算法偏见</text><text x=\"362.0\" y=\"93.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 人群代表性偏差：数据多来自城市三甲，农村常见病</text><text x=\"362.0\" y=\"110.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  识别下降</text><text x=\"362.0\" y=\"133.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 人种/肤色偏差：皮肤癌 AI 对深肤色人群敏感度降低</text><text x=\"362.0\" y=\"150.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">   15–20%（JAMA Dermatol）</text><text x=\"362.0\" y=\"173.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 历史偏见固化：学历史病历中“女性心梗漏诊多”→ </text><text x=\"362.0\" y=\"190.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  自动降低女性心梗预测权重</text><rect x=\"20.0\" y=\"233.0\" width=\"311.0\" height=\"167.0\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.5\"/><rect x=\"20.0\" y=\"233.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#b45309\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"175.5\" y=\"253.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">问题 3：责任归属</text><text x=\"33.0\" y=\"284.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• AI 误诊谁负责：公司（产品缺陷/产品质量法未涵盖</text><text x=\"33.0\" y=\"301.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  算法）、医院（医师法规定医生对 AI 有审核义务）</text><text x=\"33.0\" y=\"318.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  、医生个人</text><text x=\"33.0\" y=\"341.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 国际对比：欧盟《AI 责任指令》2024 生效、日本规</text><text x=\"33.0\" y=\"358.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  定“医生负最终责任”AI 公司免责、美国尚无公开判</text><text x=\"33.0\" y=\"375.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  例（MD 安德森与 IBM Watson 保密和解）</text><rect x=\"349.0\" y=\"233.0\" width=\"311.0\" height=\"167.0\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><rect x=\"349.0\" y=\"233.0\" width=\"311.0\" height=\"31.0\" rx=\"9\" fill=\"#7c3aed\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><text x=\"504.5\" y=\"253.5\" font-size=\"13.5\" fill=\"#ffffff\" font-weight=\"bold\" text-anchor=\"middle\">问题 4 &amp; 5：透明度与医生异化</text><text x=\"362.0\" y=\"284.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 《民法典》第 1219 条说明病情和医疗措施义务：AI </text><text x=\"362.0\" y=\"301.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  参与是否属于医疗措施？三种告知模式争议</text><text x=\"362.0\" y=\"324.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">• 医生角色异化：技能退化（用 AI 阅片 6 个月后年轻</text><text x=\"362.0\" y=\"341.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  医生独立阅片准确率下降）、批判性丧失（瞄一眼就</text><text x=\"362.0\" y=\"358.0\" font-size=\"12\" fill=\"#1e293b\" font-weight=\"normal\" text-anchor=\"start\">  签字）、职业认同危机（“点鼠标确认 AI 的”）</text></svg>",
              "caption": "五大问题对应 P57 五大解决策略，复习时一一配对记忆"
            },
            {
              "type": "table",
              "head": [
                "知情告知三种模式（P43 原文）",
                "做法",
                "主要问题"
              ],
              "rows": [
                [
                  "**不告知模式（当前主流）**",
                  "医生用 AI，患者不知道",
                  "侵犯患者自主选择权"
                ],
                [
                  "**概括告知模式**",
                  "入院协议写“本院使用 AI 辅助诊断”（笼统声明）",
                  "太笼统，患者不理解 AI 是什么"
                ],
                [
                  "**具体告知模式**",
                  "每个 AI 结果都向患者解释（概率与依据）",
                  "医生时间成本爆炸，患者也听不懂复杂概率"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "key",
              "title": "伦理部分三道随堂单选（P44、P47、P48）答案与解析",
              "text": "① **P44（答案 B）**：仅入院协议统一标注“本院使用 AI 辅助诊疗”未对单个患者具体说明 → **B 概括告知模式（笼统说明）**。\n② **P47（答案 B）**：入院协议只笼统写“数据可用于科研”未单独告知用于 AI 模型训练 → **B 数据伦理（知情同意的“伪命题”）**（注意与“未告知 AI 参与诊疗”区分，本题说的是**数据拿去训练**）。\n③ **P48（答案 C）**：只用东部三甲数据（标注完整度 85%）忽略西部基层（32%）导致农村常见病识别率极低 → 主要违背 **C 公正原则（医疗资源/数据分布不均导致公平性缺失）**（这是数据/资源分配不公平的根源；A 不伤害也可说通部分后果，但题干明确强调“仅东部 vs 忽略西部、分布不均”，原题考查公平性缺失最贴切）。"
            },
            {
              "type": "h",
              "level": 3,
              "text": "三、五大伦理解决策略（P50–P54 与 P57 总结清单一一对应）"
            },
            {
              "type": "table",
              "head": [
                "策略（对应伦理问题）",
                "核心机制与课件具体参数/公式",
                "代价（原页注明）"
              ],
              "rows": [
                [
                  "**策略 1：动态知情同意系统**（解决数据伦理，P50）",
                  "**区块链动态同意平台**：患者扫描 CT 单二维码实时查看“谁在用我的数据”；**撤回实效**：已训练进模型的数据无法删除，但可**禁止后续使用并标记模型版本**（兼顾技术与权利折中）",
                  "**数据上链成本较高**"
                ],
                [
                  "**策略 2：公平性约束训练**（解决算法偏见，P51）",
                  "在损失函数中加入“**公平性惩罚项**”：\n传统损失 <code>L = 预测错例数</code> → 公平性损失 **<code>L = 预测错例数 + λ×|组1误差 − 组2误差|</code>**；加入肤色公平性约束 λ 使深肤色人群敏感度提升（原图给出不同 λ 示例 0.005、0.045、0.155、0.150、0.289 等调参对比）",
                  "**λ 设定需要经验**（λ 太小不起约束作用，太大损害整体精度）"
                ],
                [
                  "**策略 3：强制责任保险**（解决责任归属，P52）",
                  "**医疗 AI 责任险 2025 试点方案**：保额**单笔最高 500 万元**；年费 **AI 公司缴 3 万元/系统 + 医院缴 2 万元/系统**；**免赔规则**：医生未按标准化复核，**免赔率 50%**（标准化如规定“**AI 置信度 < 0.7 必须上级医生复核**”）；AI 误判致伤保险公司直赔患者；风险共担参考图（保险公司/医院/医生按比例分担）",
                  "需要保险公司试点尝试"
                ],
                [
                  "**策略 4：分层告知模型**（解决透明度困境，P53）",
                  "**第一阶（低危 AI）**：**概括告知**（“本院使用智能系统辅助，医生最终负责”），适用 AI 辅助分诊（**准确率 > 95%**；配图对应简单口头告知）；\n**第二阶（中危 AI）**：**具体告知**（“AI 分析您的 CT 恶性概率 0.35，医生将复核”），适用 AI 辅助诊断（**准确率 85–95%**；配图对应书面说明 AI 作用及人工复核流程）；\n**第三阶（高危 AI）**：**详细告知 + 书面确认**（“AI 建议手术，但可能漏诊，请您确认是否接受”），适用 **AI 手术规划（准确率 < 85% 或高风险）**（配图：详细知情同意书+医生当面解读风险）",
                  "**增加问诊时间**"
                ],
                [
                  "**策略 5：人机协同分级制**（解决医生异化，P54）",
                  "**按 AI 置信度分级决定医生干预强度**（把医生从“操作员”变回“决策者”）：\n├ **≥ 0.9（高置信）**：医生**快速复核**\n├ **0.7–0.9（中置信）**：医生**详细复核（2 分钟）+ 写异议理由**\n└ **< 0.7（低置信）**：医生**独立诊断（不看 AI）+ AI 仅作提醒**\n配套基本功保障措施：**AI 禁用时段**（住院医师轮转第一年禁用 AI 强制训练基本功）；**技能保持考核**（每年 **2 次**无 AI 辅助阅片考试，不及格暂停 AI 使用权限）；**批判性训练**（AI 故意给 **10% 错误答案**考核医生识别能力）",
                  "**人机协同模式需要摸索**"
                ]
              ]
            },
            {
              "type": "note",
              "variant": "info",
              "title": "全章总收束（P55–P57 与 P2 目标对照）",
              "text": "三句主线：① 医学 AI 产品**全周期 7 大阶段**需持续闭环监测与 MDT 协作；② **可解释理论**区分内在可理解（白盒）与事后可解释（SHAP/LIME/Grad-CAM），性能与解释常有取舍；③ 伦理**五大问题 → 五大解决策略**闭环治理，始终牢记医学 AI 必须**可解释、可追溯、可问责**，医生始终承担最终诊疗决策责任。"
            }
          ],
          "quiz": [
            {
              "type": "single",
              "stem": "【P44 课内单选】医生仅在入院协议中统一标注“本院使用 AI 辅助诊疗”，未针对单个患者的 AI 结果具体说明，属于哪种告知模式（　）。",
              "options": [
                "不告知模式（主流模式）",
                "概括告知模式（笼统说明）",
                "具体告知模式（解释 AI 结果的概率与依据）",
                "详细告知 + 书面确认模式（高危 AI 专用）"
              ],
              "answer": 1,
              "explain": "P43 定义与 P44 原题：在入院协议统一写“本院使用 AI 辅助”正是概括告知模式的例子。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P43–P44",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "【P47 课内单选】医院在入院协议中仅笼统标注“数据可用于科研”，未单独告知患者数据将用于 AI 模型训练，主要违背哪类伦理问题（　）。",
              "options": [
                "算法偏见（人群代表性偏差）",
                "数据伦理（知情同意的“伪命题”）",
                "责任归属（AI 公司与医院责任划分不清）",
                "透明度缺失（未告知 AI 参与诊疗）"
              ],
              "answer": 1,
              "explain": "P40 问题1 数据伦理即讨论入院协议写“数据可用于科研”很少单独告知 AI 使用造成的知情同意“伪命题”；P47 选项 B。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P40–P47",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "【P48 课内单选】AI 训练仅用东部三甲影像数据（标注完整度 85%）而忽略西部基层（32%），导致西部农村常见病识别率极低，主要违背了哪项经典原则（　）。",
              "options": [
                "不伤害原则",
                "有利原则",
                "公正原则（数据与医疗资源分配公平性缺失）",
                "尊重自主原则"
              ],
              "answer": 2,
              "explain": "P39 公正原则专门引用东西部标注完整度 85% vs 32% 数据说明分配不公，P48 题干完全对应公正原则。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P39–P48",
              "freq": "高频",
              "tested": "课内随堂测"
            },
            {
              "type": "single",
              "stem": "算法偏见中的“历史偏见固化”（P41）最典型的事例是（　）。",
              "options": [
                "皮肤癌 AI 对深肤色敏感度降低",
                "AI 学习历史病历发现“女性心梗诊断率低于男性”，于是自动降低女性心梗预测权重，把历史上对女性的漏诊偏见进一步放大自动化",
                "农村寄生虫数据少",
                "机器人电池老化"
              ],
              "answer": 1,
              "explain": "P41 偏见类型 3 历史偏见固化原文：历史偏见（女性心梗漏诊多）被 AI 放大并自动化。A/B 选项分属另两类或机制。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P41",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在策略 2 公平性约束训练的损失函数 L = 预测错例数 + λ×|组1误差 − 组2误差|（P51）中，惩罚项的物理意义是（　）。",
              "options": [
                "让两组人群的误差差异越大惩罚越大，迫使模型兼顾不同群体间的公平性",
                "让模型只追求在单一优势人群上的准确率",
                "把 λ 固定为 0 永不调整",
                "用来计算 GPU 电费账单"
              ],
              "answer": 0,
              "explain": "P51 公式：在错例损失外加上两组误差绝对差的 λ 倍惩罚，λ 越大越强调缩小组间误差差距；代价为 λ 设定需经验。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P51",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "在策略 4“分层告知模型”（P53）中，AI 手术规划（高风险或准确率 < 85%）应采用哪一阶告知方式（　）。",
              "options": [
                "第一阶：简单概括告知（无需签字）",
                "第二阶：具体告知概率即可",
                "第三阶：详细告知 + 书面确认（详细知情同意书＋医生当面解读风险）",
                "完全不需要告知患者"
              ],
              "answer": 2,
              "explain": "P53 第三阶高危 AI 对应详细告知＋书面确认，适用 AI 手术规划（准确率 <85% 或高风险）；低危概括（>95%），中危具体（85–95%）。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P53",
              "freq": "高频"
            },
            {
              "type": "single",
              "stem": "按策略 5“人机协同分级制”（P54），当 AI 诊断置信度为 **0.65（<0.7）** 时，正确的医生操作是（　）。",
              "options": [
                "直接快速签字不用看（高置信做法）",
                "医生独立诊断（不看 AI），AI 仅作提醒；同时责任险标准亦规定置信度 <0.7 须上级医生复核把关",
                "让 AI 自动开医嘱执行不告诉医生",
                "只详细复核 2 分钟但不用写任何理由"
              ],
              "answer": 1,
              "explain": "P54 分级：≥0.9 快速复核，0.7–0.9 详细复核（2分钟）+写异议理由，<0.7 医生独立诊断（不看AI）+AI仅作提醒；P52 亦规定 <0.7 须上级复核。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P52–P54",
              "freq": "高频"
            },
            {
              "type": "multiple",
              "stem": "根据 P54 为防止“医生沦为 AI 操作员”而设置的三项基本功保持措施，正确的有（　）。",
              "options": [
                "AI 禁用时段（如住院医师轮转第一年禁用 AI，强制训练基本功）",
                "技能保持考核（每年 2 次无 AI 辅助阅片考试，不及格暂停 AI 使用权限）",
                "批判性训练（AI 故意给出 10% 错误答案，考核医生识别能力）",
                "要求年轻医生所有阅片完全照抄 AI 结果不得质疑",
                "医生一旦出错永久剥夺医师资格"
              ],
              "answer": [
                0,
                1,
                2
              ],
              "explain": "P54 右侧三框依次是 AI 禁用时段、技能保持考核、批判性训练。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P54",
              "freq": "中频"
            },
            {
              "type": "multiple",
              "stem": "医学 AI 数据伦理（P40）所讨论的法律与技术困境包括（　）。",
              "options": [
                "《个人信息保护法》第 13 条“公共利益”豁免与商业 AI 训练是否算公益的争议",
                "《个保法》第 47 条赋予患者“删除权/撤回权”",
                "已经训练进模型参数的数据在技术上难以直接“删除/遗忘”",
                "AI 模型训练完全不涉及任何个人信息保护问题",
                "区块链动态同意可查看数据使用方，但撤回只能禁止后续使用并标记模型版本而非抹除已学权重"
              ],
              "answer": [
                0,
                1,
                2,
                4
              ],
              "explain": "P40 与 P50 原文明确涵盖 A、B、C、E；D 否认隐私保护明显错误。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P40–P50",
              "freq": "中频"
            },
            {
              "type": "short",
              "stem": "将本章五大伦理问题与 P57 对应的五大解决策略准确配对（一一对应写清）。",
              "answerPoints": [
                "数据伦理问题 ↔ 策略 1 数据伦理策略：动态知情同意系统（区块链动态同意平台）",
                "算法偏见问题 ↔ 策略 2 算法偏见策略：公平性约束训练（损失函数加入组间误差公平性惩罚项）",
                "责任归属问题 ↔ 策略 3 责任归属策略：强制责任保险（医疗 AI 责任险试点与标准化复核免赔约束）",
                "透明度/知情权困境 ↔ 策略 4 透明度策略：分层告知模型（低危概括、中危具体、高危详细书面确认）；医生角色异化 ↔ 策略 5 医生异化策略：人机协同分级制（按 AI 置信度分级干预＋基本功考核）"
              ],
              "explain": "P57 五框策略标题与 P40–P45 五个问题标题一一对应。",
              "source": "《大数据-17-医学可用人工智能v1(4).pptx》（第十七章）P40–P54",
              "freq": "中频",
              "level": "重点"
            }
          ]
        }
      ]
    }
  ],
  "cheatsheet": [
    {
      "title": "核心公式与计算（按课件口径）",
      "items": [
        "CT 数据量：层数 × 行像素 × 列像素 × 位深(bit) ÷ 8 ÷ 1024 = KB（如 20×512×512×12 bit = 7680 KB）",
        "卷积输出尺寸：W₂ = ⌊(W − W₁ + 2P) / S⌋ + 1；输出通道数 = 卷积核个数",
        "影像组学形态特征：长径 = 像素跨度 × pixel spacing；面积 = 像素数 × pixel spacing²（P21 系数口径见校注）",
        "GLCM：沿 (Δx, Δy) 统计灰度对 (i, j) 出现次数，0°/45°/90°/135° 四方向矩阵叠加后归一化",
        "LCS（课件版）：aᵢ=bⱼ 时取 LCS(i−1,j−1)+1；不等时取左上、上、左三者最大值；回溯同值优先级左上 > 上 > 左",
        "Shao 血氧模型：SpO₂ = k × RR + b，RR 为双波长 AC/DC 比值之比（Fig.2 测 660/611 nm，Fig.3 标定 610/880 nm 组合）",
        "缩放点积注意力：Attention(Q,K,V) = softmax(QKᵀ / √dₖ)V（分数先除以 √dₖ 再做 softmax）",
        "SHAP 预测值 = 基准风险 + 各特征 SHAP 值之和；Lasso 风险得分达阈值即触发干预路径",
        "Kappa 一致性系数：Kappa = (Pₒ − Pₑ) / (1 − Pₑ)",
        "公平性损失：L = 预测错例数 + λ × |组 1 误差 − 组 2 误差|"
      ]
    },
    {
      "title": "数字、年份与标准速记",
      "items": [
        "大数据国标 GB/T 35295-2017：体量大、来源多样、生成极快且多变、难以用传统体系有效处理",
        "标准对应：DICOM＝医学影像；LOINC＝化验检查；ICD＝疾病分类编码；HL7（V2/V3/CDA/FHIR）＝信息交换",
        "HGP：2000-06-26 公布工作草图，2003-04-15 宣布完成（提前 2 年）；1956 年信息学概念提出、1987 年 bioinformatics 命名",
        "OpenAI 成立于 2015.12；Transformer 论文 2017；GPT-1 2018；ChatGPT 2022.11",
        "健康管理节点：1918 概念提出（美）、1929 蓝十字/蓝盾与 HMO 雏形（注意 P13–P14 标签错位校注）、2001 中国职业标准立项、2005 健康管理师职业发布",
        "药物研发：临床前候选约 10000→250 个化合物；I/II/III 期成功率约 45% / 30% / 5–10%；全程 10–15 年、平均约 15 亿美元",
        "AlphaFold-3 于 2024.5 发布（Nature）、2024.11 开放代码；2024 诺贝尔化学奖：Baker（计算蛋白设计）与 Hassabis、Jumper（AI 结构预测）",
        "基本公共卫生服务人均经费补助（课件口径）：25 元 → 40 元 → 94 元"
      ]
    },
    {
      "title": "易错辨析与课件校注（复习必看）",
      "items": [
        "聚类、降维属无监督学习；半监督学习结合少量标记数据与大量无标记数据",
        "U-Net 编码器负责特征提取（下采样），解码器负责重建与定位（上采样）",
        "形态特征（长径/面积）只与轮廓几何有关，与图像灰度无关；PACS 窗位升高图像变暗、窗宽增大对比度降低",
        "LCS 回溯起点在矩阵右下角（n,m），课件 P48 写“右上角”系笔误；课件 LCS 递推不等时取三项 Max，与经典两项 Max 写法不同",
        "S10 P21 面积系数示例前后口径不一、P36 部分已知格与 45° 单向统计存在原课件填写出入，已按坐标/矩阵核实并加校注",
        "S12 封面题名为“人工智能与药物研发”，课次表第 12 次名称为“智能药物研发”，二者为同一次课",
        "S13 P13–P14 健康管理沿革时间轴存在标签交叉错位，正文已按史实与课件叙述分别说明",
        "S14 P20 “微软 Med-PaLM 2”归属有误（Med-PaLM 为 Google 团队模型），已在对应章校注",
        "同源（直系/旁系）由演化关系定义，序列相似度高低不能单独反推是否同源；相似不一定同源"
      ]
    },
    {
      "title": "方法流派与代表成果对照",
      "items": [
        "三大学派：符号主义（知识规则/专家系统）、连接主义（神经网络/深度学习）、行为主义（感知-行动/强化与具身）",
        "NLP：BERT 双向编码擅长理解，GPT 单向自回归擅长生成；NLG 把非语言格式数据转化为人类语言",
        "视觉骨干：AlexNet（ReLU/双 GPU，ILSVRC 16.4%）→ ResNet（残差，3.5%）；ViT 将图像切为 patch（典型 16×16）输入 Transformer",
        "专家系统 MYCIN：IF … THEN … 规则 + 置信因子 CF；知识工程环节含收集、整理、挖掘、更新、传播与转化",
        "药物发现 AI：靶点筛选（模块度/WGCNA/GCN/随机森林）、老药新用（Campillos 副作用相似性）、多肽生成（GAN+AMPredictor）、逆合成（CLM/SMILES）",
        "结构预测：AlphaFold1 依赖 MSA → AlphaFold2 原子级高精度 → AlphaFold3 扩展到复合物多分子相互作用",
        "可解释 AI：内在可解释（线性/Lasso、决策树、CAM）vs 事后解释（SHAP 基于 Shapley 值、LIME 局部加权拟合、Grad-CAM 梯度加权类激活图）",
        "具身智能核心三要素：感知环境—认知事物—决策行动；世界模型三流派：大模型派、LeCun 的 JEPA、李飞飞的空间智能"
      ]
    }
  ]
});
