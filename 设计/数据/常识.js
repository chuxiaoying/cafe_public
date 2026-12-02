globalThis.cafeDesignKnowledge = [
  {
    "title": "通用技术",
    "entries": [
      {"name": "Agent", "aliases": ["智能体"], "meaning": "由模型驱动、能调用工具完成任务的程序。"},
      {"name": "Agent 运行时", "meaning": "用模型驱动 Agent、承载它的会话并让它调用工具的程序，例如 Codex、Qoder、Claude Code。Cafe 用接入的运行时运行代理人 Agent 或干活 Agent。", "topics": ["运行时与会话生命周期"]},
      {"name": "模型", "meaning": "驱动 Agent 的语言模型。"},
      {"name": "推理", "meaning": "模型根据输入生成下一步动作的过程。"},
      {"name": "推理档位", "meaning": "控制模型愿花多少时间或计算资源思考的一组可选设置。", "topics": ["资源调度与配置选择"]},
      {"name": "进程", "meaning": "操作系统里一次运行中的程序实例。"},
      {"name": "进程树", "meaning": "一个进程和它陆续启动的子进程。确认一项工作完全退出时，也要核对它启动的子进程。", "topics": ["运行时与会话生命周期"]},
      {"name": "会话", "meaning": "一段连续的对话或运行上下文。"},
      {"name": "账号", "meaning": "用于登录或调用服务的身份。"},
      {"name": "服务", "meaning": "常驻运行、对外提供能力的程序。"},
      {"name": "命令", "meaning": "在命令行里执行的一条指令。"},
      {"name": "分支", "meaning": "Git 里从某个提交分出的开发线。"},
      {"name": "分支头", "meaning": "一个 Git 分支当前指向的提交。", "topics": ["Git权限与交付"]},
      {"name": "仓库", "meaning": "存放代码和提交历史的地方。"},
      {"name": "工作区", "meaning": "人或 Agent 为一项工作读写文件、运行命令所用的目录。多人或多项任务可以各用自己的目录。", "topics": ["委托与任务上下文"]},
      {"name": "数据库", "meaning": "按结构保存数据的系统，例如 SQLite。"},
      {"name": "接口", "meaning": "程序之间约定好的调用方式。"},
      {"name": "限流", "meaning": "服务暂时限制请求频率或数量。达到限制后，要等到允许再次请求的时间。", "topics": ["资源调度与配置选择"]},
      {"name": "JSON", "meaning": "用于表示清单、对象和数值等结构化数据的文本格式。"}
    ]
  },
  {
    "title": "开发工具",
    "entries": [
      {"name": "Codex", "meaning": "OpenAI 的 Agent 运行时命令行工具。", "topics": ["运行时与会话生命周期"]},
      {"name": "Qoder", "meaning": "面向软件开发的 Agent 运行时。", "topics": ["运行时与会话生命周期"]},
      {"name": "Claude Code", "meaning": "面向软件开发的 Agent 运行时。", "topics": ["运行时与会话生命周期"]},
      {"name": "Git", "meaning": "分布式版本控制工具。"},
      {"name": "GitHub", "meaning": "托管 Git 仓库的在线服务。"},
      {"name": "提交 SHA", "aliases": ["SHA"], "meaning": "在 Git 中标识一笔提交的值。页面可以显示简称，需要精确核对时使用完整值。", "topics": ["Git权限与交付"]},
      {"name": "diff", "meaning": "变更对照，用来查看增加、移除或更新了哪些内容。"},
      {"name": "SQLite", "meaning": "单文件的关系型数据库。"},
      {"name": "systemd", "meaning": "Linux 上管理常驻服务的系统。"},
      {"name": "CLI", "meaning": "命令行界面。"},
      {"name": "Markdown", "meaning": "用纯文本写格式文档的标记语言。"},
      {"name": "HTTP", "meaning": "浏览器与服务之间传输请求的协议。"},
      {"name": "HTTPS", "meaning": "使用加密连接传输的 HTTP。"},
      {"name": "域名", "meaning": "用于访问网站的名字，例如团队为 Cafe 设置的网址中的 cafe-demo.team.example。"},
      {"name": "HTTPS 证书", "aliases": ["证书"], "meaning": "浏览器用来核验网站身份的数据。这里指团队给 Cafe 网页入口使用的证书。"},
      {"name": "Skill", "meaning": "提供给 Agent 的操作说明，可以附上它工作时要用的文档、模板或示例。", "topics": ["代理人Skill设计"]}
    ]
  },
  {
    "title": "互联网产品",
    "entries": [
      {"name": "PRD", "meaning": "产品需求文档，说明要做什么和为什么。"},
      {"name": "App", "meaning": "面向用户的应用。"},
      {"name": "页面", "meaning": "应用里一屏可交互的界面。"},
      {"name": "动线", "meaning": "用户完成一件事经过的页面和步骤。"},
      {"name": "原型", "meaning": "用于讨论交互的界面草图。"},
      {"name": "体验版", "meaning": "供试用和验收的早期版本。"},
      {"name": "首页", "meaning": "进入产品后的第一个页面。"}
    ]
  },
  {
    "title": "行业场景",
    "entries": [
      {"name": "问诊", "meaning": "患者向医生描述病情并获取建议的过程。"},
      {"name": "医患", "meaning": "医生与患者之间的关系。"},
      {"name": "手册", "meaning": "给人查阅的操作说明文档。"},
      {"name": "排版", "meaning": "把内容排成可阅读、可打印的版式。"},
      {"name": "打印稿", "meaning": "按打印要求排好的稿件。"},
      {"name": "值班", "meaning": "按班次接替处理工作。"}
    ]
  },
  {
    "title": "设计与流程",
    "entries": [
      {"name": "SOP", "meaning": "标准操作流程，说明一类工作通常按哪些步骤完成。", "topics": ["委托与任务上下文"]},
      {"name": "领域建模", "meaning": "把业务涉及的对象、关系及规则整理出来。案例中包括问诊、消息以及什么时候可以更改。"},
      {"name": "领域模型", "meaning": "领域建模的成果，说明业务中的对象、关系及规则。"},
      {"name": "领域服务设计", "aliases": ["服务设计"], "meaning": "确定软件提供哪些业务操作，以及每项操作要遵循什么规则。案例中包括哪些问诊可以查询或更改。"},
      {"name": "测试用例", "aliases": ["用例"], "meaning": "一项可复查的测试，写明用什么输入、进行什么操作，以及应该看到什么结果。"},
      {"name": "依赖", "meaning": "一项工作开始前要满足的上游条件，例如先取得另一项工作已经验收的成果。", "topics": ["任务图与增量调度"]},
      {"name": "门禁", "meaning": "计划规定的检查条件；满足后才能继续。", "topics": ["门禁与成果验收"]},
      {"name": "名额", "meaning": "同一时间可占用的数量上限。"},
      {"name": "计划", "meaning": "对工作步骤和顺序的安排。"},
      {"name": "清单", "meaning": "逐项列出的对象集合。"},
      {"name": "优先级", "meaning": "决定先后顺序的等级。"}
    ]
  },
  {
    "title": "Cafe 补充说明",
    "entries": [
      {"name": "Cafe CLI", "meaning": "Cafe 的命令行入口，代理人 Agent 通过它提交委托、更新任务图和读取反馈。", "topics": ["工作流行为约定"]},
      {"name": "当前进程", "meaning": "代理人会话记录中指向正在运行该会话的进程的字段。", "topics": ["运行时与会话生命周期"]},
      {"name": "本机进程名额", "meaning": "同一台机器可同时占用的进程上限。", "topics": ["资源调度与配置选择"]},
      {"name": "账号并发名额", "meaning": "同一账号可同时进行的推理上限。", "topics": ["资源调度与配置选择"]},
      {"name": "运行观测", "meaning": "回查任务运行、进程和资源状态的记录。", "topics": ["运行观测与排障"]},
      {"name": "待核对", "meaning": "暂时无法确认、需要保留原因的状态。", "topics": ["恢复取消与收尾"]},
      {"name": "待决定事项", "meaning": "需要人或 Agent 给出回答的事项。", "topics": ["任务反馈与代理人决策"]},
      {"name": "候补配置", "meaning": "排在策略后面、前面不可用时采用的推理配置。", "topics": ["资源调度与配置选择"]}
    ]
  }
];
