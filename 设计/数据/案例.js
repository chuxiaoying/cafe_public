globalThis.cafeTimelineData = {
  "title": "从委托到交付",
  "summary": "Cafe 目标行为的案例。复杂规则见各动作引用的专题。",
  "overview": [
    {
      "text": "Cafe 是供团队使用的常驻自治工作机。安装 Agent 确认谁需要账号和各自的登录名。Cafe 开户时就为每个账号建立独立的代理人会话。每人从自己的启用链接进入 Cafe 设置密码，再从首页选择账号登录。首次登录和以后登录都进入同一个会话。有消息或待办时，Cafe 用获准的 Agent 容器启动代理人 Agent 进程。代理人 Agent 在一体机上调用 Cafe CLI 提交总任务、调整要求并取得交付结果。同一台 Cafe 可接入多种 Agent 容器，承接多个用户的多个独立总任务。本案例用 Codex 演示。"
    },
    {"heading": "架构与分工"},
    {
      "terms": [
        {
          "term": "代理人 Agent 制定任务图",
          "meaning": "Cafe 为代理人 Agent 加载该会话指定的 Skill。代理人 Agent 据此复用适用的团队 SOP，遇到需要确认的流程再和用户商定。代理人 Agent 结合本次需求与仓库制定可修改的任务图（workflow），并负责每次分配任务时给出的要求、材料、可用工具和权限，以及指导干活 Agent 的 Skill。任务图声明依赖、输入输出和验收条件。父任务组织工作，干活 Agent 完成叶子任务，集成本身也是一项工作。验收任务属于被验收的节点，交付前还要验收整单成果。"
        },
        {
          "term": "监视器推进任务图",
          "meaning": "任务板（taskboard）记录任务图、讨论、决定和验收结果。每个总任务有一个任务监视器，根据依赖和相关验收结果判断任务何时可以开始，资源满足时按策略选一组推理配置，把任务交给干活 Agent，并记录实际输入与配置。任务板关联每次运行与负责的干活 Agent，干活 Agent 据此报告进展、成果或工作无法继续的原因。同一叶子任务可以重试，每次交给干活 Agent 时都记新的运行编号。正常轮询和重启恢复都以任务板上的当前计划及未完成事项为依据。"
        },
        {
          "term": "工程依据可读取的记录采取动作",
          "meaning": "代理人 Agent 和干活 Agent 把依赖、约束、成果版本、验收结论及决策写成工程可读取的材料。资源状态和进程退出记录也可以作为依据。缺材料时写清缺了哪些。需要理解需求、评价成果或做取舍时，由代理人 Agent、验收干活 Agent 或用户判断，并把结论写回任务。"
        },
        {
          "term": "代理人 Agent 根据反馈决定如何继续",
          "meaning": "代理人 Agent 通过 Cafe CLI 查看自己的待办，读取相关任务事件、材料和验收结论。Cafe 服务可以在会话中提醒有新的待办。需要时，Cafe 启动会话进程。待办记录由哪个会话负责、目前办到哪一步。重启后，代理人 Agent 仍能找到待处理和等待用户答复的事项。代理人 Agent 自行处理或与用户商定后更新任务图，监视器据此继续分配任务或核对成果。代码成果推送到外部代码仓库。"
        },
        {
          "term": "当前状态、任务事件表与运行日志",
          "meaning": "任务或验收的状态显示当前由谁接手、是不是还占着本机进程名额或账号名额。任务事件表只追加，把启动干活 Agent、采用新版要求和退出等经过按运行编号串起来，供代理人 Agent 或干活 Agent 找到继续工作要核对的记录。账号启用过程、进程检查结果和资源使用情况可从日志与状态记录中查到。"
        }
      ]
    },
    {"heading": "案例"},
    {
      "text": "主线从安装和团队登录走到 App 首次交付。推送本次验收对应的 Git 提交后，正常路径收到集成回报，重启支线从已有记录找回本次运行。两条路径回到同一个动作，核对远端的原提交。首次交付结束后，可以继续读团队交接支线，顺序看值班说明遇到额度耗尽、两单并行时一单取消、排版手册时更新任务图。每次委托分别登记、验收和结束。"
    },
    {
      "links": [
        {"title": "专题目录", "href": "#topics"},
        {"title": "术语表", "href": "#terms"},
        {"title": "常识表", "href": "#knowledge"},
        {"title": "时间线校验规则", "href": "#topic/%E6%97%B6%E9%97%B4%E7%BA%BF%E8%AE%BE%E8%AE%A1%E4%B8%8E%E6%A0%A1%E9%AA%8C%E8%A7%84%E5%88%99"}
      ]
    }
  ],
  "stories": {
    "anchors": {
      "installation": {
        "label": "准备 Cafe 主机",
        "source": "installation",
        "action": "把 Cafe 仓库和目标主机交给安装 Agent"
      },
      "assignment": {
        "label": "用户交出需求",
        "source": "delivery",
        "action": "交出需求和空仓库"
      },
      "published": {
        "label": "推送待验收的集成提交",
        "source": "delivery",
        "action": "推送交付候选版本"
      },
      "remote-check": {
        "label": "核对远端交付版本",
        "source": "delivery",
        "action": "核对远端交付分支指向的提交"
      },
      "verification": {
        "label": "核验集成内容",
        "source": "delivery",
        "action": "核验交付候选版本的集成内容"
      },
      "delivered": {
        "label": "首次交付结束",
        "source": "delivery",
        "action": "在会话空闲到期后结束代理人进程"
      }
    },
    "mainAnchors": [
      "installation",
      "assignment",
      "published",
      "remote-check",
      "verification",
      "delivered"
    ],
    "lines": [
      {
        "id": "main",
        "title": "安装到首次交付",
        "theme": "main",
        "sources": [
          {
            "chapter": "installation"
          },
          {
            "chapter": "delivery"
          }
        ]
      },
      {
        "id": "recovery",
        "title": "重启后找回待验收的交付版本",
        "theme": "recovery",
        "parent": "main",
        "entry": "published",
        "returnTo": "remote-check",
        "context": "待验收的集成提交已推送，集成回报尚未收到。",
        "outcome": "Cafe 从旧运行和事件20找回已登记的提交 e52a907，回主线核对远端，再验收同一版本。",
        "sources": [
          {
            "chapter": "delivery",
            "after": "published",
            "before": "remote-check",
            "takeFromParent": true
          }
        ]
      },
      {
        "id": "handoff",
        "title": "更新团队交接材料",
        "theme": "handoff",
        "parent": "main",
        "entry": "delivered",
        "returnTo": "delivered",
        "context": "首次交付后，团队用同一台 Cafe 准备下一轮值班交接。用户和同事继续使用各自的会话。",
        "outcome": "值班说明、手册复核和新版手册各自交付。会议取消后，草稿保留在同事自己的任务里。",
        "sources": [
          {
            "chapter": "resource",
            "stage": {
              "id": "quota",
              "title": "整理值班说明",
              "bridge": "用户先请 Cafe 根据值班清单整理交接说明。干活 Agent 跑到一半时，账号额度用尽，Cafe 保留提纲，等可用账号接手。"
            }
          },
          {
            "chapter": "cooperation",
            "stage": {
              "id": "cancellation",
              "title": "并行复核手册和准备会议资料",
              "bridge": "拿到值班说明后，用户另开一单复核团队手册。同事同时准备交接会议的资料。后来会议取消，手册复核继续。",
              "tracks": [
                {
                  "id": "review",
                  "label": "手册复核",
                  "actors": [
                    "用户01",
                    "代理人01",
                    "任务监视器03",
                    "worker25"
                  ]
                },
                {
                  "id": "meeting",
                  "label": "会议资料",
                  "actors": [
                    "用户02",
                    "代理人02",
                    "任务监视器04",
                    "worker26"
                  ]
                }
              ]
            }
          },
          {
            "chapter": "workflow",
            "stage": {
              "id": "change",
              "title": "排版入组和交接手册",
              "bridge": "手册复核交付后，用户另交一单，把入组和交接两页排成可分发的版本。排版途中，用户又补了打印要求。"
            }
          }
        ]
      }
    ]
  },
  "actors": {
    "用户": {"kind": "human", "label": "人类"},
    "安装 Agent": {"kind": "agent", "label": "Agent"},
    "Cafe 服务": {"kind": "engineering", "label": "工程"},
    "代理人": {"name": "代理人 Agent", "kind": "agent", "label": "Agent"},
    "Cafe CLI": {"kind": "engineering", "label": "工程"},
    "任务监视器": {"kind": "engineering", "label": "工程"},
    "worker01": {"name": "干活 Agent 01", "kind": "agent", "label": "Agent"},
    "worker02": {"name": "干活 Agent 02", "kind": "agent", "label": "Agent"},
    "worker03": {"name": "干活 Agent 03", "kind": "agent", "label": "Agent"},
    "worker04": {"name": "干活 Agent 04", "kind": "agent", "label": "Agent"},
    "worker05": {"name": "干活 Agent 05", "kind": "agent", "label": "Agent"},
    "worker06": {"name": "干活 Agent 06", "kind": "agent", "label": "Agent"},
    "worker07": {"name": "干活 Agent 07", "kind": "agent", "label": "Agent"},
    "worker08": {"name": "干活 Agent 08", "kind": "agent", "label": "Agent"},
    "worker09": {"name": "干活 Agent 09", "kind": "agent", "label": "Agent"},
    "worker10": {"name": "干活 Agent 10", "kind": "agent", "label": "Agent"},
    "worker11": {"name": "干活 Agent 11", "kind": "agent", "label": "Agent"},
    "worker12": {"name": "干活 Agent 12", "kind": "agent", "label": "Agent"},
    "worker13": {"name": "干活 Agent 13", "kind": "agent", "label": "Agent"},
    "worker14": {"name": "干活 Agent 14", "kind": "agent", "label": "Agent"},
    "worker15": {"name": "干活 Agent 15", "kind": "agent", "label": "Agent"},
    "worker16": {"name": "干活 Agent 16", "kind": "agent", "label": "Agent"},
    "worker17": {"name": "干活 Agent 17", "kind": "agent", "label": "Agent"},
    "worker18": {"name": "干活 Agent 18", "kind": "agent", "label": "Agent"},
    "worker19": {"name": "干活 Agent 19", "kind": "agent", "label": "Agent"},
    "worker20": {"name": "干活 Agent 20", "kind": "agent", "label": "Agent"},
    "worker21": {"name": "干活 Agent 21", "kind": "agent", "label": "Agent"},
    "Cafe 一体机": {"kind": "engineering", "label": "工程"},
    "worker22": {"name": "干活 Agent 22", "kind": "agent", "label": "Agent"},
    "仓库维护者": {"kind": "human", "label": "人类"},
    "worker23": {"name": "干活 Agent 23", "kind": "agent", "label": "Agent"},
    "worker24": {"name": "干活 Agent 24", "kind": "agent", "label": "Agent"},
    "用户02": {"kind": "human", "label": "人类", "instance": "user02"},
    "用户01": {"kind": "human", "label": "人类", "instance": "user01"},
    "代理人01": {"name": "代理人 Agent 01", "kind": "agent", "label": "Agent", "instance": "代理人会话01"},
    "代理人02": {"name": "代理人 Agent 02", "kind": "agent", "label": "Agent", "instance": "代理人会话02"},
    "任务监视器03": {"kind": "engineering", "label": "工程"},
    "任务监视器04": {"kind": "engineering", "label": "工程"},
    "worker26": {"name": "干活 Agent 26", "kind": "agent", "label": "Agent"},
    "worker25": {"name": "干活 Agent 25", "kind": "agent", "label": "Agent"},
    "worker27": {"name": "干活 Agent 27", "kind": "agent", "label": "Agent"},
    "worker29": {"name": "干活 Agent 29", "kind": "agent", "label": "Agent"},
    "worker28": {"name": "干活 Agent 28", "kind": "agent", "label": "Agent"},
    "worker30": {"name": "干活 Agent 30", "kind": "agent", "label": "Agent"},
    "worker32": {"name": "干活 Agent 32", "kind": "agent", "label": "Agent"},
    "worker31": {"name": "干活 Agent 31", "kind": "agent", "label": "Agent"},
    "worker33": {"name": "干活 Agent 33", "kind": "agent", "label": "Agent"}
  },
  "sharedMaterials": {
    "研发流程": {
      "type": "workflow",
      "caption": "十步研发流程。第 3、4 步可以并行，汇合处等相关步骤的成果通过验收。",
      "outline": "第 2 步后，第 3 步与第 4 步并行。第 6 步等待第 3 步以及第 4、5 步的成果。第 6 步后，第 7 步和第 8 步并行。第 9 步依赖第 8 步的接口用例。第 10 步同时等待第 7 步的页面用例和第 9 步通过接口测试的后端提交。",
      "stages": [
        [[{"number": "01", "title": "领域建模"}]],
        [[{"number": "02", "title": "页面动线"}]],
        [[{"number": "03", "title": "单页面设计"}], [{"number": "04", "title": "领域服务设计"}, {"number": "05", "title": "数据库设计"}]],
        [[{"number": "06", "title": "单页面所需的后端接口设计"}]],
        [
          [{"number": "07", "title": "单页面测试用例设计"}],
          [{"number": "08", "title": "每个后端接口的测试用例设计"}, {"number": "09", "title": "开发后端代码并通过测试用例"}]
        ],
        [[{"number": "10", "title": "开发前端各页面代码并通过测试用例"}]]
      ]
    },
    "问诊页面清单": {
      "type": "records",
      "caption": "这份清单随页面动线一起提交。每行对应一项单页面设计任务。",
      "columns": ["页面标识", "页面"],
      "records": [
        {"页面标识": "consult-start", "页面": "问诊发起页"},
        {"页面标识": "consult-session", "页面": "问诊会话页"},
        {"页面标识": "history-list", "页面": "历史列表页"},
        {"页面标识": "history-detail", "页面": "历史详情页"}
      ]
    },
    "问诊任务图": {
      "type": "dependencies",
      "caption": "在线问诊 App · 初始任务依赖",
      "edges": [
        {"from": "建模", "to": "动线", "mode": "逻辑接线", "condition": "领域模型通过所属节点的验收"},
        {"from": "动线", "to": "页面设计", "mode": "逻辑接线", "condition": "动线和同一版本的页面清单通过验收"},
        {"from": "动线", "to": "服务设计", "mode": "逻辑接线", "condition": "动线通过所属节点的验收"},
        {"from": "服务设计", "to": "数据库设计", "mode": "逻辑接线", "condition": "服务设计已验收"},
        {"from": "数据库设计", "to": "接口设计", "mode": "逻辑接线", "condition": "数据库设计已验收"},
        {"from": "页面设计", "to": "接口设计", "mode": "逻辑接线", "condition": "已按本版清单逐页创建物理节点，且各页设计均已验收"},
        {"from": "接口设计", "to": "页面用例", "mode": "逻辑接线", "condition": "接口约定已验收"},
        {"from": "页面设计", "to": "页面用例", "mode": "逻辑接线", "condition": "已按清单逐页创建页面设计任务，且各页设计已验收"},
        {"from": "接口设计", "to": "接口用例", "mode": "逻辑接线", "condition": "接口约定已验收"},
        {"from": "服务设计", "to": "接口用例", "mode": "逻辑接线", "condition": "所引用的服务规则已验收"},
        {"from": "接口用例", "to": "后端开发", "mode": "逻辑接线", "condition": "接口用例已验收"},
        {"from": "页面用例", "to": "前端开发", "mode": "逻辑接线", "condition": "各页用例已验收"},
        {"from": "后端开发", "to": "前端开发", "mode": "逻辑接线", "condition": "同一提交的接口用例通过"},
        {"from": "前端开发", "to": "集成", "mode": "逻辑接线", "condition": "已按本版清单逐页创建前端任务，各页提交与用例通过记录齐全"},
        {"from": "后端开发", "to": "集成", "mode": "逻辑接线", "condition": "同一提交的接口用例通过"}
      ]
    },
    "手册页面清单": {
      "type": "records",
      "caption": "手册排版的已确认清单。页面改名时仍使用原页面标识。",
      "columns": ["页面标识", "页面", "正文要点"],
      "records": [
        {"页面标识": "onboarding", "页面": "入组页", "正文要点": "列出开通账号和找到团队资料的步骤"},
        {"页面标识": "handoff", "页面": "交接页", "正文要点": "列出每班留下的待办和接班确认事项"}
      ]
    },
    "手册任务图": {
      "type": "dependencies",
      "caption": "两条接线各自决定下游任务何时可以开始",
      "edges": [
        {"from": "手册内容", "to": "手册样式", "mode": "物理接线", "condition": "同一页面标识的正文通过验收"},
        {"from": "手册样式", "to": "汇编手册", "mode": "逻辑接线", "condition": "清单中每个页面的样式均按当前要求通过验收"}
      ]
    },
    "安装手册引用": {
      "type": "reference",
      "text": "安装 Agent 从用户发来的 Cafe Git 仓库读取使用区，以仓库里的安装流程为依据。",
      "links": [{"title": "查看Cafe 主机安装手册", "href": "../使用/初始化执行机.md"}]
    }
  },
  "views": {
    "mock-cafe-activate": {
      "title": "设置登录密码",
      "accountLabel": "启用账号",
      "account": "user01",
      "field": "新密码",
      "fieldExample": "••••••••",
      "action": "设置密码并启用"
    },
    "mock-cafe-login": {
      "title": "登录 Cafe",
      "accountLabel": "当前账号",
      "account": "user01",
      "field": "密码",
      "fieldExample": "••••••••",
      "action": "登录",
      "picker": "选择账号",
      "accounts": ["user01", "user02"]
    },
    "mock-codex-device-approval": {
      "title": "确认 Codex 设备登录",
      "note": "核对当前登录的是本次要接入的 Codex 账号。",
      "sidebar": "Codex 授权流程示意",
      "field": "设备代码",
      "fieldExample": "从当前终端会话取得",
      "action": "确认授权"
    },
    "mock-cafe-chat": {
      "account": "user01",
      "title": "在线问诊 App",
      "emptyTitle": "我的代理人 Agent",
      "prompt": "发消息",
      "action": "发送",
      "conversation": "委托对话"
    },
    "mock-consult-history": {
      "app": "在线问诊",
      "back": "‹ 问诊历史",
      "title": "历史详情",
      "status": "已结束",
      "section": "咨询记录",
      "messages": [{"who": "我", "text": "之前的消息还可以在这里看到吗？"}, {"who": "医生", "text": "可以。问诊结束后，这段记录会保留。"}]
    }
  },
  "chapters": [
    {
      "id": "installation",
      "label": "序章",
      "title": "准备 Cafe 一体机",
      "phases": [
        {
          "title": "安装与交接",
          "events": [
            {
              "who": "用户",
              "action": "把 Cafe 仓库和目标主机交给安装 Agent",
              "description": "用户提供了云主机 cafe-demo 的获准连接方式。",
              "changes": [{"type": "chat", "target": "安装对话", "text": "仓库发你了，帮我把 Cafe 装到这台云主机上吧。"}],
              "materials": [{"title": "Cafe Git 仓库", "text": "git@github.com:chuxiaoying/cafe_public.git"}]
            },
            {
              "who": "安装 Agent",
              "action": "读安装手册并核对主机",
              "description": "安装 Agent 按手册盘点主机，列出本次安装需要用户确认的事项。",
              "changes": [
                {
                  "type": "terminal",
                  "target": "目标主机 / 主机盘点",
                  "commands": [["确认目标主机的操作系统。", "uname -s", "Linux"], ["查看根分区还有多少可用空间。", "df -h --output=avail /", "Avail\n  71G"]],
                  "result": "已完成盘点",
                  "facts": [["检查项", "系统、磁盘、服务与端口"]]
                }
              ],
              "materials": [{"title": "安装依据", "ref": "安装手册引用"}]
            },
            {
              "who": "安装 Agent",
              "action": "确认主机用途和获准使用的 Codex 账号",
              "id": "确认主机用途和执行账号",
              "changes": [{"type": "chat", "target": "安装对话", "text": "这台机器上还有要留的东西吗？哪几个 Codex 账号可以用来跑任务？平时先用哪个？"}]
            },
            {
              "who": "用户",
              "action": "确认接入三个 Codex 账号",
              "id": "确认接入三个执行账号",
              "changes": [
                {
                  "type": "chat",
                  "target": "安装对话",
                  "text": "这台就给 Cafe 用。codex2、codex3、codex4 都可以接，平时先用 codex2，用不了就按这个顺序往后找。网页给团队内网用，域名和证书我给你。"
                }
              ]
            },
            {
              "who": "安装 Agent",
              "action": "安装 Cafe 一体机",
              "id": "安装 Cafe 执行机",
              "description": "安装 Agent 准备 Cafe 服务和本机任务存储，同时装入供代理人 Agent 使用的 Skill 与参考流程。",
              "changes": [
                {
                  "type": "status",
                  "target": "目标主机 / 安装结果",
                  "text": "服务与本机任务存储已可开始",
                  "facts": [["下一步", "启动服务并验证账号回传"]]
                },
                {
                  "type": "file",
                  "target": "代理人 Agent Skill 资料",
                  "entries": [
                    ["+", "SKILL.md"],
                    ["+", "参考资料/应用研发流程.md"]
                  ]
                }
              ],
              "materials": [
                {
                  "title": "SKILL.md",
                  "text": "# Cafe 代理人 Agent · 第 1 版\n\n跨环节的委托先查团队已经确认的流程。缺少可用流程时，根据本次目标和参考资料起草，和用户确认各步用什么、交什么、怎么验。确认后把可复用流程存入团队资料库，再制定本次委托的任务图。\n\n有合用的既有流程时直接复用，集中确认本单新增的交付或权限问题。"
                },
                {"title": "参考资料/应用研发流程.md", "ref": "研发流程"}
              ]
            },
            {
              "who": "Cafe 服务",
              "id": "启动本机控制面",
              "action": "启动本机 Cafe 服务",
              "description": "安装后先检查本机 Cafe 服务能否响应。后续试跑再验证已接入的推理配置能否回传结果。",
              "changes": [
                {
                  "type": "status",
                  "target": "本机 / Cafe 服务",
                  "text": "本机 Cafe 服务已响应",
                  "facts": []
                }
              ]
            },
            {
              "who": "用户",
              "action": "完成三个 Codex 账号的授权",
              "id": "完成三个 Codex 执行账号的授权",
              "description": "用户分别确认三个账号的授权。",
              "changes": [{"type": "status", "target": "目标主机 / Codex 账号", "text": "三个账号授权成功", "facts": [["账号", "codex2、codex3、codex4"]]}],
              "screens": [{"title": "在浏览器确认 Codex 登录 · 交互示意", "view": "mock-codex-device-approval"}]
            },
            {
              "who": "安装 Agent",
              "action": "登记 Codex 账号和默认推理配置",
              "id": "登记执行账号和默认配置",
              "description": "安装 Agent 登记三个账号，标明它们用于 Codex，再按用户确认的顺序登记推理配置。",
              "changes": [
                {
                  "type": "table",
                  "target": "Agent 容器账号表",
                  "columns": ["账号标签", "Agent 容器", "登录状态", "试跑结果", "用途"],
                  "rows": [["+", "codex2", "Codex", "已登录", "待试跑", "默认账号"], ["+", "codex3", "Codex", "已登录", "待试跑", "备用账号"], ["+", "codex4", "Codex", "已登录", "待试跑", "备用账号"]]
                },
                {
                  "type": "table",
                  "target": "推理配置表",
                  "columns": ["配置编号", "Agent 容器", "账号", "模型", "推理档位", "优先次序"],
                  "rows": [
                    ["+", "配置01", "Codex", "codex2", "gpt-5.6-terra", "low", 1],
                    ["+", "配置02", "Codex", "codex3", "gpt-5.6-terra", "low", 2],
                    ["+", "配置03", "Codex", "codex4", "gpt-5.6-terra", "low", 3]
                  ]
                }
              ]
            },
            {
              "who": "安装 Agent",
              "action": "开启任务分配",
              "id": "启用执行服务",
              "description": "安装 Agent 让 Cafe 加载先前登记的配置01。以后有任务满足开工条件，Cafe 就可以把它交给干活 Agent。",
              "changes": [
                {
                  "type": "status",
                  "target": "本机 / 任务分配",
                  "text": "已加载默认推理配置，可以用账号试跑任务",
                  "facts": [["默认配置", "配置01"], ["默认账号", "codex2"]]
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "action": "用三个 Codex 账号试跑任务",
              "id": "验证三个执行账号可以跑任务",
              "description": "Cafe 按登记的三组推理配置各试跑一次只读任务，确认每份结果都回到了任务板。",
              "changes": [
                {
                  "type": "table",
                  "target": "Agent 容器账号表",
                  "columns": ["账号标签", "试跑结果"],
                  "rows": [["~", "codex2", ["待试跑", "通过"]], ["~", "codex3", ["待试跑", "通过"]], ["~", "codex4", ["待试跑", "通过"]]]
                }
              ]
            },
            {
              "who": "安装 Agent",
              "action": "开放团队访问入口",
              "description": "安装 Agent 使用用户提供的团队内网域名和证书配置访问入口，把网页请求转给本机 Cafe 服务。安装 Agent 从团队网络检查首页能够打开。",
              "changes": [
                {
                  "type": "status",
                  "target": "团队访问 / Cafe 网页",
                  "text": "内网 HTTPS 入口可访问",
                  "facts": [["首页", "https://cafe-demo.team.example"], ["后端", "本机 Cafe 服务"]]
                }
              ]
            },
            {
              "who": "安装 Agent",
              "action": "询问需要开通的 Cafe 账号",
              "changes": [{"type": "chat", "target": "安装对话", "text": "这台 Cafe 先给谁用？你们想用什么登录名？"}]
            },
            {
              "who": "用户",
              "action": "确认两人的登录名",
              "changes": [{"type": "chat", "target": "安装对话", "text": "我用 user01，我同事用 user02。"}]
            },
            {
              "who": "安装 Agent",
              "action": "为两人开通账号和专属会话",
              "description": "安装 Agent 按用户确认的名单申请开户。Cafe 同时建立账号和各自的代理人会话，为每个账号签发限时、只能用一次的启用链接。",
              "changes": [
                {
                  "type": "table",
                  "target": "用户账号表",
                  "columns": ["登录名", "使用者", "密码校验信息", "当前启用链接", "状态"],
                  "rows": [["+", "user01", "用户", "未设置", "已签发", "待启用"], ["+", "user02", "同事", "未设置", "已签发", "待启用"]]
                },
                {
                  "type": "table",
                  "target": "代理人会话表",
                  "columns": ["会话编号", "所属账号", "当前进程"],
                  "rows": [["+", "代理人会话01", "user01", "—"], ["+", "代理人会话02", "user02", "—"]]
                }
              ],
              "topics": [{"title": "多用户与任务隔离", "href": "#topic/%E5%A4%9A%E7%94%A8%E6%88%B7%E4%B8%8E%E4%BB%BB%E5%8A%A1%E9%9A%94%E7%A6%BB"}]
            },
            {
              "who": "安装 Agent",
              "action": "把启用链接和首页地址交给用户",
              "description": "安装 Agent 私下交接团队 HTTPS 首页和两条启用链接。用户把同事的启用链接单独转给本人。",
              "changes": [{"type": "chat", "target": "安装对话", "text": "两个账号都开好了。你打开自己的链接设个密码，同事那条单独发给他。以后你们从这个首页登录就行。"}]
            },
            {
              "who": "用户",
              "action": "设置密码并启用自己的账号",
              "description": "用户打开自己的启用链接，在 Cafe 页面填好密码，点击「设置密码并启用」。Cafe 确认链接有效后启用 user01，同时清除该链接。同事可以用自己的链接另行启用 user02。",
              "changes": [
                {
                  "type": "table",
                  "target": "用户账号表",
                  "columns": ["登录名", "密码校验信息", "当前启用链接", "状态"],
                  "rows": [["~", "user01", ["未设置", "已保存"], ["已签发", "—"], ["待启用", "已启用"]]]
                },
                {"type": "status", "target": "启用页面 / 用户账号", "text": "账号已启用，可以登录", "facts": [["账号", "user01"]]}
              ],
              "screens": [{"title": "Cafe 启用页 · 设置密码", "view": "mock-cafe-activate"}]
            },
            {
              "who": "用户",
              "action": "登录并进入自己的代理人会话",
              "description": "用户打开 Cafe 首页，选择 user01，输入刚设置的密码并点击「登录」。Cafe 核验通过后打开开户时为 user01 建好的会话。以后登录也回到同一会话。",
              "changes": [
                {"type": "status", "target": "登录入口 / 用户身份", "text": "登录通过，已进入自己的会话", "facts": [["账号", "user01"], ["会话", "代理人会话01"]]}
              ],
              "screens": [
                {"title": "Cafe 首页 · 账号登录", "view": "mock-cafe-login", "pendingAccounts": ["user02"]},
                {"title": "Cafe 对话页 · 进入自己的会话", "view": "mock-cafe-chat"}
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "delivery",
      "title": "从委托到交付",
      "phases": [
        {
          "title": "提交之前",
          "events": [
            {
              "who": "用户",
              "action": "交出需求和空仓库",
              "description": "用户在自己的代理人会话发送 PRD 和空仓库链接，授权在这个仓库的工作分支开发，并将体验版提交推到指定分支。Cafe 把消息和附件登记到该会话。",
              "changes": [
                {"type": "chat", "target": "委托对话", "text": "先开工，做到哪一步我们再看。在线问诊 App 的 PRD 和空仓库地址都发你了。"},
                {"type": "message", "target": "代理人会话01 / 收到消息", "text": "首条消息已登记", "facts": [["账号", "user01"], ["材料", "PRD、空仓库链接"]]},
                {"type": "file", "target": "会话01附件", "entries": [["+", "在线问诊 App PRD.md"]]}
              ],
              "materials": [{"title": "在线问诊 App PRD.md", "text": "案例涉及发起问诊、医患交流、结束问诊和查阅历史记录。需求项「历史记录写入」待确认已结束记录能否编辑。"}],
              "screens": [
                {
                  "title": "Cafe 对话页 · 发送需求",
                  "view": "mock-cafe-chat",
                  "conversation": "委托对话",
                  "attachments": ["在线问诊 App PRD", "空仓库链接"]
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "action": "启动代理人 Agent 进程处理首条消息",
              "id": "启动 Codex 处理首条消息",
              "description": "用户发来首条消息后，Cafe 用配置01启动代理人 Agent 进程01，接入开户时已建立的会话，先加载指定版本的 Skill，再交给它首条消息与委托材料。",
              "changes": [
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["+", "代理人 Agent 进程01", [["状态", "运行中"], ["Agent 容器", "Codex"], ["推理配置", "配置01"]]],
                  "session": ["~", "代理人会话01", [["所属用户", "user01"], ["当前进程", ["—", "代理人 Agent 进程01"]], ["已加载 Skill", "Cafe 代理人 Agent Skill · 第 1 版"]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["—", "代理人 Agent 进程01"]]]}
              ],
              "topics": [{"title": "Agent 容器与会话生命周期", "href": "#topic/%E8%BF%90%E8%A1%8C%E6%97%B6%E4%B8%8E%E4%BC%9A%E8%AF%9D%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F"}]
            },
            {
              "who": "代理人",
              "action": "提议先确认研发流程",
              "description": "代理人 Agent 按启动时加载的 Skill 查团队资料库。这是从零开发到交付的委托，目前没有已确认的适用 SOP。它参考随包提供的应用研发流程，结合 PRD 起草十步方案，请用户确认。",
              "changes": [{"type": "chat", "target": "委托对话", "text": "这单要从空仓库做到能试用。开工前，我们先定一下每一步要用什么、交什么、怎么验。我根据你的需求拟了十步，你看看。"}],
              "materials": [{"title": "十步研发 SOP 草案", "ref": "研发流程"}],
              "topics": [{"title": "给代理人 Agent 的 Skill", "href": "#topic/%E4%BB%A3%E7%90%86%E4%BA%BASkill%E8%AE%BE%E8%AE%A1"}]
            },
            {
              "who": "用户",
              "action": "确认研发流程和验收要求",
              "description": "用户确认可复用的研发流程，并约定本单签收后的工作分支清理范围。",
              "changes": [{"type": "chat", "target": "委托对话", "text": "流程就按这版，存到团队资料库。体验版我确认后，这单已经合进去的工作分支可以清掉。"}],
              "screens": [{"title": "Cafe 对话页 · 确认计划", "view": "mock-cafe-chat", "conversation": "委托对话"}]
            },
            {
              "who": "代理人",
              "action": "把共识存入团队资料库",
              "description": "代理人 Agent 把双方确认的流程、操作指南与验收规则一起存入资料库。",
              "changes": [{"type": "file", "target": "团队资料库", "entries": [["+", "研发流程/应用研发手册.md"]]}],
              "materials": [
                {
                  "title": "研发流程/应用研发手册.md",
                  "text": "# 应用研发手册 · 第 1 版\n\n按团队约定的十步研发流程执行。每一步规定输入、交付物、操作指南和验收方式。\n\n例如，后端开发拿到已验收的设计和接口用例，交付可运行的代码和可复查的测试结果。"
                },
                {"title": "团队研发 SOP（十步流程）", "ref": "研发流程"}
              ]
            },
            {
              "who": "代理人",
              "id": "编排本次任务图",
              "action": "制定本次任务图",
              "description": "代理人 Agent 引用团队 SOP，结合本次 PRD 和空仓库制定任务图，确定哪些工作需要按页创建物理节点、各节点可以开始的条件，以及用于交付的分支。任务图与本单使用的 PRD 第 1 版一起放入委托材料。",
              "changes": [{"type": "file", "target": "代理人 Agent 工作区", "entries": [["+", "委托材料/任务计划.md"], ["+", "委托材料/在线问诊 App PRD.md"]]}],
              "materials": [
                {"title": "本次委托的任务图摘要", "ref": "问诊任务图"},
                {
                  "title": "委托材料/任务计划.md",
                  "text": "采用已确认的《应用研发手册》第 1 版，按节点读取相关指南。\n根据已验收的页面清单，分别为每页创建一个设计任务和一个前端开发任务。\n历史详情页和服务设计共用「已结束的问诊能否编辑」这个决定。\n整单验收通过后，把通过验收的体验版发到原会话。用户确认收到该版本后，按授权检查并清理本单工作分支。"
                }
              ],
              "topics": [{"title": "委托与任务材料", "href": "#topic/%E5%A7%94%E6%89%98%E4%B8%8E%E4%BB%BB%E5%8A%A1%E4%B8%8A%E4%B8%8B%E6%96%87"}]
            },
            {
              "who": "Cafe CLI",
              "action": "向本机 Cafe 服务提交委托",
              "description": "代理人 Agent 在代理人会话01中通过 Cafe CLI 提交任务图、PRD 引用和目标仓库地址。本机服务根据开户时保存的会话对应的用户确认是谁提交了委托。",
              "changes": [{"type": "message", "target": "Cafe 服务 / 收到委托", "text": "收到任务图与材料", "facts": [["来源", "代理人会话01"]]}]
            }
          ]
        },
        {
          "title": "登记委托并分配首个任务",
          "events": [
            {
              "who": "Cafe 服务",
              "action": "登记总任务",
              "description": "Cafe 服务按请求的会话确定委托人。先保存本单使用的 PRD 版本，再在同一次受理中登记总任务、会话绑定、初始任务图和受理事件。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "类型", "状态", "计划版本", "所属账号", "代理人会话", "需求引用", "仓库引用"],
                  "rows": [["+", "CAFE-001", "总任务", "进行中", 1, "user01", "代理人会话01", "在线问诊 PRD·第 1 版 · 委托材料/在线问诊 App PRD.md", "在线问诊 App 空仓库"]]
                },
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "计划版本"],
                  "rows": [["+", "事件01", "CAFE-001", "受理创建请求", 1]]
                },
                {"type": "file", "target": "本次任务的输入目录", "entries": [["+", "委托材料/在线问诊 App PRD.md"]]},
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "状态"],
                  "rows": [
                    ["+", "建模", "CAFE-001", "可直接交给干活 Agent", "待检查"],
                    ["+", "动线", "CAFE-001", "可直接交给干活 Agent", "等待上游满足条件"],
                    ["+", "页面设计", "CAFE-001", "按清单展开的逻辑节点", "等待上游满足条件"],
                    ["+", "数据库设计", "CAFE-001", "可直接交给干活 Agent", "等待上游满足条件"],
                    ["+", "接口设计", "CAFE-001", "可直接交给干活 Agent", "等待上游满足条件"],
                    ["+", "页面用例", "CAFE-001", "可直接交给干活 Agent", "等待上游满足条件"],
                    ["+", "接口用例", "CAFE-001", "可直接交给干活 Agent", "等待上游满足条件"],
                    ["+", "后端开发", "CAFE-001", "可直接交给干活 Agent", "等待上游满足条件"],
                    ["+", "前端开发", "CAFE-001", "按清单展开的逻辑节点", "等待上游满足条件"],
                    ["+", "集成", "CAFE-001", "可直接交给干活 Agent", "等待上游满足条件"]
                  ]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "状态", "要求", "验收条件", "要求版本"],
                  "rows": [["+", "服务设计", "CAFE-001", "可直接交给干活 Agent", "等待上游满足条件", "提供历史查询", "可查询已结束记录", 1]]
                },
                {"type": "table", "target": "任务依赖表", "columns": ["下游任务", "上游任务", "接线方式", "下游任务何时可以开始"], "rowsFrom": "问诊任务图"}
              ],
              "topics": [{"title": "任务表与当前状态", "href": "#topic/%E5%B7%A5%E4%BD%9C%E6%B5%81%E8%A1%8C%E4%B8%BA%E7%BA%A6%E5%AE%9A/%E5%AF%B9%E8%B1%A1%E4%B8%8E%E7%89%88%E6%9C%AC"}]
            },
            {
              "who": "Cafe 服务",
              "action": "启动该总任务的监视器",
              "changes": [{"type": "status", "target": "本机 / 任务监视器", "text": "已启动轮询", "facts": [["总任务", "CAFE-001"], ["任务图", "v1"]]}]
            },
            {
              "who": "任务监视器",
              "id": "判断首项工作是否就绪",
              "action": "判断首项工作是否可开始",
              "description": "首次轮询中，监视器确认建模所需的 PRD 和建模指南已到位。页面动线设计还在等领域模型通过验收。",
              "changes": [{"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "建模", ["待检查", "可开始"]]]}],
              "materials": [{"title": "本次委托的任务图摘要", "ref": "问诊任务图"}]
            },
            {
              "who": "任务监视器",
              "action": "为领域建模选定推理配置",
              "id": "为领域建模选定执行资源",
              "description": "本单沿用本机默认顺序，配置01排在首位。它对应已授权且试跑通过的 codex2，本轮也有名额。",
              "changes": [
                {
                  "type": "status",
                  "target": "本次任务分配 / 领域建模",
                  "text": "已选推理配置",
                  "facts": [["推理配置", "配置01"], ["Agent 容器", "Codex"], ["账号", "codex2"], ["本轮名额", "可用"]]
                }
              ],
              "topics": [{"title": "资源调度与配置选择", "href": "#topic/%E8%B5%84%E6%BA%90%E8%B0%83%E5%BA%A6%E4%B8%8E%E9%85%8D%E7%BD%AE%E9%80%89%E6%8B%A9"}]
            },
            {
              "who": "任务监视器",
              "id": "启动领域建模 worker01",
              "action": "启动干活 Agent 01 负责领域建模",
              "description": "同一轮中，监视器使用刚选定的配置01启动干活 Agent 01，并在运行01的启动事件里记下配置和输入。干活 Agent 01 拿到建模所需的 PRD、指南和交付要求，按运行01回报。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "建模", ["可开始", "运行中"], ["—", "运行01 · 干活 Agent 01"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行01-启动", "建模", "运行01", "已启动干活 Agent", "干活 Agent 01", "配置01", "在线问诊 PRD、建模指南和交付要求"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 01", [["状态", "运行中"], ["运行编号", "运行01"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话01", [["状态", "运行中"], ["所属运行", "运行01"], ["任务", "领域建模"]]]
                }
              ]
            },
            {
              "who": "worker01",
              "action": "开始领域建模",
              "changes": [{"type": "file", "target": "建模工作区", "entries": [["+", "设计/领域模型.md"]]}],
              "materials": [{"title": "设计/领域模型.md", "text": "# 领域模型 · 草稿\n\n问诊：贯穿发起、进行和结束。\n消息：属于一次问诊。\n历史记录：用于查阅已结束的问诊。"}]
            },
            {
              "who": "worker01",
              "action": "提交领域模型",
              "description": "干活 Agent 01 把领域模型第 1 版保存到本单成果目录并回报来源版本，Cafe 为归档的版本登记验收任务。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "建模", ["运行中", "待验收"], ["—", "领域模型·第 1 版 · 设计/领域模型.md"], ["运行01 · 干活 Agent 01", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "状态"],
                  "rows": [["+", "验收01", "建模", "领域模型·第 1 版 · 设计/领域模型.md", "可开始"]]
                },
                {"type": "file", "target": "建模工作区", "entries": [["~", "设计/领域模型.md"]]},
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "设计/领域模型.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行01-退出", "建模", "运行01", "进程已退出", "已完成", "领域模型·第 1 版 · 设计/领域模型.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 01", [["状态", ["运行中", "已退出"]], ["运行编号", "运行01"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话01", [["状态", ["运行中", "已完成"]], ["所属运行", "运行01"]]]
                }
              ],
              "materials": [{"title": "设计/领域模型.md", "text": "# 领域模型 · 第 1 版\n问诊从发起进入等待接诊，医生接下后进入交流，结束后保留可查阅的历史。\n消息关联问诊，重试同一次发送时使用同一个发送标识。"}]
            },
            {
              "who": "任务监视器",
              "id": "启动领域建模门禁验收 worker02",
              "action": "启动干活 Agent 02 验收领域模型",
              "description": "领域模型第 1 版提交后，监视器把成果、PRD 和验收要求交给干活 Agent 02。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "所属任务", "状态", "当前运行"], "rows": [["~", "验收01", "建模", ["可开始", "运行中"], ["—", "运行02 · 干活 Agent 02"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "验收编号", "本次输入"],
                  "rows": [["+", "运行02-启动", "建模", "运行02", "已启动干活 Agent", "干活 Agent 02", "配置01", "验收01", "《领域模型》v1、PRD 和验收要求"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 02", [["状态", "运行中"], ["运行编号", "运行02"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话02", [["状态", "运行中"], ["所属运行", "运行02"], ["任务", "领域模型验收"], ["输入", "《领域模型》v1、PRD 和验收要求"]]]
                }
              ]
            },
            {
              "who": "worker02",
              "action": "验收领域模型",
              "id": "执行领域建模门禁验收",
              "description": "干活 Agent 02 对照 PRD 检查领域模型第 1 版，确认它覆盖发起、交流、结束和历史记录，在验收01登记结论。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "所属任务", "状态", "当前运行"], "rows": [["~", "验收01", "建模", ["运行中", "通过"], ["运行02 · 干活 Agent 02", "—"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "验收编号", "事件", "记录"],
                  "rows": [["+", "事件03", "建模", "验收01", "验收通过", "领域模型·第 1 版覆盖 PRD 中的问诊流程"]]
                },
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "验收编号"], "rows": [["+", "运行02-退出", "建模", "运行02", "进程已退出", "已完成", "验收01"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 02", [["状态", ["运行中", "已退出"]], ["运行编号", "运行02"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话02", [["状态", ["运行中", "已完成"]], ["所属运行", "运行02"]]]
                }
              ],
              "topics": [{"title": "成果验收", "href": "#topic/%E9%97%A8%E7%A6%81%E4%B8%8E%E6%88%90%E6%9E%9C%E9%AA%8C%E6%94%B6"}]
            },
            {
              "who": "任务监视器",
              "id": "按建模验收记录放行页面动线",
              "action": "建模通过验收后，页面动线设计可以开始",
              "description": "监视器确认验收01通过的是干活 Agent 01 提交的领域模型第 1 版，按任务图将页面动线任务标为可开始。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态"],
                  "rows": [["~", "动线", ["等待上游满足条件", "可开始"]], ["~", "建模", ["待验收", "通过"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动页面动线设计 worker03",
              "action": "启动干活 Agent 03 负责页面动线设计",
              "description": "页面动线可开始后，监视器启动干活 Agent 03，带上已验收的领域模型第 1 版、相关需求和操作指南。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "动线", ["可开始", "运行中"], ["—", "运行03 · 干活 Agent 03"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行03-启动", "动线", "运行03", "已启动干活 Agent", "干活 Agent 03", "配置01", "《领域模型》v1、PRD 与操作指南"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 03", [["状态", "运行中"], ["运行编号", "运行03"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话03", [["状态", "运行中"], ["所属运行", "运行03"], ["任务", "页面动线设计"], ["输入", "《领域模型》v1、PRD 与操作指南"]]]
                }
              ]
            },
            {
              "who": "worker03",
              "action": "提交页面动线和页面清单",
              "description": "干活 Agent 03 根据 PRD 整理操作路径和页面标识，将两份文件提交验收。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "动线", ["运行中", "待验收"], ["—", "页面动线与页面清单·第 1 版 · 页面设计/页面动线.md、页面设计/页面清单.json"], ["运行03 · 干活 Agent 03", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "状态"],
                  "rows": [["+", "验收02", "动线", "页面动线与页面清单·第 1 版 · 页面设计/页面动线.md、页面设计/页面清单.json", "可开始"]]
                },
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "页面设计/页面动线.md"], ["+", "页面设计/页面清单.json"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行03-退出", "动线", "运行03", "进程已退出", "已完成", "页面动线与页面清单·第 1 版 · 页面设计/页面动线.md、页面设计/页面清单.json"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 03", [["状态", ["运行中", "已退出"]], ["运行编号", "运行03"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话03", [["状态", ["运行中", "已完成"]], ["所属运行", "运行03"]]]
                }
              ],
              "materials": [
                {
                  "title": "页面设计/页面动线.md",
                  "text": "# 页面动线 · 第 1 版\n\n用户：问诊发起页 → 问诊会话页；结束后从历史列表进入历史详情。\n医生：从本次问诊的链接进入同一个问诊会话页，在该页接诊和结束。"
                },
                {"title": "页面设计/页面清单.json", "ref": "问诊页面清单", "view": "json"},
                {"title": "页面清单预览", "ref": "问诊页面清单"}
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动页面动线门禁验收 worker04",
              "action": "启动干活 Agent 04 验收页面动线",
              "description": "监视器把干活 Agent 03 提交的第 1 版动线、页面清单和任务图中的验收要求交给干活 Agent 04。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "所属任务", "状态", "当前运行"], "rows": [["~", "验收02", "动线", ["可开始", "运行中"], ["—", "运行04 · 干活 Agent 04"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "验收编号", "本次输入"],
                  "rows": [["+", "运行04-启动", "动线", "运行04", "已启动干活 Agent", "干活 Agent 04", "配置01", "验收02", "《页面动线》v1、《页面清单》v1"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 04", [["状态", "运行中"], ["运行编号", "运行04"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话04", [["状态", "运行中"], ["所属运行", "运行04"], ["任务", "页面动线验收"], ["输入", "《页面动线》v1、《页面清单》v1"]]]
                }
              ]
            },
            {
              "who": "worker04",
              "action": "验收页面动线和页面清单",
              "description": "干活 Agent 04 对照 PRD 判断路径是否完整、清单是否覆盖路径涉及的页面，记录验收结论和所验版本。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "所属任务", "状态", "当前运行"], "rows": [["~", "验收02", "动线", ["运行中", "通过"], ["运行04 · 干活 Agent 04", "—"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "验收编号", "事件", "记录"],
                  "rows": [["+", "事件04", "动线", "验收02", "验收通过", "页面动线和清单·第 1 版，清单覆盖动线中的页面"]]
                },
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "验收编号"], "rows": [["+", "运行04-退出", "动线", "运行04", "进程已退出", "已完成", "验收02"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 04", [["状态", ["运行中", "已退出"]], ["运行编号", "运行04"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话04", [["状态", ["运行中", "已完成"]], ["所属运行", "运行04"]]]
                }
              ],
              "materials": [{"title": "页面清单预览", "ref": "问诊页面清单"}]
            },
            {
              "who": "任务监视器",
              "id": "放行两个设计分支",
              "action": "页面设计可以展开，领域服务设计可以开始",
              "description": "监视器确认验收02通过的是当前页面动线和页面清单。页面设计接下来按清单逐页创建物理节点，领域服务设计已可开始，可以直接交给干活 Agent。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "类型", "状态"],
                  "rows": [["~", "动线", "可直接交给干活 Agent", ["待验收", "通过"]], ["~", "页面设计", "按清单展开的逻辑节点", ["等待上游满足条件", "待展开"]], ["~", "服务设计", "可直接交给干活 Agent", ["等待上游满足条件", "可开始"]]]
                }
              ],
              "materials": [{"title": "本次委托的任务图摘要", "ref": "问诊任务图"}]
            }
          ]
        },
        {
          "title": "并行设计与更新任务图",
          "events": [
            {
              "who": "任务监视器",
              "id": "按页面清单实例化页面设计",
              "action": "为清单中的每页创建设计任务",
              "description": "监视器按任务图第 3 步的约定，为干活 Agent 04 验收通过的清单中的每页创建一个物理节点，共四个页面设计任务。它们沿用页面设计逻辑节点的上下游。接口设计沿逻辑接线等四页设计交齐。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "实例标识", "状态"],
                  "rows": [
                    ["+", "页面设计/问诊发起", "页面设计", "可直接交给干活 Agent", "consult-start", "可开始"],
                    ["+", "页面设计/问诊会话", "页面设计", "可直接交给干活 Agent", "consult-session", "可开始"],
                    ["+", "页面设计/历史列表", "页面设计", "可直接交给干活 Agent", "history-list", "可开始"]
                  ]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "实例标识", "状态", "要求", "验收条件", "要求版本"],
                  "rows": [["+", "页面设计/历史详情", "页面设计", "可直接交给干活 Agent", "history-detail", "可开始", "可查看历史", "可打开详情", 1]]
                },
                {"type": "table", "target": "任务表", "columns": ["任务编号", "类型", "状态"], "rows": [["~", "页面设计", "按清单展开的逻辑节点", ["待展开", "已展开"]]]}
              ],
              "materials": [{"title": "页面清单预览", "ref": "问诊页面清单"}],
              "topics": [{"title": "任务图与增量调度", "href": "#topic/%E4%BB%BB%E5%8A%A1%E5%9B%BE%E4%B8%8E%E5%A2%9E%E9%87%8F%E8%B0%83%E5%BA%A6"}]
            },
            {
              "who": "任务监视器",
              "id": "启动历史详情页设计 worker05",
              "action": "启动干活 Agent 05 负责历史详情页设计",
              "description": "四项页面设计和领域服务设计在同一时点启动。每个页面干活 Agent 拿到本页动线、相关 PRD 和设计指南。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行", "当前运行采用的要求版本"], "rows": [["~", "页面设计/历史详情", ["可开始", "运行中"], ["—", "运行05 · 干活 Agent 05"], ["—", 1]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "要求版本", "本次输入"],
                  "rows": [["+", "运行05-启动", "页面设计/历史详情", "运行05", "已启动干活 Agent", "干活 Agent 05", "配置01", 1, "已验收的动线、历史详情页相关 PRD 和设计指南"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 05", [["状态", "运行中"], ["运行编号", "运行05"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话05", [["状态", "运行中"], ["所属运行", "运行05"], ["任务", "历史详情页设计"], ["页面标识", "history-detail"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动领域服务设计 worker06",
              "action": "启动干活 Agent 06 负责领域服务设计",
              "parallel": true,
              "description": "干活 Agent 06 根据已验收的上游设计和服务设计指南开工。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行", "当前运行采用的要求版本"], "rows": [["~", "服务设计", ["可开始", "运行中"], ["—", "运行06 · 干活 Agent 06"], ["—", 1]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "要求版本", "本次输入"],
                  "rows": [["+", "运行06-启动", "服务设计", "运行06", "已启动干活 Agent", "干活 Agent 06", "配置01", 1, "已验收的动线和领域服务设计指南"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 06", [["状态", "运行中"], ["运行编号", "运行06"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话06", [["状态", "运行中"], ["所属运行", "运行06"], ["任务", "领域服务设计"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动问诊发起页设计 worker07",
              "action": "启动干活 Agent 07 负责问诊发起页设计",
              "parallel": true,
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "页面设计/问诊发起", ["可开始", "运行中"], ["—", "运行07 · 干活 Agent 07"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行07-启动", "页面设计/问诊发起", "运行07", "已启动干活 Agent", "干活 Agent 07", "配置01", "已验收的动线、问诊发起页相关 PRD 和设计指南"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 07", [["状态", "运行中"], ["运行编号", "运行07"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话07", [["状态", "运行中"], ["所属运行", "运行07"], ["任务", "问诊发起页设计"], ["页面标识", "consult-start"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动问诊会话页设计 worker08",
              "action": "启动干活 Agent 08 负责问诊会话页设计",
              "parallel": true,
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "页面设计/问诊会话", ["可开始", "运行中"], ["—", "运行08 · 干活 Agent 08"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行08-启动", "页面设计/问诊会话", "运行08", "已启动干活 Agent", "干活 Agent 08", "配置01", "已验收的动线、问诊会话页相关 PRD 和设计指南"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 08", [["状态", "运行中"], ["运行编号", "运行08"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话08", [["状态", "运行中"], ["所属运行", "运行08"], ["任务", "问诊会话页设计"], ["页面标识", "consult-session"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动历史列表页设计 worker09",
              "action": "启动干活 Agent 09 负责历史列表页设计",
              "parallel": true,
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "页面设计/历史列表", ["可开始", "运行中"], ["—", "运行09 · 干活 Agent 09"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行09-启动", "页面设计/历史列表", "运行09", "已启动干活 Agent", "干活 Agent 09", "配置01", "已验收的动线、历史列表页相关 PRD 和设计指南"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 09", [["状态", "运行中"], ["运行编号", "运行09"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话09", [["状态", "运行中"], ["所属运行", "运行09"], ["任务", "历史列表页设计"], ["页面标识", "history-list"]]]
                }
              ]
            },
            {
              "who": "worker05",
              "action": "回报历史记录编辑规则缺失",
              "description": "PRD 规定了历史记录可以查看。干活 Agent 05 发现编辑规则缺失，回报后等候任务图变更。Cafe 记录工作无法继续的原因，并保留正在等待用户输入的运行05。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "页面设计/历史详情", ["运行中", "受阻"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "需要回答的问题", "记录"],
                  "rows": [["+", "事件05", "页面设计/历史详情", "运行05", "报告缺少规则", "已结束的问诊能否编辑", "PRD 只说明如何查看历史记录，编辑规则待确认"]]
                }
              ]
            },
            {
              "who": "worker06",
              "id": "提交领域服务的阻塞回报",
              "action": "报告领域服务缺少编辑规则",
              "parallel": true,
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "需要回答的问题", "记录"],
                  "rows": [["+", "事件06", "服务设计", "运行06", "报告缺少规则", "已结束的问诊能否编辑", "已结束问诊的写入规则待确认，其余服务设计继续"]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "action": "汇集两个关于历史编辑的回报",
              "description": "计划明确约定两项工作共用「已结束的问诊能否编辑」这个决定，监视器在会话待办表为两条回报登记同一条待办。若服务设计问的是「哪些角色可编辑」，即使同属「历史记录写入」需求，两条回报也分别送达。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "记录"],
                  "rows": [["+", "事件07", "CAFE-001", "已登记一条待办", "已结束的问诊能否编辑｜关联历史详情页与服务写入规则｜依据：事件05、事件06"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办01", "代理人会话01", "确认已结束的问诊能否编辑", "事件07", "等代理人 Agent 接手"]]}
              ],
              "topics": [{"title": "任务反馈与代理人 Agent 的决定", "href": "#topic/%E4%BB%BB%E5%8A%A1%E5%8F%8D%E9%A6%88%E4%B8%8E%E4%BB%A3%E7%90%86%E4%BA%BA%E5%86%B3%E7%AD%96/%E5%90%88%E5%B9%B6%E7%AD%89%E5%BE%85%E5%90%8C%E4%B8%80%E4%B8%AA%E5%86%B3%E5%AE%9A%E7%9A%84%E5%9B%9E%E6%8A%A5"}]
            },
            {
              "who": "worker07",
              "action": "提交问诊发起页设计",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "页面设计/问诊发起", ["运行中", "待验收"], ["—", "问诊发起页设计·第 1 版 · 设计/页面/问诊发起.md"], ["运行07 · 干活 Agent 07", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "页面设计/问诊发起验收", "页面设计/问诊发起", "问诊发起页设计·第 1 版 · 设计/页面/问诊发起.md", 1, "可开始"]]
                },
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "设计/页面/问诊发起.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行07-退出", "页面设计/问诊发起", "运行07", "进程已退出", "已完成", "问诊发起页设计·第 1 版 · 设计/页面/问诊发起.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 07", [["状态", ["运行中", "已退出"]], ["运行编号", "运行07"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话07", [["状态", ["运行中", "已完成"]], ["所属运行", "运行07"]]]
                }
              ],
              "materials": [{"title": "设计/页面/问诊发起.md", "text": "填写并提交后，可进入问诊会话页，也可复制这次问诊的接诊链接。"}]
            },
            {
              "who": "worker08",
              "action": "提交问诊会话页设计",
              "parallel": true,
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "页面设计/问诊会话", ["运行中", "待验收"], ["—", "问诊会话页设计·第 1 版 · 设计/页面/问诊会话.md"], ["运行08 · 干活 Agent 08", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "页面设计/问诊会话验收", "页面设计/问诊会话", "问诊会话页设计·第 1 版 · 设计/页面/问诊会话.md", 1, "可开始"]]
                },
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "设计/页面/问诊会话.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行08-退出", "页面设计/问诊会话", "运行08", "进程已退出", "已完成", "问诊会话页设计·第 1 版 · 设计/页面/问诊会话.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 08", [["状态", ["运行中", "已退出"]], ["运行编号", "运行08"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话08", [["状态", ["运行中", "已完成"]], ["所属运行", "运行08"]]]
                }
              ],
              "materials": [{"title": "设计/页面/问诊会话.md", "text": "双方打开同一个问诊会话。医生看到接诊与结束操作，两方均可交流，发送失败时可重试。"}]
            },
            {
              "who": "worker09",
              "action": "提交历史列表页设计",
              "parallel": true,
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "页面设计/历史列表", ["运行中", "待验收"], ["—", "历史列表页设计·第 1 版 · 设计/页面/历史列表.md"], ["运行09 · 干活 Agent 09", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "页面设计/历史列表验收", "页面设计/历史列表", "历史列表页设计·第 1 版 · 设计/页面/历史列表.md", 1, "可开始"]]
                },
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "设计/页面/历史列表.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行09-退出", "页面设计/历史列表", "运行09", "进程已退出", "已完成", "历史列表页设计·第 1 版 · 设计/页面/历史列表.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 09", [["状态", ["运行中", "已退出"]], ["运行编号", "运行09"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话09", [["状态", ["运行中", "已完成"]], ["所属运行", "运行09"]]]
                }
              ],
              "materials": [{"title": "设计/页面/历史列表.md", "text": "列出当前用户的已结束记录，可以打开每项详情。"}]
            },
            {
              "who": "Cafe 服务",
              "id": "唤起代理人处理阻塞",
              "action": "通知代理人 Agent 有新待办",
              "description": "Cafe 为会话登记待办01后，通知代理人 Agent 查看待办，需要时启动会话进程。",
              "changes": [{"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有一条待办等代理人 Agent 接手", "facts": [["总任务", "CAFE-001"], ["待办", "待办01"]]}],
              "topics": [{"title": "任务反馈与代理人 Agent 的决定", "href": "#topic/%E4%BB%BB%E5%8A%A1%E5%8F%8D%E9%A6%88%E4%B8%8E%E4%BB%A3%E7%90%86%E4%BA%BA%E5%86%B3%E7%AD%96"}]
            },
            {
              "who": "代理人",
              "id": "读取阻塞和关联回报",
              "action": "接手待办并查看两条回报",
              "description": "代理人 Agent 通过 CLI 领取待办01，根据来源事件07找到两条回报。这个决定会影响历史详情页的编辑操作和服务端的写入规则，需要问用户。",
              "changes": [
                {"type": "message", "target": "代理人 Agent / 会话输入", "text": "已结束的问诊能否编辑？", "facts": [["总任务", "CAFE-001"], ["事件", "事件07"]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办01", ["等代理人 Agent 接手", "处理中"]]]
                }
              ]
            },
            {
              "who": "代理人",
              "action": "向用户确认历史记录可否编辑",
              "description": "代理人 Agent 根据收到的事件07和两个关联回报，向用户确认产品规则。",
              "changes": [
                {"type": "chat", "target": "委托对话", "text": "我建议已结束的问诊只供查看。你希望这一版还能改吗？"},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办01", ["处理中", "待用户答复"]]]
                }
              ]
            },
            {
              "who": "用户",
              "action": "确认已结束的问诊只供查看",
              "description": "用户在 Cafe 对话里看到代理人 Agent 的问题，直接发送这版的规则。",
              "changes": [{"type": "chat", "target": "委托对话", "text": "这版只供查看，已结束的问诊不能再改。"}],
              "screens": [{"title": "Cafe 对话页 · 回复待确认事项", "view": "mock-cafe-chat", "conversation": "委托对话"}]
            },
            {
              "who": "代理人",
              "action": "提交任务图变更",
              "description": "代理人 Agent 把用户的只读决定写入任务图 v2，更新历史详情页和服务设计的要求及验收条件，沿用已生成的四项页面任务。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "计划版本"], "rows": [["~", "CAFE-001", [1, 2]]]},
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "要求", "验收条件", "要求版本"],
                  "rows": [
                    ["~", "页面设计/历史详情", ["可查看历史", "已结束记录只读"], ["可打开详情", "可打开详情且无编辑操作"], [1, 2]],
                    ["~", "服务设计", ["提供历史查询", "提供历史查询并拒绝修改已结束记录"], ["可查询已结束记录", "可查询且写入请求被拒绝"], [1, 2]]
                  ]
                },
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办01", ["待用户答复", "已处理"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "把只读决定转给 worker05 和 worker06",
              "action": "把只读决定转给干活 Agent 05 和干活 Agent 06",
              "description": "监视器根据任务图 v2 登记两条变更通知，供运行05和运行06分别读取。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "页面设计/历史详情", ["受阻", "等待原任务恢复"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "记录"],
                  "rows": [
                    ["+", "事件08", "页面设计/历史详情", "运行05", "任务变更通知", "按任务图 v2 继续历史详情页设计，取消编辑操作"],
                    ["+", "事件09", "服务设计", "运行06", "任务变更通知", "按任务图 v2 继续领域服务设计，拒绝修改已结束记录"]
                  ]
                }
              ]
            },
            {
              "who": "worker05",
              "action": "确认历史详情页采用新版要求",
              "description": "干活 Agent 05 读到通知，等到可以安全采用新要求后，确认按第 2 版要求提交。",
              "changes": [
                {"type": "message", "target": "运行05 / 是否已读", "text": "已读取变更通知", "facts": [["来源事件", "事件08"]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行采用的要求版本"], "rows": [["~", "页面设计/历史详情", ["等待原任务恢复", "运行中"], [1, 2]]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "原要求版本", "采用的要求版本"], "rows": [["+", "运行05-采用要求2", "页面设计/历史详情", "运行05", "已采用新版要求", 1, 2]]}
              ],
              "topics": [{"title": "成果验收", "href": "#topic/%E9%97%A8%E7%A6%81%E4%B8%8E%E6%88%90%E6%9E%9C%E9%AA%8C%E6%94%B6"}]
            },
            {
              "who": "worker06",
              "action": "确认领域服务采用新版要求",
              "parallel": true,
              "description": "干活 Agent 06 读到通知，等到可以安全切换后，确认采用第 2 版要求。",
              "changes": [
                {"type": "message", "target": "运行06 / 是否已读", "text": "已读取变更通知", "facts": [["来源事件", "事件09"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "原要求版本", "采用的要求版本"], "rows": [["+", "运行06-采用要求2", "服务设计", "运行06", "已采用新版要求", 1, 2]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "当前运行采用的要求版本"], "rows": [["~", "服务设计", [1, 2]]]}
              ]
            },
            {
              "who": "worker05",
              "action": "提交只读的历史详情页设计",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行", "当前运行采用的要求版本"],
                  "rows": [["~", "页面设计/历史详情", ["运行中", "待验收"], ["—", "历史详情页设计·第 1 版（只读） · 设计/页面/历史详情.md"], ["运行05 · 干活 Agent 05", "—"], [2, "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "页面设计/历史详情验收", "页面设计/历史详情", "历史详情页设计·第 1 版（只读） · 设计/页面/历史详情.md", 2, "可开始"]]
                },
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "设计/页面/历史详情.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行05-退出", "页面设计/历史详情", "运行05", "进程已退出", "已完成", "历史详情页设计·第 1 版（只读） · 设计/页面/历史详情.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 05", [["状态", ["运行中", "已退出"]], ["运行编号", "运行05"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话05", [["状态", ["运行中", "已完成"]], ["所属运行", "运行05"]]]
                }
              ],
              "materials": [{"title": "设计/页面/历史详情.md", "text": "展示已结束记录及关联消息，操作区只有返回入口。"}]
            },
            {
              "who": "worker06",
              "action": "提交领域服务设计",
              "parallel": true,
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行", "当前运行采用的要求版本"],
                  "rows": [["~", "服务设计", ["运行中", "待验收"], ["—", "领域服务设计·第 1 版（拒绝修改已结束记录） · 设计/领域服务.md"], ["运行06 · 干活 Agent 06", "—"], [2, "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "服务设计验收", "服务设计", "领域服务设计·第 1 版（拒绝修改已结束记录） · 设计/领域服务.md", 2, "可开始"]]
                },
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "设计/领域服务.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行06-退出", "服务设计", "运行06", "进程已退出", "已完成", "领域服务设计·第 1 版（拒绝修改已结束记录） · 设计/领域服务.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 06", [["状态", ["运行中", "已退出"]], ["运行编号", "运行06"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话06", [["状态", ["运行中", "已完成"]], ["所属运行", "运行06"]]]
                }
              ],
              "materials": [{"title": "设计/领域服务.md", "text": "先读取问诊状态。已结束的记录可查询，写入请求返回拒绝结果。"}]
            },
            {
              "who": "任务监视器",
              "id": "通知代理人验收四页设计和领域服务设计",
              "action": "通知代理人 Agent 验收四页设计和领域服务设计",
              "description": "对应的验收任务都已可开始，监视器登记验收清单并请 Cafe 通知代理人会话01，需要时启动进程。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件10", "CAFE-001", "已登记验收请求", "页面设计/问诊发起验收、页面设计/问诊会话验收、页面设计/历史列表验收、页面设计/历史详情验收、服务设计验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办02", "代理人会话01", "验收页面和领域服务设计", "事件10", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办02"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "验收四页设计和领域服务设计",
              "description": "代理人 Agent 通过 CLI 领取待办02，从事件10查到验收清单。按页面动线和当前要求逐项验收。历史详情与服务采用更新后的只读要求，另外三页沿用原要求。结果写入对应的验收记录。",
              "changes": [
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "状态"],
                  "rows": [
                    ["~", "页面设计/问诊发起验收", ["可开始", "通过"]],
                    ["~", "页面设计/问诊会话验收", ["可开始", "通过"]],
                    ["~", "页面设计/历史列表验收", ["可开始", "通过"]],
                    ["~", "页面设计/历史详情验收", ["可开始", "通过"]],
                    ["~", "服务设计验收", ["可开始", "通过"]]
                  ]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态"],
                  "rows": [
                    ["~", "页面设计/问诊发起", ["待验收", "通过"]],
                    ["~", "页面设计/问诊会话", ["待验收", "通过"]],
                    ["~", "页面设计/历史列表", ["待验收", "通过"]],
                    ["~", "页面设计/历史详情", ["待验收", "通过"]],
                    ["~", "服务设计", ["待验收", "通过"]]
                  ]
                },
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办02", ["等代理人 Agent 接手", "已处理"]]]
                }
              ],
              "materials": [{"title": "页面清单预览", "ref": "问诊页面清单"}]
            },
            {
              "who": "任务监视器",
              "id": "启动数据库设计 worker10",
              "action": "启动干活 Agent 10 负责数据库设计",
              "description": "领域服务设计第 1 版验收通过后，监视器将该版成果交给干活 Agent 10。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "数据库设计", ["等待上游满足条件", "运行中"], ["—", "运行10 · 干活 Agent 10"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行10-启动", "数据库设计", "运行10", "已启动干活 Agent", "干活 Agent 10", "配置01", "《领域服务设计》v1"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 10", [["状态", "运行中"], ["运行编号", "运行10"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话10", [["状态", "运行中"], ["所属运行", "运行10"], ["任务", "数据库设计"], ["输入", "《领域服务设计》v1"]]]
                }
              ]
            },
            {
              "who": "worker10",
              "action": "提交数据库设计",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "数据库设计", ["运行中", "待验收"], ["—", "数据库设计·第 1 版 · 设计/数据库.md"], ["运行10 · 干活 Agent 10", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "数据库设计验收", "数据库设计", "数据库设计·第 1 版 · 设计/数据库.md", 1, "可开始"]]
                },
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "设计/数据库.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行10-退出", "数据库设计", "运行10", "进程已退出", "已完成", "数据库设计·第 1 版 · 设计/数据库.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 10", [["状态", ["运行中", "已退出"]], ["运行编号", "运行10"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话10", [["状态", ["运行中", "已完成"]], ["所属运行", "运行10"]]]
                }
              ],
              "materials": [{"title": "设计/数据库.md", "text": "问诊记录保存状态，消息关联问诊。发送标识在同一次问诊和同一发送者内唯一，冲突时在事务内读回原消息。"}]
            },
            {
              "who": "任务监视器",
              "id": "通知代理人验收数据库设计",
              "action": "通知代理人 Agent 验收数据库设计",
              "description": "对应的验收任务都已可开始，监视器登记验收清单并请 Cafe 通知代理人会话01，需要时启动进程。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件11", "CAFE-001", "已登记验收请求", "数据库设计验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办03", "代理人会话01", "验收数据库设计", "事件11", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办03"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "验收数据库设计",
              "description": "代理人 Agent 领取待办03，对照已验收的服务设计，确认数据结构能保存问诊状态，并能唯一识别一次发送。结果写入验收记录。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "状态"], "rows": [["~", "数据库设计验收", ["可开始", "通过"]]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "数据库设计", ["待验收", "通过"]]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办03", ["等代理人 Agent 接手", "已处理"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动后端接口设计 worker11",
              "action": "启动干活 Agent 11 负责后端接口设计",
              "description": "四页设计、领域服务设计和数据库设计都验收通过后，监视器启动干活 Agent 11。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "接口设计", ["等待上游满足条件", "运行中"], ["—", "运行11 · 干活 Agent 11"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行11-启动", "接口设计", "运行11", "已启动干活 Agent", "干活 Agent 11", "配置01", "四页设计、领域服务设计与数据库设计"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 11", [["状态", "运行中"], ["运行编号", "运行11"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话11", [["状态", "运行中"], ["所属运行", "运行11"], ["任务", "接口设计"], ["输入", "四页设计、领域服务设计与数据库设计"]]]
                }
              ]
            },
            {
              "who": "worker11",
              "action": "提交各页面的后端接口约定",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "接口设计", ["运行中", "待验收"], ["—", "后端接口约定·第 1 版 · 设计/接口约定.md"], ["运行11 · 干活 Agent 11", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "接口设计验收", "接口设计", "后端接口约定·第 1 版 · 设计/接口约定.md", 1, "可开始"]]
                },
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "设计/接口约定.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行11-退出", "接口设计", "运行11", "进程已退出", "已完成", "后端接口约定·第 1 版 · 设计/接口约定.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 11", [["状态", ["运行中", "已退出"]], ["运行编号", "运行11"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话11", [["状态", ["运行中", "已完成"]], ["所属运行", "运行11"]]]
                }
              ],
              "materials": [{"title": "设计/接口约定.md", "text": "接口覆盖发起、接诊、发送、结束、历史列表及详情。接诊和结束限医生身份。消息发送接受问诊编号和发送标识，重复发送返回同一条消息，已结束记录拒绝写入。"}]
            },
            {
              "who": "任务监视器",
              "id": "通知代理人验收后端接口约定",
              "action": "通知代理人 Agent 验收后端接口约定",
              "description": "对应的验收任务都已可开始，监视器登记验收清单并请 Cafe 通知代理人会话01，需要时启动进程。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件12", "CAFE-001", "已登记验收请求", "接口设计验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办04", "代理人会话01", "验收后端接口约定", "事件12", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办04"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "验收后端接口约定",
              "description": "代理人 Agent 领取待办04，把接口的输入、响应和拒绝写入条件对照四页设计及服务规则。结果写入验收记录。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "状态"], "rows": [["~", "接口设计验收", ["可开始", "通过"]]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "接口设计", ["待验收", "通过"]]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办04", ["等代理人 Agent 接手", "已处理"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动页面用例设计 worker12",
              "action": "启动干活 Agent 12 负责页面用例设计",
              "description": "监视器将已验收的页面设计和接口约定交给干活 Agent 12，用于第 7 步的页面用例设计。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "页面用例", ["等待上游满足条件", "运行中"], ["—", "运行12 · 干活 Agent 12"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行12-启动", "页面用例", "运行12", "已启动干活 Agent", "干活 Agent 12", "配置01", "四页设计与接口约定"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 12", [["状态", "运行中"], ["运行编号", "运行12"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话12", [["状态", "运行中"], ["所属运行", "运行12"], ["任务", "页面用例设计"], ["输入", "四页设计与接口约定"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动接口用例设计 worker13",
              "action": "启动干活 Agent 13 负责接口用例设计",
              "parallel": true,
              "description": "监视器将已验收的接口约定和领域服务规则交给干活 Agent 13，用于第 8 步的接口用例设计。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "接口用例", ["等待上游满足条件", "运行中"], ["—", "运行13 · 干活 Agent 13"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行13-启动", "接口用例", "运行13", "已启动干活 Agent", "干活 Agent 13", "配置01", "接口约定与领域服务规则"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 13", [["状态", "运行中"], ["运行编号", "运行13"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话13", [["状态", "运行中"], ["所属运行", "运行13"], ["任务", "接口用例设计"], ["输入", "接口约定与领域服务规则"]]]
                }
              ]
            },
            {
              "who": "worker12",
              "action": "提交页面用例",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "页面用例", ["运行中", "待验收"], ["—", "页面用例·第 1 版（含只读页面） · 测试设计/页面用例.md"], ["运行12 · 干活 Agent 12", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "页面用例验收", "页面用例", "页面用例·第 1 版（含只读页面） · 测试设计/页面用例.md", 1, "可开始"]]
                },
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "测试设计/页面用例.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行12-退出", "页面用例", "运行12", "进程已退出", "已完成", "页面用例·第 1 版（含只读页面） · 测试设计/页面用例.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 12", [["状态", ["运行中", "已退出"]], ["运行编号", "运行12"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话12", [["状态", ["运行中", "已完成"]], ["所属运行", "运行12"]]]
                }
              ],
              "materials": [{"title": "测试设计/页面用例.md", "text": "会话页：用两个角色打开同一问诊，预期只有医生看得到接诊和结束操作。\n历史详情：打开已结束记录，预期能看到历史消息，页面无编辑入口。"}]
            },
            {
              "who": "worker13",
              "action": "提交接口用例",
              "parallel": true,
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "接口用例", ["运行中", "待验收"], ["—", "接口用例·第 1 版（含发送重试和拒绝写入） · 测试设计/接口用例.md"], ["运行13 · 干活 Agent 13", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "接口用例验收", "接口用例", "接口用例·第 1 版（含发送重试和拒绝写入） · 测试设计/接口用例.md", 1, "可开始"]]
                },
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "测试设计/接口用例.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行13-退出", "接口用例", "运行13", "进程已退出", "已完成", "接口用例·第 1 版（含发送重试和拒绝写入） · 测试设计/接口用例.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 13", [["状态", ["运行中", "已退出"]], ["运行编号", "运行13"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话13", [["状态", ["运行中", "已完成"]], ["所属运行", "运行13"]]]
                }
              ],
              "materials": [{"title": "测试设计/接口用例.md", "text": "用同一发送标识发送两次，预期只保存一条消息。给已结束记录发送新消息，预期请求被拒绝。"}]
            },
            {
              "who": "任务监视器",
              "id": "通知代理人验收页面用例和接口用例",
              "action": "通知代理人 Agent 验收页面用例和接口用例",
              "description": "对应的验收任务都已可开始，监视器登记验收清单并请 Cafe 通知代理人会话01，需要时启动进程。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件13", "CAFE-001", "已登记验收请求", "页面用例验收、接口用例验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办05", "代理人会话01", "验收页面与接口用例", "事件13", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办05"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "验收页面用例和接口用例",
              "description": "代理人 Agent 领取待办05，核对每份用例的输入和预期结果，确认页面只读、服务拒绝写入与发送重试都有可复验的断言。结果写入验收记录。",
              "changes": [
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "状态"],
                  "rows": [["~", "页面用例验收", ["可开始", "通过"]], ["~", "接口用例验收", ["可开始", "通过"]]]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态"],
                  "rows": [["~", "页面用例", ["待验收", "通过"]], ["~", "接口用例", ["待验收", "通过"]]]
                },
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办05", ["等代理人 Agent 接手", "已处理"]]]
                }
              ]
            }
          ]
        },
        {
          "title": "开发、测试与失败后继续工作",
          "events": [
            {
              "who": "任务监视器",
              "id": "启动后端开发 worker14",
              "action": "启动干活 Agent 14 负责后端开发",
              "description": "服务设计、数据库设计、接口约定和接口用例都验收通过后，监视器启动干活 Agent 14。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "后端开发", ["等待上游满足条件", "运行中"], ["—", "运行14 · 干活 Agent 14"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行14-启动", "后端开发", "运行14", "已启动干活 Agent", "干活 Agent 14", "配置01", "服务及数据库设计、接口约定与接口用例"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 14", [["状态", "运行中"], ["运行编号", "运行14"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话14", [["状态", "运行中"], ["所属运行", "运行14"], ["任务", "后端开发"], ["输入", "服务及数据库设计、接口约定与接口用例"]]]
                }
              ]
            },
            {
              "who": "worker14",
              "action": "写出初版消息写入实现",
              "changes": [{"type": "file", "target": "后端开发工作区", "entries": [["+", "后端/消息写入实现"]]}],
              "materials": [{"title": "后端/消息写入实现", "text": "初版未落地发送标识的唯一约束，每次收到请求都写入一个新的消息记录"}]
            },
            {
              "who": "worker14",
              "action": "运行接口用例",
              "description": "干活 Agent 14 将失败结果和后端初版一同回报。Cafe 将这两份材料保存在任务成果目录，另一个干活 Agent 可凭事件14取回。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "后端开发", ["运行中", "待修复"]]]},
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "状态"],
                  "rows": [["+", "后端初版验收", "后端开发", "运行14 的初版实现", "未通过"]]
                },
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "记录"],
                  "rows": [["+", "事件14", "后端开发", "运行14", "接口用例失败", "发送重试预期 1 条消息，实际 2 条。初版和复现步骤已归档。"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办06", "代理人会话01", "处理后端用例失败", "事件14", "等代理人 Agent 接手"]]},
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "修复资料/后端初版代码"], ["+", "修复资料/发送重试复现.md"]]}
              ],
              "materials": [
                {"title": "修复资料/后端初版代码", "text": "运行14 的初版实现节选。\n初版未落地发送标识的唯一约束，每次收到请求都写入一个新的消息记录"},
                {"title": "修复资料/发送重试复现.md", "text": "对同一次发送标识发起两次提交。预期保存 1 条消息，实际保存 2 条。写入位置为后端/消息写入实现。"}
              ]
            },
            {
              "who": "Cafe 服务",
              "id": "唤起代理人处理失败回报",
              "action": "通知代理人 Agent 查看失败原因",
              "description": "干活 Agent 14 登记失败回报后，Cafe 通知代理人会话01读取事件14。",
              "changes": [{"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的失败回报", "facts": [["总任务", "CAFE-001"], ["待办", "待办06"]]}]
            },
            {
              "who": "代理人",
              "action": "读取后端接口用例的失败回报",
              "description": "代理人 Agent 领取待办06，从事件14查到失败用例、预期和实际结果。",
              "changes": [
                {
                  "type": "message",
                  "target": "代理人 Agent / 会话输入",
                  "text": "接口用例失败，附代码位置和复现步骤",
                  "facts": [["总任务", "CAFE-001"], ["事件", "事件14"]]
                },
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办06", ["等代理人 Agent 接手", "处理中"]]]
                }
              ]
            },
            {
              "who": "代理人",
              "action": "为后端开发安排一次修复重试",
              "description": "失败用例属于后端开发已有的验收要求。代理人 Agent 把事件14的代码与复现材料交给下一位接手这项任务的干活 Agent。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "后端开发", ["待修复", "待接手"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "来源事件"],
                  "rows": [["+", "事件15", "后端开发", "请求修复重试", "事件14"]]
                },
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办06", ["处理中", "已处理"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "action": "等待原后端干活 Agent 退出",
              "id": "等待后端旧执行退出",
              "description": "修复输入已齐，运行14的进程尚未退出。监视器等原干活 Agent 退出并释放工作分支后再分配任务。",
              "changes": [
                {
                  "type": "status",
                  "target": "本次任务分配 / 后端开发",
                  "text": "待接手，等待运行14退出",
                  "facts": [["仍占用任务的运行", "运行14"], ["工作分支", "work/consult-backend"]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "action": "归还干活 Agent 14 占用的名额",
              "id": "回收 worker14 的执行名额",
              "description": "干活 Agent 14 的进程树退出。Cafe 归还它占用的名额，释放它占用的后端任务。",
              "changes": [
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果"], "rows": [["+", "运行14-退出", "后端开发", "运行14", "进程已退出", "已失败"]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "当前运行"], "rows": [["~", "后端开发", ["运行14 · 干活 Agent 14", "—"]]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 14", [["状态", ["运行中", "已退出"]], ["运行编号", "运行14"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话14", [["状态", ["运行中", "已结束"]], ["所属运行", "运行14"]]]
                },
                {"type": "status", "target": "本机 / 名额", "text": "归还运行14占用的名额", "facts": [["配置", "配置01"], ["已结束的运行", "运行14"]]}
              ]
            },
            {
              "who": "任务监视器",
              "action": "原进程退出后，启动干活 Agent 15 修复后端",
              "id": "在旧执行退出后启动修复 worker15",
              "description": "运行14的进程退出且有空余名额后，监视器按事件15启动干活 Agent 15。修复输入来自事件14关联的失败用例、初版代码和复现步骤。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "后端开发", ["待接手", "运行中"], ["—", "运行15 · 干活 Agent 15"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行15-启动", "后端开发", "运行15", "已启动干活 Agent", "干活 Agent 15", "配置01", "已有代码、失败用例和复现步骤"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 15", [["状态", "运行中"], ["运行编号", "运行15"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话15", [["状态", "运行中"], ["所属运行", "运行15"], ["任务", "修复发送重试"], ["输入", "已有代码、失败用例和复现步骤"]]]
                }
              ]
            },
            {
              "who": "worker15",
              "action": "把初版实现取到修复工作区",
              "description": "按事件14到任务成果目录读取「修复资料/后端初版代码」，取回运行14保存的初版代码。",
              "changes": [{"type": "file", "target": "修复工作区", "entries": [["+", "后端/消息写入实现"]]}],
              "materials": [{"title": "后端/消息写入实现", "text": "初版未落地发送标识的唯一约束，每次收到请求都写入一个新的消息记录"}]
            },
            {
              "who": "worker15",
              "action": "修正重复写入",
              "description": "修复沿用原接口约定。数据库按发送标识检查重复，同时重试也只会留下同一条消息。",
              "changes": [{"type": "file", "target": "修复工作区", "entries": [["~", "后端/消息写入实现"]]}],
              "materials": [
                {
                  "title": "后端/消息写入实现",
                  "text": "修改前\n  初版未落地发送标识的唯一约束，每次收到请求都写入一个新的消息记录\n\n修改后\n  按问诊、发送者和发送标识设置唯一约束\n  在事务中尝试写入，唯一键冲突时读取并返回原消息"
                }
              ]
            },
            {
              "who": "worker15",
              "action": "重跑接口用例",
              "description": "干活 Agent 15 在修复工作区复测并归档结果。",
              "changes": [
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "修复资料/运行15-接口复测.md"]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "证据"],
                  "rows": [["+", "事件16", "后端开发", "运行15", "发送重试用例本地通过", "修复资料/运行15-接口复测.md"]]
                }
              ],
              "materials": [{"title": "修复资料/运行15-接口复测.md", "text": "发送重试用例\n预期：同一次问诊、同一个发送者用同一发送标识时，只保存 1 条消息。\n实际：同时提交两次，返回同一消息，查询得到 1 条。"}]
            },
            {
              "who": "worker15",
              "action": "登记待推送的修复版本",
              "description": "事件16登记的本地复测已通过。干活 Agent 15 将后端、测试和共用应用骨架做成空仓库的首个工作提交。骨架提供四个页面各自的入口，页面干活 Agent 分别写入对应模块。干活 Agent 15 把待推送版本登记到事件17。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "分支", "预期分支头", "提交", "来源事件"],
                  "rows": [
                    ["+", "事件17", "后端开发", "运行15", "登记待推送版本", "work/consult-backend", "分支未创建", "8c7d4e14270297de025f5923d9dad3b1cf4e0e32", "事件16"]
                  ]
                }
              ]
            },
            {
              "who": "worker15",
              "action": "推送修复提交",
              "description": "按事件17登记的目标和授权，只有目标分支仍未创建时才推送。仓库确认条件成立，接收修复提交。",
              "changes": [
                {
                  "type": "branch",
                  "target": "代码仓库 / 工作分支",
                  "branch": "work/consult-backend",
                  "commit": "8c7d4e1",
                  "note": "按预期初次创建，包含重复写入修复"
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "发现 worker15 超时未回报",
              "action": "发现干活 Agent 15 超时未回报",
              "description": "提交已推到远端，Cafe 还没收到运行15的完成回报。监视器把后端开发标为待核对，运行15仍占用这项任务。",
              "changes": [{"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件"], "rows": [["+", "运行15-待核对", "后端开发", "运行15", "完成回报超时，待核对"]]}, {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "后端开发", ["运行中", "待核对"]]]}],
              "topics": [{"title": "查看运行情况与排查问题", "href": "#topic/%E8%BF%90%E8%A1%8C%E8%A7%82%E6%B5%8B%E4%B8%8E%E6%8E%92%E9%9A%9C"}]
            },
            {
              "who": "任务监视器",
              "id": "比对 worker15 登记与远端的提交 SHA",
              "action": "比对干活 Agent 15 登记与远端的提交 SHA",
              "description": "干活 Agent 15 的原进程已停止。监视器核对远端工作分支，确认其完整提交与事件17登记一致（界面简称 8c7d4e1），修复任务可以交接。",
              "changes": [
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果"], "rows": [["+", "运行15-退出", "后端开发", "运行15", "进程已退出", "已中断"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 15", [["状态", ["运行中", "已退出"]], ["运行编号", "运行15"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话15", [["状态", ["运行中", "已中断"]], ["所属运行", "运行15"]]]
                },
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "后端开发", ["待核对", "待接手"], ["运行15 · 干活 Agent 15", "—"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "记录", "来源事件"],
                  "rows": [["+", "事件18", "后端开发", "运行15", "已核对可以继续使用的提交", "远端 work/consult-backend 与登记的提交 8c7d4e1 一致", "事件17"]]
                },
                {
                  "type": "terminal",
                  "target": "代码仓库 / 工作分支核对",
                  "commands": [
                    [
                      "查询远端实际指向的提交，与事件17登记的提交核对。",
                      "git ls-remote origin refs/heads/work/consult-backend",
                      "8c7d4e14270297de025f5923d9dad3b1cf4e0e32\trefs/heads/work/consult-backend"
                    ]
                  ],
                  "result": "远端修复提交与登记一致",
                  "facts": [["提交", "8c7d4e1"]]
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "action": "发现默认账号暂时达到使用限制",
              "description": "Cafe 用已接入的账号各试跑一个短任务。codex2 返回明确的使用限制，暂停用这个账号启动干活 Agent。codex3 和 codex4 均通过试跑，且各有名额。",
              "changes": [
                {"type": "status", "target": "账号可用情况 / codex2", "text": "暂时不用这个账号开始新的推理", "facts": [["试跑结果", "达到使用限制"], ["下次试跑", "到达重试时间后"]]},
                {
                  "type": "status",
                  "target": "本机 / 备用推理配置",
                  "text": "仍有可用账号名额",
                  "facts": [["配置02", "codex3 可用"], ["配置03", "codex4 可用"]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动接手 worker16",
              "action": "启动干活 Agent 16 接手后端任务",
              "description": "监视器按本单采用的默认顺序跳过暂缓使用的配置01，取有名额的配置02。干活 Agent 16 从已核对的 8c7d4e1 继续，按新编号运行16回报。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "后端开发", ["待接手", "运行中"], ["—", "运行16 · 干活 Agent 16"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行16-启动", "后端开发", "运行16", "已启动干活 Agent", "干活 Agent 16", "配置02", "已核对的后端提交 8c7d4e1 和接口用例"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 16", [["状态", "运行中"], ["运行编号", "运行16"], ["推理配置", "配置02"]]],
                  "session": ["+", "干活 Agent 会话16", [["状态", "运行中"], ["所属运行", "运行16"], ["任务", "接手原后端任务"], ["继续使用的提交", "8c7d4e1"]]]
                }
              ]
            },
            {
              "who": "worker16",
              "action": "复查原提交的接口测试",
              "description": "干活 Agent 16 按计划重跑接口测试。Cafe 核对同一提交的证据，分别记录干活 Agent 的回报和验收结论。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "后端开发", ["运行中", "通过"], ["—", "8c7d4e1"], ["运行16 · 干活 Agent 16", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "状态"],
                  "rows": [["+", "后端修订验收", "后端开发", "8c7d4e1", "通过"]]
                },
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "记录"],
                  "rows": [["+", "事件19", "后端开发", "运行16", "接口复测通过", "后端提交 8c7d4e1 的接口用例通过"]]
                },
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行16-退出", "后端开发", "运行16", "进程已退出", "已完成", "8c7d4e1"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 16", [["状态", ["运行中", "已退出"]], ["运行编号", "运行16"], ["推理配置", "配置02"]]],
                  "session": ["~", "干活 Agent 会话16", [["状态", ["运行中", "已完成"]], ["所属运行", "运行16"]]]
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "id": "确认默认账号恢复接单",
              "action": "确认默认账号可以用于新任务",
              "description": "到达重试时间后，Cafe 再用 codex2 跑一条短任务，从结果确认配置01可以用于启动新干活 Agent。运行16保留实际使用的配置02。",
              "changes": [
                {"type": "status", "target": "账号可用情况 / codex2", "text": "可用这个账号安排新一轮推理", "facts": [["试跑结果", "重试时间已到，短任务试跑通过"], ["配置", "配置01"]]}
              ]
            },
            {
              "who": "任务监视器",
              "id": "放行前端开发",
              "action": "前端开发可以开始",
              "description": "各页用例已验收，干活 Agent 16 也确认后端 8c7d4e1 通过接口用例。监视器按清单为每页创建一个前端开发的物理节点，共四个。集成沿逻辑接线等四页都通过用例并提交。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "实例标识", "状态", "后端提交"],
                  "rows": [
                    ["+", "前端开发/问诊发起", "前端开发", "可直接交给干活 Agent", "consult-start", "可开始", "8c7d4e1"],
                    ["+", "前端开发/问诊会话", "前端开发", "可直接交给干活 Agent", "consult-session", "可开始", "8c7d4e1"],
                    ["+", "前端开发/历史列表", "前端开发", "可直接交给干活 Agent", "history-list", "可开始", "8c7d4e1"],
                    ["+", "前端开发/历史详情", "前端开发", "可直接交给干活 Agent", "history-detail", "可开始", "8c7d4e1"]
                  ]
                },
                {"type": "table", "target": "任务表", "columns": ["任务编号", "类型", "状态"], "rows": [["~", "前端开发", "按清单展开的逻辑节点", ["等待上游满足条件", "已展开"]]]}
              ],
              "materials": [{"title": "页面清单预览", "ref": "问诊页面清单"}]
            },
            {
              "who": "任务监视器",
              "id": "启动列表页开发 worker17",
              "action": "启动干活 Agent 17 负责列表页开发",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "前端开发/历史列表", ["可开始", "运行中"], ["—", "运行17 · 干活 Agent 17"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行17-启动", "前端开发/历史列表", "运行17", "已启动干活 Agent", "干活 Agent 17", "配置01", "后端 8c7d4e1、列表页设计及用例"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 17", [["状态", "运行中"], ["运行编号", "运行17"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话17", [["状态", "运行中"], ["所属运行", "运行17"], ["任务", "历史列表页开发"], ["输入", "后端 8c7d4e1、列表页设计及用例"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动详情页开发 worker18",
              "action": "启动干活 Agent 18 负责详情页开发",
              "parallel": true,
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "前端开发/历史详情", ["可开始", "运行中"], ["—", "运行18 · 干活 Agent 18"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行18-启动", "前端开发/历史详情", "运行18", "已启动干活 Agent", "干活 Agent 18", "配置01", "后端 8c7d4e1、详情页设计及用例"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 18", [["状态", "运行中"], ["运行编号", "运行18"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话18", [["状态", "运行中"], ["所属运行", "运行18"], ["任务", "历史详情页开发"], ["输入", "后端 8c7d4e1、详情页设计及用例"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动问诊发起页开发 worker19",
              "action": "启动干活 Agent 19 负责问诊发起页开发",
              "parallel": true,
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "前端开发/问诊发起", ["可开始", "运行中"], ["—", "运行19 · 干活 Agent 19"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行19-启动", "前端开发/问诊发起", "运行19", "已启动干活 Agent", "干活 Agent 19", "配置01", "后端 8c7d4e1、发起页设计及用例"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 19", [["状态", "运行中"], ["运行编号", "运行19"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话19", [["状态", "运行中"], ["所属运行", "运行19"], ["任务", "问诊发起页开发"], ["输入", "后端 8c7d4e1、发起页设计及用例"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "启动问诊会话页开发 worker20",
              "action": "启动干活 Agent 20 负责问诊会话页开发",
              "parallel": true,
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "前端开发/问诊会话", ["可开始", "运行中"], ["—", "运行20 · 干活 Agent 20"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行20-启动", "前端开发/问诊会话", "运行20", "已启动干活 Agent", "干活 Agent 20", "配置01", "后端 8c7d4e1、会话页设计及用例"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 20", [["状态", "运行中"], ["运行编号", "运行20"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话20", [["状态", "运行中"], ["所属运行", "运行20"], ["任务", "问诊会话页开发"], ["输入", "后端 8c7d4e1、会话页设计及用例"]]]
                }
              ]
            },
            {
              "who": "worker17",
              "action": "提交通过列表页用例的实现",
              "description": "干活 Agent 17 从 8c7d4e1 分出列表页工作分支，复验列表读取用例后，将通过测试的提交推到远端。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "前端开发/历史列表", ["运行中", "通过"], ["—", "a41e730"], ["运行17 · 干活 Agent 17", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "状态"],
                  "rows": [["+", "历史列表页开发验收", "前端开发/历史列表", "a41e730", "通过"]]
                },
                {
                  "type": "branch",
                  "target": "代码仓库 / 页面工作分支",
                  "branch": "work/consult-history-list",
                  "commit": "a41e730",
                  "note": "基于后端 8c7d4e1，页面用例通过"
                },
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行17-退出", "前端开发/历史列表", "运行17", "进程已退出", "已完成", "a41e730"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 17", [["状态", ["运行中", "已退出"]], ["运行编号", "运行17"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话17", [["状态", ["运行中", "已完成"]], ["所属运行", "运行17"]]]
                }
              ]
            },
            {
              "who": "worker18",
              "action": "提交通过详情页用例的实现",
              "parallel": true,
              "description": "干活 Agent 18 从 8c7d4e1 分出详情页工作分支，通过只读用例后把该提交推到远端。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "前端开发/历史详情", ["运行中", "通过"], ["—", "b57c821"], ["运行18 · 干活 Agent 18", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "状态"],
                  "rows": [["+", "历史详情页开发验收", "前端开发/历史详情", "b57c821", "通过"]]
                },
                {
                  "type": "branch",
                  "target": "代码仓库 / 页面工作分支",
                  "branch": "work/consult-history-detail",
                  "commit": "b57c821",
                  "note": "基于后端 8c7d4e1，页面用例通过"
                },
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行18-退出", "前端开发/历史详情", "运行18", "进程已退出", "已完成", "b57c821"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 18", [["状态", ["运行中", "已退出"]], ["运行编号", "运行18"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话18", [["状态", ["运行中", "已完成"]], ["所属运行", "运行18"]]]
                }
              ]
            },
            {
              "who": "worker19",
              "action": "提交问诊发起页实现",
              "parallel": true,
              "description": "问诊发起页用例通过，干活 Agent 19 推送本页提交。验收对应本页提交和后端 8c7d4e1。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "前端开发/问诊发起", ["运行中", "通过"], ["—", "c6a9d42"], ["运行19 · 干活 Agent 19", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "状态"],
                  "rows": [["+", "问诊发起页开发验收", "前端开发/问诊发起", "c6a9d42", "通过"]]
                },
                {
                  "type": "branch",
                  "target": "代码仓库 / 页面工作分支",
                  "branch": "work/consult-start",
                  "commit": "c6a9d42",
                  "note": "基于后端 8c7d4e1，页面用例通过"
                },
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行19-退出", "前端开发/问诊发起", "运行19", "进程已退出", "已完成", "c6a9d42"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 19", [["状态", ["运行中", "已退出"]], ["运行编号", "运行19"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话19", [["状态", ["运行中", "已完成"]], ["所属运行", "运行19"]]]
                }
              ]
            },
            {
              "who": "worker20",
              "action": "提交问诊会话页实现",
              "parallel": true,
              "description": "问诊会话页用例通过，干活 Agent 20 推送本页提交。验收对应本页提交和后端 8c7d4e1。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "前端开发/问诊会话", ["运行中", "通过"], ["—", "d73f458"], ["运行20 · 干活 Agent 20", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "状态"],
                  "rows": [["+", "问诊会话页开发验收", "前端开发/问诊会话", "d73f458", "通过"]]
                },
                {
                  "type": "branch",
                  "target": "代码仓库 / 页面工作分支",
                  "branch": "work/consult-session",
                  "commit": "d73f458",
                  "note": "基于后端 8c7d4e1，页面用例通过"
                },
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行20-退出", "前端开发/问诊会话", "运行20", "进程已退出", "已完成", "d73f458"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 20", [["状态", ["运行中", "已退出"]], ["运行编号", "运行20"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话20", [["状态", ["运行中", "已完成"]], ["所属运行", "运行20"]]]
                }
              ]
            }
          ]
        },
        {
          "title": "集成与交付",
          "events": [
            {
              "who": "任务监视器",
              "id": "启动集成 worker21",
              "action": "启动干活 Agent 21 合并各页代码",
              "description": "监视器按当前页面清单确认四页全部通过，并核对每条通过记录所验的提交，然后启动干活 Agent 21。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "集成", ["等待上游满足条件", "运行中"], ["—", "运行21 · 干活 Agent 21"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行21-启动", "集成", "运行21", "已启动干活 Agent", "干活 Agent 21", "配置01", "后端 8c7d4e1 与四个页面提交"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 21", [["状态", "运行中"], ["运行编号", "运行21"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话21", [["状态", "运行中"], ["所属运行", "运行21"], ["任务", "集成"], ["输入", "后端 8c7d4e1 与四个页面提交"]]]
                }
              ],
              "materials": [{"title": "本次集成输入摘要", "text": "后端 8c7d4e1、历史列表 a41e730、历史详情 b57c821、问诊发起 c6a9d42、问诊会话 d73f458"}]
            },
            {
              "who": "Cafe 服务",
              "id": "收回空闲的代理人进程01",
              "action": "收回空闲的代理人 Agent 进程01",
              "description": "开发与集成继续进行，代理人 Agent 没有在处理消息，也没有能立即处理的待办。空闲到期后，Cafe 结束原进程并保留会话。",
              "changes": [
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["~", "代理人 Agent 进程01", [["状态", ["运行中", "已退出"]], ["推理配置", "配置01"]]],
                  "session": ["~", "代理人会话01", [["当前进程", ["代理人 Agent 进程01", "—"]]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["代理人 Agent 进程01", "—"]]]}
              ]
            },
            {
              "who": "worker21",
              "action": "登记待验收的集成提交",
              "id": "登记交付候选版本",
              "description": "干活 Agent 21 从后端 8c7d4e1 出发，按登记的提交合并四个页面分支，将包含五笔提交的完整 SHA 的清单一同提交。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "分支", "预期分支头", "提交", "集成输入"],
                  "rows": [
                    [
                      "+",
                      "事件20",
                      "集成",
                      "运行21",
                      "已登记集成提交供验收",
                      "delivery/consult-app",
                      "分支未创建",
                      "e52a907f93b4521309745d91b1308f591237cd92",
                      ".cafe/集成输入.md"
                    ]
                  ]
                },
                {"type": "file", "target": "集成工作区", "entries": [["+", ".cafe/集成输入.md"]]}
              ],
              "materials": [
                {
                  "title": ".cafe/集成输入.md",
                  "text": "- 后端 8c7d4e14270297de025f5923d9dad3b1cf4e0e32\n- 历史列表 a41e730bad255cc322ff94f9d411d16bccb2ee4f\n- 历史详情 b57c8214ce841b8eddcf64eee4c53e50e0c9f68e\n- 问诊发起 c6a9d42249b7173d9bc982a341656adf8143386b\n- 问诊会话 d73f4583697e17b28e8d5eb2ff36c1233c7f281c"
                }
              ]
            },
            {
              "who": "worker21",
              "action": "推送待验收的集成提交",
              "id": "推送交付候选版本",
              "description": "按事件20登记的授权把提交推到指定分支。仓库确认分支仍未创建，接收这笔提交供后续验收。",
              "changes": [
                {
                  "type": "branch",
                  "target": "代码仓库 / 交付分支",
                  "branch": "delivery/consult-app",
                  "commit": "e52a907",
                  "note": "按预期初次创建，包含后端与四页实现"
                }
              ]
            },
            {
              "who": "Cafe 一体机",
              "action": "在集成回报前重启",
              "description": "待验收的集成提交已推到远端，一体机在收到运行21的完成回报前重启。",
              "changes": [
                {"type": "status", "target": "本机 / 任务监视器", "text": "重启前的监视器已退出", "facts": [["总任务", "CAFE-001"]]},
                {
                  "type": "terminal",
                  "target": "本机 / 系统启动记录",
                  "commands": [["查看最近的启动记录，确认当前启动编号已经变化。", "journalctl --list-boots --no-pager", "-1  4d831c2a…\n 0  6792baf0…"]],
                  "result": "已重新启动",
                  "facts": []
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "id": "恢复任务板和本机接续",
              "action": "恢复任务板并核对中断的工作",
              "description": "Cafe 找回任务图 v2 和事件20，确认运行21属于上一次系统启动，旧进程已退出。完成回报仍缺失，原代理人会话保留。监视器从远端核对继续。",
              "changes": [
                {
                  "type": "status",
                  "target": "本机 / 任务监视器",
                  "text": "监视器已恢复运行",
                  "facts": [["总任务", "CAFE-001"], ["已找回", "任务图 v2、运行21、事件20"]]
                },
                {
                  "type": "status",
                  "target": "运行21 / 退出核对",
                  "text": "旧进程已退出，完成回报缺失",
                  "facts": [["退出依据", "进程属于上一次系统启动"], ["下一步", "用事件20核对远端"]]
                }
              ],
              "topics": [{"title": "恢复、取消与收尾", "href": "#topic/%E6%81%A2%E5%A4%8D%E5%8F%96%E6%B6%88%E4%B8%8E%E6%94%B6%E5%B0%BE"}]
            },
            {
              "who": "任务监视器",
              "action": "核对远端交付分支指向的提交",
              "description": "正常路径收到了运行21的回报并确认退出，重启路径按系统启动记录确认旧进程退出。监视器核对远端完整提交与事件20一致（简称 e52a907），登记集成验收。",
              "changes": [
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行21-退出", "集成", "运行21", "进程已退出", "已结束", "e52a907"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 21", [["状态", ["运行中", "已退出"]], ["运行编号", "运行21"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话21", [["状态", ["运行中", "已结束"]], ["所属运行", "运行21"]]]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "集成", ["运行中", "待验收"], ["—", "e52a907"], ["运行21 · 干活 Agent 21", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "状态"],
                  "rows": [["+", "集成验收", "集成", "e52a907", "可开始"]]
                },
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "记录"],
                  "rows": [["+", "事件21", "集成", "远端已核对", "交付分支指向运行21登记的提交 e52a907"]]
                },
                {
                  "type": "terminal",
                  "target": "代码仓库 / 交付分支核对",
                  "commands": [
                    [
                      "查询远端交付分支当前指向的提交，和运行21登记的提交核对。",
                      "git ls-remote origin refs/heads/delivery/consult-app",
                      "e52a907f93b4521309745d91b1308f591237cd92\trefs/heads/delivery/consult-app"
                    ]
                  ],
                  "result": "远端分支与登记的提交一致",
                  "facts": [["提交", "e52a907"]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "action": "核对集成提交是否包含约定内容",
              "id": "核验交付候选版本的集成内容",
              "description": "监视器按任务图核对清单与实际合并的提交。核验通过后，为同一提交登记验收整单成果的任务。",
              "changes": [
                {"type": "status", "target": "集成验收 / 提交历史", "text": "清单中的五笔完整提交均已合并", "facts": [["本次验收对应的 Git 提交", "e52a907"]]},
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "状态"], "rows": [["~", "集成验收", ["可开始", "通过"]]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "集成", ["待验收", "通过"]]]},
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "验收03", "CAFE-001", "e52a907", 2, "可开始"]]
                }
              ],
              "topics": [{"title": "Git 权限与交付", "href": "#topic/Git%E6%9D%83%E9%99%90%E4%B8%8E%E4%BA%A4%E4%BB%98"}]
            },
            {
              "who": "任务监视器",
              "id": "启动整体验收 worker22",
              "action": "启动干活 Agent 22 验收体验版",
              "description": "干活 Agent 22 收到已核对的提交 e52a907，以及计划第 2 版的验收要求。",
              "changes": [
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "状态", "当前运行"],
                  "rows": [["~", "验收03", "CAFE-001", ["可开始", "运行中"], ["—", "运行22 · 干活 Agent 22"]]]
                },
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "验收编号", "要求版本", "本次输入"],
                  "rows": [["+", "运行22-启动", "CAFE-001", "运行22", "已启动干活 Agent", "干活 Agent 22", "配置01", "验收03", 2, "提交 e52a907、PRD 与验收要求"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 22", [["状态", "运行中"], ["运行编号", "运行22"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话22", [["状态", "运行中"], ["所属运行", "运行22"], ["任务", "整体验收"], ["输入", "提交 e52a907、PRD 与验收要求"]]]
                }
              ]
            },
            {
              "who": "worker22",
              "action": "验收体验版 App",
              "description": "验收者从提交 e52a907 构建 App，在本地准备验收用的数据，用两个示例身份复验主流程、历史只读与重试行为。",
              "changes": [
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "状态", "当前运行"],
                  "rows": [["~", "验收03", "CAFE-001", ["运行中", "通过"], ["运行22 · 干活 Agent 22", "—"]]]
                },
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "验收编号", "事件", "记录"],
                  "rows": [["+", "事件22", "CAFE-001", "验收03", "整单成果通过验收", "e52a907，附交付/体验版-e52a907.zip 与交付/复验步骤.md"]]
                },
                {"type": "file", "target": "本次任务的交付目录", "entries": [["+", "交付/体验版-e52a907.zip"], ["+", "交付/复验步骤.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "验收编号", "成果引用"], "rows": [["+", "运行22-退出", "CAFE-001", "运行22", "进程已退出", "已完成", "验收03", "交付/体验版-e52a907.zip、交付/复验步骤.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 22", [["状态", ["运行中", "已退出"]], ["运行编号", "运行22"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话22", [["状态", ["运行中", "已完成"]], ["所属运行", "运行22"]]]
                }
              ],
              "materials": [
                {
                  "title": "交付/复验步骤.md",
                  "text": "1. 启动体验版，按包内说明在本地初始化两种角色的示例数据。\n2. 发起问诊，用另一身份通过接诊链接进入同一会话，接诊并交流。重试同一次发送，确认只留一条消息。\n3. 结束问诊，从历史找到这次记录，确认能查看且不能修改。"
                }
              ]
            },
            {
              "who": "任务监视器",
              "action": "登记可交付结果",
              "description": "监视器确认验收03通过的是从提交 e52a907 构建的体验版，在事件23登记可交付结果。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用"],
                  "rows": [["~", "CAFE-001", ["进行中", "可交付"], ["—", "e52a907"]]]
                },
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "验收编号", "事件", "记录"],
                  "rows": [["+", "事件23", "CAFE-001", "验收03", "可交付", "e52a907，附构建产物和对应验收记录"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办07", "代理人会话01", "交付 App 体验版", "事件23", "等代理人 Agent 接手"]]}
              ]
            },
            {
              "who": "Cafe 服务",
              "id": "唤起代理人处理交付",
              "action": "启动代理人 Agent 处理交付",
              "description": "待办07登记后，Cafe 启动代理人 Agent 进程02，沿用原会话的 Skill 版本，并提示读取交付结果。会话可以在用户离线时接收任务待办。",
              "changes": [
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["+", "代理人 Agent 进程02", [["状态", "运行中"], ["推理配置", "配置01"]]],
                  "session": [
                    "~",
                    "代理人会话01",
                    [["所属用户", "user01"], ["总任务", "CAFE-001"], ["当前进程", ["—", "代理人 Agent 进程02"]], ["已加载 Skill", "Cafe 代理人 Agent Skill · 第 1 版"]]
                  ]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["—", "代理人 Agent 进程02"]]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的交付结果", "facts": [["总任务", "CAFE-001"], ["待办", "待办07"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "读取交付与验收记录",
              "description": "代理人 Agent 领取待办07，从事件23查到交付版本和验收结论，准备交付。",
              "changes": [
                {
                  "type": "message",
                  "target": "代理人 Agent / 会话输入",
                  "text": "可交付版本 e52a907，附构建产物与验收记录",
                  "facts": [["总任务", "CAFE-001"], ["事件", "事件23"]]
                },
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办07", ["等代理人 Agent 接手", "处理中"]]]
                }
              ]
            },
            {
              "who": "代理人",
              "action": "向用户交付 App 与复验步骤",
              "description": "代理人 Agent 把已验收的体验版 e52a907、复验说明和验收记录发到原会话，等待用户确认收到这个版本。",
              "changes": [
                {"type": "chat", "target": "委托对话", "text": "体验版 e52a907 做好了。可运行的 App、验收结果和复验步骤一起发给你。"},
                {
                  "type": "message",
                  "target": "代理人会话01 / 交付附件",
                  "text": "版本 e52a907 已送达原会话，待用户确认收到",
                  "facts": [["体验版", "交付/体验版-e52a907.zip"], ["复验步骤", "交付/复验步骤.md"], ["验收记录", "验收03"]]
                },
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "CAFE-001", ["可交付", "等用户确认收到"]]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办07", ["处理中", "已处理"]]]
                }
              ],
              "screens": [
                {
                  "title": "Cafe 对话页 · 交付",
                  "view": "mock-cafe-chat",
                  "conversation": "委托对话",
                  "attachments": ["体验版-e52a907.zip", "复验步骤.md", "验收03"]
                }
              ]
            }
          ]
        },
        {
          "title": "确认收到成果并结束委托",
          "events": [
            {
              "who": "用户",
              "action": "复验并签收体验版",
              "description": "用户重新登录，在原会话打开体验版，按交付步骤复验，并明确确认收到了 e52a907。",
              "changes": [
                {"type": "chat", "target": "委托对话", "text": "我按步骤试过了，主流程跑通了，结束的问诊只能看。e52a907 这版我收了。"},
                {"type": "message", "target": "代理人会话01 / 收到签收", "text": "用户签收消息已保存", "facts": [["签收人", "user01"], ["提交", "e52a907"]]}
              ],
              "screens": [
                {"title": "在线问诊 App · 历史详情", "view": "mock-consult-history"},
                {"title": "Cafe 对话页 · 复验反馈", "view": "mock-cafe-chat", "conversation": "委托对话"}
              ]
            },
            {
              "who": "代理人",
              "action": "登记用户签收",
              "description": "代理人 Agent 核对用户确认收到的提交与任务板上的交付版本一致，保存这次确认。监视器可以按该委托的授权检查并清理工作分支。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "CAFE-001", ["等用户确认收到", "等待完成剩余工作"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "提交", "来源"],
                  "rows": [["+", "事件24", "CAFE-001", "用户签收", "e52a907", "user01 在代理人会话01的签收消息"]]
                }
              ]
            },
            {
              "who": "仓库维护者",
              "action": "为后续工作推进列表页分支",
              "description": "用户签收后，仓库维护者先于 Cafe 的删除动作向列表页工作分支追加了一笔新提交。",
              "changes": [
                {
                  "type": "branch",
                  "target": "代码仓库 / 页面工作分支",
                  "branch": "work/consult-history-list",
                  "commit": "f40cd19",
                  "note": "从 a41e730 追加提交，交付分支仍指向 e52a907"
                }
              ]
            },
            {
              "who": "任务监视器",
              "action": "清理已经集成的工作分支",
              "description": "监视器确认用于交付的分支仍指向已签收版本，再核对五条工作分支各自的提交与合并记录。Cafe 带着预期分支头请求删除，代码仓库拒绝删除已被推进的列表页分支。",
              "changes": [
                {
                  "type": "status",
                  "target": "代码仓库 / 本单工作分支",
                  "text": "已清理",
                  "facts": [
                    ["work/consult-backend", "原指向 8c7d4e1"],
                    ["work/consult-history-detail", "原指向 b57c821"],
                    ["work/consult-start", "原指向 c6a9d42"],
                    ["work/consult-session", "原指向 d73f458"]
                  ]
                },
                {
                  "type": "status",
                  "target": "代码仓库 / work/consult-history-list",
                  "text": "拒绝删除，保留分支",
                  "facts": [["预期分支头", "a41e730"], ["实际分支头", "f40cd19"]]
                },
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "分支", "预期提交", "当前提交"],
                  "rows": [["+", "事件25", "CAFE-001", "清理时发现分支已指向新提交", "work/consult-history-list", "a41e730", "f40cd19"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办08", "代理人会话01", "处理已推进的工作分支", "事件25", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "工作分支需要核对", "facts": [["待办", "待办08"]]},
                {
                  "type": "status",
                  "target": "代码仓库 / 交付分支",
                  "text": "保留已签收的交付版本",
                  "facts": [["分支", "delivery/consult-app"], ["提交", "e52a907"]]
                }
              ],
              "topics": [{"title": "Git 权限与交付", "href": "#topic/Git%E6%9D%83%E9%99%90%E4%B8%8E%E4%BA%A4%E4%BB%98"}]
            },
            {
              "who": "代理人",
              "action": "登记保留已推进的工作分支",
              "description": "代理人 Agent 读取事件25，按用户只授权清理未继续修改的工作分支这一条件登记保留，并在原会话告知用户。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "工作分支", "交付提交", "来源事件"],
                  "rows": [["+", "事件25a", "CAFE-001", "按授权保留工作分支", "work/consult-history-list", "e52a907", "事件25"]]
                },
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办08", ["等代理人 Agent 接手", "已处理"]]]
                },
                {"type": "chat", "target": "委托对话", "text": "已清理四条工作分支。列表页的分支在签收后又有新提交，我保留了它。你签收的体验版照常可以下载。"}
              ]
            },
            {
              "who": "任务监视器",
              "action": "完成总任务并停止监视",
              "description": "监视器确认验收和签收都指向同一版本，分支按授权清理或登记保留，本单所有干活 Agent 进程均已退出。关闭后仍可查阅指定的分支、构建产物和验收记录。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "CAFE-001", ["等待完成剩余工作", "已完成"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "提交"],
                  "rows": [["+", "事件26", "CAFE-001", "已完成", "e52a907"]]
                },
                {"type": "status", "target": "本机 / 任务监视器", "text": "已停止本单轮询", "facts": [["总任务", "CAFE-001"]]},
                {"type": "message", "target": "代理人会话01 / 任务状态", "text": "CAFE-001 已完成", "facts": [["交付版本", "e52a907"]]}
              ]
            },
            {
              "who": "Cafe 服务",
              "id": "在会话空闲到期后结束代理人进程",
              "action": "在会话空闲到期后结束代理人 Agent 进程",
              "description": "签收登记完毕，代理人会话01没有可立即处理的输入。空闲保留时间到期后，Cafe 结束进程02。用户再次发消息时仍进入原会话。",
              "changes": [
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["~", "代理人 Agent 进程02", [["状态", ["运行中", "已退出"]], ["用途", "托管代理人 Agent"]]],
                  "session": ["~", "代理人会话01", [["所属用户", "user01"], ["当前进程", ["代理人 Agent 进程02", "—"]]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["代理人 Agent 进程02", "—"]]]}
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "resource",
      "title": "账号额度耗尽",
      "phases": [
        {
          "title": "额度耗尽与暂停",
          "events": [
            {
              "who": "用户",
              "action": "委托一单值班交接说明",
              "description": "用户在原代理人会话发起一项独立委托，附团队值班清单。",
              "changes": [
                {"type": "chat", "target": "值班交接对话", "text": "帮我把团队值班清单整理成一页交接说明。复核后把文档发在这里，这单就算交了。"},
                {"type": "file", "target": "会话01附件", "entries": [["+", "团队值班清单.md"]]}
              ],
              "materials": [{"title": "团队值班清单.md", "text": "交班时记录未结束事项、下一位负责人和需要确认的时间。"}],
              "screens": [
                {
                  "title": "Cafe 对话页 · 提交值班说明",
                  "view": "mock-cafe-chat",
                  "conversation": "值班交接对话",
                  "chatTitle": "值班交接说明",
                  "attachments": ["团队值班清单.md"]
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "id": "为新委托启动代理人进程03",
              "action": "为新委托启动代理人 Agent 进程03",
              "description": "会话01有新消息，Cafe 恢复原会话。此时配置01可用。",
              "changes": [
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["+", "代理人 Agent 进程03", [["状态", "运行中"], ["推理配置", "配置01"]]],
                  "session": ["~", "代理人会话01", [["所属用户", "user01"], ["当前进程", ["—", "代理人 Agent 进程03"]], ["已加载 Skill", "Cafe 代理人 Agent Skill · 第 1 版"]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["—", "代理人 Agent 进程03"]]]}
              ]
            },
            {
              "who": "代理人",
              "id": "编排并提交值班交接任务",
              "action": "制定并提交值班交接的任务图",
              "description": "代理人 Agent 为这份文档提交一张独立的任务图。交付前由代理人 Agent 按清单复核。",
              "changes": [{"type": "file", "target": "代理人 Agent 工作区", "entries": [["+", "值班委托/任务图.json"]]}],
              "materials": [
                {
                  "title": "值班委托/任务图.json",
                  "view": "json",
                  "text": "{\n  \"输入\": \"团队值班清单.md\",\n  \"叶子\": \"整理值班说明\",\n  \"验收\": \"每个条目能指向相应的待办、负责人和确认时间\",\n  \"配置优先次序\": [\n    \"配置01\",\n    \"配置02\",\n    \"配置03\"\n  ],\n  \"交付条件\": \"通过验收并向委托会话发送文档\"\n}"
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "action": "登记新总任务并启动监视器",
              "description": "Cafe 保存输入和任务图，启动这单自己的监视器。",
              "changes": [
                {"type": "file", "target": "本次任务的输入目录", "entries": [["+", "委托材料/团队值班清单.md"]]},
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "类型", "状态", "所属账号", "需求引用"],
                  "rows": [["+", "CAFE-002", "总任务", "进行中", "user01", "值班清单·第 1 版 · 委托材料/团队值班清单.md"]]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "状态"],
                  "rows": [["+", "整理值班说明", "CAFE-002", "可直接交给干活 Agent", "可开始"]]
                },
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "事件"], "rows": [["+", "事件27", "CAFE-002", "已受理"]]},
                {"type": "status", "target": "本机 / 任务监视器", "text": "已启动轮询", "facts": [["总任务", "CAFE-002"]]}
              ]
            },
            {
              "who": "任务监视器",
              "id": "用配置01启动 worker23",
              "action": "用配置01启动干活 Agent 23",
              "description": "监视器核对值班清单和可用配置后，把任务交给干活 Agent 23。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "整理值班说明", ["可开始", "运行中"], ["—", "运行23 · 干活 Agent 23"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行23-启动", "整理值班说明", "运行23", "已启动干活 Agent", "干活 Agent 23", "配置01", "团队值班清单·第 1 版"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 23", [["状态", "运行中"], ["运行编号", "运行23"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话23", [["状态", "运行中"], ["所属运行", "运行23"], ["任务", "整理值班说明"], ["输入", "团队值班清单·第 1 版"]]]
                }
              ]
            },
            {
              "who": "worker23",
              "id": "保存可接续的值班提纲",
              "action": "保存提纲供接手时使用",
              "description": "干活 Agent 23 存下已经整理好的结构，后续尝试可以从这份提纲继续。",
              "changes": [{"type": "file", "target": "本次任务的成果目录", "entries": [["+", "继续工作/值班交接提纲.md"]]}],
              "materials": [{"title": "继续工作/值班交接提纲.md", "text": "## 交班前\n盘点未结束事项。\n## 交班时\n逐项确认负责人和确认时间。"}]
            },
            {
              "who": "Cafe 服务",
              "action": "确认本期额度用尽且候补暂不可用",
              "description": "干活 Agent 23 的模型调用返回额度用尽。Cafe 核对两个备用推理配置也不可用，停止用 codex2 启动新的推理，并结束已经空闲的代理人 Agent 进程03。",
              "changes": [
                {
                  "type": "status",
                  "target": "账号可用情况 / codex2",
                  "text": "暂时不用这个账号开始新的推理",
                  "facts": [["运行23返回", "本期使用额度耗尽"], ["下次试跑", "到达重试时间后"]]
                },
                {"type": "status", "target": "账号可用情况 / codex3", "text": "临时速率受限", "facts": [["配置", "配置02"], ["后续动作", "按提示等待后重试"]]},
                {"type": "status", "target": "账号可用情况 / codex4", "text": "授权失效", "facts": [["配置", "配置03"], ["后续动作", "等待维护人员重新授权"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["~", "代理人 Agent 进程03", [["状态", ["运行中", "已退出"]], ["推理配置", "配置01"]]],
                  "session": ["~", "代理人会话01", [["所属用户", "user01"], ["当前进程", ["代理人 Agent 进程03", "—"]]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["代理人 Agent 进程03", "—"]]]}
              ],
              "topics": [{"title": "资源调度与配置选择", "href": "#topic/%E8%B5%84%E6%BA%90%E8%B0%83%E5%BA%A6%E4%B8%8E%E9%85%8D%E7%BD%AE%E9%80%89%E6%8B%A9"}]
            },
            {
              "who": "任务监视器",
              "action": "释放原干活 Agent 占用的名额并登记等待",
              "id": "回收旧执行并登记等待资源",
              "description": "监视器确认旧进程树退出后释放原进程占用的名额。任务板已显示等待原因，原代理人会话有待办。Cafe 暂时没有可用的推理配置来运行代理人 Agent。",
              "changes": [
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果"], "rows": [["+", "运行23-退出", "整理值班说明", "运行23", "进程已退出", "已中断"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 23", [["状态", ["运行中", "已退出"]], ["运行编号", "运行23"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话23", [["状态", ["运行中", "已中断"]], ["所属运行", "运行23"]]]
                },
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "整理值班说明", ["运行中", "等待资源"], ["运行23 · 干活 Agent 23", "—"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "继续工作所需材料"],
                  "rows": [["+", "事件28", "整理值班说明", "运行23", "等待可用的推理配置", "继续工作/值班交接提纲.md"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办09", "代理人会话01", "向用户更新值班说明进展", "事件28", "等代理人 Agent 接手"]]}
              ]
            }
          ]
        },
        {
          "title": "换用可用账号并完成交付",
          "events": [
            {
              "who": "Cafe 服务",
              "id": "确认候补账号 codex3 恢复",
              "action": "确认备用账号 codex3 恢复",
              "description": "配置02可恢复原会话，所需 Skill 版本可取。Cafe 先分给原会话一个名额。",
              "changes": [
                {"type": "status", "target": "账号可用情况 / codex3", "text": "可用这个账号安排新一轮推理", "facts": [["配置", "配置02"], ["验证结果", "重试时间已到，短任务试跑通过"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["+", "代理人 Agent 进程04", [["状态", "运行中"], ["推理配置", "配置02"]]],
                  "session": ["~", "代理人会话01", [["所属用户", "user01"], ["当前进程", ["—", "代理人 Agent 进程04"]], ["已加载 Skill", "Cafe 代理人 Agent Skill · 第 1 版"]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["—", "代理人 Agent 进程04"]]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "待处理事项", "facts": [["待办", "待办09"]]}
              ],
              "topics": [{"title": "Agent 容器与会话生命周期", "href": "#topic/%E8%BF%90%E8%A1%8C%E6%97%B6%E4%B8%8E%E4%BC%9A%E8%AF%9D%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F"}]
            },
            {
              "who": "代理人",
              "action": "读取等待记录并回应用户",
              "description": "代理人 Agent 领取待办09，根据事件28和当前资源状态向用户更新进展。该轮结束后释放推理名额。",
              "changes": [
                {"type": "chat", "target": "值班交接对话", "text": "刚才用的账号额度用完了，提纲已经保存。备用账号已恢复，可以接着整理。"},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办09", ["等代理人 Agent 接手", "已处理"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "用配置02启动接手 worker24",
              "action": "用配置02启动干活 Agent 24 接手续写",
              "description": "原代理人 Agent 轮次结束并归还该账号的名额。监视器确认本机也有空位，用配置02交接提纲。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "整理值班说明", ["等待资源", "运行中"], ["—", "运行24 · 干活 Agent 24"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行24-启动", "整理值班说明", "运行24", "已启动干活 Agent", "干活 Agent 24", "配置02", "团队值班清单与已保存的值班交接提纲"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 24", [["状态", "运行中"], ["运行编号", "运行24"], ["推理配置", "配置02"]]],
                  "session": ["+", "干活 Agent 会话24", [["状态", "运行中"], ["所属运行", "运行24"], ["任务", "整理值班说明"], ["继续工作所需材料", "继续工作/值班交接提纲.md"]]]
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "action": "确认 codex2 的使用额度已经恢复",
              "description": "codex2 可以用于新任务了。运行24沿用本次配置直到结束。",
              "changes": [
                {
                  "type": "status",
                  "target": "账号可用情况 / codex2",
                  "text": "可用这个账号安排新一轮推理",
                  "facts": [["配置", "配置01"], ["验证结果", "额度恢复后短任务试跑通过"], ["运行24", "继续使用配置02"]]
                }
              ]
            },
            {
              "who": "worker24",
              "action": "提交值班交接说明",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "整理值班说明", ["运行中", "待验收"], ["—", "值班交接说明·第 1 版 · 交付/值班交接.md"], ["运行24 · 干活 Agent 24", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "整理值班说明验收", "整理值班说明", "值班交接说明·第 1 版 · 交付/值班交接.md", 1, "可开始"]]
                },
                {"type": "file", "target": "本次任务的成果目录", "entries": [["+", "交付/值班交接.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行24-退出", "整理值班说明", "运行24", "进程已退出", "已完成", "值班交接说明·第 1 版 · 交付/值班交接.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 24", [["状态", ["运行中", "已退出"]], ["运行编号", "运行24"], ["推理配置", "配置02"]]],
                  "session": ["~", "干活 Agent 会话24", [["状态", ["运行中", "已完成"]], ["所属运行", "运行24"]]]
                }
              ],
              "materials": [{"title": "交付/值班交接.md", "text": "列出未结束事项，并为每项填写下一位负责人和需要确认的时间。交班时由接班者逐项确认。"}]
            },
            {
              "who": "任务监视器",
              "id": "提醒代理人复核值班交接说明",
              "action": "提醒代理人 Agent 复核值班交接说明",
              "description": "成果已保存，监视器登记验收事项并通知原代理人会话。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件29", "CAFE-002", "已登记验收请求", "整理值班说明验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办10", "代理人会话01", "复核值班交接说明", "事件29", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办10"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "复核并交付值班交接说明",
              "description": "代理人 Agent 核对清单并登记验收通过，再按用户约定交付原会话。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "状态"], "rows": [["~", "整理值班说明验收", ["可开始", "通过"]]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "整理值班说明", ["待验收", "通过"]]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办10", ["等代理人 Agent 接手", "已处理"]]]
                },
                {"type": "chat", "target": "值班交接对话", "text": "整理好了。每一项都有负责人和确认时间，我把复核过的《值班交接说明》发给你。"},
                {"type": "message", "target": "代理人会话01 / 交付附件", "text": "可以查看和下载", "facts": [["已验收文档", "交付/值班交接.md"]]},
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用"],
                  "rows": [["~", "CAFE-002", ["进行中", "等待完成剩余工作"], ["—", "值班交接说明·第 1 版 · 交付/值班交接.md"]]]
                }
              ],
              "screens": [
                {
                  "title": "Cafe 对话页 · 交付值班说明",
                  "view": "mock-cafe-chat",
                  "conversation": "值班交接对话",
                  "chatTitle": "值班交接说明",
                  "attachments": ["值班交接.md"]
                }
              ]
            },
            {
              "who": "任务监视器",
              "action": "关闭值班交接任务",
              "description": "监视器核对已验收文档发送成功、两次运行的进程均已退出，完成本单。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "CAFE-002", ["等待完成剩余工作", "已完成"]]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "事件"], "rows": [["+", "事件30", "CAFE-002", "已完成"]]},
                {"type": "status", "target": "本机 / 任务监视器", "text": "已停止本单轮询", "facts": [["总任务", "CAFE-002"]]}
              ]
            },
            {
              "who": "Cafe 服务",
              "id": "回收空闲的代理人进程04",
              "action": "结束空闲的代理人 Agent 进程04",
              "description": "没有可立即处理的新输入，空闲时间到期后退出进程。会话和已验收文档可继续查阅。",
              "changes": [
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["~", "代理人 Agent 进程04", [["状态", ["运行中", "已退出"]], ["推理配置", "配置02"]]],
                  "session": ["~", "代理人会话01", [["所属用户", "user01"], ["当前进程", ["代理人 Agent 进程04", "—"]]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["代理人 Agent 进程04", "—"]]]}
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "cooperation",
      "title": "并行委托中的取消",
      "phases": [
        {
          "title": "两单进入 Cafe",
          "events": [
            {
              "who": "用户02",
              "action": "启用账号并进入自己的代理人会话",
              "description": "同事使用尚在有效期内的专属链接，在 Cafe 页面设密后，从首页选择 user02 登录。",
              "changes": [
                {
                  "type": "table",
                  "target": "用户账号表",
                  "columns": ["登录名", "密码校验信息", "当前启用链接", "状态"],
                  "rows": [["~", "user02", ["未设置", "已保存"], ["已签发", "—"], ["待启用", "已启用"]]]
                },
                {"type": "status", "target": "登录入口 / 用户身份", "text": "进入已开通的会话", "facts": [["账号", "user02"], ["会话", "代理人会话02"]]}
              ],
              "screens": [
                {"title": "Cafe 启用页 · user02", "view": "mock-cafe-activate", "account": "user02"},
                {"title": "Cafe 首页 · user02 登录", "view": "mock-cafe-login", "account": "user02"}
              ]
            },
            {
              "who": "用户01",
              "action": "发送手册复核委托",
              "changes": [
                {"type": "chat", "target": "手册复核对话", "text": "按这份清单复核团队手册，给我一份复核结果就行。"},
                {"type": "file", "target": "会话01附件", "entries": [["+", "手册复核清单.md"]]}
              ],
              "materials": [{"title": "手册复核清单.md", "text": "检查安装步骤和升级步骤是否明确，列出检查结果。"}],
              "screens": [
                {
                  "title": "Cafe 对话页 · 手册复核",
                  "view": "mock-cafe-chat",
                  "chatTitle": "手册复核",
                  "conversation": "手册复核对话",
                  "attachments": ["手册复核清单.md"]
                }
              ]
            },
            {
              "who": "用户02",
              "action": "发送资料整理委托",
              "parallel": true,
              "changes": [
                {"type": "chat", "target": "资料整理对话", "text": "帮我按这份清单整理这次会议的资料，先给我一份草稿。"},
                {"type": "file", "target": "会话02附件", "entries": [["+", "会议资料清单.md"]]}
              ],
              "materials": [{"title": "会议资料清单.md", "text": "整理会议议程、决定和后续事项三类资料。"}],
              "screens": [
                {
                  "title": "Cafe 对话页 · 资料整理",
                  "view": "mock-cafe-chat",
                  "chatTitle": "资料整理",
                  "conversation": "资料整理对话",
                  "account": "user02",
                  "attachments": ["会议资料清单.md"]
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "id": "按各自会话接入两个代理人",
              "action": "按各自会话接入两个代理人 Agent",
              "description": "两个账户各有待处理消息。Cafe 按各个会话所属的账号分别启动进程，每个进程只收到自己的输入。",
              "changes": [
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["+", "代理人 Agent 进程05", [["状态", "运行中"], ["推理配置", "配置01"]]],
                  "session": ["~", "代理人会话01", [["所属用户", "user01"], ["当前进程", ["—", "代理人 Agent 进程05"]], ["已加载 Skill", "Cafe 代理人 Agent Skill · 第 1 版"]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["—", "代理人 Agent 进程05"]]]},
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["+", "代理人 Agent 进程06", [["状态", "运行中"], ["推理配置", "配置01"]]],
                  "session": ["~", "代理人会话02", [["所属用户", "user02"], ["当前进程", ["—", "代理人 Agent 进程06"]], ["已加载 Skill", "Cafe 代理人 Agent Skill · 第 1 版"]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话02", ["—", "代理人 Agent 进程06"]]]}
              ]
            },
            {
              "who": "代理人01",
              "action": "提交手册复核任务图",
              "changes": [
                {
                  "type": "message",
                  "target": "Cafe CLI / 收到委托",
                  "text": "提交手册复核",
                  "facts": [["会话", "代理人会话01"], ["输入", "手册复核清单.md"], ["交付", "代理人 Agent 确认后发送复核结果"]]
                }
              ]
            },
            {
              "who": "代理人02",
              "action": "提交资料整理任务图",
              "parallel": true,
              "changes": [
                {
                  "type": "message",
                  "target": "Cafe CLI / 收到委托",
                  "text": "提交资料整理",
                  "facts": [["会话", "代理人会话02"], ["输入", "会议资料清单.md"], ["交付", "代理人 Agent 确认后发送整理草稿"]]
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "action": "登记两单各自的输入与监视器",
              "description": "每单在各自的输入目录保存清单，使用独立任务图与监视器。提交轮次结束后，两位代理人 Agent 归还推理名额，会话进程仍可接收新消息。",
              "declares": ["任务监视器03", "任务监视器04"],
              "changes": [
                {"type": "file", "target": "CAFE-003 的输入目录", "entries": [["+", "委托材料/手册复核清单.md"]]},
                {"type": "file", "target": "CAFE-004 的输入目录", "entries": [["+", "委托材料/会议资料清单.md"]]},
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "类型", "状态", "所属账号", "需求引用"],
                  "rows": [
                    ["+", "CAFE-003", "总任务", "进行中", "user01", "复核清单·第 1 版 · 委托材料/手册复核清单.md"],
                    ["+", "CAFE-004", "总任务", "进行中", "user02", "资料清单·第 1 版 · 委托材料/会议资料清单.md"]
                  ]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "状态"],
                  "rows": [["+", "复核手册", "CAFE-003", "可直接交给干活 Agent", "可开始"], ["+", "整理会议资料", "CAFE-004", "可直接交给干活 Agent", "可开始"]]
                },
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件"],
                  "rows": [["+", "事件31", "CAFE-003", "已受理"], ["+", "事件32", "CAFE-004", "已受理"]]
                },
                {"type": "status", "target": "本机 / 任务监视器", "text": "已启动轮询", "facts": [["总任务", "CAFE-003"], ["监视器", "任务监视器03"]]},
                {"type": "status", "target": "本机 / 任务监视器", "text": "已启动轮询", "facts": [["总任务", "CAFE-004"], ["监视器", "任务监视器04"]]}
              ],
              "topics": [{"title": "多用户与任务隔离", "href": "#topic/%E5%A4%9A%E7%94%A8%E6%88%B7%E4%B8%8E%E4%BB%BB%E5%8A%A1%E9%9A%94%E7%A6%BB"}]
            },
            {
              "who": "任务监视器03",
              "id": "启动手册复核 worker25",
              "action": "启动干活 Agent 25 复核手册",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "复核手册", ["可开始", "运行中"], ["—", "运行25 · 干活 Agent 25"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行25-启动", "复核手册", "运行25", "已启动干活 Agent", "干活 Agent 25", "配置01", "本单授权的手册和复核清单"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 25", [["状态", "运行中"], ["运行编号", "运行25"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话25", [["状态", "运行中"], ["所属运行", "运行25"], ["任务", "复核手册"], ["输入", "本单授权的手册和复核清单"]]]
                }
              ]
            },
            {
              "who": "任务监视器04",
              "id": "启动资料整理 worker26",
              "action": "启动干活 Agent 26 整理会议资料",
              "parallel": true,
              "description": "此时配置01有两个可用名额，各单分别取得一个。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "整理会议资料", ["可开始", "运行中"], ["—", "运行26 · 干活 Agent 26"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "本次输入"],
                  "rows": [["+", "运行26-启动", "整理会议资料", "运行26", "已启动干活 Agent", "干活 Agent 26", "配置01", "本单授权的会议资料和清单"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 26", [["状态", "运行中"], ["运行编号", "运行26"], ["推理配置", "配置01"]]],
                  "session": ["+", "干活 Agent 会话26", [["状态", "运行中"], ["所属运行", "运行26"], ["任务", "整理会议资料"], ["输入", "本单授权的会议资料和清单"]]]
                }
              ]
            }
          ]
        },
        {
          "title": "一单取消，另一单继续",
          "events": [
            {
              "who": "用户02",
              "action": "在自己的会话里取消资料整理",
              "changes": [{"type": "chat", "target": "资料整理对话", "text": "那场会议取消了，资料不用再整理，这单停一下。"}],
              "screens": [
                {
                  "title": "Cafe 对话页 · 取消资料整理",
                  "view": "mock-cafe-chat",
                  "chatTitle": "资料整理",
                  "conversation": "资料整理对话",
                  "account": "user02"
                }
              ]
            },
            {
              "who": "代理人02",
              "action": "登记取消决定",
              "description": "代理人 Agent 经 CLI 对本账号的 CAFE-004 请求取消。Cafe 不再把这单的任务交给干活 Agent，也停止后续验收和交付。已经开始的工作按本单授权停止并保存允许保留的成果。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "CAFE-004", ["进行中", "取消中"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "来源"],
                  "rows": [["+", "事件33", "CAFE-004", "取消已受理", "user02 在代理人会话02的指令"]]
                }
              ]
            },
            {
              "who": "任务监视器04",
              "action": "向干活 Agent 26 发送停止信号",
              "id": "向执行26发送停止信号",
              "description": "监视器按取消记录通知运行26所属的干活 Agent 保存草稿并退出。运行25仍在自己的工作区运行。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "整理会议资料", ["运行中", "取消中"]]]},
                {"type": "message", "target": "运行26 / 停止信号", "text": "停止当前工作并退出", "facts": [["总任务", "CAFE-004"], ["来源", "事件33"]]}
              ],
              "topics": [{"title": "恢复、取消与收尾", "href": "#topic/%E6%81%A2%E5%A4%8D%E5%8F%96%E6%B6%88%E4%B8%8E%E6%94%B6%E5%B0%BE"}]
            },
            {
              "who": "worker26",
              "action": "保存已整理的草稿并退出",
              "description": "干活 Agent 26 在退出前按停止信号回报，草稿按这单的权限保留。",
              "changes": [
                {"type": "file", "target": "CAFE-004 的成果目录", "entries": [["+", "继续工作/会议资料草稿.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行26-退出", "整理会议资料", "运行26", "进程已退出", "已中断", "继续工作/会议资料草稿.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 26", [["状态", ["运行中", "已退出"]], ["运行编号", "运行26"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话26", [["状态", ["运行中", "已中断"]], ["所属运行", "运行26"]]]
                }
              ],
              "materials": [{"title": "继续工作/会议资料草稿.md", "text": "会议议程已汇总，决定与后续事项尚未整理。"}]
            },
            {
              "who": "任务监视器04",
              "action": "结束资料整理任务",
              "description": "监视器确认运行26已退出后归还名额，结束本单轮询。保留草稿由会话02按权限查看。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态"],
                  "rows": [["~", "整理会议资料", ["取消中", "已取消"]], ["~", "CAFE-004", ["取消中", "已取消"]]]
                },
                {"type": "table", "target": "任务表", "columns": ["任务编号", "当前运行"], "rows": [["~", "整理会议资料", ["运行26 · 干活 Agent 26", "—"]]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "事件"], "rows": [["+", "事件34", "CAFE-004", "取消完成"]]},
                {"type": "message", "target": "代理人会话02 / 任务状态", "text": "CAFE-004 已取消", "facts": [["草稿", "继续工作/会议资料草稿.md"]]},
                {"type": "status", "target": "本机 / 任务监视器", "text": "已停止本单轮询", "facts": [["总任务", "CAFE-004"]]}
              ]
            },
            {
              "who": "worker25",
              "action": "提交手册复核结果",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "复核手册", ["运行中", "待验收"], ["—", "手册复核·第 1 版 · 交付/手册复核.md"], ["运行25 · 干活 Agent 25", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "复核手册验收", "复核手册", "手册复核·第 1 版 · 交付/手册复核.md", 1, "可开始"]]
                },
                {"type": "file", "target": "CAFE-003 的成果目录", "entries": [["+", "交付/手册复核.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行25-退出", "复核手册", "运行25", "进程已退出", "已完成", "手册复核·第 1 版 · 交付/手册复核.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 25", [["状态", ["运行中", "已退出"]], ["运行编号", "运行25"], ["推理配置", "配置01"]]],
                  "session": ["~", "干活 Agent 会话25", [["状态", ["运行中", "已完成"]], ["所属运行", "运行25"]]]
                }
              ],
              "materials": [{"title": "交付/手册复核.md", "text": "安装：手册包含账号授权和试跑。\n升级：手册包含暂停分配新任务、持久数据恢复检查及升级后复验。"}]
            },
            {
              "who": "任务监视器03",
              "id": "提醒代理人复核交付材料",
              "action": "提醒代理人 Agent 复核交付材料",
              "description": "按本单计划提醒会话01读取待验材料。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件35", "CAFE-003", "已登记验收请求", "复核手册验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办11", "代理人会话01", "验收手册复核结果", "事件35", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办11"]]}
              ]
            },
            {
              "who": "代理人01",
              "action": "验收并交付手册复核结果",
              "description": "代理人 Agent 01 确认两项检查的结果和来源齐全，把成果发到对应会话。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "状态"], "rows": [["~", "复核手册验收", ["可开始", "通过"]]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "复核手册", ["待验收", "通过"]]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办11", ["等代理人 Agent 接手", "已处理"]]]
                },
                {"type": "chat", "target": "手册复核对话", "text": "复核完了，安装和升级步骤的检查结果都在附件里。"},
                {"type": "message", "target": "代理人会话01 / 交付附件", "text": "可以查看和下载", "facts": [["文档", "交付/手册复核.md"]]},
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用"],
                  "rows": [["~", "CAFE-003", ["进行中", "等待完成剩余工作"], ["—", "手册复核·第 1 版 · 交付/手册复核.md"]]]
                }
              ],
              "screens": [
                {
                  "title": "Cafe 对话页 · 手册复核结果",
                  "view": "mock-cafe-chat",
                  "chatTitle": "手册复核",
                  "conversation": "手册复核对话",
                  "attachments": ["手册复核.md"]
                }
              ]
            },
            {
              "who": "任务监视器03",
              "action": "完成手册复核任务",
              "description": "该单按自己的交付要求完成。总任务和验收记录继续保留。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "CAFE-003", ["等待完成剩余工作", "已完成"]]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "事件"], "rows": [["+", "事件36", "CAFE-003", "已完成"]]},
                {"type": "status", "target": "本机 / 任务监视器", "text": "已停止本单轮询", "facts": [["总任务", "CAFE-003"]]}
              ]
            },
            {
              "who": "Cafe 服务",
              "id": "按各自空闲时间收回两个代理人进程",
              "action": "按各自空闲时间收回两个代理人 Agent 进程",
              "description": "两条会话继续各自保存。进程退出后，用户仍能查看各自的任务和会话记录。",
              "changes": [
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["~", "代理人 Agent 进程05", [["状态", ["运行中", "已退出"]], ["推理配置", "配置01"]]],
                  "session": ["~", "代理人会话01", [["所属用户", "user01"], ["当前进程", ["代理人 Agent 进程05", "—"]]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["代理人 Agent 进程05", "—"]]]},
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["~", "代理人 Agent 进程06", [["状态", ["运行中", "已退出"]], ["推理配置", "配置01"]]],
                  "session": ["~", "代理人会话02", [["所属用户", "user02"], ["当前进程", ["代理人 Agent 进程06", "—"]]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话02", ["代理人 Agent 进程06", "—"]]]}
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "workflow",
      "title": "逐页开始工作与运行中更新任务图",
      "phases": [
        {
          "title": "按页面创建任务并逐项确认何时能开始",
          "events": [
            {
              "who": "用户",
              "action": "委托排版两页团队手册",
              "description": "用户确认两页范围，提交带稳定页面标识的清单。",
              "changes": [
                {"type": "chat", "target": "排版对话", "text": "把入组和交接两页排版，哪页正文先定下来就先排哪页。两页都做完后，把汇编发我就行。同样能做的账号，哪个快就用哪个。"},
                {"type": "file", "target": "会话01附件", "entries": [["+", "手册页面清单.json"]]}
              ],
              "materials": [{"title": "手册页面清单.json", "ref": "手册页面清单", "view": "json"}],
              "screens": [
                {
                  "title": "Cafe 对话页 · 排版手册",
                  "view": "mock-cafe-chat",
                  "chatTitle": "手册排版",
                  "conversation": "排版对话",
                  "attachments": ["手册页面清单.json"]
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "action": "为手册委托恢复原代理人会话",
              "description": "此前会话已经保存，Cafe 用可用的配置01继续处理用户的消息。",
              "changes": [
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["+", "代理人 Agent 进程07", [["状态", "运行中"], ["推理配置", "配置01"]]],
                  "session": ["~", "代理人会话01", [["所属用户", "user01"], ["当前进程", ["—", "代理人 Agent 进程07"]], ["已加载 Skill", "Cafe 代理人 Agent Skill · 第 1 版"]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["—", "代理人 Agent 进程07"]]]}
              ]
            },
            {
              "who": "代理人",
              "action": "提交带两种接线的手册任务图",
              "description": "同页正文与样式配对，汇编等两页样式。",
              "changes": [{"type": "message", "target": "Cafe 服务 / 收到委托", "text": "收到手册排版第 1 版计划", "facts": [["交付约定", "代理人 Agent 验收后发到原会话"]]}],
              "materials": [{"title": "本单任务图", "ref": "手册任务图"}],
              "topics": [{"title": "任务图与增量调度", "href": "#topic/%E4%BB%BB%E5%8A%A1%E5%9B%BE%E4%B8%8E%E5%A2%9E%E9%87%8F%E8%B0%83%E5%BA%A6"}]
            },
            {
              "who": "Cafe 服务",
              "action": "受理并登记手册排版任务",
              "description": "Cafe 校验任务图与已确认清单引用，登记任务并启动监视器。",
              "changes": [
                {"type": "file", "target": "CAFE-005 的输入目录", "entries": [["+", "委托材料/手册页面清单.json"]]},
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "类型", "状态", "计划版本", "所属账号", "需求引用"],
                  "rows": [["+", "CAFE-005", "总任务", "进行中", 1, "user01", "手册清单·第 1 版 · 委托材料/手册页面清单.json"]]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "展开范围", "状态"],
                  "rows": [["+", "手册内容", "CAFE-005", "按清单展开的逻辑节点", "清单全部页面", "待展开"], ["+", "手册样式", "CAFE-005", "按清单展开的逻辑节点", "清单全部页面", "待展开"]]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "状态", "要求版本", "验收条件"],
                  "rows": [["+", "汇编手册", "CAFE-005", "可直接交给干活 Agent", "等待上游满足条件", 1, "汇编包含两页已验收样式"]]
                },
                {"type": "table", "target": "任务依赖表", "columns": ["下游任务", "上游任务", "接线方式", "下游任务何时可以开始"], "rowsFrom": "手册任务图"},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "事件"], "rows": [["+", "事件37", "CAFE-005", "已受理"]]},
                {"type": "status", "target": "本机 / 任务监视器", "text": "已启动轮询", "facts": [["总任务", "CAFE-005"]]}
              ],
              "materials": [{"title": "委托材料/手册页面清单.json", "ref": "手册页面清单", "view": "json"}]
            },
            {
              "who": "任务监视器",
              "id": "按页面标识实例化正文和样式",
              "action": "为清单中的每页创建正文和样式任务",
              "description": "监视器读取同一份确认清单，为入组页和交接页各创建一个正文节点和一个样式节点，共四个物理节点。物理节点沿用逻辑节点上声明的接线。正文到样式用物理接线，按同一页面标识配对。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "实例标识", "状态", "要求版本", "验收条件"],
                  "rows": [
                    ["+", "手册内容/入组页", "手册内容", "可直接交给干活 Agent", "onboarding", "可开始", 1, "要点齐全且可核对"],
                    ["+", "手册样式/入组页", "手册样式", "可直接交给干活 Agent", "onboarding", "等待上游满足条件", 1, "样式与已验收正文一致"],
                    ["+", "手册内容/交接页", "手册内容", "可直接交给干活 Agent", "handoff", "可开始", 1, "要点齐全且可核对"],
                    ["+", "手册样式/交接页", "手册样式", "可直接交给干活 Agent", "handoff", "等待上游满足条件", 1, "样式与已验收正文一致"]
                  ]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态"],
                  "rows": [["~", "手册内容", ["待展开", "已展开"]], ["~", "手册样式", ["待展开", "已展开"]]]
                }
              ]
            },
            {
              "who": "Cafe 服务",
              "action": "汇总同类短文档任务的耗时样本",
              "description": "Cafe 从本机近期同类任务的耗时记录估算做完需要多久，结合当前已分配的任务估算排队。这些数字是手册排版案例用来演示配置选择的样本。",
              "changes": [
                {
                  "type": "status",
                  "target": "本机 / 实测耗时",
                  "text": "两个可用推理配置的耗时可以比较",
                  "facts": [["配置01", "模型和推理档位相同，近期等到第一次输出用了 9 秒，同类任务耗时的中间值为 48 秒，预估排队 2 秒"], ["配置02", "模型和推理档位相同，近期等到第一次输出用了 6 秒，同类任务耗时的中间值为 37 秒，预估排队 4 秒"]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "按预计完成时间派出两个正文 worker",
              "action": "选择预计用时较短的配置，启动两个正文任务",
              "description": "两份推理配置都满足任务对模型的要求，也都有名额。计划允许按预计用时选择，监视器按预计排队时间与任务耗时之和选配置02。两个干活 Agent 各自收到本页的输入与验收条件。",
              "changes": [
                {"type": "status", "target": "本次任务分配 / 短文档", "text": "使用有名额的配置02", "facts": [["配置01", "预计 50 秒"], ["配置02", "预计 41 秒"]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "手册内容/入组页", ["可开始", "运行中"], ["—", "运行27 · 干活 Agent 27"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "要求版本", "本次输入"],
                  "rows": [["+", "运行27-启动", "手册内容/入组页", "运行27", "已启动干活 Agent", "干活 Agent 27", "配置02", 1, "入组页要点"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 27", [["状态", "运行中"], ["运行编号", "运行27"], ["推理配置", "配置02"]]],
                  "session": ["+", "干活 Agent 会话27", [["状态", "运行中"], ["所属运行", "运行27"], ["任务", "手册内容/入组页"], ["输入", "入组页要点"], ["要求版本", 1]]]
                },
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "手册内容/交接页", ["可开始", "运行中"], ["—", "运行28 · 干活 Agent 28"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "要求版本", "本次输入"],
                  "rows": [["+", "运行28-启动", "手册内容/交接页", "运行28", "已启动干活 Agent", "干活 Agent 28", "配置02", 1, "交接页要点"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 28", [["状态", "运行中"], ["运行编号", "运行28"], ["推理配置", "配置02"]]],
                  "session": ["+", "干活 Agent 会话28", [["状态", "运行中"], ["所属运行", "运行28"], ["任务", "手册内容/交接页"], ["输入", "交接页要点"], ["要求版本", 1]]]
                }
              ],
              "topics": [{"title": "资源调度与配置选择", "href": "#topic/%E8%B5%84%E6%BA%90%E8%B0%83%E5%BA%A6%E4%B8%8E%E9%85%8D%E7%BD%AE%E9%80%89%E6%8B%A9"}]
            },
            {
              "who": "worker27",
              "action": "提交入组页正文",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "手册内容/入组页", ["运行中", "待验收"], ["—", "入组页正文·第 1 版 · 正文/入组页.md"], ["运行27 · 干活 Agent 27", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "手册内容/入组页验收", "手册内容/入组页", "入组页正文·第 1 版 · 正文/入组页.md", 1, "可开始"]]
                },
                {"type": "file", "target": "CAFE-005 的成果目录", "entries": [["+", "正文/入组页.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行27-退出", "手册内容/入组页", "运行27", "进程已退出", "已完成", "入组页正文·第 1 版 · 正文/入组页.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 27", [["状态", ["运行中", "已退出"]], ["运行编号", "运行27"], ["推理配置", "配置02"]]],
                  "session": ["~", "干活 Agent 会话27", [["状态", ["运行中", "已完成"]], ["所属运行", "运行27"]]]
                }
              ],
              "materials": [{"title": "正文/入组页.md", "text": "先开通账号并登录，再从团队资料入口打开手册。"}]
            },
            {
              "who": "任务监视器",
              "id": "将入组页正文送验",
              "action": "请代理人 Agent 验收入组页正文",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件38", "CAFE-005", "已登记验收请求", "手册内容/入组页验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办12", "代理人会话01", "验收入组页正文", "事件38", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办12"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "验收入组页正文",
              "description": "代理人 Agent 读取待验事项，核对入组页正文与确认清单。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "状态"], "rows": [["~", "手册内容/入组页验收", ["可开始", "通过"]]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "手册内容/入组页", ["待验收", "通过"]]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办12", ["等代理人 Agent 接手", "已处理"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "单独放行入组页样式",
              "action": "入组页可以先做样式",
              "description": "任务监视器确认同为 onboarding 的正文已通过验收，把入组页样式交给干活 Agent 29。交接页仍在写正文。",
              "changes": [
                {
                  "type": "status",
                  "target": "本次任务分配 / 物理接线",
                  "text": "同页正文已通过",
                  "facts": [["入组页", "onboarding · 可派样式"], ["交接页", "handoff · 干活 Agent 仍在写正文"]]
                },
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "手册样式/入组页", ["等待上游满足条件", "运行中"], ["—", "运行29 · 干活 Agent 29"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "要求版本", "本次输入"],
                  "rows": [["+", "运行29-启动", "手册样式/入组页", "运行29", "已启动干活 Agent", "干活 Agent 29", "配置02", 1, "入组页正文·第 1 版"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 29", [["状态", "运行中"], ["运行编号", "运行29"], ["推理配置", "配置02"]]],
                  "session": ["+", "干活 Agent 会话29", [["状态", "运行中"], ["所属运行", "运行29"], ["任务", "手册样式/入组页"], ["输入", "入组页正文·第 1 版"], ["要求版本", 1]]]
                }
              ],
              "topics": [{"title": "任务图与增量调度", "href": "#topic/%E4%BB%BB%E5%8A%A1%E5%9B%BE%E4%B8%8E%E5%A2%9E%E9%87%8F%E8%B0%83%E5%BA%A6"}]
            }
          ]
        },
        {
          "title": "要求更新与成果汇编",
          "events": [
            {
              "who": "用户",
              "action": "补充入组页的打印要求",
              "changes": [{"type": "chat", "target": "排版对话", "text": "入组页要方便黑白打印，用文字或框线标重点，再附上一份这页的打印稿。交接页照原计划。"}],
              "screens": [{"title": "Cafe 对话页 · 补充打印要求", "view": "mock-cafe-chat", "chatTitle": "手册排版", "conversation": "排版对话"}]
            },
            {
              "who": "代理人",
              "action": "更新入组页要求并把打印稿接入任务图",
              "description": "第 2 版只为入组页增加打印稿，汇编也要等它通过。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "计划版本"], "rows": [["~", "CAFE-005", [1, 2]]]},
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "要求版本", "验收条件"],
                  "rows": [["~", "手册样式/入组页", ["运行中", "待接手"], [1, 2], ["样式与已验收正文一致", "保留原正文与样式要求，黑白打印时用文字或框线区分重点"]]]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "要求版本", "验收条件"],
                  "rows": [["~", "汇编手册", [1, 2], ["汇编包含两页已验收样式", "汇编包含两页已验收样式及已验收的入组页打印稿"]]]
                },
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件"],
                  "rows": [["+", "事件39", "手册样式/入组页", "运行29", "要求更新，待原干活 Agent 退出后重新分配任务"]]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "展开范围", "状态"],
                  "rows": [["+", "打印稿", "CAFE-005", "按清单展开的逻辑节点", "onboarding", "待展开"]]
                },
                {
                  "type": "table",
                  "target": "任务依赖表",
                  "columns": ["下游任务", "上游任务", "接线方式", "下游任务何时可以开始"],
                  "rows": [["+", "打印稿", "手册样式", "物理接线", "同一页面标识的当前样式通过验收"], ["+", "汇编手册", "打印稿", "逻辑接线", "本版要求的打印稿均已验收"]]
                }
              ],
              "topics": [{"title": "任务图与增量调度", "href": "#topic/%E4%BB%BB%E5%8A%A1%E5%9B%BE%E4%B8%8E%E5%A2%9E%E9%87%8F%E8%B0%83%E5%BA%A6"}]
            },
            {
              "who": "任务监视器",
              "id": "按 v2 的打印范围只实例化入组页",
              "action": "按 v2 的打印范围只创建入组页任务",
              "description": "监视器读取 v2 的选择范围并复用原清单标识。打印稿要等同页新版样式通过，交接页继续按原计划制作和验收。",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "上级任务", "类型", "实例标识", "状态", "要求版本"],
                  "rows": [["+", "打印稿/入组页", "打印稿", "可直接交给干活 Agent", "onboarding", "等待上游满足条件", 2]]
                },
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "打印稿", ["待展开", "已展开"]]]}
              ]
            },
            {
              "who": "任务监视器",
              "action": "请原入组页干活 Agent 保存进度并退出",
              "id": "要求旧版入组页执行收尾",
              "description": "监视器读到新要求，请原干活 Agent 保存进度并退出。确认退出后再按新版分配任务。",
              "changes": [
                {"type": "message", "target": "运行29 / 停止信号", "text": "保存已完成工作并退出", "facts": [["原因", "任务要求已到第 2 版"], ["事件", "事件39"]]}
              ]
            },
            {
              "who": "worker29",
              "action": "提交旧版样式后退出",
              "description": "干活 Agent 29 退出前交回按第 1 版做的结果。Cafe 保留这份材料，标明它对第 2 版要求已过期。入组页样式仍待接手。",
              "changes": [
                {"type": "file", "target": "CAFE-005 的成果目录", "entries": [["+", "继续工作/入组页样式-v1.md"]]},
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "入组页样式旧版验收", "手册样式/入组页", "入组页样式·初稿 · 继续工作/入组页样式-v1.md", 1, "已过期"]]
                },
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行29-退出", "手册样式/入组页", "运行29", "进程已退出", "已完成", "继续工作/入组页样式-v1.md"]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "当前运行"], "rows": [["~", "手册样式/入组页", ["运行29 · 干活 Agent 29", "—"]]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 29", [["状态", ["运行中", "已退出"]], ["运行编号", "运行29"], ["推理配置", "配置02"]]],
                  "session": ["~", "干活 Agent 会话29", [["状态", ["运行中", "已完成"]], ["所属运行", "运行29"]]]
                }
              ],
              "materials": [{"title": "继续工作/入组页样式-v1.md", "text": "旧稿用彩色背景标出需要注意的步骤。"}],
              "topics": [{"title": "成果验收", "href": "#topic/%E9%97%A8%E7%A6%81%E4%B8%8E%E6%88%90%E6%9E%9C%E9%AA%8C%E6%94%B6"}]
            },
            {
              "who": "任务监视器",
              "id": "按第 2 版要求启动接手 worker30",
              "action": "启动干活 Agent 30 按第 2 版做入组页样式",
              "description": "原干活 Agent 退出后，监视器把同页已验收正文和新版要求交给接手的干活 Agent。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "手册样式/入组页", ["待接手", "运行中"], ["—", "运行30 · 干活 Agent 30"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "要求版本", "本次输入"],
                  "rows": [["+", "运行30-启动", "手册样式/入组页", "运行30", "已启动干活 Agent", "干活 Agent 30", "配置02", 2, "已验收正文、旧版样式稿、黑白打印要求"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 30", [["状态", "运行中"], ["运行编号", "运行30"], ["推理配置", "配置02"]]],
                  "session": ["+", "干活 Agent 会话30", [["状态", "运行中"], ["所属运行", "运行30"], ["任务", "手册样式/入组页"], ["输入", "已验收正文、旧版样式稿、黑白打印要求"], ["要求版本", 2]]]
                }
              ]
            },
            {
              "who": "worker28",
              "action": "提交交接页正文",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "手册内容/交接页", ["运行中", "待验收"], ["—", "交接页正文·第 1 版 · 正文/交接页.md"], ["运行28 · 干活 Agent 28", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "手册内容/交接页验收", "手册内容/交接页", "交接页正文·第 1 版 · 正文/交接页.md", 1, "可开始"]]
                },
                {"type": "file", "target": "CAFE-005 的成果目录", "entries": [["+", "正文/交接页.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行28-退出", "手册内容/交接页", "运行28", "进程已退出", "已完成", "交接页正文·第 1 版 · 正文/交接页.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 28", [["状态", ["运行中", "已退出"]], ["运行编号", "运行28"], ["推理配置", "配置02"]]],
                  "session": ["~", "干活 Agent 会话28", [["状态", ["运行中", "已完成"]], ["所属运行", "运行28"]]]
                }
              ],
              "materials": [{"title": "正文/交接页.md", "text": "依次列出待办、负责人和需要接班人确认的时间。"}]
            },
            {
              "who": "任务监视器",
              "id": "将交接页正文送验",
              "action": "请代理人 Agent 验收交接页正文",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件40", "CAFE-005", "已登记验收请求", "手册内容/交接页验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办13", "代理人会话01", "验收交接页正文", "事件40", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办13"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "验收交接页正文",
              "description": "代理人 Agent 核对清单中的交接要点，登记正文通过。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "状态"], "rows": [["~", "手册内容/交接页验收", ["可开始", "通过"]]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "手册内容/交接页", ["待验收", "通过"]]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办13", ["等代理人 Agent 接手", "已处理"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "按交接页的原要求启动 worker31",
              "action": "按交接页的原要求启动干活 Agent 31",
              "description": "交接页正文通过后，同页样式可开工。它仍使用自己的第 1 版要求。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "手册样式/交接页", ["等待上游满足条件", "运行中"], ["—", "运行31 · 干活 Agent 31"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "要求版本", "本次输入"],
                  "rows": [["+", "运行31-启动", "手册样式/交接页", "运行31", "已启动干活 Agent", "干活 Agent 31", "配置02", 1, "交接页正文·第 1 版"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 31", [["状态", "运行中"], ["运行编号", "运行31"], ["推理配置", "配置02"]]],
                  "session": ["+", "干活 Agent 会话31", [["状态", "运行中"], ["所属运行", "运行31"], ["任务", "手册样式/交接页"], ["输入", "交接页正文·第 1 版"], ["要求版本", 1]]]
                }
              ]
            },
            {
              "who": "worker30",
              "action": "提交可黑白打印的入组页",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "手册样式/入组页", ["运行中", "待验收"], ["—", "入组页样式·第 2 版 · 样式/入组页.md"], ["运行30 · 干活 Agent 30", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "手册样式/入组页验收", "手册样式/入组页", "入组页样式·第 2 版 · 样式/入组页.md", 2, "可开始"]]
                },
                {"type": "file", "target": "CAFE-005 的成果目录", "entries": [["+", "样式/入组页.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行30-退出", "手册样式/入组页", "运行30", "进程已退出", "已完成", "入组页样式·第 2 版 · 样式/入组页.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 30", [["状态", ["运行中", "已退出"]], ["运行编号", "运行30"], ["推理配置", "配置02"]]],
                  "session": ["~", "干活 Agent 会话30", [["状态", ["运行中", "已完成"]], ["所属运行", "运行30"]]]
                }
              ],
              "materials": [{"title": "样式/入组页.md", "text": "要点由小标题和边框标出，黑白打印时仍可辨认。"}]
            },
            {
              "who": "任务监视器",
              "id": "将新版入组页样式送验",
              "action": "请代理人 Agent 验收新版入组页样式",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件41", "CAFE-005", "已登记验收请求", "手册样式/入组页验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办14", "代理人会话01", "验收入组页样式", "事件41", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办14"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "验收新版入组页样式",
              "description": "代理人 Agent 核对正文一致，并在黑白预览中检查样式能否区分重点。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "状态"], "rows": [["~", "手册样式/入组页验收", ["可开始", "通过"]]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "手册样式/入组页", ["待验收", "通过"]]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办14", ["等代理人 Agent 接手", "已处理"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "用新版入组页样式启动打印稿 worker32",
              "action": "启动干活 Agent 32 用新版样式制作打印稿",
              "description": "匹配 onboarding 的样式已按当前要求通过，监视器只把这份样式交给制作打印稿的干活 Agent。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "打印稿/入组页", ["等待上游满足条件", "运行中"], ["—", "运行32 · 干活 Agent 32"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "要求版本", "本次输入"],
                  "rows": [["+", "运行32-启动", "打印稿/入组页", "运行32", "已启动干活 Agent", "干活 Agent 32", "配置02", 2, "入组页样式·第 2 版"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 32", [["状态", "运行中"], ["运行编号", "运行32"], ["推理配置", "配置02"]]],
                  "session": ["+", "干活 Agent 会话32", [["状态", "运行中"], ["所属运行", "运行32"], ["任务", "打印稿/入组页"], ["输入", "入组页样式·第 2 版"], ["要求版本", 2]]]
                }
              ]
            },
            {
              "who": "worker32",
              "action": "提交入组页打印稿",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "打印稿/入组页", ["运行中", "待验收"], ["—", "入组页打印稿·第 1 版 · 打印/入组页打印稿.html"], ["运行32 · 干活 Agent 32", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "打印稿/入组页验收", "打印稿/入组页", "入组页打印稿·第 1 版 · 打印/入组页打印稿.html", 2, "可开始"]]
                },
                {"type": "file", "target": "CAFE-005 的成果目录", "entries": [["+", "打印/入组页打印稿.html"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行32-退出", "打印稿/入组页", "运行32", "进程已退出", "已完成", "入组页打印稿·第 1 版 · 打印/入组页打印稿.html"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 32", [["状态", ["运行中", "已退出"]], ["运行编号", "运行32"], ["推理配置", "配置02"]]],
                  "session": ["~", "干活 Agent 会话32", [["状态", ["运行中", "已完成"]], ["所属运行", "运行32"]]]
                }
              ],
              "materials": [
                {
                  "title": "打印/入组页打印稿.html",
                  "text": "<h1>入组步骤</h1>\n<p><strong>第一步</strong> 开通账号并登录。</p>\n<p><strong>第二步</strong> 打开团队资料入口。</p>"
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "将入组页打印稿送验",
              "action": "请代理人 Agent 验收入组页打印稿",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件42", "CAFE-005", "已登记验收请求", "打印稿/入组页验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办15", "代理人会话01", "验收入组页打印稿", "事件42", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办15"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "验收入组页打印稿",
              "description": "代理人 Agent 用黑白预览检查层级、标识和正文，登记打印稿通过。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "状态"], "rows": [["~", "打印稿/入组页验收", ["可开始", "通过"]]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "打印稿/入组页", ["待验收", "通过"]]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办15", ["等代理人 Agent 接手", "已处理"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "action": "登记汇编仍缺交接页样式",
              "description": "汇编沿逻辑接线检查本版清单所需的物理节点。只有一页通过时，汇编继续等待。",
              "changes": [
                {
                  "type": "status",
                  "target": "本次任务分配 / 逻辑接线",
                  "text": "汇编继续等待",
                  "facts": [["入组页样式", "第 2 版已验收"], ["入组页打印稿", "已验收"], ["交接页样式", "运行中"]]
                }
              ]
            },
            {
              "who": "worker31",
              "action": "提交交接页样式",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "手册样式/交接页", ["运行中", "待验收"], ["—", "交接页样式·第 1 版 · 样式/交接页.md"], ["运行31 · 干活 Agent 31", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "手册样式/交接页验收", "手册样式/交接页", "交接页样式·第 1 版 · 样式/交接页.md", 1, "可开始"]]
                },
                {"type": "file", "target": "CAFE-005 的成果目录", "entries": [["+", "样式/交接页.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行31-退出", "手册样式/交接页", "运行31", "进程已退出", "已完成", "交接页样式·第 1 版 · 样式/交接页.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 31", [["状态", ["运行中", "已退出"]], ["运行编号", "运行31"], ["推理配置", "配置02"]]],
                  "session": ["~", "干活 Agent 会话31", [["状态", ["运行中", "已完成"]], ["所属运行", "运行31"]]]
                }
              ],
              "materials": [{"title": "样式/交接页.md", "text": "把待办、负责人和确认时间排为三列。"}]
            },
            {
              "who": "任务监视器",
              "id": "将交接页样式送验",
              "action": "请代理人 Agent 验收交接页样式",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件43", "CAFE-005", "已登记验收请求", "手册样式/交接页验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办16", "代理人会话01", "验收交接页样式", "事件43", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办16"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "验收交接页样式",
              "description": "代理人 Agent 对照交接页正文核对样式，登记通过。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "状态"], "rows": [["~", "手册样式/交接页验收", ["可开始", "通过"]]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "手册样式/交接页", ["待验收", "通过"]]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办16", ["等代理人 Agent 接手", "已处理"]]]
                }
              ]
            },
            {
              "who": "任务监视器",
              "id": "三份成果通过后启动汇编 worker33",
              "action": "三份成果通过后，启动干活 Agent 33 汇编手册",
              "description": "两份样式和新增的一份打印稿都已按各自的当前要求通过。汇编干活 Agent 只拿到这三份验收成果。",
              "changes": [
                {
                  "type": "status",
                  "target": "本次任务分配 / 逻辑接线",
                  "text": "两组输入均已通过",
                  "facts": [["入组页", "样式第 2 版"], ["交接页", "样式第 1 版"], ["入组页打印稿", "第 1 版"]]
                },
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态", "当前运行"], "rows": [["~", "汇编手册", ["等待上游满足条件", "运行中"], ["—", "运行33 · 干活 Agent 33"]]]},
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "运行编号", "事件", "干活 Agent", "推理配置", "要求版本", "本次输入"],
                  "rows": [["+", "运行33-启动", "汇编手册", "运行33", "已启动干活 Agent", "干活 Agent 33", "配置02", 2, "入组页样式·第 2 版、交接页样式·第 1 版、入组页打印稿·第 1 版"]]
                },
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["+", "干活 Agent 33", [["状态", "运行中"], ["运行编号", "运行33"], ["推理配置", "配置02"]]],
                  "session": [
                    "+",
                    "干活 Agent 会话33",
                    [["状态", "运行中"], ["所属运行", "运行33"], ["任务", "汇编手册"], ["输入", "入组页样式·第 2 版、交接页样式·第 1 版、入组页打印稿·第 1 版"], ["要求版本", 2]]
                  ]
                }
              ]
            },
            {
              "who": "worker33",
              "action": "提交两页汇编",
              "changes": [
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用", "当前运行"],
                  "rows": [["~", "汇编手册", ["运行中", "待验收"], ["—", "团队手册汇编·第 1 版 · 交付/团队手册汇编.md"], ["运行33 · 干活 Agent 33", "—"]]]
                },
                {
                  "type": "table",
                  "target": "验收任务表",
                  "columns": ["验收编号", "所属任务", "验收版本", "要求版本", "状态"],
                  "rows": [["+", "汇编手册验收", "汇编手册", "团队手册汇编·第 1 版 · 交付/团队手册汇编.md", 2, "可开始"]]
                },
                {"type": "file", "target": "CAFE-005 的成果目录", "entries": [["+", "交付/团队手册汇编.md"]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "运行编号", "事件", "退出结果", "成果引用"], "rows": [["+", "运行33-退出", "汇编手册", "运行33", "进程已退出", "已完成", "团队手册汇编·第 1 版 · 交付/团队手册汇编.md"]]},
                {
                  "type": "runtime",
                  "target": "本机 / 干活 Agent 进程",
                  "process": ["~", "干活 Agent 33", [["状态", ["运行中", "已退出"]], ["运行编号", "运行33"], ["推理配置", "配置02"]]],
                  "session": ["~", "干活 Agent 会话33", [["状态", ["运行中", "已完成"]], ["所属运行", "运行33"]]]
                }
              ],
              "materials": [{"title": "交付/团队手册汇编.md", "text": "汇编顺序：入组页（样式第 2 版）、交接页（样式第 1 版）。\n附件：入组页打印稿（第 1 版）。"}]
            },
            {
              "who": "任务监视器",
              "id": "将汇编送验",
              "action": "请代理人 Agent 验收汇编",
              "changes": [
                {
                  "type": "table",
                  "target": "任务事件表",
                  "columns": ["事件编号", "任务编号", "事件", "验收清单"],
                  "rows": [["+", "事件44", "CAFE-005", "已登记验收请求", "汇编手册验收"]]
                },
                {"type": "table", "target": "会话待办表", "columns": ["待办编号", "代理人会话", "事项", "来源事件", "状态"], "rows": [["+", "待办17", "代理人会话01", "验收两页汇编", "事件44", "等代理人 Agent 接手"]]},
                {"type": "message", "target": "代理人会话01 / 任务提醒", "text": "有新的验收事项", "facts": [["待办", "待办17"]]}
              ]
            },
            {
              "who": "代理人",
              "action": "复核并交付两页汇编",
              "description": "代理人 Agent 核对汇编的两页及各自版本，按委托约定把已验收文档送到原会话。",
              "changes": [
                {"type": "table", "target": "验收任务表", "columns": ["验收编号", "状态"], "rows": [["~", "汇编手册验收", ["可开始", "通过"]]]},
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "汇编手册", ["待验收", "通过"]]]},
                {
                  "type": "table",
                  "target": "会话待办表",
                  "columns": ["待办编号", "状态"],
                  "rows": [["~", "待办17", ["等代理人 Agent 接手", "已处理"]]]
                },
                {"type": "chat", "target": "排版对话", "text": "两页的汇编发你了，入组页按黑白打印的要求处理了。"},
                {
                  "type": "message",
                  "target": "代理人会话01 / 交付附件",
                  "text": "按约定把两份已通过验收的附件发到原会话",
                  "facts": [["已验收汇编", "交付/团队手册汇编.md"], ["打印稿", "打印/入组页打印稿.html"]]
                },
                {
                  "type": "table",
                  "target": "任务表",
                  "columns": ["任务编号", "状态", "成果引用"],
                  "rows": [["~", "CAFE-005", ["进行中", "等待完成剩余工作"], ["—", "团队手册汇编·第 1 版 · 交付/团队手册汇编.md"]]]
                }
              ],
              "topics": [{"title": "恢复、取消与收尾", "href": "#topic/%E6%81%A2%E5%A4%8D%E5%8F%96%E6%B6%88%E4%B8%8E%E6%94%B6%E5%B0%BE"}],
              "screens": [
                {
                  "title": "Cafe 对话页 · 交付手册汇编",
                  "view": "mock-cafe-chat",
                  "chatTitle": "手册排版",
                  "conversation": "排版对话",
                  "attachments": ["团队手册汇编.md", "入组页打印稿.html"]
                }
              ]
            },
            {
              "who": "任务监视器",
              "action": "完成手册排版并结束轮询",
              "description": "核对汇编已经交付且本单所有干活 Agent 进程都已退出后，关闭本单并保留版本记录。",
              "changes": [
                {"type": "table", "target": "任务表", "columns": ["任务编号", "状态"], "rows": [["~", "CAFE-005", ["等待完成剩余工作", "已完成"]]]},
                {"type": "table", "target": "任务事件表", "columns": ["事件编号", "任务编号", "事件"], "rows": [["+", "事件45", "CAFE-005", "已完成"]]},
                {"type": "status", "target": "本机 / 任务监视器", "text": "已停止本单轮询", "facts": [["总任务", "CAFE-005"]]}
              ]
            },
            {
              "who": "Cafe 服务",
              "id": "回收空闲的代理人进程07",
              "action": "结束空闲的代理人 Agent 进程07",
              "description": "原会话及交付材料留存。",
              "changes": [
                {
                  "type": "runtime",
                  "target": "本机 / 代理人 Agent",
                  "process": ["~", "代理人 Agent 进程07", [["状态", ["运行中", "已退出"]], ["推理配置", "配置01"]]],
                  "session": ["~", "代理人会话01", [["所属用户", "user01"], ["当前进程", ["代理人 Agent 进程07", "—"]]]]
                },
                {"type": "table", "target": "代理人会话表", "columns": ["会话编号", "当前进程"], "rows": [["~", "代理人会话01", ["代理人 Agent 进程07", "—"]]]}
              ]
            }
          ]
        }
      ]
    }
  ]
};
