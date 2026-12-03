// 由工具/生成专题数据.js 从专题 Markdown 生成。
globalThis.cafeDesignTopics = [
  {
    "title": "总体约定",
    "topics": [
      {
        "id": "工作流行为约定",
        "title": "工作流行为约定",
        "description": "用户的一句话如何成为一份委托，谁可以让工作往下走？",
        "source": "专题/工作流行为约定.md",
        "html": "<h1 id=\"工作流行为约定\">工作流行为约定</h1>\n<p>打开<a href=\"#term/任务板\">任务板</a>，建模已经交了文件。谁有权让页面动线设计开始？沿这份文件问下去，会先遇到验收者，再遇到负责这张图的任务监视器。</p>\n<h2 id=\"谁负责什么\">谁负责什么</h2>\n<ul>\n<li><strong>用户决定委托，代理人 Agent 对任务图负责。</strong> 用户确认要从 PRD 做出体验版、能使用哪些资料、怎样交付。代理人 Agent 编图并通过 Cafe CLI 提交。<a href=\"#term/Cafe%20服务\">Cafe 服务</a>受理后建立有归属、输入和交付约定的<a href=\"#term/总任务\">总任务</a>。</li>\n<li><strong>父任务组织，叶子任务做具体工作。</strong> 集成也是图上明确的一项工作。每个总任务的监视器只根据本单的图、输入和验收状态推进。开始建模时，<a href=\"#term/任务表\">任务表</a>记下当前由谁工作，以及这次实际拿到什么。</li>\n<li><strong>谁能判定成果合格，由图事先约定。</strong> 建模的干活 Agent 01 交回文件，干活 Agent 02 对照 PRD 验收。<a href=\"#term/验收任务表\">验收任务表</a>保留对应的成果、要求、验收者及结论。通过后，监视器才检查页面动线设计是否可以开始。</li>\n<li><strong>图和材料不能回答的业务问题，由代理人 Agent 接手。</strong> 如果模型交了、还没验，等待指定验收者即可。如果已经验过，却发现决定下一步所需的产品要求缺失，代理人 Agent 查已有约定，必要时向用户提问。暂时没有账号可供代理人 Agent 使用，其他已经具备条件的工程检查仍可继续。</li>\n</ul>\n<h2 id=\"对象与版本\">对象与版本</h2>\n<p>同一条任务可以有多次运行、交过多份成果。当事人想知道「现在轮到谁」时，读当前任务和验收状态；想知道「昨天谁用哪份材料做过什么」时，沿运行编号查只追加的任务事件。两张状态表可以更新，已经发生的事实可以追溯。</p>\n<p>计划版本标识整张图。一个节点的要求、一次运行拿到的具体输入、一次验收看过的成果，则各有各的依据。举例说，要求还是「可黑白打印」，代理人 Agent 把输入由样式 A 换成样式 B。用 A 做的打印稿仍能查到，却不能证明 B 已经打印验收。反过来，只改入组页也不必让交接页从头再做。<a href=\"#topic/%E4%BB%BB%E5%8A%A1%E5%9B%BE%E4%B8%8E%E5%A2%9E%E9%87%8F%E8%B0%83%E5%BA%A6\">任务图与增量调度</a> · <a href=\"#topic/%E9%97%A8%E7%A6%81%E4%B8%8E%E6%88%90%E6%9E%9C%E9%AA%8C%E6%94%B6\">成果验收</a></p>\n<h2 id=\"可验收的共同要求\">可验收的共同要求</h2>\n<p>同一委托只受理一次。同一用户在原会话重交同一次提交，内容相同能找回原单，内容不同会看到冲突。若上次只保存了材料，重交后至多形成一份输入和授权齐全的委托。这里需要保证的是用户最终看得到几单。</p>\n<p>两个动作同时发生，也要能说出哪一个结果对本单生效。例如取消先成立，稍后收到的通过结论只能留作历史；附件已经送达，再取消要保留用户实际收到的版本。需要依据具体先后判断时，分别查<a href=\"#topic/%E6%81%A2%E5%A4%8D%E5%8F%96%E6%B6%88%E4%B8%8E%E6%94%B6%E5%B0%BE\">恢复、取消与收尾</a>和<a href=\"#topic/%E4%BB%BB%E5%8A%A1%E5%8F%8D%E9%A6%88%E4%B8%8E%E4%BB%A3%E7%90%86%E4%BA%BA%E5%86%B3%E7%AD%96\">任务反馈与代理人 Agent 的决定</a>。</p>\n<h2 id=\"术语\">术语</h2>\n<p><a href=\"#terms\">术语表</a>可按角色、任务与依赖、会话和数据表查阅。一个具体任务的例子从<a href=\"#chapter-delivery\">App 委托</a>读起。</p>\n<h2 id=\"尚需产品确认\">尚需产品确认</h2>\n<p><a href=\"#topic/%E8%BF%90%E8%A1%8C%E6%97%B6%E4%B8%8E%E4%BC%9A%E8%AF%9D%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F/%E4%BC%9A%E8%AF%9D%E7%9A%84%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F\">重启后还要不要能指挥原来的干活 Agent</a>、<a href=\"#topic/%E6%81%A2%E5%A4%8D%E5%8F%96%E6%B6%88%E4%B8%8E%E6%94%B6%E5%B0%BE/%E5%8F%96%E6%B6%88%E5%92%8C%E5%AE%8C%E6%88%90\">用户收到成果后能否撤回</a>，各专题区分了现在能保证的结果和还没有决定的行为。</p>\n",
        "headings": [
          {
            "anchor": "谁负责什么",
            "title": "谁负责什么",
            "depth": 2
          },
          {
            "anchor": "对象与版本",
            "title": "对象与版本",
            "depth": 2
          },
          {
            "anchor": "可验收的共同要求",
            "title": "可验收的共同要求",
            "depth": 2
          },
          {
            "anchor": "术语",
            "title": "术语",
            "depth": 2
          },
          {
            "anchor": "尚需产品确认",
            "title": "尚需产品确认",
            "depth": 2
          }
        ]
      },
      {
        "id": "代理人Skill设计",
        "title": "给代理人 Agent 的 Skill",
        "description": "为什么这次先和用户核对流程，下次却可以直接使用原约定？",
        "source": "专题/代理人Skill设计.md",
        "html": "<h1 id=\"给代理人-agent-的-skill\">给代理人 Agent 的 Skill</h1>\n<p>用户交来 PRD 和一个空仓库，说想赶快开工。<a href=\"#term/代理人%20Agent\">代理人 Agent</a>凭什么建议先商量研发流程？同一位用户下次拿来相似的 PRD，还要重新商量十步吗？</p>\n<h2 id=\"已有团队流程适用时直接复用缺少适用流程时先与用户确认步骤和验收\">已有团队流程适用时直接复用，缺少适用流程时先与用户确认步骤和验收</h2>\n<ul>\n<li><strong>缺少适用的团队约定，先找出会影响交接的那一步。</strong> 案例中，代理人 Agent 按随会话加载的 Skill 查了团队资料库。没有找到适用的团队 SOP。它根据 PRD、空仓库和体验版目标拟出十步草稿，交给用户确认，从“后端交可运行代码和接口测试结果，下一步做页面还需要什么”谈起。</li>\n<li><strong>已有约定覆盖本单，直接引用该版本。</strong> 假如同一用户第二次交来相似的 PRD，还是那个团队、同一套交付条件，代理人 Agent 就沿用已经确认的步骤、指南和验收办法。只有本次新增的范围、权限或交付差异需要再谈。输入输出已经明确的小改动也可以直接安排。</li>\n<li><strong>会改变团队共识时，请用户确认共享内容。</strong> 这个 App 的用户同意把约好的研发流程存入团队资料库。代理人 Agent 保存可复用的部分，再为本次 PRD 编图。其他团队成员使用这份流程时，仍须带自己的材料和授权。</li>\n</ul>\n<h2 id=\"代理人-agent-怎样学会用-cafe-做事\">代理人 Agent 怎样学会用 Cafe 做事</h2>\n<table>\n<thead>\n<tr>\n<th>手中的材料</th>\n<th>这个问题由它回答</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Cafe 给代理人 Agent 的 Skill</td>\n<td>怎样查既有流程、组织任务图、向用户说明需要决定的事、从反馈继续到交付？</td>\n</tr>\n<tr>\n<td>团队确认的 SOP</td>\n<td>这类工作有哪些步骤，每步依靠哪些输入，交给下游什么，怎样验？</td>\n</tr>\n<tr>\n<td>用户本次给出的目标、资料和授权</td>\n<td>这次做什么，允许访问哪个仓库，把什么交到哪里？</td>\n</tr>\n<tr>\n<td>给某个干活 Agent 的 Skill</td>\n<td>它怎样做这一项具体工作，例如按设计编写接口用例？</td>\n</tr>\n</tbody></table>\n<p>代理人 Agent 对图、每项工作的材料和验收安排负责。遇到疑问时依次判断：</p>\n<ol>\n<li>已确认的事实能回答，就据此工作。例如能否读取本单仓库，查这次授予的权限。</li>\n<li>产品能力尚不清楚，查记录或在授权内验证。例如某个账号能否同时接受两项请求，一次短任务成功无法给出答案。</li>\n<li>两种可行做法会改变用户收到的东西、权限或等待时间，已有约定又无法决定，才把具体取舍带回给用户。参考流程可以帮助起草，扩大仓库权限或共享本单内容要取得授权。<a href=\"#topic/%E5%A7%94%E6%89%98%E4%B8%8E%E4%BB%BB%E5%8A%A1%E4%B8%8A%E4%B8%8B%E6%96%87\">委托与任务材料</a> · <a href=\"#topic/%E4%BB%BB%E5%8A%A1%E5%8F%8D%E9%A6%88%E4%B8%8E%E4%BB%A3%E7%90%86%E4%BA%BA%E5%86%B3%E7%AD%96\">任务反馈与代理人 Agent 的决定</a></li>\n</ol>\n<p>Cafe 启用推理配置时，要验证代理人 Agent 能读取会话对应版本的 Skill 和材料。一次会话能查到实际采用的版本。更新 Cafe 后，原会话仍按已记录版本继续；若取不到该版本，保留用户消息和任务事件，说明缺哪一版。改用新版指引继续旧会话的条件尚未约定。<a href=\"#topic/%E8%BF%90%E8%A1%8C%E6%97%B6%E4%B8%8E%E4%BC%9A%E8%AF%9D%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F\">Agent 容器与会话生命周期</a></p>\n<p><a href=\"#chapter-delivery\">打开 App 委托</a></p>\n",
        "headings": [
          {
            "anchor": "已有团队流程适用时直接复用缺少适用流程时先与用户确认步骤和验收",
            "title": "已有团队流程适用时直接复用，缺少适用流程时先与用户确认步骤和验收",
            "depth": 2
          },
          {
            "anchor": "代理人-agent-怎样学会用-cafe-做事",
            "title": "代理人 Agent 怎样学会用 Cafe 做事",
            "depth": 2
          }
        ]
      },
      {
        "id": "Agent启动与上下文加载",
        "title": "Agent 启动与上下文加载",
        "description": "各类 Agent 第一轮须拿到什么，会话接续或压缩后怎样保留必需上下文？",
        "source": "专题/Agent启动与上下文加载.md",
        "html": "<h1 id=\"agent-启动与上下文加载\">Agent 启动与上下文加载</h1>\n<p>Cafe 在本机登记可用的 Skill、版本、适用角色和来源，并在开始工作前备齐角色指引和本次输入。首次委托使用的第 1 版代理人 Skill 由 Cafe 发布包提供，安装时登记到目标主机上的 Cafe，之后可按角色和版本取用。团队 SOP、PRD 和任务成果仍由各自的资料来源维护。选哪个账号和模型由<a href=\"#topic/%E8%B5%84%E6%BA%90%E8%B0%83%E5%BA%A6%E4%B8%8E%E9%85%8D%E7%BD%AE%E9%80%89%E6%8B%A9\">资源调度与配置选择</a>决定，选定以后仍须核对这次工作需要的上下文。</p>\n<h2 id=\"agent-在第一次推理前拿齐角色指引本次输入和操作范围\">Agent 在第一次推理前拿齐角色指引、本次输入和操作范围</h2>\n<table>\n<thead>\n<tr>\n<th>角色</th>\n<th>第一轮必须能用到的内容</th>\n<th>从哪里取得</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><a href=\"#term/安装%20Agent\">安装 Agent</a></td>\n<td>目标主机、用户授权的安装范围、安装和验收要求</td>\n<td>用户先把 Cafe 仓库和目标主机交给安装 Agent，由它读取使用区的安装手册。此时 Cafe 还在安装过程中。</td>\n</tr>\n<tr>\n<td><a href=\"#term/代理人%20Agent\">代理人 Agent</a></td>\n<td>代理人 Skill、原会话中相关的用户消息和任务事件、本轮所涉及的委托及其授权</td>\n<td>Cafe 查会话采用的 Skill 版本、本轮输入和对应委托。首次委托还没有确认范围时，从用户明确给出的目标和材料开始。</td>\n</tr>\n<tr>\n<td><a href=\"#term/干活%20Agent\">干活 Agent</a></td>\n<td>当前任务采用的 Skill、要求、获准的输入及版本、可操作范围、交付物和验收要求</td>\n<td>代理人 Agent 配置任务图，任务监视器按已核对的任务状态和上游成果交付本次输入。验收任务用明确的验收规则和待验成果。</td>\n</tr>\n</tbody></table>\n<ol>\n<li>启动一项工作前，先确定角色、当前会话或任务、要用的 Skill 版本和必需输入。会改变第一次判断的内容，第一轮就要可见。后续才用到的长文档可以用获准读取的引用，注明何时需要读。Cafe 记录实际使用的 Skill 和材料版本，以便接续时核对。</li>\n<li>必需的版本、输入或授权取不到时，保留原消息或任务，说明缺哪一项，等待补齐后再开始。角色指引要写清允许做什么，Cafe 同时按授权约束实际读写和工具调用。</li>\n</ol>\n<h3 id=\"首条委托先加载代理人-skill-和用户材料代理人才能判断是否需要商量研发流程\">首条委托先加载代理人 Skill 和用户材料，代理人才能判断是否需要商量研发流程</h3>\n<p>用户通过会话01发来在线问诊 App 的 PRD 和空仓库。代理人首轮拿到第 1 版代理人 Skill、用户原话、PRD 和仓库链接。Skill 规定先查团队已有约定。确认没有适用 SOP 后，代理人根据本次需从空仓库做出体验版的目标，拟出十步研发草案，请用户确认。<a href=\"#chapter-delivery\">查看首次委托</a> · <a href=\"#topic/%E4%BB%A3%E7%90%86%E4%BA%BASkill%E8%AE%BE%E8%AE%A1\">给代理人 Agent 的 Skill</a></p>\n<h3 id=\"prd建模指南和交付要求齐全时干活-agent-才开始领域建模\">PRD、建模指南和交付要求齐全时，干活 Agent 才开始领域建模</h3>\n<p>任务「建模」的首次工作需要在线问诊 PRD、建模指南和交付要求。三项齐全，监视器将它们交给干活 Agent 01，供它产出领域模型。若此时建模指南不可读取，三项中的另外两项仍可查，但建模保持等待，监视器把缺失的指南告知代理人 Agent。<a href=\"#action/delivery/任务监视器/启动领域建模%20worker01\">查看建模动作</a> · <a href=\"#topic/%E5%A7%94%E6%89%98%E4%B8%8E%E4%BB%BB%E5%8A%A1%E4%B8%8A%E4%B8%8B%E6%96%87\">委托与任务材料</a></p>\n<h2 id=\"必须一直参与推理的内容在会话接续或压缩后依然要可用\">必须一直参与推理的内容，在会话接续或压缩后依然要可用</h2>\n<p>把必须持续生效的内容写成简短、可核对的条目。包括角色职责、当前任务的硬性要求、允许操作的范围、验收与停止条件，以及会改变下一次判断的已确认决定。Agent 每次作相关决定时，这些约束都须在当次可用的上下文里。每项能追到原始规则、获准的材料或用户决定。长文档、讨论经过和工具输出按需读取。</p>\n<p>Cafe 从这些原始记录和本次采用的版本恢复必需内容。换进程接续、会话压缩或采用新版任务要求后，Agent 容器须能在下一次相关推理前使这些内容继续可用。若当前容器无法保证这项能力，这条会话留在可接续的位置，等能提供必需上下文的配置。接续时沿用原会话采用的 Skill 版本，采用新版要有明确决定。核对会话是否已被进程加载，见<a href=\"#topic/%E8%BF%90%E8%A1%8C%E6%97%B6%E4%B8%8E%E4%BC%9A%E8%AF%9D%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F\">Agent 容器与会话生命周期</a>。</p>\n<h3 id=\"换进程后代理人仍须按原版-skill-和本单交付约定处理事件\">换进程后，代理人仍须按原版 Skill 和本单交付约定处理事件</h3>\n<p>App 的事件23报告提交 e52a907 已可交付。代理人 Agent 接续会话01时，须拿到原第 1 版 Skill、事件23、对应验收记录，以及本单约定的「发体验版后等用户签收」。原版可取，就把验收过的体验版送回原会话并等待签收。若升级后只剩第 2 版且尚未确认切换，保留事件23并报告缺少第 1 版。<a href=\"#chapter-delivery\">查看 App 交付</a></p>\n<h3 id=\"会话压缩后代理人仍须查签收记录才能回答委托是否完成\">会话压缩后，代理人仍须查签收记录才能回答委托是否完成</h3>\n<p>假如体验版已送达，随后会话压缩，用户又来问「这单完了吗」。即使旧对话已经缩短，下一轮仍须拿到这笔交付的签收约定和当前记录。查到尚未签收时，代理人回答「体验版已发出，等你确认收到」，任务仍等签收。</p>\n",
        "headings": [
          {
            "anchor": "agent-在第一次推理前拿齐角色指引本次输入和操作范围",
            "title": "Agent 在第一次推理前拿齐角色指引、本次输入和操作范围",
            "depth": 2
          },
          {
            "anchor": "首条委托先加载代理人-skill-和用户材料代理人才能判断是否需要商量研发流程",
            "title": "首条委托先加载代理人 Skill 和用户材料，代理人才能判断是否需要商量研发流程",
            "depth": 3
          },
          {
            "anchor": "prd建模指南和交付要求齐全时干活-agent-才开始领域建模",
            "title": "PRD、建模指南和交付要求齐全时，干活 Agent 才开始领域建模",
            "depth": 3
          },
          {
            "anchor": "必须一直参与推理的内容在会话接续或压缩后依然要可用",
            "title": "必须一直参与推理的内容，在会话接续或压缩后依然要可用",
            "depth": 2
          },
          {
            "anchor": "换进程后代理人仍须按原版-skill-和本单交付约定处理事件",
            "title": "换进程后，代理人仍须按原版 Skill 和本单交付约定处理事件",
            "depth": 3
          },
          {
            "anchor": "会话压缩后代理人仍须查签收记录才能回答委托是否完成",
            "title": "会话压缩后，代理人仍须查签收记录才能回答委托是否完成",
            "depth": 3
          }
        ]
      },
      {
        "id": "委托与任务上下文",
        "title": "委托与任务材料",
        "description": "团队手册、这次的 PRD 和某个干活 Agent 拿到的输入，各包含什么？",
        "source": "专题/委托与任务上下文.md",
        "html": "<h1 id=\"委托与任务材料\">委托与任务材料</h1>\n<p>用户交来 App 的 PRD 和一个空仓库。到第一个干活 Agent 可以开始建模，中间还缺什么？</p>\n<h2 id=\"从团队-sop-到本次任务图\">从团队 SOP 到本次任务图</h2>\n<ol>\n<li><strong>用户和代理人 Agent 定交付。</strong> 这次要做出可以试用的 App。用户给出 PRD 和仓库，确认本单可写的工作分支、体验版交到哪里、谁来签收，以及签收后可以清理哪些分支。</li>\n<li><strong>代理人 Agent 找流程。</strong> 团队还没有确认过适用的 SOP。代理人 Agent 参考已有研发流程，把每步需要的输入、交付物、Skill 和验收办法交给用户核对。经同意，可复用的部分才存入团队资料库。已有合用 SOP 时，从选定它的版本接着做。</li>\n<li><strong>代理人 Agent 为这一单编图。</strong> 把这份 PRD、获准使用的仓库和交付条件放进任务图。领域建模可以从 PRD 开始。后端开发要用尚未产生的设计和接口用例，就在图中指明由哪项上游工作提供，验收通过后再交给开发。</li>\n<li><strong>Cafe 服务受理，任务监视器交出首项工作。</strong> Cafe 固定本单采用的 SOP、计划、材料版本与授权。建模条件满足时，监视器将本次建模所需的 PRD、指南和验收要求交给干活 Agent 01。后来团队修改手册，这单仍能回查原版；采用新约定要由代理人 Agent 改图并说明影响范围。</li>\n</ol>\n<h3 id=\"从已有委托提炼团队-sop\">从已有委托提炼团队 SOP</h3>\n<p>允许团队复用「后端接收接口用例，交代码和测试结果」，不等于允许共享该项目的接口需求原文。代理人 Agent 把准备共享的流程单独交给用户确认，保留所需材料的类型、步骤、职责和获准共享的指南。本单 PRD 及其引用、仓库授权和签收决定留在本单。同事拿走手册以后，要用自己的资料和授权提交自己的委托。</p>\n<h2 id=\"把任务交给干活-agent-时要提供什么\">把任务交给干活 Agent 时要提供什么</h2>\n<p>检验材料是否够用，可以请读者站到接手者的位置，回答「我要交什么、用哪一份输入、按什么判断完成、可以在哪里操作」。每份输入应能回查其来源和实际版本。需要 Git 写入时还要明确可写的分支。每次工作在获准的工作区进行。</p>\n<table>\n<thead>\n<tr>\n<th>本次交给谁</th>\n<th>它拿到什么</th>\n<th>从回报能核对什么</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>复核手册的干活 Agent 25</td>\n<td>用户提交的《团队手册》和《手册复核清单》，各取本单保存的第 1 版</td>\n<td>清单给出要查的安装与升级两项；每个结论都能在手册正文找到依据。只有清单时，还缺待查的手册。</td>\n</tr>\n<tr>\n<td>历史详情页设计的干活 Agent 05</td>\n<td>本页的页面标识、动线、相关需求、设计指南及验收条件</td>\n<td>提交了哪页的设计，或者具体缺哪条规则。其他页面可以独立推进。</td>\n</tr>\n<tr>\n<td>后端开发的干活 Agent 14</td>\n<td>已验收的服务、数据库、接口设计和接口用例，可写的工作区</td>\n<td>实现用了哪些输入，哪条用例通过或失败，后来接手的人能否复现。</td>\n</tr>\n<tr>\n<td>验收体验版的干活 Agent 22</td>\n<td>已核对的提交 e52a907、需求及该版整体验收条件</td>\n<td>构建、复验步骤和验收结论是否指向同一提交。</td>\n</tr>\n</tbody></table>\n<p>干活 Agent 遇到缺项，应回报缺的是哪项材料或决定。代理人 Agent 据此补齐本单工作需要的部分。以给它开放整个团队资料库来消除缺项，会同时改变这次授权的范围。</p>\n<h2 id=\"同一委托的各项任务使用各自获准的材料并能追溯实际输入的版本\">同一委托的各项任务使用各自获准的材料，并能追溯实际输入的版本</h2>\n<p>到后端开发这一步，接手者能查到自己实际收到哪版设计和哪组接口用例。假如只拿到了“按接口用例开发”这句话，却找不到那组用例，任务监视器能指出还缺哪项上游成果。已经领到材料的干活 Agent 如果发现其中缺少一条业务要求，则回报具体缺项，由代理人 Agent 查证或向用户确认。<a href=\"#chapter-delivery\">App 委托</a> · <a href=\"#topic/%E4%BB%BB%E5%8A%A1%E5%9B%BE%E4%B8%8E%E5%A2%9E%E9%87%8F%E8%B0%83%E5%BA%A6\">任务图与增量调度</a></p>\n",
        "headings": [
          {
            "anchor": "从团队-sop-到本次任务图",
            "title": "从团队 SOP 到本次任务图",
            "depth": 2
          },
          {
            "anchor": "从已有委托提炼团队-sop",
            "title": "从已有委托提炼团队 SOP",
            "depth": 3
          },
          {
            "anchor": "把任务交给干活-agent-时要提供什么",
            "title": "把任务交给干活 Agent 时要提供什么",
            "depth": 2
          },
          {
            "anchor": "同一委托的各项任务使用各自获准的材料并能追溯实际输入的版本",
            "title": "同一委托的各项任务使用各自获准的材料，并能追溯实际输入的版本",
            "depth": 2
          }
        ]
      }
    ]
  },
  {
    "title": "任务推进",
    "topics": [
      {
        "id": "任务图与增量调度",
        "title": "任务图与增量调度",
        "description": "同页可以先做、整组必须等，更新任务图后哪些工作还有效？",
        "source": "专题/任务图与增量调度.md",
        "html": "<h1 id=\"任务图与增量调度\">任务图与增量调度</h1>\n<p>入组页正文先通过了验收，交接页正文还在写。下面是手册第 1 版<a href=\"#term/任务图\">任务图</a>按页面清单展开后的样子。每页只等自己的正文，汇编等清单中两页的样式都通过。</p>\n<p><a href=\"../专题/图示/手册依赖.svg\"><img src=\"../专题/图示/手册依赖.svg\" alt=\"手册第 1 版的依赖。两页分别从本页正文走到本页样式，两个样式在汇编前汇合。\"></a></p>\n<h2 id=\"任务图怎样表达依赖\">任务图怎样表达依赖</h2>\n<p>父任务只组织工作。没有子节点的<a href=\"#term/逻辑节点\">逻辑节点</a>可以直接交给干活 Agent，也可以按已验收的清单生成一组<a href=\"#term/物理节点\">物理节点</a>。节点各自约定输入、成果和验收；集成是一项明确的工作，节点自己的验收随节点查阅。</p>\n<table>\n<thead>\n<tr>\n<th>图上声明</th>\n<th>哪些结果满足这一条依赖</th>\n<th>在手册里怎么读</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><a href=\"#term/物理接线\">物理接线</a></td>\n<td>在同一总任务内按清单中的稳定标识配对，等对应上游的成果通过。找不到对应项则等待。</td>\n<td>入组页正文通过即可做入组页样式。交接页有自己的正文。</td>\n</tr>\n<tr>\n<td><a href=\"#term/逻辑接线\">逻辑接线</a></td>\n<td>上游直接工作时等它通过，按清单展开时等本版要求的整组成果通过。</td>\n<td>汇编要等两页的样式都通过。</td>\n</tr>\n</tbody></table>\n<p>接线写在逻辑节点之间。物理节点继承其声明，同名页面可以用不同的标识区分；全面改名也能沿原标识找到结果。重复标识会让一条配对有两个答案，本次变更应退回。没有清单、已验收的空清单、清单有一项未通过是三种情况。只有计划明确允许空组并且已确认清单为空时，这条整组依赖才可直接满足。</p>\n<p>受理和改图都要检查依赖能否排出开工顺序，例如互相等待的两个必做节点要退回。所有必做节点须能沿依赖走到指定交付节点。计划可把与交付无关的工作明确列为非必做，后续如何结束见<a href=\"#topic/%E6%81%A2%E5%A4%8D%E5%8F%96%E6%B6%88%E4%B8%8E%E6%94%B6%E5%B0%BE\">恢复、取消与收尾</a>。</p>\n<h2 id=\"更新任务图与分配任务\">更新任务图与分配任务</h2>\n<ol>\n<li><strong>取得当前图和发生变化的事实。</strong> 总任务受理时，<a href=\"#term/任务监视器\">任务监视器</a>从整张图开始。运行中，清单验收、成果回报或改图触发重新判断。改图由代理人 Agent 指明所依据的计划版本、直接改动和业务上受影响的工作。基于过期计划的修改，先核对当前图再重提，即使两处改动看似无关。</li>\n<li><strong>沿依赖找受影响的工作。</strong> 用本版清单和已经交给各次运行的上游成果判断。手册新增入组页打印要求时，入组页样式、它的打印稿以及最终汇编受影响。交接页仍用原来的正文。清单移出某页时保留原记录和成果，结束其旧工作。</li>\n<li><strong>逐项判断可以开始还是继续等。</strong> 满足同页依赖，入组页样式即可开始。整册汇编少一份必需的验收结果，就指出具体缺哪份。重复看到同一事实，得出的状态应相同。</li>\n<li><strong>有资源才交给干活 Agent。</strong> 记录这次采用的要求、具体上游成果和推理配置。重启也从上述事实核对，先查已经交出去的工作由谁负责，避免重复启动。</li>\n</ol>\n<p>例如入组页打印稿已采用样式 A，后来指定改用满足同一要求的样式 B。打印稿要等 B 通过，并以 B 为输入重新工作。即使旧打印稿验收通过，也只能作为 A 的历史成果。交接页若没有用到 A，可以继续。仍在运行的干活 Agent 能否安全采用新要求，见<a href=\"#topic/%E9%97%A8%E7%A6%81%E4%B8%8E%E6%88%90%E6%9E%9C%E9%AA%8C%E6%94%B6\">成果验收</a>。对已送达成果的修改，见<a href=\"#topic/%E6%81%A2%E5%A4%8D%E5%8F%96%E6%B6%88%E4%B8%8E%E6%94%B6%E5%B0%BE/%E6%88%90%E6%9E%9C%E5%8F%91%E5%87%BA%E5%90%8E%E5%8F%AF%E8%B0%83%E6%95%B4%E7%8B%AC%E7%AB%8B%E7%9A%84%E9%9D%9E%E5%BF%85%E5%81%9A%E5%B7%A5%E4%BD%9C%E5%B7%B2%E4%BA%A4%E4%BB%98%E7%89%88%E6%9C%AC%E7%BB%A7%E7%BB%AD%E6%B2%BF%E5%8E%9F%E7%BA%A6%E5%AE%9A%E6%A0%B8%E5%AF%B9\">送达后怎样改图</a>。</p>\n<h2 id=\"改图后只重做受影响的工作下游等本版要求的成果通过验收\">改图后只重做受影响的工作，下游等本版要求的成果通过验收</h2>\n<table>\n<thead>\n<tr>\n<th>核对对象</th>\n<th>用户确认的 v1</th>\n<th>用户补充打印要求后的 v2</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>清单和节点</td>\n<td>入组页 <code>onboarding</code>、交接页 <code>handoff</code> 各有正文和样式。正文按清单确认要点，样式引用同页已验收正文。</td>\n<td>两个页面标识沿用。只给入组页增加黑白打印要求，新增打印稿只选 <code>onboarding</code>。</td>\n</tr>\n<tr>\n<td>依赖和验收</td>\n<td>正文到样式逐页配对；汇编等两份样式，代理人 Agent 核对汇编后发回原会话。</td>\n<td>打印稿等入组页第 2 版样式，验收黑白可读性；汇编须再等这一份打印稿通过。</td>\n</tr>\n<tr>\n<td>此刻可以开始什么</td>\n<td>只有入组页正文通过时，入组页样式先开始。</td>\n<td>入组样式和打印稿已通过、交接样式仍未通过时，汇编仍等待。第三份成果通过才可以开始。</td>\n</tr>\n</tbody></table>\n<p><a href=\"#handoff-change\">打开手册排版</a></p>\n",
        "headings": [
          {
            "anchor": "任务图怎样表达依赖",
            "title": "任务图怎样表达依赖",
            "depth": 2
          },
          {
            "anchor": "更新任务图与分配任务",
            "title": "更新任务图与分配任务",
            "depth": 2
          },
          {
            "anchor": "改图后只重做受影响的工作下游等本版要求的成果通过验收",
            "title": "改图后只重做受影响的工作，下游等本版要求的成果通过验收",
            "depth": 2
          }
        ]
      },
      {
        "id": "门禁与成果验收",
        "title": "成果验收",
        "description": "谁验过哪份成果，什么证据足以让下游开始？",
        "source": "专题/门禁与成果验收.md",
        "html": "<h1 id=\"成果验收\">成果验收</h1>\n<p>领域模型已经交回，页面动线可以开始了吗？先看图里为领域模型约定了哪些验收条件，再查每一项条件是谁对哪份成果作出的判断。</p>\n<h2 id=\"验收条件与证据\">验收条件与证据</h2>\n<ul>\n<li><strong>先指定验什么、由谁验。</strong> 代理人 Agent 在编图时为每个节点写清要求、验收者和证据。领域模型是否表达了 PRD 中的需求，需要图中指定的干活 Agent 02 对照模型判断。</li>\n<li><strong>按每项条件所需的证据判定。</strong> 如果约定接受提交者提供的可复验测试，便能使用干活 Agent 16 交回的测试结果。若还要求独立评审，同一份测试只满足其中的测试条件。</li>\n<li><strong>所有必需条件都通过，才能让下游使用该成果。</strong> 验收附属于节点。干活 Agent 交过什么、验收者对哪份成果给了什么结论，各自可查。</li>\n</ul>\n<p>同一个 App 中有三种验收，分别能证明以下事情。</p>\n<table>\n<thead>\n<tr>\n<th>想知道什么</th>\n<th>谁能回答</th>\n<th>足以支持结论的材料</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>后端修复符合接口用例吗？</td>\n<td>任务图允许提交者提供证据时，Cafe 按已约定条件核验。</td>\n<td>干活 Agent 16 在已核对的修复提交上重跑约定的用例，提交和结果对应。仅有「测试过了」不足以通过。</td>\n</tr>\n<tr>\n<td>五笔输入提交都在集成提交的历史中吗？</td>\n<td>任务监视器可以按确定的规则检查。</td>\n<td>每笔要求纳入的提交都在实际用于交付的提交历史中。即使后来的一笔修改撤销了某个功能，原提交也仍在历史中。交付版本的功能由后续整体验收复查。</td>\n</tr>\n<tr>\n<td>领域模型能表达 PRD 中的需求吗？</td>\n<td>图指定负责验收的 Agent。</td>\n<td>干活 Agent 02 对照具体模型和 PRD 给出结论。若某条要求未满足，保留原模型、证据和退回原因。</td>\n</tr>\n</tbody></table>\n<h2 id=\"更新任务图与干活-agent-运行或验收同时发生\">更新任务图与干活 Agent 运行或验收同时发生</h2>\n<ul>\n<li>干活 Agent 已收到新版要求，只能说明消息送到。输入和依赖仍适用、计划允许在原运行中切换时，由它在可以切换的位置明确确认从哪一刻起采用新版。此前做成的旧稿晚到，仍按旧版记录。</li>\n<li>验收者开始检查 A，期间代理人 Agent 改用 B。Cafe 对切换与结论确定一个先后。判断结论生效时，成果、要求、输入和任务状态都须仍然适用。验过 A 的结果不会放行需要 B 的下游。</li>\n<li>同一要求下有两份成果，同时只指定一份进入当前验收。另一份由代理人 Agent 明确换用。一份成果可以包含多个文件。同一回报原样重试返回已有结果，同一回报标识换了内容则报告冲突。</li>\n</ul>\n<p>这在<a href=\"#handoff-change\">手册排版</a>中可以看得很清楚。干活 Agent 29 交回的旧样式有保存价值。打印稿需要的是可黑白打印的新样式，所以仍要等它通过；交接页要求没有变化，可以继续自己的验收。</p>\n<h2 id=\"从验收到签收\">从验收到签收</h2>\n<p>App 的验收03对应计划第 2 版的要求和提交 e52a907。即使中途重启，也要对照同一份输入继续。验收通过、交付到约定位置、用户确认收到，各有自己的证据。签收要求取决于这次委托的约定。</p>\n<p>整单成果还没送达就换了当前计划或要交的成果，旧整体验收保留历史，新版重新验。若已发出但送达不明，先查清用户实际收到什么。已确认送达以后，只修改与交付无关的非必做工作时，原验收和签收继续对应已送达版本。<a href=\"#topic/Git%E6%9D%83%E9%99%90%E4%B8%8E%E4%BA%A4%E4%BB%98\">Git 权限与交付</a> · <a href=\"#topic/%E6%81%A2%E5%A4%8D%E5%8F%96%E6%B6%88%E4%B8%8E%E6%94%B6%E5%B0%BE/%E6%88%90%E6%9E%9C%E5%8F%91%E5%87%BA%E5%90%8E%E5%8F%AF%E8%B0%83%E6%95%B4%E7%8B%AC%E7%AB%8B%E7%9A%84%E9%9D%9E%E5%BF%85%E5%81%9A%E5%B7%A5%E4%BD%9C%E5%B7%B2%E4%BA%A4%E4%BB%98%E7%89%88%E6%9C%AC%E7%BB%A7%E7%BB%AD%E6%B2%BF%E5%8E%9F%E7%BA%A6%E5%AE%9A%E6%A0%B8%E5%AF%B9\">成果发出后继续处理非必做工作</a></p>\n",
        "headings": [
          {
            "anchor": "验收条件与证据",
            "title": "验收条件与证据",
            "depth": 2
          },
          {
            "anchor": "更新任务图与干活-agent-运行或验收同时发生",
            "title": "更新任务图与干活 Agent 运行或验收同时发生",
            "depth": 2
          },
          {
            "anchor": "从验收到签收",
            "title": "从验收到签收",
            "depth": 2
          }
        ]
      },
      {
        "id": "任务反馈与代理人决策",
        "title": "任务反馈与代理人 Agent 的决定",
        "description": "缺项怎样送回原会话，迟到的答复还能用于哪些任务？",
        "source": "专题/任务反馈与代理人决策.md",
        "html": "<h1 id=\"任务反馈与代理人-agent-的决定\">任务反馈与代理人 Agent 的决定</h1>\n<p>历史详情页设计到一半，干活 Agent 05 发现 PRD 没说已结束的问诊能否编辑。最后拍板的是用户。怎样让这个问题走到用户面前，再让答复回到两项正在做的工作？</p>\n<h2 id=\"事件与送达\">事件与送达</h2>\n<h3 id=\"同单回报可送到原会话同一轮任务图明确共用决定时才用一个答复\">同单回报可送到原会话同一轮，任务图明确共用决定时才用一个答复</h3>\n<p><a href=\"../专题/图示/缺项回报.svg\"><img src=\"../专题/图示/缺项回报.svg\" alt=\"事件05和事件06由 Cafe 服务送到原会话，代理人 Agent 问用户一次，依据答复改图。\"></a></p>\n<ol>\n<li><strong>干活 Agent 报告缺什么。</strong> 干活 Agent 05 回报历史详情页缺编辑规则，干活 Agent 06 随后报告领域服务也缺这一决定。<a href=\"#term/任务事件表\">任务事件表</a>分别追加事件05和事件06。详情页在等答复，领域服务还有别的部分可以做。</li>\n<li><strong>Cafe 服务把两条事件送到该单的会话。</strong> 这两项工作属于 CAFE-001。它的代理人会话01正好空闲，Cafe 通过本机 Agent 容器把两条事件送进同一轮。此时能确认的只有消息已到。</li>\n<li><strong>代理人 Agent 读图，向用户问一次。</strong> 计划明确写了这两处共用同一个决定。代理人 Agent 核对两份回报，在原对话问用户，已结束的问诊是否只供查看。</li>\n<li><strong>用户答复，代理人 Agent 改图。</strong> 用户确认只供查看。代理人 Agent 更新两项要求，事件07记下改图。任务监视器通知仍在工作的干活 Agent。各自确认采用新版后，才按新要求继续。<a href=\"#chapter-delivery\">App 委托</a></li>\n</ol>\n<p><strong>什么时候走第 2 步？</strong> 图中要求代理人 Agent 验收、已有约定要求它汇报、需要它交付，或出现工程无法按图解决的缺项时，Cafe 才需要让它处理。建模验收通过后，页面动线已经可以开始，任务监视器直接检查下游。普通进展留在任务板。</p>\n<p><strong>原会话此刻接不了消息怎么办？</strong> 上一轮仍在工作就保留输入。承载会话的进程已经退出，就按原会话的条件接回。暂时没有可用账号、服务重启或送达中断，原事件仍可查。恢复后补送仍要处理的事件。按图已经恢复的工作，其经过仍在任务板上。<a href=\"#topic/%E8%BF%90%E8%A1%8C%E6%97%B6%E4%B8%8E%E4%BC%9A%E8%AF%9D%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F/%E4%BC%9A%E8%AF%9D%E7%9A%84%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F\">会话恢复条件</a></p>\n<h2 id=\"合并等待同一个决定的回报\">合并等待同一个决定的回报</h2>\n<p>只有同一总任务已约定共用同一决定，且这一答复确能分别解决相应缺项时，才合问。同一需求项下，「能不能编辑」和「哪些角色能编辑」要分别处理。「可以编辑」无法放行仍缺少角色规则的接口验收。不同总任务也要各按本单权限处理。</p>\n<h3 id=\"改图后逐项核对迟到的答复只用于仍对应原问题且可独立处理的工作\">改图后逐项核对迟到的答复，只用于仍对应原问题且可独立处理的工作</h3>\n<p>原问题指向当时的要求和具体页面。若问题涵盖入组页和交接页，随后计划 v2 已单独定下入组页样式，晚到答复仍保存在原对话。代理人 Agent 逐页解释哪些部分仍适用，哪些已解决、变更或移除。</p>\n<table>\n<thead>\n<tr>\n<th>用户怎样答</th>\n<th>下一步</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>「两页都黑白」，两页可各自决定</td>\n<td>入组页沿用 v2，交接页可以据答复继续。</td>\n</tr>\n<tr>\n<td>「两页必须同色」</td>\n<td>这条要求同时约束两页。说明入组页已有决定，请用户确认当前交接页应怎样处理。</td>\n</tr>\n<tr>\n<td>答复只涉及已移除的页面</td>\n<td>保留原答复及过期原因。该页不会因迟到回复重新开工。</td>\n</tr>\n</tbody></table>\n<h3 id=\"查结果重试与继续处理\">查结果、重试与继续处理</h3>\n<p>回执丢失时，代理人 Agent 先查原问题、任务图及实际送达的成果。已问过而尚待答复就沿用原问题。原样重试同一动作返回已有结果；用原动作的身份提交不同内容会报告冲突。一次提问和随后依据答复改图是两个动作，可以追到同一来源事件。取消一单后停止追问该单，其他总任务仍可向这个会话送事件。</p>\n<h2 id=\"谁作决定\">谁作决定</h2>\n<table>\n<thead>\n<tr>\n<th>当下看见的事实</th>\n<th>由谁继续</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>上游验收通过，图中开工条件明确</td>\n<td>任务监视器按图检查下游。</td>\n</tr>\n<tr>\n<td>干活 Agent 暂无输出</td>\n<td>先查原运行、已产生的成果和资源占用。仅凭沉默无法断定工作失败。</td>\n</tr>\n<tr>\n<td>短暂错误用完获准重试次数，或成果未通过验收</td>\n<td>保留旧材料和证据，写明停在哪里、由本单代理人 Agent 接手。它可以在授权内安排按原要求返工或调整任务图。</td>\n</tr>\n<tr>\n<td>两个可行答案会改变用户想得到的东西，或需扩大授权</td>\n<td>代理人 Agent 将具体选择和影响带回原会话，依据用户决定继续。</td>\n</tr>\n</tbody></table>\n<p><a href=\"#chapter-delivery\">打开 App 委托</a></p>\n",
        "headings": [
          {
            "anchor": "事件与送达",
            "title": "事件与送达",
            "depth": 2
          },
          {
            "anchor": "同单回报可送到原会话同一轮任务图明确共用决定时才用一个答复",
            "title": "同单回报可送到原会话同一轮，任务图明确共用决定时才用一个答复",
            "depth": 3
          },
          {
            "anchor": "合并等待同一个决定的回报",
            "title": "合并等待同一个决定的回报",
            "depth": 2
          },
          {
            "anchor": "改图后逐项核对迟到的答复只用于仍对应原问题且可独立处理的工作",
            "title": "改图后逐项核对迟到的答复，只用于仍对应原问题且可独立处理的工作",
            "depth": 3
          },
          {
            "anchor": "查结果重试与继续处理",
            "title": "查结果、重试与继续处理",
            "depth": 3
          },
          {
            "anchor": "谁作决定",
            "title": "谁作决定",
            "depth": 2
          }
        ]
      },
      {
        "id": "资源调度与配置选择",
        "title": "资源调度与配置选择",
        "description": "哪些推理配置能接这项工作，选哪组会更早完成？",
        "source": "专题/资源调度与配置选择.md",
        "html": "<h1 id=\"资源调度与配置选择\">资源调度与配置选择</h1>\n<p>手册排版中，配置01和配置02都能写入组页正文。任务监视器该选哪一个？先按本单约定筛选，再在合格的配置之间比较预计完成时间。</p>\n<h2 id=\"先检查哪些配置可用再按策略排序\">先检查哪些配置可用，再按策略排序</h2>\n<ol>\n<li><strong>先核对授权和能力。</strong> <a href=\"#term/推理配置\">推理配置</a>列出 Agent 容器、账号、模型和推理档位，采用产品默认值的项目也应能辨认。核对本次材料是否允许交给它、任务需要的模型和工具是否可用。若要接回代理人会话，还要能恢复原对话和原版 Skill。</li>\n<li><strong>只考虑此刻能接手的配置。</strong> 账号报告额度用尽或主机暂时无法承载这次工作时，查其他获准的配置。全部暂不可用，就保留等待原因。</li>\n<li><strong>先用约定的优先次序，同一优先次序再比较耗时。</strong> 按本单策略，没有专门约定时用本机默认策略。同类工作的样本可比，比较预计排队时间加工作时间。样本不足或预计相同，按原先约定的配置顺序选。</li>\n</ol>\n<h2 id=\"能否同时开始工作\">能否同时开始工作</h2>\n<p>先看任务图。上游成果已经通过验收，图上约定的下一步是开发，任务监视器就检查开发能否开始。普通进展记在任务板上即可。只有用户发来消息、任务图要求代理人 Agent 验收，或出现需要它处理的任务事件时，才需要它工作。</p>\n<p>再看账号能否接受新的推理请求。两个正在运行的干活 Agent 可能有一个正在跑本地测试。账号能同时接受多少请求，以实际限制为准。</p>\n<h3 id=\"哪些工作需要等\">哪些工作需要等</h3>\n<ul>\n<li>两项工作都具备开工条件，获准的推理配置能同时服务两项，就让两项都开始。两份配置引用同一账号时，按同一账号实际受到的限制判断。</li>\n<li>账号明确返回暂时限制、主机确实无法再启动所需进程，或本机已达到事先设置的上限时，记录具体原因。某账号完成一个短任务，只说明那一次成功；不清楚它能同时处理多少个请求时，不填猜测的数字。达到本机设置的上限，也只说明这台机器会等待。</li>\n<li>只有确实有两项工作需要同一种资源、现在又只能开始其中一项，才用任务约定或本机已有的顺序安排。多个用户的干活 Agent 持续等待时，各用户轮流；同一用户有多单时各单轮流，单内依任务优先级安排。一条只需留在任务板上的进展不参与排序。</li>\n<li>主机容量不足时，检查已启用账号的现有进程能否承接。没有合适配置时，保留等待原因。账号进程的启停按<a href=\"#topic/%E8%BF%90%E8%A1%8C%E6%97%B6%E4%B8%8E%E4%BC%9A%E8%AF%9D%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F\">生命周期</a>管理。</li>\n</ul>\n<h3 id=\"等待决定的干活-agent-占用所需容量且没有替代配置时保存工作并释放占用\">等待决定的干活 Agent 占用所需容量且没有替代配置时，保存工作并释放占用</h3>\n<p>在 App 案例中，干活 Agent 05 回报历史记录的要求缺失。Cafe 服务把缺项送回原会话，代理人 Agent 问用户，干活 Agent 05 等答复。</p>\n<p>如果等待答复的干活 Agent 恰好占用了代理人 Agent 所需的容量，且其他配置都不可用，就先保存这项工作，安全解除相应占用，再让代理人 Agent 处理。旧工作是否已停止还有疑问时，先保留占用并核对。</p>\n<h2 id=\"怎样测耗时检查配置是否可用\">怎样测耗时、检查配置是否可用</h2>\n<table>\n<thead>\n<tr>\n<th>观察到什么</th>\n<th>哪些工作受影响，如何继续</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>某账号额度用完</td>\n<td>暂停该账号受限范围内的新工作。到可恢复时间再试，其他合格账号仍可接手。</td>\n</tr>\n<tr>\n<td>账号暂时限制新请求</td>\n<td>按账号实际返回的原因和重试时间再判断；若明确是同时发出的请求过多，等已有请求结束后再试。登录失效则需重新授权。</td>\n</tr>\n<tr>\n<td>首次输出慢或一直没有输出</td>\n<td>分开看排队、启动、模型输出、工具耗时和完成时间。容器不提供中间输出时该项记为未知。结合相近的真实任务和短任务试跑判断。</td>\n</tr>\n</tbody></table>\n<p>可以定期检查或按失败原因在合适的时间再查。五分钟是可试用的间隔。已经知道账号何时恢复，就在适当时间复查。记录实际配置和耗时，是为了让后来同类任务能据此选择。</p>\n<h2 id=\"配置均获准当前可用且优先次序相同时选预计最早完成的配置\">配置均获准、当前可用且优先次序相同时，选预计最早完成的配置</h2>\n<p>手册排版允许两组配置，优先次序相同，同类工作也都有样本。配置01预计排队 2 秒、工作 48 秒，合计 50 秒。配置02预计排队 4 秒、工作 37 秒，合计 41 秒。用户希望早点交出两页正文，任务监视器选配置02。</p>\n<p>只改一个条件。假如这份材料只获准交给配置01，即使配置02仍预计早 9 秒完成，能接这项工作的仍只有配置01。若关心的是多久能看到第一个字，要另看首次可见输出的记录。<a href=\"#handoff-change\">手册排版</a></p>\n<h2 id=\"配置都不可用时保留已做材料确认旧工作退出且获准配置恢复后再接续\">配置都不可用时保留已做材料，确认旧工作退出且获准配置恢复后再接续</h2>\n<p>干活 Agent 23 写完提纲后，codex2 额度耗尽，codex3 暂时限流，codex4 授权失效。原工作退出，任务板保留提纲位置和等待原因。codex3 试跑通过时，任务图已允许用配置02续写，任务监视器直接把提纲和清单交给干活 Agent 24。它交出文档后才轮到代理人 Agent 验收。Cafe 核对配置02能接回原会话和 Skill，把验收请求送给它。账号能跑短任务、能接手续写、能接回原会话，这三件事各有依据。<a href=\"#handoff-quota\">值班说明</a></p>\n",
        "headings": [
          {
            "anchor": "先检查哪些配置可用再按策略排序",
            "title": "先检查哪些配置可用，再按策略排序",
            "depth": 2
          },
          {
            "anchor": "能否同时开始工作",
            "title": "能否同时开始工作",
            "depth": 2
          },
          {
            "anchor": "哪些工作需要等",
            "title": "哪些工作需要等",
            "depth": 3
          },
          {
            "anchor": "等待决定的干活-agent-占用所需容量且没有替代配置时保存工作并释放占用",
            "title": "等待决定的干活 Agent 占用所需容量且没有替代配置时，保存工作并释放占用",
            "depth": 3
          },
          {
            "anchor": "怎样测耗时检查配置是否可用",
            "title": "怎样测耗时、检查配置是否可用",
            "depth": 2
          },
          {
            "anchor": "配置均获准当前可用且优先次序相同时选预计最早完成的配置",
            "title": "配置均获准、当前可用且优先次序相同时，选预计最早完成的配置",
            "depth": 2
          },
          {
            "anchor": "配置都不可用时保留已做材料确认旧工作退出且获准配置恢复后再接续",
            "title": "配置都不可用时保留已做材料，确认旧工作退出且获准配置恢复后再接续",
            "depth": 2
          }
        ]
      }
    ]
  },
  {
    "title": "运行与交付",
    "topics": [
      {
        "id": "一体机目录规划",
        "title": "一体机目录规划",
        "description": "程序、配置、任务数据和会话放在哪，重启与升级时哪些内容要保留？",
        "source": "专题/一体机目录规划.md",
        "html": "<h1 id=\"一体机目录规划\">一体机目录规划</h1>\n<p>程序、配置、持久数据、工作区和运行时文件各有存放位置。下面是序章 Linux 主机的示例布局，实际安装路径以发布版本的说明为准。</p>\n<table>\n<thead>\n<tr>\n<th>示例目录</th>\n<th>放什么</th>\n<th>怎么处理</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><code>/opt/cafe</code></td>\n<td>Cafe 程序和随版本发布的资料</td>\n<td>随发布版本更新。旧会话需要的 Skill 版本仍须可取。</td>\n</tr>\n<tr>\n<td><code>/etc/cafe</code></td>\n<td>这台一体机的服务配置</td>\n<td>升级和恢复时保留。</td>\n</tr>\n<tr>\n<td><code>/srv/cafe/data</code></td>\n<td>本机任务、用户和会话的状态记录</td>\n<td>持久保存，并作为恢复一体机的依据。</td>\n</tr>\n<tr>\n<td><code>/srv/cafe/codex2</code> 等账号目录</td>\n<td>对应账号的 Codex 配置和凭据。案例从这里查找会话文件与归档</td>\n<td>接入账号时才建立。凭据限制访问，需接续的会话文件一并保留。</td>\n</tr>\n<tr>\n<td><code>/srv/cafe/work</code></td>\n<td>按委托和任务隔开的工作区</td>\n<td>在途工作保留所需材料，收尾时按授权清理。已提交成果可从外部代码库找回。</td>\n</tr>\n<tr>\n<td><code>/run/cafe</code></td>\n<td>进程用来接受本机连接的套接字</td>\n<td>服务启动后生成，重启后重新建立。</td>\n</tr>\n</tbody></table>\n<h2 id=\"安装阶段先查基础目录服务启动与账号接入分别确认\">安装阶段先查基础目录，服务启动与账号接入分别确认</h2>\n<p>序章 05 的终端检查只显示程序、配置、本机数据和工作区的目录。目录存在说明了布局。任务存储已初始化是安装动作的结果，服务能响应由下一步验证。进入账号配置环节时，再为用户批准接入的账号准备目录。会话目录和套接字如何用于实际探测，见<a href=\"#topic/%E8%BF%90%E8%A1%8C%E6%97%B6%E4%B8%8E%E4%BC%9A%E8%AF%9D%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F\">Agent 容器与会话生命周期</a>。</p>\n",
        "headings": [
          {
            "anchor": "安装阶段先查基础目录服务启动与账号接入分别确认",
            "title": "安装阶段先查基础目录，服务启动与账号接入分别确认",
            "depth": 2
          }
        ]
      },
      {
        "id": "运行时与会话生命周期",
        "title": "Agent 容器与会话生命周期",
        "description": "账号何时有进程，任务和代理人的会话何时归档或恢复？",
        "source": "专题/运行时与会话生命周期.md",
        "html": "<h1 id=\"agent-容器与会话生命周期\">Agent 容器与会话生命周期</h1>\n<p>Cafe 在数据库中保存预期。监视器按策略推导机器上应有的进程、会话和占用关系，探测现场，按账号和会话逐一比对。只有确认存在差异才纠正。动作发出后再探测，确认现场是否已经符合预期。</p>\n<p>左边直接展示数据库记录，每行注释写出由这条记录推导的预期。右边是探测命令和输出的示意，红行标出与预期不符的现场。<code>进程归属.json</code> 代表监视器本轮成功核对的完整账号进程清单。进程归属还有未查明的部分时，按待核对处理。</p>\n<h2 id=\"agent-容器进程的生命周期\">Agent 容器进程的生命周期</h2>\n<p>每个有效且已启用的 <a href=\"#term/Agent%20容器\">Agent 容器</a>账号对应一个独立进程。账号满足条件后，监视器启动进程。账号仍满足条件时，进程空闲也继续常驻，退出后由监视器补起。账号停用、移除或失效后，监视器安全结束现有占用并退出该进程。</p>\n<h3 id=\"有效账号已启用且确认没有进程时监视器为它补起一个进程\">有效账号已启用且确认没有进程时，监视器为它补起一个进程</h3>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">Agent 容器账号表</div><table>\n<thead>\n<tr>\n<th>账号标签</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>codex2</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 一个进程</span></td>\n</tr>\n<tr>\n<td>codex3</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 一个进程</span></td>\n</tr>\n<tr>\n<td>codex4</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 一个进程</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>jq -r &#39;.[] | [.account, .pid, .command] | join(&quot;  &quot;)&#39; 进程归属.json</span>\ncodex3  9531  codex\ncodex4  9540  codex\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>jq &#39;[.[] | select(.account == &quot;codex2&quot;)] | length&#39; 进程归属.json</span>\n<mark class=\"reality-diff\">! 0</mark></code></pre></div></div></div>\n<p><strong>监视器</strong> 本轮清单确认 codex2 有零个进程，给它补起一个。复查按账号统计，应为一个。</p>\n<h3 id=\"同一账号有两个进程且其中一个在工作时监视器保留它待另一进程释放占用后结束另一进程\">同一账号有两个进程且其中一个在工作时，监视器保留它，待另一进程释放占用后结束另一进程</h3>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">Agent 容器账号表</div><table>\n<thead>\n<tr>\n<th>账号标签</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>codex2</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 一个进程</span></td>\n</tr>\n<tr>\n<td>codex3</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 一个进程</span></td>\n</tr>\n<tr>\n<td>codex4</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 一个进程</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>jq -r &#39;.[] | [.account, .pid, .command] | join(&quot;  &quot;)&#39; 进程归属.json</span>\ncodex2  9527  codex\n<mark class=\"reality-diff\">! codex2  9530  codex</mark>\ncodex3  9531  codex\ncodex4  9540  codex</code></pre></div></div></div>\n<p><strong>监视器</strong> 保留正在工作的进程 9527，停止向 9530 分配会话。确认 9530 已释放全部占用后退出。复查 codex2 应只剩 9527。</p>\n<h3 id=\"账号停用后监视器先卸载其会话再结束该账号的进程\">账号停用后，监视器先卸载其会话，再结束该账号的进程</h3>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">Agent 容器账号表</div><table>\n<thead>\n<tr>\n<th>账号标签</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>codex2</td>\n<td>已停用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 零个进程</span></td>\n</tr>\n<tr>\n<td>codex3</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 一个进程</span></td>\n</tr>\n<tr>\n<td>codex4</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 一个进程</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>jq -r &#39;.[] | [.account, .pid, .command] | join(&quot;  &quot;)&#39; 进程归属.json</span>\n<mark class=\"reality-diff\">! codex2  9527  codex</mark>\ncodex3  9531  codex\ncodex4  9540  codex</code></pre></div></div></div>\n<p><strong>监视器</strong> 停止分配，保存并卸载进程里的会话，再结束进程。复查应没有属于该账号的进程，仍需工作的会话可重新分配。</p>\n<h3 id=\"没有加载会话账号进程也应常驻\">没有加载会话，账号进程也应常驻</h3>\n<p>本例中，三个账号的登录授权均已确认有效。</p>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">Agent 容器账号表</div><table>\n<thead>\n<tr>\n<th>账号标签</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>codex2</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 即使没有加载会话，也应有一个常驻进程</span></td>\n</tr>\n<tr>\n<td>codex3</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 一个进程</span></td>\n</tr>\n<tr>\n<td>codex4</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 一个进程</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>jq -r &#39;.[] | [.account, .pid, .command] | join(&quot;  &quot;)&#39; 进程归属.json</span>\ncodex2  9527  codex\ncodex3  9531  codex\ncodex4  9540  codex\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex2.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n&lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[],&quot;nextCursor&quot;:null}}</code></pre></div></div></div>\n<p><strong>监视器</strong> 现场显示 codex2 有一个进程（9527），会话加载列表为空。账号仍有效且启用，保留 9527 继续常驻。</p>\n<h2 id=\"会话的生命周期\">会话的生命周期</h2>\n<ul>\n<li>每个最小粒度任务对应一个会话，由处理该任务的<a href=\"#term/干活%20Agent\">干活 Agent</a>使用。任务状态决定会话应继续工作、等待还是结束。任务结束时，监视器解除会话占用、卸载会话，并归档会话文件。</li>\n<li>一个<a href=\"#term/代理人%20Agent\">代理人 Agent</a>对应一个<a href=\"#term/代理人会话\">代理人会话</a>。代理人状态决定会话是否可用。用户账号停用时，监视器解除占用、卸载并归档会话。同一账号重新启用后，代理人可以从归档恢复原会话。</li>\n</ul>\n<p>会话在数据库中有自己的状态记录，对应一份持久保存的会话文件。需要工作时，由<a href=\"#topic/%E8%B5%84%E6%BA%90%E8%B0%83%E5%BA%A6%E4%B8%8E%E9%85%8D%E7%BD%AE%E9%80%89%E6%8B%A9\">资源调度与配置选择</a>决定哪个进程承接。会话的占用是独占的，监视器确认旧占用已经结束后才允许另一进程承接。实际进程及占用关系保存在内存中，监视器重启后从现场重新探测，再继续纠正差异。接手后首次推理需要的 Skill 和材料，见<a href=\"#topic/Agent%E5%90%AF%E5%8A%A8%E4%B8%8E%E4%B8%8A%E4%B8%8B%E6%96%87%E5%8A%A0%E8%BD%BD\">Agent 启动与上下文加载</a>。</p>\n<h3 id=\"codex-的两种探测\">Codex 的两种探测</h3>\n<ul>\n<li><strong>查看磁盘文件。</strong> 按会话 ID 在该会话的持久化目录找 Codex 的 <code>rollout-…-会话ID.jsonl</code>。默认目录是 <code>CODEX_HOME/sessions/YYYY/MM/DD</code>，Codex 自己归档的文件可以在 <code>CODEX_HOME/archived_sessions</code> 找到。验证文件归属时，核对 JSONL 里的 <code>session_meta.payload.id</code>。示例里的 <code>$home2</code>、<code>$home3</code>、<code>$home4</code> 是相应进程的 <code>CODEX_HOME</code>，<code>$id</code> 是本例要核对的原会话 ID。</li>\n<li><strong>查看实际占用。</strong> 向每个已运行的 <code>codex app-server</code> 发 <code>thread/loaded/list</code>，查这个进程内存里的会话 ID。查询有分页，查完整后才能确认某条会话不在列表中。<code>thread/read</code> 可以进一步看到 <code>active</code>、<code>idle</code> 或 <code>notLoaded</code> 等状态，查询本身不会把会话加载进去。Cafe 把「已加载」视为占用。一轮完成、状态变成 <code>idle</code> 后，仍须等会话卸载才可交给另一进程。</li>\n<li><strong>解除占用。</strong> 由订阅会话的连接调用 <code>thread/unsubscribe</code>。返回成功表示这条连接已退订。最后一个订阅者离开且会话空闲后，Codex 经过一段等待再卸载。监视器通过原进程的已加载列表确认释放，或核对原进程已退出。</li>\n</ul>\n<p>示例进程由 <code>codex app-server --listen unix:///run/cafe/codex2.sock</code> 启动。终端用 <code>wscat</code> 连接。每次连接先发送 <code>initialize</code>，收到响应后发 <code>initialized</code>，下面从查询请求开始显示。输出沿用真实响应结构，<code>thread/read</code> 只摘出会话 ID 和状态。<a href=\"https://developers.openai.com/codex/app-server/\">Codex App Server 接口说明</a></p>\n<h3 id=\"新任务先由-codex-创建会话并发起首轮监视器再按会话-id-核对历史是否落盘\">新任务先由 Codex 创建会话并发起首轮，监视器再按会话 ID 核对历史是否落盘</h3>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">任务表</div><table>\n<thead>\n<tr>\n<th>任务编号</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>建模</td>\n<td>可开始 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 开工后会话历史落盘</span></td>\n</tr>\n<tr>\n<td>动线</td>\n<td>受阻 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 保留原会话文件</span></td>\n</tr>\n<tr>\n<td>服务设计</td>\n<td>受阻 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 保留原会话文件</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>find -L &quot;$home3/sessions&quot; &quot;$home4/sessions&quot; -type f -name &#39;rollout-*.jsonl&#39;</span>\n/srv/cafe/codex3/sessions/2026/12/02/rollout-2026-12-02T23-12-19-01a23750-4d72-7f51-a194-a4c9a7637567.jsonl\n/srv/cafe/codex4/sessions/2026/12/02/rollout-2026-12-02T23-12-18-01a23750-4a62-7ff3-9485-5dbf7ced4f68.jsonl\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>find -L &quot;$home2&quot; -path &#39;*/sessions/*&#39; -name &#39;rollout-*.jsonl&#39; -type f | wc -l</span>\n0</code></pre></div></div></div>\n<p><strong>监视器</strong> 正常开始任务。通过 Codex 创建会话并发起首轮，等历史落盘后按会话 ID 复查。Codex 刚返回会话 ID 时，文件尚未生成属于正常情况。</p>\n<h3 id=\"确认各进程都未加载原会话且磁盘历史可读后选定的进程可以接续原会话\">确认各进程都未加载原会话且磁盘历史可读后，选定的进程可以接续原会话</h3>\n<p>监视器从建模任务对应的会话状态记录取到原会话 ID。本轮先核对三个账号的进程，再分别查询它们的会话加载列表。</p>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">任务表</div><table>\n<thead>\n<tr>\n<th>任务编号</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>建模</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 新进程接续原会话</span></td>\n</tr>\n<tr>\n<td>动线</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 codex3 承接</span></td>\n</tr>\n<tr>\n<td>服务设计</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 codex4 承接</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>jq -r &#39;.[] | [.account, .pid] | join(&quot;  &quot;)&#39; 进程归属.json</span>\ncodex2  9601\ncodex3  9531\ncodex4  9540\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>id=01a237d2-5622-7b31-8bd6-d0c8f34aaba1</span>\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex2.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n<mark class=\"reality-diff\">! &lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[],&quot;nextCursor&quot;:null}}</mark>\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex3.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n&lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a23750-4d72-7f51-a194-a4c9a7637567&quot;],&quot;nextCursor&quot;:null}}\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex4.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n&lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a23750-4a62-7ff3-9485-5dbf7ced4f68&quot;],&quot;nextCursor&quot;:null}}\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>f=$(find -L &quot;$home2/sessions&quot; -type f -name &quot;rollout-*-$id.jsonl&quot; -print -quit)</span>\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>printf &#39;%s\\n&#39; &quot;$f&quot;</span>\n/srv/cafe/codex2/sessions/2026/12/03/rollout-2026-12-03T01-34-21-01a237d2-5622-7b31-8bd6-d0c8f34aaba1.jsonl\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>jq -c &#39;select(.type == &quot;session_meta&quot;) | {type,id:.payload.id}&#39; &quot;$f&quot;</span>\n{&quot;type&quot;:&quot;session_meta&quot;,&quot;id&quot;:&quot;01a237d2-5622-7b31-8bd6-d0c8f34aaba1&quot;}</code></pre></div></div></div>\n<p><strong>监视器</strong> 三个进程均未加载建模的会话 ID，磁盘文件中的 ID 也已核对。让选定的进程按原 ID 接续，复查它已加载该会话且能读到原历史。codex2 已有进程，保持一个。</p>\n<h3 id=\"会话需要换进程时监视器确认旧进程已卸载原会话才允许新进程接手\">会话需要换进程时，监视器确认旧进程已卸载原会话，才允许新进程接手</h3>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">任务表</div><table>\n<thead>\n<tr>\n<th>任务编号</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>建模</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 分配给 codex3</span></td>\n</tr>\n<tr>\n<td>动线</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 codex3 承接</span></td>\n</tr>\n<tr>\n<td>服务设计</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 codex4 承接</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex2.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n<mark class=\"reality-diff\">! &lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a237d2-5622-7b31-8bd6-d0c8f34aaba1&quot;],&quot;nextCursor&quot;:null}}</mark>\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex3.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n&lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a23750-4d72-7f51-a194-a4c9a7637567&quot;],&quot;nextCursor&quot;:null}}\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex4.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n&lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a23750-4a62-7ff3-9485-5dbf7ced4f68&quot;],&quot;nextCursor&quot;:null}}</code></pre></div></div></div>\n<p><strong>监视器</strong> 策略本次选的是 codex3。先结束这条会话的当前轮次，再由订阅它的连接退订。确认原 ID 已从旧进程的加载列表消失后，让 codex3 加载原会话。复查 codex3 的列表会多出原 ID，原进程的列表里仍没有它。</p>\n<h3 id=\"策略要求受阻任务释放占用时监视器卸载会话并保留磁盘历史\">策略要求受阻任务释放占用时，监视器卸载会话并保留磁盘历史</h3>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">任务表</div><table>\n<thead>\n<tr>\n<th>任务编号</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>建模</td>\n<td>受阻 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 保存会话，释放占用</span></td>\n</tr>\n<tr>\n<td>动线</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 codex3 承接</span></td>\n</tr>\n<tr>\n<td>服务设计</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 codex4 承接</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex2.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n<mark class=\"reality-diff\">! &lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a237d2-5622-7b31-8bd6-d0c8f34aaba1&quot;],&quot;nextCursor&quot;:null}}</mark>\n&gt; {&quot;id&quot;:3,&quot;method&quot;:&quot;thread/read&quot;,&quot;params&quot;:{&quot;threadId&quot;:&quot;01a237d2-5622-7b31-8bd6-d0c8f34aaba1&quot;}}\n&lt; {&quot;id&quot;:3,&quot;result&quot;:{&quot;thread&quot;:{&quot;id&quot;:&quot;01a237d2-5622-7b31-8bd6-d0c8f34aaba1&quot;,&quot;status&quot;:{&quot;type&quot;:&quot;idle&quot;}}}}\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex3.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n&lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a23750-4d72-7f51-a194-a4c9a7637567&quot;],&quot;nextCursor&quot;:null}}\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex4.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n&lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a23750-4a62-7ff3-9485-5dbf7ced4f68&quot;],&quot;nextCursor&quot;:null}}</code></pre></div></div></div>\n<p><strong>监视器</strong> 原会话已空闲，但仍加载在进程里。由原订阅连接解除订阅并等到卸载，复查已加载列表中没有原 ID，磁盘仍能找到历史，账号进程继续常驻。</p>\n<h3 id=\"同一会话被两个进程加载时先恢复单一占用并核对原历史再继续工作\">同一会话被两个进程加载时，先恢复单一占用并核对原历史，再继续工作</h3>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">任务表</div><table>\n<thead>\n<tr>\n<th>任务编号</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>建模</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 由 codex2 独占</span></td>\n</tr>\n<tr>\n<td>动线</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 codex3 承接</span></td>\n</tr>\n<tr>\n<td>服务设计</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 codex4 承接</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex2.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n&lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a237d2-5622-7b31-8bd6-d0c8f34aaba1&quot;],&quot;nextCursor&quot;:null}}\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex3.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n<mark class=\"reality-diff\">! &lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a23750-4d72-7f51-a194-a4c9a7637567&quot;,&quot;01a237d2-5622-7b31-8bd6-d0c8f34aaba1&quot;],&quot;nextCursor&quot;:null}}</mark>\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex4.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n&lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a23750-4a62-7ff3-9485-5dbf7ced4f68&quot;],&quot;nextCursor&quot;:null}}</code></pre></div></div></div>\n<p><strong>监视器</strong> 同一个会话 ID 出现在两个进程的列表里。暂停给它分配新工作，结束重叠占用并核对原文件。待现场只剩一个获准的占用、原历史可读后，再让它继续工作。</p>\n<h3 id=\"任务已结束但会话仍在运行时监视器先结束轮次并卸载会话再归档\">任务已结束但会话仍在运行时，监视器先结束轮次并卸载会话，再归档</h3>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">任务表</div><table>\n<thead>\n<tr>\n<th>任务编号</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>建模</td>\n<td>通过 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 卸载并归档</span></td>\n</tr>\n<tr>\n<td>动线</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 codex3 承接</span></td>\n</tr>\n<tr>\n<td>服务设计</td>\n<td>运行中 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 codex4 承接</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex2.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n<mark class=\"reality-diff\">! &lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a237d2-5622-7b31-8bd6-d0c8f34aaba1&quot;],&quot;nextCursor&quot;:null}}</mark>\n&gt; {&quot;id&quot;:3,&quot;method&quot;:&quot;thread/read&quot;,&quot;params&quot;:{&quot;threadId&quot;:&quot;01a237d2-5622-7b31-8bd6-d0c8f34aaba1&quot;}}\n&lt; {&quot;id&quot;:3,&quot;result&quot;:{&quot;thread&quot;:{&quot;id&quot;:&quot;01a237d2-5622-7b31-8bd6-d0c8f34aaba1&quot;,&quot;status&quot;:{&quot;type&quot;:&quot;active&quot;,&quot;activeFlags&quot;:[]}}}}\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex3.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n&lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a23750-4d72-7f51-a194-a4c9a7637567&quot;],&quot;nextCursor&quot;:null}}\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>wscat -c ws+unix:///run/cafe/codex4.sock</span>\n&gt; {&quot;id&quot;:2,&quot;method&quot;:&quot;thread/loaded/list&quot;,&quot;params&quot;:{}}\n&lt; {&quot;id&quot;:2,&quot;result&quot;:{&quot;data&quot;:[&quot;01a23750-4a62-7ff3-9485-5dbf7ced4f68&quot;],&quot;nextCursor&quot;:null}}</code></pre></div></div></div>\n<p><strong>监视器</strong> 先结束原轮次并确认退出，再解除订阅并等会话卸载。之后归档原文件，复查已加载列表中没有原 ID，归档目录中有原会话文件。用户账号停用时，同样停止代理人会话并归档。</p>\n<h3 id=\"用户账号重新启用后cafe-从归档恢复原代理人会话有工作时再分配进程\">用户账号重新启用后，Cafe 从归档恢复原代理人会话，有工作时再分配进程</h3>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">用户账号表</div><table>\n<thead>\n<tr>\n<th>登录名</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>user01</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 恢复原会话</span></td>\n</tr>\n<tr>\n<td>user02</td>\n<td>已停用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 保留归档</span></td>\n</tr>\n<tr>\n<td>user03</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 原会话历史可读</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>find -L &quot;$home2/archived_sessions&quot; &quot;$home3/archived_sessions&quot; &quot;$home4/sessions&quot; -type f -name &quot;rollout-*.jsonl&quot;</span>\n<mark class=\"reality-diff\">! /srv/cafe/codex2/archived_sessions/rollout-2026-12-03T01-39-02-01a237e3-2d30-7dd0-a703-50928a13b640.jsonl</mark>\n/srv/cafe/codex3/archived_sessions/rollout-2026-12-03T01-39-03-01a237e3-2d31-7dd0-a703-50928a13b641.jsonl\n/srv/cafe/codex4/sessions/2026/12/03/rollout-2026-12-03T01-39-04-01a237e3-2d32-7dd0-a703-50928a13b642.jsonl</code></pre></div></div></div>\n<p><strong>监视器</strong> 恢复原会话文件，复查原 ID 对应的文件已回到 sessions。有工作时再由资源分配策略选择进程接续。</p>\n<h3 id=\"核对活动目录和归档仍找不到原历史时保留原会话身份并报告缺失\">核对活动目录和归档仍找不到原历史时，保留原会话身份并报告缺失</h3>\n<div class=\"lifecycle-check\"><div class=\"lifecycle-expectation\"><div class=\"lifecycle-label\">用户账号表</div><table>\n<thead>\n<tr>\n<th>登录名</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>user01</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 原会话历史可读</span></td>\n</tr>\n<tr>\n<td>user02</td>\n<td>已停用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 保留归档</span></td>\n</tr>\n<tr>\n<td>user03</td>\n<td>已启用 <span class=\"lifecycle-row-note\" role=\"note\"><span aria-hidden=\"true\">↳</span> 预期 原会话历史可读</span></td>\n</tr>\n</tbody></table>\n</div><div class=\"lifecycle-reality\"><div class=\"lifecycle-label\">现场 · 终端</div><div class=\"terminal-transcript\"><pre><code><span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>find -L &quot;$home3/archived_sessions&quot; &quot;$home4/sessions&quot; -type f -name &quot;rollout-*.jsonl&quot;</span>\n/srv/cafe/codex3/archived_sessions/rollout-2026-12-03T01-39-03-01a237e3-2d31-7dd0-a703-50928a13b641.jsonl\n/srv/cafe/codex4/sessions/2026/12/03/rollout-2026-12-03T01-39-04-01a237e3-2d32-7dd0-a703-50928a13b642.jsonl\n<span class=\"terminal-command\"><span class=\"terminal-prompt\">$ </span>hits=$(find -L &quot;$home2&quot; -type f -name &quot;rollout-*-$id.jsonl&quot;) &amp;&amp; echo &quot;${hits:-没有匹配的会话文件}&quot;</span>\n<mark class=\"reality-diff\">! 没有匹配的会话文件</mark></code></pre></div></div></div>\n<p><strong>监视器</strong> 确认已探测获准保存这条会话的目录。如果找不到原历史，保留原会话身份并报告缺失，等待找回。</p>\n<p>探测结果不明时，监视器记录还需核对的事实并再次探测。启动请求已发出但进程状态还不明时，先核对它是否已经启动。旧进程是否已释放会话还不明时，先保留已有占用，暂停交给新进程。每次探测都与当时的预期重新比较。确认两者一致后，保持现状。</p>\n",
        "headings": [
          {
            "anchor": "agent-容器进程的生命周期",
            "title": "Agent 容器进程的生命周期",
            "depth": 2
          },
          {
            "anchor": "有效账号已启用且确认没有进程时监视器为它补起一个进程",
            "title": "有效账号已启用且确认没有进程时，监视器为它补起一个进程",
            "depth": 3
          },
          {
            "anchor": "同一账号有两个进程且其中一个在工作时监视器保留它待另一进程释放占用后结束另一进程",
            "title": "同一账号有两个进程且其中一个在工作时，监视器保留它，待另一进程释放占用后结束另一进程",
            "depth": 3
          },
          {
            "anchor": "账号停用后监视器先卸载其会话再结束该账号的进程",
            "title": "账号停用后，监视器先卸载其会话，再结束该账号的进程",
            "depth": 3
          },
          {
            "anchor": "没有加载会话账号进程也应常驻",
            "title": "没有加载会话，账号进程也应常驻",
            "depth": 3
          },
          {
            "anchor": "会话的生命周期",
            "title": "会话的生命周期",
            "depth": 2
          },
          {
            "anchor": "codex-的两种探测",
            "title": "Codex 的两种探测",
            "depth": 3
          },
          {
            "anchor": "新任务先由-codex-创建会话并发起首轮监视器再按会话-id-核对历史是否落盘",
            "title": "新任务先由 Codex 创建会话并发起首轮，监视器再按会话 ID 核对历史是否落盘",
            "depth": 3
          },
          {
            "anchor": "确认各进程都未加载原会话且磁盘历史可读后选定的进程可以接续原会话",
            "title": "确认各进程都未加载原会话且磁盘历史可读后，选定的进程可以接续原会话",
            "depth": 3
          },
          {
            "anchor": "会话需要换进程时监视器确认旧进程已卸载原会话才允许新进程接手",
            "title": "会话需要换进程时，监视器确认旧进程已卸载原会话，才允许新进程接手",
            "depth": 3
          },
          {
            "anchor": "策略要求受阻任务释放占用时监视器卸载会话并保留磁盘历史",
            "title": "策略要求受阻任务释放占用时，监视器卸载会话并保留磁盘历史",
            "depth": 3
          },
          {
            "anchor": "同一会话被两个进程加载时先恢复单一占用并核对原历史再继续工作",
            "title": "同一会话被两个进程加载时，先恢复单一占用并核对原历史，再继续工作",
            "depth": 3
          },
          {
            "anchor": "任务已结束但会话仍在运行时监视器先结束轮次并卸载会话再归档",
            "title": "任务已结束但会话仍在运行时，监视器先结束轮次并卸载会话，再归档",
            "depth": 3
          },
          {
            "anchor": "用户账号重新启用后cafe-从归档恢复原代理人会话有工作时再分配进程",
            "title": "用户账号重新启用后，Cafe 从归档恢复原代理人会话，有工作时再分配进程",
            "depth": 3
          },
          {
            "anchor": "核对活动目录和归档仍找不到原历史时保留原会话身份并报告缺失",
            "title": "核对活动目录和归档仍找不到原历史时，保留原会话身份并报告缺失",
            "depth": 3
          }
        ]
      },
      {
        "id": "Git权限与交付",
        "title": "Git 权限与交付",
        "description": "谁可以写哪个分支，推送回报丢失还能交什么？",
        "source": "专题/Git权限与交付.md",
        "html": "<h1 id=\"git-权限与交付\">Git 权限与交付</h1>\n<p>App 从空仓库做到体验版，经历了三个不同时刻：干活 Agent 把集成提交推上分支，验收者在这笔提交上复验，用户在自己的会话收到了体验版。回报如果丢在其中任何一步，另外两步都有各自的证据可查。</p>\n<h2 id=\"谁可写哪一处\">谁可写哪一处</h2>\n<p>用户委托时确定仓库、可写的目标、交付方式和可做的清理。开发的干活 Agent 只写自己的工作分支；集成的干活 Agent 从已验收的提交集成到指定分支；负责验收的人或 Agent 只需取得受验提交及复验所需的材料。允许交付体验版不会自动授予合入主线、公开发布或删除分支的权限。</p>\n<p>两单即使各有工作区，写到同一仓库的同一分支仍会相互影响。写入时要核对由谁获准写、目前轮到哪次运行、分支是否仍在预期位置。同一时刻只允许已获准的一方写入。旧运行结束或授权收回后，即便它较晚送回推送请求，也不能凭旧资格覆盖后来的修改。</p>\n<h2 id=\"推送核对和收尾\">推送、核对和收尾</h2>\n<ol>\n<li><strong>准备要写的提交。</strong> 干活 Agent 21 取后端及四个页面的指定提交，记录五笔完整 SHA 及集成所得的提交 e52a907（此处简写）。写入前核对本次授权、仓库、目标分支、预期分支头或预期尚不存在，以及要写的完整提交。</li>\n<li><strong>向获准的分支推送。</strong> 干活 Agent 21 把这笔提交推到 <code>delivery/consult-app</code>。重启支线里，回报到达前主机重启。任务监视器重读指定分支，按下表决定能确认什么。</li>\n<li><strong>对确定的提交验收并交付。</strong> 确认远端是 e52a907，监视器逐一核对五笔输入是否都在其历史中。干活 Agent 22 再对这一版做整体验收。通过后，代理人 Agent 将体验版和复验步骤送到约定会话。分支已经更新、软件通过验收、附件已经送达可以分别查询。</li>\n<li><strong>按本单约定签收、清理。</strong> 用户确认收到并复验的是 e52a907。任务监视器按授权逐条检查工作分支。四条仍在已经集成的位置，可以清理。列表页分支已从 a41e730 推进到 f40cd19，便保留它并说明原因。<a href=\"#chapter-delivery\">App 委托</a></li>\n</ol>\n<table>\n<thead>\n<tr>\n<th>重新查看远端时看见什么</th>\n<th>可以据此做什么</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>读取成功，分支不存在，或仍指向预期的旧提交</td>\n<td>尚未发出写入，或先前写入已确认未生效，且当前仍有权写时，可以按原条件创建或更新。先前写入结果不明则保留待核对。</td>\n</tr>\n<tr>\n<td>指向已登记要推送的完整提交</td>\n<td>核对仓库、分支、本次工作和内容后，记下该提交已到指定位置。完成回报丢失也能据此继续检查。若取消已生效，保留已发生的外部事实。</td>\n</tr>\n<tr>\n<td>无法读远端</td>\n<td>保留待核对及原因。不能由读取失败推断分支尚不存在。</td>\n</tr>\n<tr>\n<td>分支有了别的提交，或已确认推送成功的分支后来消失</td>\n<td>写入的前提变了。保留预期和实况，暂停在这一分支自动写入和清理。托管服务无法在写入时保证约定条件时，同样交给有权者处理。</td>\n</tr>\n</tbody></table>\n<h3 id=\"分支推进后仍含已验收提交时推送结果和附件送达仍须各自核对\">分支推进后仍含已验收提交时，推送结果和附件送达仍须各自核对</h3>\n<p>Cafe 准备把已验收提交 A 写到交付分支。重启后发现分支指向 B，历史里包含 A。读者此时能确认三件事中的哪一件？</p>\n<ol>\n<li><strong>A 是否验过</strong>可以从本单的验收记录确认。</li>\n<li><strong>本次分支更新是否成功</strong>仍待核对。B 包含 A，并不能证明是谁在何时把 A 写到了这个分支。</li>\n<li><strong>用户收到什么</strong>要查约定渠道的送达记录。若授权允许发附件、仍可取回原样的 A 且原验收适用，有权的代理人 Agent 确认后可发 A。若约定要求分支指向 A，先满足或变更该约定；要改交 B，则另验 B 并核对授权。</li>\n</ol>\n<p><a href=\"#topic/%E6%81%A2%E5%A4%8D%E5%8F%96%E6%B6%88%E4%B8%8E%E6%94%B6%E5%B0%BE\">恢复、取消与收尾</a></p>\n",
        "headings": [
          {
            "anchor": "谁可写哪一处",
            "title": "谁可写哪一处",
            "depth": 2
          },
          {
            "anchor": "推送核对和收尾",
            "title": "推送、核对和收尾",
            "depth": 2
          },
          {
            "anchor": "分支推进后仍含已验收提交时推送结果和附件送达仍须各自核对",
            "title": "分支推进后仍含已验收提交时，推送结果和附件送达仍须各自核对",
            "depth": 3
          }
        ]
      },
      {
        "id": "恢复取消与收尾",
        "title": "恢复、取消与收尾",
        "description": "重启从哪继续，取消怎样生效，交付后何时能结束整单？",
        "source": "专题/恢复取消与收尾.md",
        "html": "<h1 id=\"恢复取消与收尾\">恢复、取消与收尾</h1>\n<p>用户问「这一单到底结束了吗」，Cafe 得说清三件事。成果到了哪里，是否还要用户确认，还有哪些属于这单的工作或外部操作没结束。这也决定了在中途断电或用户叫停时，可以从哪里接着处理。</p>\n<h2 id=\"重启后先核对任务和成果\">重启后先核对任务和成果</h2>\n<ol>\n<li><strong>Cafe 服务找回这单工作。</strong> 读取原任务板、所属会话、保存的输入和成果，找出哪些运行还没有结束、哪些外部操作已经发出却尚未核实。</li>\n<li><strong>任务监视器逐项核对。</strong> App 在集成推送之后重启。监视器核对旧工作和远端交付分支，发现远端正好是本单登记的提交。若归属不清或远端读不到，就保留原记录和待核对原因。</li>\n<li><strong>从第一件尚未证实的事情继续。</strong> 运行、输入、要求和授权都和原成果对得上，就沿用适用证据。App 已有提交，接着核对五笔输入，再验收体验版。若整台机器丢失，有备份就核对备份之后可能发生的事。只剩代码仓库时，尚缺的授权、送达或签收记录由代理人 Agent 找回或重新确认，必要时重新验收。<a href=\"#topic/%E8%BF%90%E8%A1%8C%E6%97%B6%E4%B8%8E%E4%BC%9A%E8%AF%9D%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F\">Agent 容器与会话生命周期</a> · <a href=\"#topic/Git%E6%9D%83%E9%99%90%E4%B8%8E%E4%BA%A4%E4%BB%98\">Git 权限与交付</a></li>\n</ol>\n<h2 id=\"取消和完成\">取消和完成</h2>\n<p>同事在原会话提出取消会议资料整理，并要求留下草稿。代理人 Agent 登记该单的取消决定；任务监视器04停止为该单安排新工作，请干活 Agent 26 保存已有草稿并退出。监视器确认它已经退出，草稿仍可由同事查看，才把总任务记为已取消。另一单的手册复核继续。<a href=\"#handoff-cancellation\">同时进行的两单</a></p>\n<p>同样一句“取消这单”，处理到哪一步取决于决定生效时工作已经走到了哪里。</p>\n<table>\n<thead>\n<tr>\n<th>用户叫停的时刻</th>\n<th>Cafe 如何回答</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>尚未把工作交给干活 Agent</td>\n<td>取消生效后，该单停止分配，也不再开始新的验收和交付。</td>\n</tr>\n<tr>\n<td>干活 Agent 仍在写，或一笔推送已经发出</td>\n<td>通知本单的干活 Agent 按授权保存并停止。旧回报只留历史；进程归属、已发出操作的结果未确认时，显示「取消中」和具体原因。核对完成，按授权保留或清理材料后才记已取消。</td>\n</tr>\n<tr>\n<td>附件已发出，但还不知道送达与否</td>\n<td>保留发送对象、版本及验收依据，核对这一次发送。结果未明时既不重发也不改交别的版本。确认未送达才按当前约定继续，已送达则保留事实。</td>\n</tr>\n<tr>\n<td>用户已收到成果</td>\n<td>可以依约停止剩余工作；不能从取消一单推导出撤回已交付成果的权限。是否提供撤回对外发布的能力，仍待产品决定。</td>\n</tr>\n</tbody></table>\n<p>同一时间有人申请改图、验收、交付或取消时，必须可查哪一项先成立。取消仅影响该总任务，也不会结束用户仍在使用的代理人会话。</p>\n<h3 id=\"成果发出后可调整独立的非必做工作已交付版本继续沿原约定核对\">成果发出后，可调整独立的非必做工作，已交付版本继续沿原约定核对</h3>\n<p>必做工作须能沿图通向交付节点。达到本单交付条件，就可以先发出已验收成果。单独标明的非必做工作可晚些结束。<strong>关闭整单</strong>要等约定的送达或签收条件满足、本单剩余工作有明确结果、占用已释放、该留或清理的材料都已按授权处理。</p>\n<p>假设 A 按计划 v2 验收并送达，另有与交付无关的格式比较 B 在等答复。在结束本单前，代理人 Agent 可以只改 B 形成 v3。A 的验收、送达和用户签收仍按 v2 查。要改 A 本身、它所依赖的工作、验收或交付约定，就另开委托。发出但尚未查明送达时，先核对送达结果。</p>\n<h3 id=\"可复用已有成果时继续下游缺少成果时按授权停止下游或交代理人决定\">可复用已有成果时继续下游，缺少成果时按授权停止下游或交代理人决定</h3>\n<p>停止 A 之后，查 B 具体需要哪份 A 成果。停止的仅是一次额外尝试，原有成果仍可用且获准供 B 使用，B 照常继续。如果 B 必须等待的新成果已不会产生，且授权也允许停止 B，则记录原因并一并停止；授权只覆盖 A 时，显示 B 缺什么，交给代理人 Agent 决定是否停止或调整计划。用户能查到 B 为什么还没结束、现在由谁决定下一步。</p>\n<h2 id=\"交付达到约定且剩余工作资源和材料均已收尾后监视器才结束整单\">交付达到约定且剩余工作、资源和材料均已收尾后，监视器才结束整单</h2>\n<p>两单都已验收并发出附件，能否现在关闭？App 约定用户签收，因此还要等用户确认收到同一版本。手册排版约定由代理人 Agent 验收并发回原会话，两份附件都已送达，剩余工作也已结束，就可以关闭。任务监视器随总任务结束，用户的代理人会话继续保留。<a href=\"#chapter-delivery\">App 委托</a> · <a href=\"#handoff-change\">手册排版</a></p>\n",
        "headings": [
          {
            "anchor": "重启后先核对任务和成果",
            "title": "重启后先核对任务和成果",
            "depth": 2
          },
          {
            "anchor": "取消和完成",
            "title": "取消和完成",
            "depth": 2
          },
          {
            "anchor": "成果发出后可调整独立的非必做工作已交付版本继续沿原约定核对",
            "title": "成果发出后，可调整独立的非必做工作，已交付版本继续沿原约定核对",
            "depth": 3
          },
          {
            "anchor": "可复用已有成果时继续下游缺少成果时按授权停止下游或交代理人决定",
            "title": "可复用已有成果时继续下游，缺少成果时按授权停止下游或交代理人决定",
            "depth": 3
          },
          {
            "anchor": "交付达到约定且剩余工作资源和材料均已收尾后监视器才结束整单",
            "title": "交付达到约定且剩余工作、资源和材料均已收尾后，监视器才结束整单",
            "depth": 2
          }
        ]
      },
      {
        "id": "多用户与任务隔离",
        "title": "多用户与任务隔离",
        "description": "两人共用一台主机和账号，一人取消会影响谁？",
        "source": "专题/多用户与任务隔离.md",
        "html": "<h1 id=\"多用户与任务隔离\">多用户与任务隔离</h1>\n<p>两位同事在同一台 Cafe 上用同一个推理账号工作。一人取消会议资料整理，另一人的手册复核应能继续。要做到这一点，Cafe 从开户到交付都得分得清三种归属。谁在使用 Cafe，当前对话属于谁，这次工作的材料和权限属于哪份委托。</p>\n<h2 id=\"身份和归属\">身份和归属</h2>\n<ul>\n<li><strong>登录决定进入谁的会话。</strong> <a href=\"#term/安装%20Agent\">安装 Agent</a>先确认人数和各自的登录名，Cafe 开户时为每人建一个代理人会话。用户通过各自的限时链接设置密码，在首页选自己的账号登录。首页可以显示同事的名字，对话和附件只在获准的会话中可见。Agent 容器使用的账号由推理配置另行授权。</li>\n<li><strong>委托决定本单能用哪些资料。</strong> 总任务属于提交的用户和原会话，任务图只引用本单节点。即使同一个用户在同一会话交了两单，要用另一单的私有材料也需单独核对授权。将某项流程给团队复用，另行确认共享内容。<a href=\"#topic/%E5%A7%94%E6%89%98%E4%B8%8E%E4%BB%BB%E5%8A%A1%E4%B8%8A%E4%B8%8B%E6%96%87/%E4%BB%8E%E5%B7%B2%E6%9C%89%E5%A7%94%E6%89%98%E6%8F%90%E7%82%BC%E5%9B%A2%E9%98%9F-sop\">委托与任务材料</a></li>\n<li><strong>从哪个入口进入，都核对同一份权限。</strong> 网页或 CLI 查询、干活 Agent 读取工作区、任务事件送入会话、用户下载附件，都要能追到其用户和委托。两单获准写同一仓库时各自使用自己的工作区；写入同一目标分支时，仍要核对谁有权写、分支当前指向何处。<a href=\"#topic/Git%E6%9D%83%E9%99%90%E4%B8%8E%E4%BA%A4%E4%BB%98\">Git 权限与交付</a></li>\n</ul>\n<h2 id=\"共享容量\">共享容量</h2>\n<p>每单有自己的任务监视器。两单使用同一台主机和同一账号，仍可各自开始工作。若主机暂时无法再起进程，或账号明确限制新的请求，受影响的任务才需要等。两份配置引用同一账号，也要遵守该账号实际受到的限制。<a href=\"#topic/%E8%B5%84%E6%BA%90%E8%B0%83%E5%BA%A6%E4%B8%8E%E9%85%8D%E7%BD%AE%E9%80%89%E6%8B%A9/%E5%93%AA%E4%BA%9B%E5%B7%A5%E4%BD%9C%E9%9C%80%E8%A6%81%E7%AD%89\">资源调度与配置选择</a></p>\n<p>若共用一个 Agent 容器进程，必须仍能隔开资料和回报，并能单独停止各自的工作。<a href=\"#topic/%E8%BF%90%E8%A1%8C%E6%97%B6%E4%B8%8E%E4%BC%9A%E8%AF%9D%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F\">Agent 容器与会话生命周期</a></p>\n<h2 id=\"共享推理账号时取消只影响本单成果仍按各自授权交付\">共享推理账号时，取消只影响本单，成果仍按各自授权交付</h2>\n<p>用户和同事都用配置01。用户的干活 Agent 25 复核手册，同事的干活 Agent 26 整理会议资料。同事取消自己的委托，仍能在代理人会话02中打开已保存的会议草稿；干活 Agent 25 继续，用户从代理人会话01收到手册复核结果。</p>\n<p>换成第一位用户去取<strong>同一份会议草稿</strong>，即使知道任务编号，也须另有访问授权。再把会话和材料都保留，只换两单使用的推理账号，草稿的归属照旧。<a href=\"#handoff-cancellation\">打开并行委托</a></p>\n",
        "headings": [
          {
            "anchor": "身份和归属",
            "title": "身份和归属",
            "depth": 2
          },
          {
            "anchor": "共享容量",
            "title": "共享容量",
            "depth": 2
          },
          {
            "anchor": "共享推理账号时取消只影响本单成果仍按各自授权交付",
            "title": "共享推理账号时，取消只影响本单，成果仍按各自授权交付",
            "depth": 2
          }
        ]
      },
      {
        "id": "运行观测与排障",
        "title": "查看运行情况与排查问题",
        "description": "工作没动，怎样区分在等材料、等账号还是已经在运行？",
        "source": "专题/运行观测与排障.md",
        "html": "<h1 id=\"查看运行情况与排查问题\">查看运行情况与排查问题</h1>\n<p>用户没看到后端修复完成，任务板还显示运行中。换账号、重新开发、继续验收，三种做法会给用户完全不同的结果。沿这一次运行往下查，查到哪一步缺证据，就停在哪里。</p>\n<h2 id=\"三个可查的视角\">三个可查的视角</h2>\n<ol>\n<li><strong>从任务图查这项工作能不能开始。</strong> 核对上游成果和验收结论。打印稿还缺入组页样式时，能指出等的是哪一份，排查到这里就有答案。</li>\n<li><strong>从任务状态查有没有交给谁。</strong> 后端修复已经交给干活 Agent 15，能查到运行15和所用的推理配置。另一项工作如果还在等可用账号，就报告等待原因。</li>\n<li><strong>沿同一次运行查最后一件能证实的事。</strong> 对照启动、可见输出、工具调用、提交、完成回报和退出的时间及错误。测试命令仍在运行，就能解释这段时间为什么没有新文字。容器没有给出某个时间，就把这一项标为未知。</li>\n</ol>\n<p>用户按委托查询状态、证据及接下来由谁处理。维护者按授权查看进程与服务错误。日常耗时样本进日志，影响任务且已经发生的事实记入任务事件表。用任务、运行及推理配置关联记录，凭据、原始需求和其他用户的材料仍按原权限保存。</p>\n<h2 id=\"旧工作已退出且远端提交与登记一致时沿用该提交补齐测试证据\">旧工作已退出且远端提交与登记一致时，沿用该提交补齐测试证据</h2>\n<p>运行15留下了准备推送的完整提交身份。完成回报没有到。任务监视器先核对旧工作已停止，再读取本次获准写的远端分支，看见它指向登记的提交（简写 8c7d4e1）。还缺的是这份修复在接口用例上的结果。于是运行16从该提交重跑用例，留下可复验的结果，前端工作才能依据任务图继续。</p>\n<p>如果远端此刻读不到，便只能报告「旧工作已停止，推送结果待核对」。强行重推和声称接手成功，都没有足够的依据。<a href=\"#chapter-delivery\">App 委托</a> · <a href=\"#topic/Git%E6%9D%83%E9%99%90%E4%B8%8E%E4%BA%A4%E4%BB%98\">Git 权限与交付</a> · <a href=\"#topic/%E6%81%A2%E5%A4%8D%E5%8F%96%E6%B6%88%E4%B8%8E%E6%94%B6%E5%B0%BE\">恢复、取消与收尾</a></p>\n<h2 id=\"一体机上线与更新\">一体机上线与更新</h2>\n<p>安装 Agent 交给用户的应当是经过试用的入口。能打开首页，只证明入口能访问；用两个账号分别进入各自的会话，才能检查归属。依次用准备启用的推理配置跑一项短工作，检查输出、回报与实际账号是否对应，可以确认这些配置在试跑时各完成过一次请求。要查同一账号能否同时接收两个请求，可在第一个尚未结束时发出第二个，分别记录何时被接受、是否被要求等待、最终各自得到什么结果。若只看得到发出时间和最终回复，只能确认两次请求都完成了；容器内部有没有排队仍然未知。一次试跑也无法给出这个账号的固定上限。序章演示这些目标行为，实际操作入口见<a href=\"../../使用/初始化执行机.md\">Cafe 主机安装手册</a>。</p>\n<p>更新常驻主机前，先暂停接新工作，等正在做的结束或交回可继续的材料，核对备份可恢复。更新后，从原用户会话、在途任务、实际可用的配置分别验证能否继续。需要退回旧程序时，先确认它能读取当前保存的数据。</p>\n",
        "headings": [
          {
            "anchor": "三个可查的视角",
            "title": "三个可查的视角",
            "depth": 2
          },
          {
            "anchor": "旧工作已退出且远端提交与登记一致时沿用该提交补齐测试证据",
            "title": "旧工作已退出且远端提交与登记一致时，沿用该提交补齐测试证据",
            "depth": 2
          },
          {
            "anchor": "一体机上线与更新",
            "title": "一体机上线与更新",
            "depth": 2
          }
        ]
      }
    ]
  },
  {
    "title": "文档维护",
    "topics": [
      {
        "id": "时间线设计与校验规则",
        "title": "时间线设计与校验规则",
        "description": "怎样检查每个动作的来由、效果，以及专题能否回答新的现场问题？",
        "source": "专题/时间线设计与校验规则.md",
        "html": "<h1 id=\"时间线设计与校验规则\">时间线设计与校验规则</h1>\n<p>时间线让读者沿一张任务图，看清每一步是谁做、依据什么、使什么发生了变化。专题负责回答换一个现场会怎样。下文保留形成这些约定的用户原话，并给出可以实际回放的例子。</p>\n<h2 id=\"案例数据与阅读入口\">案例数据与阅读入口</h2>\n<p><a href=\"#case\">设计 IDE</a>和直接阅读<a href=\"../数据/案例.js\">案例数据</a>的 Agent 使用同一份故事。先由 <code>stories.lines</code> 找到主线、分叉及返回位置，再沿 <code>chapters → phases → events</code> 读主体、动作和效果。重复用到的材料由 <code>sharedMaterials</code> 引用，页面稿对应 <code>views</code>。同一时点的并行动作可以并列展示。</p>\n<p>验分叉时要各走一遍。跳过重启支线，App 仍须能正常交付；走过支线，回到主线核对的仍须是原运行和同一笔提交。团队交接沿用主线的机器与会话，新委托各有自己的资料和授权。</p>\n<h2 id=\"1-一步写清一个主体做了什么\">1. 一步写清一个主体做了什么</h2>\n<blockquote>\n<p>每个timeline节点是一个主体采取了一个action出现一个效果之类的粒度</p>\n<p>主体是单例的可以直接用主名称，比如用户、代理人。有多实例的要加编号，比如worker01.</p>\n<p>worker启动的编号难道不应该说出来吗，这个编号的worker等会儿还要成为新的action主体吧</p>\n<p>开通cafe账号的时候就应该随之开通代理人会话了</p>\n</blockquote>\n<p><strong>意图</strong>　读者能沿编号认出究竟是谁做了什么，并知道接下来谁可以行动。</p>\n<p><strong>怎样检查</strong>　把「Cafe 一体机启动建模」拆到实际做事的主体。本单任务监视器为建模选用已登记的配置，启动干活 Agent 01，任务表登记当前运行。下一步才可以让干活 Agent 01 成为主体。多实例各用编号；不同主体用人类、Agent、工程三种样式。</p>\n<p>用户在网页选账号、设密或登录，一次操作及其返回放在一个动作里。开户时创建账号与专属会话；首次消息到达时，再展示实际使用的进程。两者生命周期不同。</p>\n<h2 id=\"2-对象先出现再被引用更新或删除\">2. 对象先出现，再被引用、更新或删除</h2>\n<blockquote>\n<p>table里的任何row，不能凭空出现，必须以前有过create，才有后来的update</p>\n<p>配置01，是什么时候create的，没看到。</p>\n<p>这种只产生事件却无数据或状态变化的很明显都是异常吧。</p>\n</blockquote>\n<p><strong>意图</strong>　每个具名对象有出生点。读者知道它上次是什么样，才看得懂这次改了什么。</p>\n<p><strong>怎样检查</strong>　从更新向前查同一个对象的创建及最后已知值。表行按身份核对，文件按所在位置和路径核对，来自外部的输入交代首次取得之处。配置01应先登记后使用。任务图中的建模在编图时已有名字，稍后受理才写入任务表。实例链接要回到它首次明确出现的位置。</p>\n<p>只新增任务事件时，问这次发生了什么此前没有的事实、后面谁要读取。干活 Agent 报告一项缺失的要求就是新事实；已经选定推理配置的动作还应展示该次工作实际选用了什么。当前任务和验收状态直接更新对应状态表，过去发生的事件保留。</p>\n<h2 id=\"3-工程动作有上游留下的可读依据\">3. 工程动作有上游留下的可读依据</h2>\n<blockquote>\n<p>所有工程驱动的工作，都应该有上游留下的形式化材料支撑</p>\n<p>这种动态是依靠上游产生的形式化结果进行工程算账，还是交给代理人让有思想的agent来完成动态变更。</p>\n<p>在议题确定之前，这个形式化依据显得越俎代庖了。</p>\n</blockquote>\n<p><strong>意图</strong>　工程可以依据上游已经写清的事实重复判断，理解需求和评估质量交给图中获准做决定的人或 Agent。</p>\n<p><strong>怎样检查</strong>　遮住工程动作的结论，看读者能否从上游材料独立算出同一结果。已验收的页面清单有四个不同标识，可以展开四项设计；仅凭 PRD 中提过历史页，监视器无法推算应该启动几页。后者需要代理人 Agent 编图或上游交出正式清单。正文和效果已经交代依据时，无须再添一块「形式化依据」。</p>\n<h3 id=\"示例要能独立复判\">示例要能独立复判</h3>\n<blockquote>\n<p>我们的例子就是fewshot，绝不是随意的，而是严谨的</p>\n</blockquote>\n<p>案例和专题里的示例都要让读者仅凭已展示的输入、规则和探测结果，推得同一个动作。命令使用的 PID、会话 ID 和路径，要能追到当前记录、上一步的输出或已交代的现场条件。命令输出要足以证明动作的前提。涉及外部产品时，按已验证的接口和输出写，示例值可替换，决定分支的事实必须保留。</p>\n<p>用一个只改关键条件的近邻情况复判。例如，原 PID 退出时，账号可能已有替补进程。先按账号查当前完整的进程清单，查到零个才补起，查到一个就保留。探测失败或范围不全时，结论仍待核对。只展示会改变判断的材料，其余细节可省略。</p>\n<h2 id=\"4-跨主体交接写出送达过程\">4. 跨主体交接写出送达过程</h2>\n<blockquote>\n<p>28不对，代理人为啥突然知道了受阻的事儿？</p>\n<p>代理人定期查询任务板这个事儿有点悬啊，太依赖代理人自觉了，有没有反向通知的方法？</p>\n</blockquote>\n<p><strong>意图</strong>　刚写到任务板上的问题，能从干活 Agent 一直追到作决定的主体。</p>\n<p><strong>怎样检查</strong>　干活 Agent 05 和干活 Agent 06 的回报各有事件。Cafe 服务按委托将它们送进代理人会话01，代理人 Agent 再查当前图，问用户一个共同问题，答复促成新的改图事件。漏掉送达就解释不了代理人 Agent 如何得知；只写已送达也解释不了任务为何可以继续。</p>\n<h2 id=\"5-任务开工顺序与任务图和验收记录一致\">5. 任务开工顺序与任务图和验收记录一致</h2>\n<blockquote>\n<p>14之后不应该有门禁验收吗</p>\n<p>n个实例都搞完了才触发的下游</p>\n<p>每个实例搞完就立刻可以开始的实例下游</p>\n<p>每个节点都会有自己的验收任务的，全部搞到graph里太噪声了</p>\n</blockquote>\n<p><strong>意图</strong>　从图能判断此刻究竟有哪些工作可以开始，以及哪份验收结论支持这个判断。</p>\n<p><strong>怎样检查</strong>　父任务组织、叶子任务工作、集成单列，节点自己的验收随节点展示。沿物理接线，入组页正文通过时只使同页样式满足这条依赖；沿逻辑接线，汇编还得等整组。更新入组页要求后，再走一遍未改动的交接页及依赖新样式的打印稿。比较每份成果的实际输入、验收依据和当前要求。</p>\n<h2 id=\"6-效果用对应载体呈现\">6. 效果用对应载体呈现</h2>\n<blockquote>\n<p>所有diff的载体比如表名啥的都用中文啊别搞英文</p>\n<p>table的update的情况不应该是两行，而应该是已有row的cell内写成“ old（灰色） -&gt; new（红色） ”这样的样式</p>\n<p>文件类的diff，是不是只要在一个文件载体（比如某文档库、某环境磁盘）上显示file粒度的红绿diff就行</p>\n<p>默认都展开，别折叠</p>\n<p>委托对话的效果改成聊天气泡行不。</p>\n<p>如果这种“现场”和diff很勉强，你可以在table、file之外想一下别的表达方式</p>\n<p>每个进程和会话可以附着一些配置，用来表达隶属之类的，放到效果里</p>\n</blockquote>\n<p><strong>意图</strong>　读者能认出变化落在什么地方，也能看清变化前后。</p>\n<table>\n<thead>\n<tr>\n<th>效果落在哪里</th>\n<th>时间线上怎么画</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>数据表、文件、依赖</td>\n<td>表名与载体用中文。更新在同一格显示灰色旧值和红色新值。文件树按文件标明增改删；内容放在下方展开。局部依赖图须同表格一致。</td>\n</tr>\n<tr>\n<td>对话、网页</td>\n<td>说出的话用聊天气泡；网页动作配本次操作的缩放稿，点击可放大。</td>\n</tr>\n<tr>\n<td>进程与会话</td>\n<td>用黑底绿字树状展示承载关系，分别标记进程及其会话的归属、配置和实际增改。恢复旧会话时，读者能分清新增进程与更新已有会话。</td>\n</tr>\n<tr>\n<td>终端、状态</td>\n<td>代表性命令配注释和输出，可以直接说明验证了什么状态。收据、远端分支当前指向等直接呈现所查到的事实。</td>\n</tr>\n</tbody></table>\n<p>各类效果靠标题和不同色系区分。载体应合乎实际发生的事。</p>\n<h2 id=\"7-有实际材料时才展示\">7. 有实际材料时才展示</h2>\n<blockquote>\n<p>你为什么不把之前10步sop的任务图在材料里画出来呢，既然你后续举例要反复用，为何能容忍整个案例的缺口呢</p>\n<p>只有涉及到具体算法逻辑策略机制细节的，才留空白专题</p>\n<p>材料也不是必写的，真的有材料才需要写一下</p>\n</blockquote>\n<p><strong>意图</strong>　读者能打开后面反复用到的那份真实材料，时间线上每步本身保持简洁。</p>\n<p><strong>怎样检查</strong>　对团队 SOP 和本次任务图分别追源：共同确认并保存流程的动作展示团队手册；编排本单的动作展示实际采用的节点和依赖。页面清单文件用它保存的数据，旁边的图只帮助阅读。只有名称、重复正文或预告将来会有材料时可以省去「材料」。实际材料默认展开。</p>\n<h2 id=\"8-过程写动作的先后策略写改变结果的条件\">8. 过程写动作的先后，策略写改变结果的条件</h2>\n<p>专题的示例小标题用一句完整的话写出设计意图。标题能独立读懂，须交代会改变判断的条件、相关主体和应采取的动作或结果。只看标题也应知道示例要证明什么，并能区分少了这个条件时会如何处理。正文用具体输入、现场和输出验证这句话。</p>\n<blockquote>\n<p>如果专题是一个执行过程，那是不是可以描述过程算法加举例说明，如果专题需要规则策略，那是不是直接写规则列表加举例说明。</p>\n</blockquote>\n<p><strong>意图</strong>　读者既能顺着实例重走一次，也能在条件变化时判断下一步。</p>\n<ul>\n<li><strong>读者问“怎样办完”时，写过程。</strong> 按先后交代谁凭什么做、产生什么结果、下一步谁接手。用同一案例走到终点。例如缺项回报从两个干活 Agent 出发，沿原会话到用户，再沿答复回到新版任务图。</li>\n<li><strong>读者问“该怎么选”时，写规则。</strong> 每条说清适用条件和结果。规则重叠时说清谁先适用。例如两个推理配置都获准使用才能比耗时；把材料授权改为只允许配置01，选择随之改变。</li>\n<li><strong>过程里遇到选择，就在那一步说明。</strong> 已有专题回答的细节可直接引用。接线如何汇合、消息跨了哪些主体、同一时刻哪些 Agent 共用进程，可以画图帮助核对；单个条件用一句话就讲得清楚。</li>\n</ul>\n<h2 id=\"每次修改后的回放\">每次修改后的回放</h2>\n<ol>\n<li><strong>沿故事查因果。</strong> 向前追创建、输入和授权，向后追读取者、验收和实际交付。主线与各支线都走到合流或结束。打开 IDE 核对节点、效果、术语和实例跳转；再直接读数据，两个入口须给出同一答案。</li>\n<li><strong>换一个条件查专题。</strong> 从引出专题的动作写出读者的问题，再改动一个会影响答案的条件。例如原题是「一台主机有几个 Agent 容器进程，各服务谁」，可分别问「只开户未发消息」「两个 Agent 可共用进程，但只能一起停止」会怎样。如果正文只能复述启动和退出时机，就还缺决定数量与归属的条件。假设一撤掉，两种做法是否仍会给用户带来不同结果？如果按图本来就能往下走，便无需启动代理人 Agent，更无需请用户决定它和谁先用账号。产品能力写明依据，案例假设写在第一次用到之处。只把需要用户作取舍的问题留下。</li>\n<li><strong>查到证据再算通过。</strong> 表行先后、必填字段、链接和生成数据由<a href=\"../README.md#设计区门禁\">设计区门禁</a>核对。谁有权判断、同一证据够不够、清理会不会影响另一单，要让读者换一个现场自行推一遍。计数、权限或交付结论出现两个互斥答案时，先补能区分两者的事实或标明未决。</li>\n</ol>\n",
        "headings": [
          {
            "anchor": "案例数据与阅读入口",
            "title": "案例数据与阅读入口",
            "depth": 2
          },
          {
            "anchor": "1-一步写清一个主体做了什么",
            "title": "1. 一步写清一个主体做了什么",
            "depth": 2
          },
          {
            "anchor": "2-对象先出现再被引用更新或删除",
            "title": "2. 对象先出现，再被引用、更新或删除",
            "depth": 2
          },
          {
            "anchor": "3-工程动作有上游留下的可读依据",
            "title": "3. 工程动作有上游留下的可读依据",
            "depth": 2
          },
          {
            "anchor": "示例要能独立复判",
            "title": "示例要能独立复判",
            "depth": 3
          },
          {
            "anchor": "4-跨主体交接写出送达过程",
            "title": "4. 跨主体交接写出送达过程",
            "depth": 2
          },
          {
            "anchor": "5-任务开工顺序与任务图和验收记录一致",
            "title": "5. 任务开工顺序与任务图和验收记录一致",
            "depth": 2
          },
          {
            "anchor": "6-效果用对应载体呈现",
            "title": "6. 效果用对应载体呈现",
            "depth": 2
          },
          {
            "anchor": "7-有实际材料时才展示",
            "title": "7. 有实际材料时才展示",
            "depth": 2
          },
          {
            "anchor": "8-过程写动作的先后策略写改变结果的条件",
            "title": "8. 过程写动作的先后，策略写改变结果的条件",
            "depth": 2
          },
          {
            "anchor": "每次修改后的回放",
            "title": "每次修改后的回放",
            "depth": 2
          }
        ]
      }
    ]
  }
];
