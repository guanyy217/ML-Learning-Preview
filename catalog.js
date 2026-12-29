// 公开练习题库：题目版本与答案仅用于本地教学判分。
window.COURSE_CATALOG = {
  "version": "2.0-exercises.2",
  "courses": [
    {
      "id": "ml",
      "title": "机器学习",
      "description": "从基本概念，到独立实现一个预测模型",
      "enabled": true,
      "chapters": [
        {
          "id": "01",
          "title": "机器学习导论与学习范式",
          "units": [
            {
              "id": "ml-01-01",
              "title": "机器如何从数据中学习",
              "pages": "5–10",
              "lesson": "机器学习利用样本中的规律建立模型。训练时学习参数，预测时将新输入交给已学模型，评价时再与独立参照比较。",
              "topic": "学习任务与模型",
              "questions": [
                {
                  "id": "ml-01-01-01",
                  "type": "s",
                  "prompt": "只看表中两只瓜。训练时，哪一项是模型要学会预测的标签？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-01",
                  "source": [
                    "教师PPT 第01章 5–10页",
                    "学习任务与模型",
                    "周志华《机器学习》 · 习题 1.1"
                  ],
                  "explanation": "色泽、根蒂和敲声都能观察到，好坏是判断目标。",
                  "version": 2,
                  "options": [
                    "色泽",
                    "好瓜",
                    "敲声"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "编号",
                      "色泽",
                      "根蒂",
                      "敲声",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "1",
                        "青绿",
                        "蜷缩",
                        "浊响",
                        "是"
                      ],
                      [
                        "4",
                        "乌黑",
                        "稍蜷",
                        "沉闷",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "版本空间",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "求只保留两条训练记录时的版本空间。"
                  }
                },
                {
                  "id": "ml-01-01-02",
                  "type": "s",
                  "prompt": "只要是青绿的就判为好瓜，其余判为坏瓜。这条规则能认对表中的两只瓜吗？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-01",
                  "source": [
                    "教师PPT 第01章 5–10页",
                    "学习任务与模型",
                    "周志华《机器学习》 · 习题 1.1"
                  ],
                  "explanation": "1号是青绿的，4号是乌黑的，恰好分开。",
                  "version": 2,
                  "options": [
                    "只能认对1号",
                    "两只都能认对",
                    "只能认对4号"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "编号",
                      "色泽",
                      "根蒂",
                      "敲声",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "1",
                        "青绿",
                        "蜷缩",
                        "浊响",
                        "是"
                      ],
                      [
                        "4",
                        "乌黑",
                        "稍蜷",
                        "沉闷",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "版本空间",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "求只保留两条训练记录时的版本空间。"
                  }
                },
                {
                  "id": "ml-01-01-03",
                  "type": "s",
                  "prompt": "如果规定所有瓜都是好瓜，哪条记录能推翻这条规则？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-01",
                  "source": [
                    "教师PPT 第01章 5–10页",
                    "学习任务与模型",
                    "周志华《机器学习》 · 习题 1.1"
                  ],
                  "explanation": "4号的标签是“否”，与规则冲突。",
                  "version": 2,
                  "options": [
                    "1号",
                    "两条都不能",
                    "4号"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "编号",
                      "色泽",
                      "根蒂",
                      "敲声",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "1",
                        "青绿",
                        "蜷缩",
                        "浊响",
                        "是"
                      ],
                      [
                        "4",
                        "乌黑",
                        "稍蜷",
                        "沉闷",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "版本空间",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "求只保留两条训练记录时的版本空间。"
                  }
                },
                {
                  "id": "ml-01-01-04",
                  "type": "m",
                  "prompt": "请选择所有与两条记录都相符的好瓜条件。未满足条件就判为坏瓜。",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-01",
                  "source": [
                    "教师PPT 第01章 5–10页",
                    "学习任务与模型",
                    "周志华《机器学习》 · 习题 1.1"
                  ],
                  "explanation": "“根蒂蜷缩”和“色泽青绿且敲声浊响”都能选中1号并排除4号。",
                  "version": 2,
                  "options": [
                    "根蒂稍蜷",
                    "色泽青绿且敲声浊响",
                    "色泽乌黑",
                    "根蒂蜷缩"
                  ],
                  "answer": [
                    1,
                    3
                  ],
                  "table": {
                    "head": [
                      "编号",
                      "色泽",
                      "根蒂",
                      "敲声",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "1",
                        "青绿",
                        "蜷缩",
                        "浊响",
                        "是"
                      ],
                      [
                        "4",
                        "乌黑",
                        "稍蜷",
                        "沉闷",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "版本空间",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "求只保留两条训练记录时的版本空间。"
                  }
                },
                {
                  "id": "ml-01-01-05",
                  "type": "n",
                  "prompt": "好瓜规则有三个条件。每个条件可指定为1号的取值，也可以不限。只为认对1号，共有多少种写法？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-01",
                  "source": [
                    "教师PPT 第01章 5–10页",
                    "学习任务与模型",
                    "周志华《机器学习》 · 习题 1.1"
                  ],
                  "explanation": "三个属性各有两种写法，共有八种组合。",
                  "version": 2,
                  "answer": 8.0,
                  "verification": "2**3",
                  "table": {
                    "head": [
                      "编号",
                      "色泽",
                      "根蒂",
                      "敲声",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "1",
                        "青绿",
                        "蜷缩",
                        "浊响",
                        "是"
                      ],
                      [
                        "4",
                        "乌黑",
                        "稍蜷",
                        "沉闷",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "版本空间",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "求只保留两条训练记录时的版本空间。"
                  }
                },
                {
                  "id": "ml-01-01-06",
                  "type": "n",
                  "prompt": "每条规则可以限定若干属性等于1号的值，其余不限。8种写法中能同时认对两只瓜的有几种？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-01",
                  "source": [
                    "教师PPT 第01章 5–10页",
                    "学习任务与模型",
                    "周志华《机器学习》 · 习题 1.1"
                  ],
                  "explanation": "只有限制全空的规则会同时接受4号，其余七条就是这里的版本空间。",
                  "version": 2,
                  "answer": 7.0,
                  "verification": "2**3-1",
                  "table": {
                    "head": [
                      "编号",
                      "色泽",
                      "根蒂",
                      "敲声",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "1",
                        "青绿",
                        "蜷缩",
                        "浊响",
                        "是"
                      ],
                      [
                        "4",
                        "乌黑",
                        "稍蜷",
                        "沉闷",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "版本空间",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "求只保留两条训练记录时的版本空间。"
                  }
                },
                {
                  "id": "ml-01-01-07",
                  "type": "s",
                  "prompt": "一只新瓜色泽青绿、根蒂稍蜷。只看色泽与只看根蒂的两条规则都能分对训练样本，对新瓜的判断呢？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-01",
                  "source": [
                    "教师PPT 第01章 5–10页",
                    "学习任务与模型",
                    "周志华《机器学习》 · 习题 1.1"
                  ],
                  "explanation": "按色泽像1号，按根蒂却像4号。训练全对仍可能有分歧。",
                  "version": 2,
                  "options": [
                    "可能相反",
                    "一定都判坏瓜",
                    "一定相同"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "编号",
                      "色泽",
                      "根蒂",
                      "敲声",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "1",
                        "青绿",
                        "蜷缩",
                        "浊响",
                        "是"
                      ],
                      [
                        "4",
                        "乌黑",
                        "稍蜷",
                        "沉闷",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "版本空间",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "求只保留两条训练记录时的版本空间。"
                  }
                },
                {
                  "id": "ml-01-01-08",
                  "type": "n",
                  "prompt": "同样的色泽、根蒂和敲声，一条记录标为好瓜，另一条标为坏瓜。只用这三个属性的固定规则，最少会错几条？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-01",
                  "source": [
                    "教师PPT 第01章 5–10页",
                    "学习任务与模型",
                    "周志华《机器学习》 · 习题 1.3"
                  ],
                  "explanation": "输入相同时输出相同，两个相反的标签不可能同时猜对。",
                  "version": 2,
                  "answer": 1.0,
                  "verification": "2-1",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "冲突标签",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析训练记录互相冲突时如何选择假设。"
                  }
                }
              ]
            },
            {
              "id": "ml-01-02",
              "title": "三种学习范式",
              "pages": "11–20",
              "lesson": "监督学习使用配对目标；无监督学习从观测中发现结构；强化学习根据动作带来的反馈学习策略。方法取决于已有信息和任务目标。",
              "topic": "监督、无监督、强化学习",
              "questions": [
                {
                  "id": "ml-01-02-01",
                  "type": "s",
                  "prompt": "搜索引擎有人工标好的“相关”和“不相关”网页。用这些例子学习判断新网页是否相关，属于哪种学习？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-02",
                  "source": [
                    "教师PPT 第01章 11–20页",
                    "监督、无监督、强化学习",
                    "周志华《机器学习》 · 习题 1.5"
                  ],
                  "explanation": "每个训练样本都配有明确的目标类别。",
                  "version": 2,
                  "options": [
                    "强化学习",
                    "监督学习",
                    "无监督学习"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "搜索结果排序",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "从学习任务的角度分析搜索引擎的结果排序。"
                  }
                },
                {
                  "id": "ml-01-02-02",
                  "type": "s",
                  "prompt": "系统只有查询词，没有人工类别。它按词义相似程度把查询分组，属于哪种学习？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-02",
                  "source": [
                    "教师PPT 第01章 11–20页",
                    "监督、无监督、强化学习",
                    "周志华《机器学习》 · 习题 1.5"
                  ],
                  "explanation": "分组依据来自查询之间的相似性，没有预先给出的类别。",
                  "version": 2,
                  "options": [
                    "无监督学习",
                    "监督学习",
                    "强化学习"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "搜索结果排序",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "从学习任务的角度分析搜索引擎的结果排序。"
                  }
                },
                {
                  "id": "ml-01-02-03",
                  "type": "s",
                  "prompt": "搜索系统反复试用不同排序，根据用户后续找到答案的长期奖励调整策略。这是哪种学习？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-02",
                  "source": [
                    "教师PPT 第01章 11–20页",
                    "监督、无监督、强化学习",
                    "周志华《机器学习》 · 习题 1.5"
                  ],
                  "explanation": "排序是动作，后续奖励用于改进策略。",
                  "version": 2,
                  "options": [
                    "监督分类",
                    "聚类",
                    "强化学习"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "搜索结果排序",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "从学习任务的角度分析搜索引擎的结果排序。"
                  }
                },
                {
                  "id": "ml-01-02-04",
                  "type": "s",
                  "prompt": "两条搜索结果都相关，第一条被点得更多。只看点击量就认定第一条内容更好吗？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-02",
                  "source": [
                    "教师PPT 第01章 11–20页",
                    "监督、无监督、强化学习",
                    "周志华《机器学习》 · 习题 1.5"
                  ],
                  "explanation": "排位靠前的结果更容易被看到，必须区分曝光与内容作用。",
                  "version": 2,
                  "options": [
                    "不能，展示位置也会影响点击",
                    "能，点击多就等于内容更好"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "搜索结果排序",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "从学习任务的角度分析搜索引擎的结果排序。"
                  }
                },
                {
                  "id": "ml-01-02-05",
                  "type": "s",
                  "prompt": "把查询和网页配对，由人工给出相关等级。训练排序模型时，哪项可用作标签？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-02",
                  "source": [
                    "教师PPT 第01章 11–20页",
                    "监督、无监督、强化学习",
                    "周志华《机器学习》 · 习题 1.5"
                  ],
                  "explanation": "人工判断给出了希望模型学会的评价。",
                  "version": 2,
                  "options": [
                    "查询长度",
                    "网页字数",
                    "人工相关等级"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "搜索结果排序",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "从学习任务的角度分析搜索引擎的结果排序。"
                  }
                },
                {
                  "id": "ml-01-02-06",
                  "type": "s",
                  "prompt": "要把意思相近的查询归在一起，又没有现成的类别。下列哪项是合理的第一步？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-02",
                  "source": [
                    "教师PPT 第01章 11–20页",
                    "监督、无监督、强化学习",
                    "周志华《机器学习》 · 习题 1.5"
                  ],
                  "explanation": "可比较的表示让相似性有了计算依据。",
                  "version": 2,
                  "options": [
                    "按提交时间当作语义类别",
                    "把查询表示为可以比较的向量",
                    "把所有查询都标成相关"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "搜索结果排序",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "从学习任务的角度分析搜索引擎的结果排序。"
                  }
                },
                {
                  "id": "ml-01-02-07",
                  "type": "m",
                  "prompt": "请选择搜索过程中可以由历史样本学习的任务。",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-02",
                  "source": [
                    "教师PPT 第01章 11–20页",
                    "监督、无监督、强化学习",
                    "周志华《机器学习》 · 习题 1.5"
                  ],
                  "explanation": "拼写纠正和排序都可以学习，固定条数只需执行规则。",
                  "version": 2,
                  "options": [
                    "估计网页与查询的相关性",
                    "纠正查询中的错别字",
                    "严格执行已写死的每页十条规则"
                  ],
                  "answer": [
                    0,
                    1
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "搜索结果排序",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "从学习任务的角度分析搜索引擎的结果排序。"
                  }
                },
                {
                  "id": "ml-01-02-08",
                  "type": "o",
                  "prompt": "请按先后顺序排列一次有监督的网页排序训练。",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-02",
                  "source": [
                    "教师PPT 第01章 11–20页",
                    "监督、无监督、强化学习",
                    "周志华《机器学习》 · 习题 1.5"
                  ],
                  "explanation": "训练先要有目标，检验应使用新查询。",
                  "version": 2,
                  "options": [
                    "在未参与训练的查询上检验排序",
                    "收集查询与网页的相关性标注",
                    "用标注训练排序模型"
                  ],
                  "answer": [
                    1,
                    2,
                    0
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "搜索结果排序",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "从学习任务的角度分析搜索引擎的结果排序。"
                  }
                }
              ]
            },
            {
              "id": "ml-01-03",
              "title": "回归还是分类",
              "pages": "21–30",
              "lesson": "回归预测具有数值意义的连续目标，分类预测离散类别。是否使用数字编码并不决定任务类型。",
              "topic": "回归与分类",
              "questions": [
                {
                  "id": "ml-01-03-01",
                  "type": "s",
                  "prompt": "汽车数据原本记录每加仑能行驶的英里数，简称 MPG。把目标改成“是否超过给定标准”，现在是什么任务？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-03",
                  "source": [
                    "教师PPT 第01章 21–30页",
                    "回归与分类",
                    "MIT 6.036 · 作业 3 · 第 4 题"
                  ],
                  "explanation": "阈值把连续的里程值转换成了两类。",
                  "version": 2,
                  "options": [
                    "二分类",
                    "回归",
                    "聚类"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 4 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "汽车油耗分类",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较不同特征表示下的汽车燃油经济性分类。"
                  }
                },
                {
                  "id": "ml-01-03-02",
                  "type": "s",
                  "prompt": "用车重和马力预测油耗等级，哪个字段不应作为输入？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-03",
                  "source": [
                    "教师PPT 第01章 21–30页",
                    "回归与分类",
                    "MIT 6.036 · 作业 3 · 第 4 题"
                  ],
                  "explanation": "已知实测值就能直接算出等级，模型会提前看到答案。",
                  "version": 2,
                  "options": [
                    "车重",
                    "马力",
                    "用来划分等级的实测MPG"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 4 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "汽车油耗分类",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较不同特征表示下的汽车燃油经济性分类。"
                  }
                },
                {
                  "id": "ml-01-03-03",
                  "type": "s",
                  "prompt": "同一辆车的气缸数只有几个取值。为什么不能据此断定这是分类问题？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-03",
                  "source": [
                    "教师PPT 第01章 21–30页",
                    "回归与分类",
                    "MIT 6.036 · 作业 3 · 第 4 题"
                  ],
                  "explanation": "离散输入同样可以用来预测连续量。",
                  "version": 2,
                  "options": [
                    "任务取决于输出目标",
                    "因为输入一定是小数",
                    "因为只有一个样本"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 4 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "汽车油耗分类",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较不同特征表示下的汽车燃油经济性分类。"
                  }
                },
                {
                  "id": "ml-01-03-04",
                  "type": "s",
                  "prompt": "汽车每加仑能行驶多少英里？模型直接估计这一数值，属于什么任务？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-03",
                  "source": [
                    "教师PPT 第01章 21–30页",
                    "回归与分类",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "预测值是有单位的连续量。",
                  "version": 2,
                  "options": [
                    "回归",
                    "聚类",
                    "二分类"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "汽车里程回归",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-01-03-05",
                  "type": "s",
                  "prompt": "预测值是25 MPG，实际是22 MPG。向司机报告时应怎样解释？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-03",
                  "source": [
                    "教师PPT 第01章 21–30页",
                    "回归与分类",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "模型估计的行驶里程比实际多3英里。",
                  "version": 2,
                  "options": [
                    "高估了每加仑可行驶的里程",
                    "说明车型分错了",
                    "低估了每加仑可行驶的里程"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "汽车里程回归",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-01-03-06",
                  "type": "s",
                  "prompt": "一个模型只输出“高油耗、低油耗”，另一个输出预计的 MPG。哪个能直接比较两辆车相差多少 MPG？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-03",
                  "source": [
                    "教师PPT 第01章 21–30页",
                    "回归与分类",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "分组会丢失同一组内的具体差异。",
                  "version": 2,
                  "options": [
                    "两者都能",
                    "输出预计MPG的模型",
                    "只输出类别的模型"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "汽车里程回归",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-01-03-07",
                  "type": "s",
                  "prompt": "用英里数衡量预测误差时，哪项有同样的单位？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-03",
                  "source": [
                    "教师PPT 第01章 21–30页",
                    "回归与分类",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "平方后开方回到原单位，便于解释误差有多大。",
                  "version": 2,
                  "options": [
                    "均方根误差",
                    "分类准确率",
                    "误差平方的平均值"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "汽车里程回归",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-01-03-08",
                  "type": "o",
                  "prompt": "车重和马力都是已知信息。请把里程预测的三个步骤排好。",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-03",
                  "source": [
                    "教师PPT 第01章 21–30页",
                    "回归与分类",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "实测值用于检验预测。",
                  "version": 2,
                  "options": [
                    "用训练好的模型估计MPG",
                    "和实测MPG比较",
                    "读入车重和马力"
                  ],
                  "answer": [
                    2,
                    0,
                    1
                  ],
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "汽车里程回归",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                }
              ]
            },
            {
              "id": "ml-01-04",
              "title": "评价与独立证据",
              "pages": "20–32",
              "lesson": "预测误差需要与同一个样本的真实值比较。训练集用于拟合，验证集用于选择方案，测试集用于最终评价。分类正确率不等于每一类都预测得好。",
              "topic": "误差、正确率与数据划分",
              "questions": [
                {
                  "id": "ml-01-04-01",
                  "type": "n",
                  "prompt": "有500个正例、500个反例，按类别分别取70%训练，其余测试。训练集共有多少个样本？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-04",
                  "source": [
                    "教师PPT 第01章 20–32页",
                    "误差、正确率与数据划分",
                    "周志华《机器学习》 · 习题 2.1"
                  ],
                  "explanation": "两个类别各取350个样本。",
                  "version": 2,
                  "answer": 700.0,
                  "verification": "1000*0.7",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "分层留出",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "计算保持类别占比的留出法有多少种不同划分。"
                  }
                },
                {
                  "id": "ml-01-04-02",
                  "type": "n",
                  "prompt": "有500个正例、500个反例，按类别分别取70%训练，其余测试。测试集有多少个正例？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-04",
                  "source": [
                    "教师PPT 第01章 20–32页",
                    "误差、正确率与数据划分",
                    "周志华《机器学习》 · 习题 2.1"
                  ],
                  "explanation": "500个正例中350个进入训练集，其余150个用于测试。",
                  "version": 2,
                  "answer": 150.0,
                  "verification": "500*0.3",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "分层留出",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "计算保持类别占比的留出法有多少种不同划分。"
                  }
                },
                {
                  "id": "ml-01-04-03",
                  "type": "s",
                  "prompt": "有500个正例、500个反例，按类别分别取70%训练，其余测试。训练集有400个正例、300个反例。它满足题设吗？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-04",
                  "source": [
                    "教师PPT 第01章 20–32页",
                    "误差、正确率与数据划分",
                    "周志华《机器学习》 · 习题 2.1"
                  ],
                  "explanation": "每类都应有350个训练样本。",
                  "version": 2,
                  "options": [
                    "总数不对",
                    "完全满足",
                    "总数对，类别比例不对"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "分层留出",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "计算保持类别占比的留出法有多少种不同划分。"
                  }
                },
                {
                  "id": "ml-01-04-04",
                  "type": "s",
                  "prompt": "有500个正例、500个反例，按类别分别取70%训练，其余测试。不同划分中，同一批训练样本只换了行的顺序，算不算新的划分？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-04",
                  "source": [
                    "教师PPT 第01章 20–32页",
                    "误差、正确率与数据划分",
                    "周志华《机器学习》 · 习题 2.1"
                  ],
                  "explanation": "留出法关心每个样本属于哪个集合。",
                  "version": 2,
                  "options": [
                    "算",
                    "不算"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "分层留出",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "计算保持类别占比的留出法有多少种不同划分。"
                  }
                },
                {
                  "id": "ml-01-04-05",
                  "type": "s",
                  "prompt": "有500个正例、500个反例，按类别分别取70%训练，其余测试。正例有若干种选法，反例也有同样多的选法。总的分层划分数怎样得到？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-04",
                  "source": [
                    "教师PPT 第01章 20–32页",
                    "误差、正确率与数据划分",
                    "周志华《机器学习》 · 习题 2.1"
                  ],
                  "explanation": "每种正例选择都能搭配任一反例选择。",
                  "version": 2,
                  "options": [
                    "只算正例的选法",
                    "两类的选法数相加",
                    "两类的选法数相乘"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "分层留出",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "计算保持类别占比的留出法有多少种不同划分。"
                  }
                },
                {
                  "id": "ml-01-04-06",
                  "type": "s",
                  "prompt": "50个正例和50个反例。模型总猜训练集中数量较多的类别，平手时随机猜。留出一个正例测试，模型会猜什么？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-04",
                  "source": [
                    "教师PPT 第01章 20–32页",
                    "误差、正确率与数据划分",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "训练集只剩49个正例，还有50个反例。",
                  "version": 2,
                  "options": [
                    "正例",
                    "反例",
                    "两类等可能"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多数类预测",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                },
                {
                  "id": "ml-01-04-07",
                  "type": "n",
                  "prompt": "50个正例和50个反例。模型总猜训练集中数量较多的类别，平手时随机猜。轮流留出每一个样本，这个模型会猜对多少个？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-04",
                  "source": [
                    "教师PPT 第01章 20–32页",
                    "误差、正确率与数据划分",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "无论留出哪一类，留下的样本中另一类都更多。",
                  "version": 2,
                  "answer": 0.0,
                  "verification": "100-100",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多数类预测",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                },
                {
                  "id": "ml-01-04-08",
                  "type": "s",
                  "prompt": "50个正例和50个反例。模型总猜训练集中数量较多的类别，平手时随机猜。分层十折验证每次留下5个正例和5个反例做测试。模型的期望错误率是多少？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-04",
                  "source": [
                    "教师PPT 第01章 20–32页",
                    "误差、正确率与数据划分",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "训练集中两类各45个，随机猜的期望错误率为一半。",
                  "version": 2,
                  "options": [
                    "50%",
                    "100%",
                    "0%"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多数类预测",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                }
              ]
            },
            {
              "id": "ml-01-05",
              "title": "距离与相似性",
              "pages": "34–42",
              "lesson": "当坐标采用可比尺度时，可用欧氏距离度量相似程度。阈值分组按连通关系组织样本，组内成员未必两两直接相连。",
              "topic": "距离与分组",
              "questions": [
                {
                  "id": "ml-01-05-01",
                  "type": "s",
                  "prompt": "按密度和含糖率分组，1号瓜在散点图上对应什么？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-05",
                  "source": [
                    "教师PPT 第01章 34–42页",
                    "距离与分组",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "两列数值描述同一只瓜的两个坐标。",
                  "version": 2,
                  "options": [
                    "一个类别",
                    "一个点",
                    "两个独立样本"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "编号",
                      "密度",
                      "含糖率"
                    ],
                    "rows": [
                      [
                        "1",
                        "0.697",
                        "0.460"
                      ],
                      [
                        "2",
                        "0.774",
                        "0.376"
                      ],
                      [
                        "3",
                        "0.634",
                        "0.264"
                      ],
                      [
                        "9",
                        "0.666",
                        "0.091"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "西瓜样本与聚类中心",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-05-02",
                  "type": "s",
                  "prompt": "把1号和9号作为中心。只看密度，3号离谁更近？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-05",
                  "source": [
                    "教师PPT 第01章 34–42页",
                    "距离与分组",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "密度分别相差0.032和0.063。",
                  "version": 2,
                  "options": [
                    "1号",
                    "一样近",
                    "9号"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "编号",
                      "密度",
                      "含糖率"
                    ],
                    "rows": [
                      [
                        "1",
                        "0.697",
                        "0.460"
                      ],
                      [
                        "2",
                        "0.774",
                        "0.376"
                      ],
                      [
                        "3",
                        "0.634",
                        "0.264"
                      ],
                      [
                        "9",
                        "0.666",
                        "0.091"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "西瓜样本与聚类中心",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-05-03",
                  "type": "s",
                  "prompt": "把1号和9号作为中心。按两项特征的直线距离，2号更接近谁？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-05",
                  "source": [
                    "教师PPT 第01章 34–42页",
                    "距离与分组",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "2号在两个坐标上都更接近1号。",
                  "version": 2,
                  "options": [
                    "一样近",
                    "1号",
                    "9号"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "编号",
                      "密度",
                      "含糖率"
                    ],
                    "rows": [
                      [
                        "1",
                        "0.697",
                        "0.460"
                      ],
                      [
                        "2",
                        "0.774",
                        "0.376"
                      ],
                      [
                        "3",
                        "0.634",
                        "0.264"
                      ],
                      [
                        "9",
                        "0.666",
                        "0.091"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "西瓜样本与聚类中心",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-05-04",
                  "type": "n",
                  "prompt": "只看含糖率，1号和9号相差多少？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-05",
                  "source": [
                    "教师PPT 第01章 34–42页",
                    "距离与分组",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "用0.460减去0.091，得到0.369。",
                  "version": 2,
                  "answer": 0.369,
                  "verification": "0.460-0.091",
                  "table": {
                    "head": [
                      "编号",
                      "密度",
                      "含糖率"
                    ],
                    "rows": [
                      [
                        "1",
                        "0.697",
                        "0.460"
                      ],
                      [
                        "2",
                        "0.774",
                        "0.376"
                      ],
                      [
                        "3",
                        "0.634",
                        "0.264"
                      ],
                      [
                        "9",
                        "0.666",
                        "0.091"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "西瓜样本与聚类中心",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-05-05",
                  "type": "s",
                  "prompt": "同时使用密度和含糖率时，哪一步会使含糖率在距离中起更大作用？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-05",
                  "source": [
                    "教师PPT 第01章 34–42页",
                    "距离与分组",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "单独放大一个坐标会放大它对距离的贡献。",
                  "version": 2,
                  "options": [
                    "两列都乘100",
                    "只把含糖率乘100",
                    "交换两列位置"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "编号",
                      "密度",
                      "含糖率"
                    ],
                    "rows": [
                      [
                        "1",
                        "0.697",
                        "0.460"
                      ],
                      [
                        "2",
                        "0.774",
                        "0.376"
                      ],
                      [
                        "3",
                        "0.634",
                        "0.264"
                      ],
                      [
                        "9",
                        "0.666",
                        "0.091"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "西瓜样本与聚类中心",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-05-06",
                  "type": "s",
                  "prompt": "以1号为中心，哪只瓜到该中心的距离为零？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-05",
                  "source": [
                    "教师PPT 第01章 34–42页",
                    "距离与分组",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "中心就是1号本身，两个坐标的差都为零。",
                  "version": 2,
                  "options": [
                    "2号",
                    "3号",
                    "1号"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "编号",
                      "密度",
                      "含糖率"
                    ],
                    "rows": [
                      [
                        "1",
                        "0.697",
                        "0.460"
                      ],
                      [
                        "2",
                        "0.774",
                        "0.376"
                      ],
                      [
                        "3",
                        "0.634",
                        "0.264"
                      ],
                      [
                        "9",
                        "0.666",
                        "0.091"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "西瓜样本与聚类中心",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-05-07",
                  "type": "n",
                  "prompt": "两组样本之间四个跨组距离为1、4、6、9。按最近的两个样本计算，两组的距离是多少？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-05",
                  "source": [
                    "教师PPT 第01章 34–42页",
                    "距离与分组",
                    "周志华《机器学习》 · 习题 9.6"
                  ],
                  "explanation": "最小距离法只看最近的一对。",
                  "version": 2,
                  "answer": 1.0,
                  "verification": "min(1,4,6,9)",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两组样本的距离",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较层次聚类中以最近和最远样本对定义簇间距离的区别。"
                  }
                },
                {
                  "id": "ml-01-05-08",
                  "type": "s",
                  "prompt": "两组样本之间四个跨组距离为1、4、6、9。如果要求两组中相距最远的两个样本也不能超过6，这两组能合并吗？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-05",
                  "source": [
                    "教师PPT 第01章 34–42页",
                    "距离与分组",
                    "周志华《机器学习》 · 习题 9.6"
                  ],
                  "explanation": "最远一对相距9，超过了限制。",
                  "version": 2,
                  "options": [
                    "不能",
                    "可以"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两组样本的距离",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较层次聚类中以最近和最远样本对定义簇间距离的区别。"
                  }
                }
              ]
            },
            {
              "id": "ml-01-06",
              "title": "没有标签也能学习",
              "pages": "43–47",
              "lesson": "聚类寻找相似组，异常检测找出可疑观测，降维用较少的特征表示数据。它们并非都输出类别标签。",
              "topic": "无监督任务应用",
              "questions": [
                {
                  "id": "ml-01-06-01",
                  "type": "s",
                  "prompt": "按密度和含糖率做K均值聚类，训练前必须知道每只瓜是好是坏吗？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-06",
                  "source": [
                    "教师PPT 第01章 43–47页",
                    "无监督任务应用",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "聚类按特征分组，不以好坏标签训练。",
                  "version": 2,
                  "options": [
                    "不需要",
                    "需要"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "初始中心与无标签分组",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-06-02",
                  "type": "n",
                  "prompt": "把分组数设为3，需要选几个初始中心？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-06",
                  "source": [
                    "教师PPT 第01章 43–47页",
                    "无监督任务应用",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "每个簇从一个中心开始。",
                  "version": 2,
                  "answer": 3.0,
                  "verification": "3",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "初始中心与无标签分组",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-06-03",
                  "type": "s",
                  "prompt": "把编号最大的三只瓜作为初始中心，能保证它们分布得足够分散吗？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-06",
                  "source": [
                    "教师PPT 第01章 43–47页",
                    "无监督任务应用",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "应比较实际坐标。",
                  "version": 2,
                  "options": [
                    "能，编号越大距离越远",
                    "不能，编号不代表距离"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "初始中心与无标签分组",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-06-04",
                  "type": "s",
                  "prompt": "两个初始中心几乎重合，另一个远处的密集区域没有中心。最直接的问题是什么？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-06",
                  "source": [
                    "教师PPT 第01章 43–47页",
                    "无监督任务应用",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "初始中心覆盖不均会影响早期分组。",
                  "version": 2,
                  "options": [
                    "原始密度值会改变",
                    "两个中心可能争抢同一片样本",
                    "算法自动变成监督学习"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "初始中心与无标签分组",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-06-05",
                  "type": "s",
                  "prompt": "实验甲和乙分到一起的样本完全相同，只有组号1和2互换。结果变了吗？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-06",
                  "source": [
                    "教师PPT 第01章 43–47页",
                    "无监督任务应用",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "聚类结果由哪些样本在一组决定。",
                  "version": 2,
                  "options": [
                    "变了",
                    "没有"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "初始中心与无标签分组",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-06-06",
                  "type": "n",
                  "prompt": "实验中三种分组数各试三套初始中心，共运行几次？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-06",
                  "source": [
                    "教师PPT 第01章 43–47页",
                    "无监督任务应用",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "每种分组数都要试三种起点。",
                  "version": 2,
                  "answer": 9.0,
                  "verification": "3*3",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "初始中心与无标签分组",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-06-07",
                  "type": "m",
                  "prompt": "如果只想研究初始中心的影响，下面哪些条件应保持一致？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-06",
                  "source": [
                    "教师PPT 第01章 43–47页",
                    "无监督任务应用",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "比较时只改变研究的因素。",
                  "version": 2,
                  "options": [
                    "距离算法",
                    "初始中心的位置",
                    "分组数",
                    "样本和特征"
                  ],
                  "answer": [
                    0,
                    2,
                    3
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "初始中心与无标签分组",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-01-06-08",
                  "type": "s",
                  "prompt": "实验发现某组含糖率均值最高。能直接把它命名为“好瓜组”吗？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-06",
                  "source": [
                    "教师PPT 第01章 43–47页",
                    "无监督任务应用",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "高含糖率是观察到的特征，好坏需要额外依据。",
                  "version": 2,
                  "options": [
                    "不能，还要核查品质记录",
                    "能，组号就代表品质"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "初始中心与无标签分组",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                }
              ]
            },
            {
              "id": "ml-01-07",
              "title": "Notebook 与可复现计算",
              "pages": "49–53",
              "lesson": "Notebook 中编辑代码与运行代码是两件事；输出对应最近执行的状态。依据输入、公式和运行顺序复算结果，才能提供可信证据。",
              "topic": "编程复现",
              "questions": [
                {
                  "id": "ml-01-07-01",
                  "type": "s",
                  "prompt": "在Notebook里要用评论判断好评或差评。先读取文件，应保留哪两类内容？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-07",
                  "source": [
                    "教师PPT 第01章 49–53页",
                    "编程复现",
                    "MIT 6.036 · 作业 3 · 第 5 题"
                  ],
                  "explanation": "文本用作输入，实际评价用于训练和检验。",
                  "version": 2,
                  "options": [
                    "只保留模型猜测",
                    "评论文本和实际评价",
                    "仅保留文件行号"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 5 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "评论分类实验",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较评论文本的特征表示及分类效果。"
                  }
                },
                {
                  "id": "ml-01-07-02",
                  "type": "s",
                  "prompt": "词表只有“甜、脆、酸”。只记词有没有出现，评论“甜，脆，甜”的向量是什么？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-07",
                  "source": [
                    "教师PPT 第01章 49–53页",
                    "编程复现",
                    "MIT 6.036 · 作业 3 · 第 5 题"
                  ],
                  "explanation": "二值词袋只记录出现与否，重复的词只记一次。",
                  "version": 2,
                  "options": [
                    "1，0，1",
                    "1，1，0",
                    "2，1，0"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 5 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "评论分类实验",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较评论文本的特征表示及分类效果。"
                  }
                },
                {
                  "id": "ml-01-07-03",
                  "type": "f",
                  "prompt": "词表依次为“甜、脆、酸”。评论“酸，脆”用二值词袋表示为（0，1，____）。",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-07",
                  "source": [
                    "教师PPT 第01章 49–53页",
                    "编程复现",
                    "MIT 6.036 · 作业 3 · 第 5 题"
                  ],
                  "explanation": "第三个位置对应酸，文本中有这个词。",
                  "version": 2,
                  "answer": [
                    "1",
                    "１"
                  ],
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 5 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "评论分类实验",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较评论文本的特征表示及分类效果。"
                  }
                },
                {
                  "id": "ml-01-07-04",
                  "type": "s",
                  "prompt": "两条评论只交换了词序，词的种类完全相同。二值词袋能把它们分开吗？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-07",
                  "source": [
                    "教师PPT 第01章 49–53页",
                    "编程复现",
                    "MIT 6.036 · 作业 3 · 第 5 题"
                  ],
                  "explanation": "词袋舍弃了词序信息。",
                  "version": 2,
                  "options": [
                    "不能",
                    "能"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 5 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "评论分类实验",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较评论文本的特征表示及分类效果。"
                  }
                },
                {
                  "id": "ml-01-07-05",
                  "type": "o",
                  "prompt": "先后运行哪些单元才能得到一份可以复查的分类结果？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-07",
                  "source": [
                    "教师PPT 第01章 49–53页",
                    "编程复现",
                    "MIT 6.036 · 作业 3 · 第 5 题"
                  ],
                  "explanation": "同一列在训练和测试时必须代表同一个词。",
                  "version": 2,
                  "options": [
                    "用同一词表转换训练和测试文本",
                    "读入评论和标签",
                    "用训练评论建立词表",
                    "训练并检验分类器"
                  ],
                  "answer": [
                    1,
                    2,
                    0,
                    3
                  ],
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 5 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "评论分类实验",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较评论文本的特征表示及分类效果。"
                  }
                },
                {
                  "id": "ml-01-07-06",
                  "type": "s",
                  "prompt": "修改了建立词表的单元，却只重跑最后的评分单元。分数不变说明了什么？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-07",
                  "source": [
                    "教师PPT 第01章 49–53页",
                    "编程复现",
                    "MIT 6.036 · 作业 3 · 第 5 题"
                  ],
                  "explanation": "内存中的矩阵不会因上游代码改动自动重算。",
                  "version": 2,
                  "options": [
                    "可能仍用着旧的特征矩阵",
                    "新词表一定没有作用"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 5 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "评论分类实验",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较评论文本的特征表示及分类效果。"
                  }
                },
                {
                  "id": "ml-01-07-07",
                  "type": "s",
                  "prompt": "只用测试评论建立另一份词表，即使长度相同也有什么风险？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-07",
                  "source": [
                    "教师PPT 第01章 49–53页",
                    "编程复现",
                    "MIT 6.036 · 作业 3 · 第 5 题"
                  ],
                  "explanation": "模型依赖训练时的列顺序。",
                  "version": 2,
                  "options": [
                    "评论的真实评价会变化",
                    "同一列可能代表不同的词",
                    "文件必然读不出来"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 5 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "评论分类实验",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较评论文本的特征表示及分类效果。"
                  }
                },
                {
                  "id": "ml-01-07-08",
                  "type": "m",
                  "prompt": "要复现两套特征的比较，应留下哪些记录？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-07",
                  "source": [
                    "教师PPT 第01章 49–53页",
                    "编程复现",
                    "MIT 6.036 · 作业 3 · 第 5 题"
                  ],
                  "explanation": "数据、转换和评价方式共同决定分数。",
                  "version": 2,
                  "options": [
                    "训练测试划分",
                    "两次测试中最高的一个分数即可",
                    "词表生成方式",
                    "两次的评价指标"
                  ],
                  "answer": [
                    0,
                    2,
                    3
                  ],
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 5 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "评论分类实验",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较评论文本的特征表示及分类效果。"
                  }
                }
              ]
            },
            {
              "id": "ml-01-08",
              "title": "专业案例与综合核验",
              "pages": "54–63",
              "lesson": "工程任务先明确目标、观测与评价依据。材料强度需要独立实测，电子质检应同时考虑误判和漏判。",
              "topic": "材料与电子应用",
              "questions": [
                {
                  "id": "ml-01-08-01",
                  "type": "s",
                  "prompt": "要用对率回归判断好瓜，两个输入是什么？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-08",
                  "source": [
                    "教师PPT 第01章 54–63页",
                    "材料与电子应用",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "编号用于查找记录，好坏是预测目标。",
                  "version": 2,
                  "options": [
                    "编号与好瓜",
                    "密度与含糖率",
                    "含糖率与好瓜"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "编号",
                      "密度",
                      "含糖率",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "1",
                        "0.697",
                        "0.460",
                        "是"
                      ],
                      [
                        "9",
                        "0.666",
                        "0.091",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "西瓜品质分类",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-01-08-02",
                  "type": "n",
                  "prompt": "把好瓜记作1、坏瓜记作0。9号的训练标签是多少？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-08",
                  "source": [
                    "教师PPT 第01章 54–63页",
                    "材料与电子应用",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "记录显示9号不是好瓜。",
                  "version": 2,
                  "answer": 0.0,
                  "verification": "0",
                  "table": {
                    "head": [
                      "编号",
                      "密度",
                      "含糖率",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "1",
                        "0.697",
                        "0.460",
                        "是"
                      ],
                      [
                        "9",
                        "0.666",
                        "0.091",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "西瓜品质分类",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-01-08-03",
                  "type": "s",
                  "prompt": "1号与9号哪项测量值的绝对差更大？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-08",
                  "source": [
                    "教师PPT 第01章 54–63页",
                    "材料与电子应用",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "含糖率差0.369，密度差0.031。两条记录不足以判定全体特征的重要性。",
                  "version": 2,
                  "options": [
                    "含糖率",
                    "一样大",
                    "密度"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "编号",
                      "密度",
                      "含糖率",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "1",
                        "0.697",
                        "0.460",
                        "是"
                      ],
                      [
                        "9",
                        "0.666",
                        "0.091",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "西瓜品质分类",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-01-08-04",
                  "type": "s",
                  "prompt": "把训练集的好瓜列直接作为第三个输入，为什么高分不可信？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-08",
                  "source": [
                    "教师PPT 第01章 54–63页",
                    "材料与电子应用",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "把正确答案当输入造成了标签泄漏。",
                  "version": 2,
                  "options": [
                    "预测新瓜时还不知道它的好坏",
                    "好坏不能编码成数字",
                    "模型最多只能使用两个输入"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "编号",
                      "密度",
                      "含糖率",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "1",
                        "0.697",
                        "0.460",
                        "是"
                      ],
                      [
                        "9",
                        "0.666",
                        "0.091",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "西瓜品质分类",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-01-08-05",
                  "type": "n",
                  "prompt": "用两套公开数据比较十折和留一验证。每套数据最少要报告几个错误率？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-08",
                  "source": [
                    "教师PPT 第01章 54–63页",
                    "材料与电子应用",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "两种方法各得到一个错误率。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "2",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种验证方法",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-01-08-06",
                  "type": "n",
                  "prompt": "在100条记录上做留一验证，每次用于训练的有多少条？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-08",
                  "source": [
                    "教师PPT 第01章 54–63页",
                    "材料与电子应用",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "留出一条，其余全部用于训练。",
                  "version": 2,
                  "answer": 99.0,
                  "verification": "100-1",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种验证方法",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-01-08-07",
                  "type": "s",
                  "prompt": "十折验证中，能用同一条记录同时训练和检验同一个模型吗？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-08",
                  "source": [
                    "教师PPT 第01章 54–63页",
                    "材料与电子应用",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "同一轮中测试样本必须从训练集排除。",
                  "version": 2,
                  "options": [
                    "可以",
                    "不能"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种验证方法",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-01-08-08",
                  "type": "s",
                  "prompt": "甲数据只做十折，乙数据只做留一。错误率不同，能归因于验证方法吗？",
                  "chapter": "01",
                  "course": "ml",
                  "unit": "ml-01-08",
                  "source": [
                    "教师PPT 第01章 54–63页",
                    "材料与电子应用",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "要在相同数据上分别运行两种方法。",
                  "version": 2,
                  "options": [
                    "能，只看哪个数小",
                    "不能，数据集也不同"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种验证方法",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                }
              ]
            }
          ],
          "enabled": true
        },
        {
          "id": "02",
          "title": "线性回归、代价函数与梯度下降",
          "units": [
            {
              "id": "ml-02-01",
              "title": "认识一条预测线",
              "pages": "6–13",
              "lesson": "线性模型在一个输入下写作 ŷ = wx + b。w 表示输入每增加一个单位时的预测变化量，b 是输入为零时模型的值。",
              "topic": "线性回归与参数",
              "questions": [
                {
                  "id": "ml-02-01-01",
                  "type": "n",
                  "prompt": "一条回归直线在输入为0时预测为5。去掉截距，其他条件不变，此处会预测多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-01",
                  "source": [
                    "教师PPT 第02章 6–13页",
                    "线性回归与参数",
                    "周志华《机器学习》 · 习题 3.1"
                  ],
                  "explanation": "只剩斜率乘输入，输入为零时结果也为零。",
                  "version": 2,
                  "answer": 0.0,
                  "verification": "0*5",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "截距的含义",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "判断在哪些条件下线性回归可以省去截距。"
                  }
                },
                {
                  "id": "ml-02-01-02",
                  "type": "s",
                  "prompt": "直线必须经过原点时，哪个参数可以固定为零？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-01",
                  "source": [
                    "教师PPT 第02章 6–13页",
                    "线性回归与参数",
                    "周志华《机器学习》 · 习题 3.1"
                  ],
                  "explanation": "原点只限制直线在横坐标为零时的高度。",
                  "version": 2,
                  "options": [
                    "截距",
                    "斜率",
                    "两个都必须为零"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "截距的含义",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "判断在哪些条件下线性回归可以省去截距。"
                  }
                },
                {
                  "id": "ml-02-01-03",
                  "type": "s",
                  "prompt": "其他条件不变，把截距增加2。哪项描述正确？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-01",
                  "source": [
                    "教师PPT 第02章 6–13页",
                    "线性回归与参数",
                    "周志华《机器学习》 · 习题 3.1"
                  ],
                  "explanation": "每个样本的预测都增加相同的量。",
                  "version": 2,
                  "options": [
                    "直线变陡",
                    "只有第一个预测值增加2",
                    "直线整体上移2"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "截距的含义",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "判断在哪些条件下线性回归可以省去截距。"
                  }
                },
                {
                  "id": "ml-02-01-04",
                  "type": "n",
                  "prompt": "用普通最小二乘拟合含截距的直线。输入与目标的样本均值都为零，最优截距是多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-01",
                  "source": [
                    "教师PPT 第02章 6–13页",
                    "线性回归与参数",
                    "周志华《机器学习》 · 习题 3.1"
                  ],
                  "explanation": "回归线经过样本均值点，此处均值点就是原点。",
                  "version": 2,
                  "answer": 0.0,
                  "verification": "0-0",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "截距的含义",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "判断在哪些条件下线性回归可以省去截距。"
                  }
                },
                {
                  "id": "ml-02-01-05",
                  "type": "n",
                  "prompt": "只把输入减去平均值，目标平均值仍是20。含截距的最小二乘直线在输入为0处预测多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-01",
                  "source": [
                    "教师PPT 第02章 6–13页",
                    "线性回归与参数",
                    "周志华《机器学习》 · 习题 3.1"
                  ],
                  "explanation": "中心化后的输入均值为零，均值点的纵坐标仍为20。",
                  "version": 2,
                  "answer": 20.0,
                  "verification": "20-0",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "截距的含义",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "判断在哪些条件下线性回归可以省去截距。"
                  }
                },
                {
                  "id": "ml-02-01-06",
                  "type": "s",
                  "prompt": "输入里已有一列恒为1的特征。删去单独的截距后，哪项能起相同作用？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-01",
                  "source": [
                    "教师PPT 第02章 6–13页",
                    "线性回归与参数",
                    "周志华《机器学习》 · 习题 3.1"
                  ],
                  "explanation": "常数列乘一个权重就给所有预测加上同一个数。",
                  "version": 2,
                  "options": [
                    "每个样本的行号",
                    "常数列的权重",
                    "目标的最大值"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "截距的含义",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "判断在哪些条件下线性回归可以省去截距。"
                  }
                },
                {
                  "id": "ml-02-01-07",
                  "type": "s",
                  "prompt": "温标转换是直线关系，但0摄氏度对应32华氏度。用摄氏度预测华氏度，能强制过原点吗？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-01",
                  "source": [
                    "教师PPT 第02章 6–13页",
                    "线性回归与参数",
                    "周志华《机器学习》 · 习题 3.1"
                  ],
                  "explanation": "过原点会错误地把0摄氏度预测成0华氏度。",
                  "version": 2,
                  "options": [
                    "能",
                    "不能"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "截距的含义",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "判断在哪些条件下线性回归可以省去截距。"
                  }
                },
                {
                  "id": "ml-02-01-08",
                  "type": "o",
                  "prompt": "如何用中心化数据拟合无截距直线，再恢复到原单位？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-01",
                  "source": [
                    "教师PPT 第02章 6–13页",
                    "线性回归与参数",
                    "周志华《机器学习》 · 习题 3.1"
                  ],
                  "explanation": "中心化临时移动了原点，最后要恢复目标的基准。",
                  "version": 2,
                  "options": [
                    "给预测加回训练目标均值",
                    "拟合过原点的直线",
                    "把同样中心化的新输入送入模型",
                    "用训练均值中心化输入和目标"
                  ],
                  "answer": [
                    3,
                    1,
                    2,
                    0
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "截距的含义",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "判断在哪些条件下线性回归可以省去截距。"
                  }
                }
              ]
            },
            {
              "id": "ml-02-02",
              "title": "从残差到代价",
              "pages": "14–26",
              "lesson": "本课程用残差 e=ŷ−y，半均方代价 J=Σe²/(2m)。平方使正负误差不能互相抵消；平均便于同规则比较。",
              "topic": "残差、平方代价",
              "questions": [
                {
                  "id": "ml-02-02-01",
                  "type": "n",
                  "prompt": "规定偏差等于预测减实测。甲的偏差是多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-02",
                  "source": [
                    "教师PPT 第02章 14–26页",
                    "残差、平方代价",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "模型高估了2。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "8-6",
                  "table": {
                    "head": [
                      "样本",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "6",
                        "8"
                      ],
                      [
                        "乙",
                        "12",
                        "10"
                      ],
                      [
                        "丙",
                        "9",
                        "9"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "均方损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-02-02",
                  "type": "s",
                  "prompt": "甲和乙的偏差之和为零，可以说两次都预测准确吗？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-02",
                  "source": [
                    "教师PPT 第02章 14–26页",
                    "残差、平方代价",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "两次各偏离2，只是方向相反。",
                  "version": 2,
                  "options": [
                    "不可以，高估和低估抵消了",
                    "可以，误差已经为零"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "样本",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "6",
                        "8"
                      ],
                      [
                        "乙",
                        "12",
                        "10"
                      ],
                      [
                        "丙",
                        "9",
                        "9"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "均方损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-02-03",
                  "type": "s",
                  "prompt": "哪两条记录对平方损失的贡献一样大？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-02",
                  "source": [
                    "教师PPT 第02章 14–26页",
                    "残差、平方代价",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "正2与负2的平方都是4。",
                  "version": 2,
                  "options": [
                    "甲和丙",
                    "甲和乙",
                    "乙和丙"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "样本",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "6",
                        "8"
                      ],
                      [
                        "乙",
                        "12",
                        "10"
                      ],
                      [
                        "丙",
                        "9",
                        "9"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "均方损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-02-04",
                  "type": "n",
                  "prompt": "按本题的均方损失定义，三项平方和为8。接下来除以多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-02",
                  "source": [
                    "教师PPT 第02章 14–26页",
                    "残差、平方代价",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "分母是样本数，预测正确的丙也要计入。",
                  "version": 2,
                  "answer": 3.0,
                  "verification": "1+1+1",
                  "table": {
                    "head": [
                      "样本",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "6",
                        "8"
                      ],
                      [
                        "乙",
                        "12",
                        "10"
                      ],
                      [
                        "丙",
                        "9",
                        "9"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "均方损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-02-05",
                  "type": "s",
                  "prompt": "如果删除丙，模型不变，剩余样本的均方损失会怎样？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-02",
                  "source": [
                    "教师PPT 第02章 14–26页",
                    "残差、平方代价",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "原来是三条记录分摊8，现在只有两条。",
                  "version": 2,
                  "options": [
                    "上升",
                    "不变",
                    "下降"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "样本",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "6",
                        "8"
                      ],
                      [
                        "乙",
                        "12",
                        "10"
                      ],
                      [
                        "丙",
                        "9",
                        "9"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "均方损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-02-06",
                  "type": "s",
                  "prompt": "把甲的预测从8改为7，甲的平方误差变为原来的多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-02",
                  "source": [
                    "教师PPT 第02章 14–26页",
                    "残差、平方代价",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "偏差从2减为1，平方从4减为1。",
                  "version": 2,
                  "options": [
                    "四倍",
                    "二分之一",
                    "四分之一"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "样本",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "6",
                        "8"
                      ],
                      [
                        "乙",
                        "12",
                        "10"
                      ],
                      [
                        "丙",
                        "9",
                        "9"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "均方损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-02-07",
                  "type": "o",
                  "prompt": "这份作业要求返回均方损失。请排列程序的计算顺序。",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-02",
                  "source": [
                    "教师PPT 第02章 14–26页",
                    "残差、平方代价",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "对平均偏差求平方会掩盖方向相反的错误。",
                  "version": 2,
                  "options": [
                    "逐条预测",
                    "将每个差值平方",
                    "逐条计算预测与实测之差",
                    "取所有平方值的平均数"
                  ],
                  "answer": [
                    0,
                    2,
                    1,
                    3
                  ],
                  "table": {
                    "head": [
                      "样本",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "6",
                        "8"
                      ],
                      [
                        "乙",
                        "12",
                        "10"
                      ],
                      [
                        "丙",
                        "9",
                        "9"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "均方损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-02-08",
                  "type": "s",
                  "prompt": "课程里的代价是均方损失的一半。把同一条直线的均方损失除以2，会改变最佳直线吗？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-02",
                  "source": [
                    "教师PPT 第02章 14–26页",
                    "残差、平方代价",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "所有候选值都乘同一个正数，大小顺序不变。",
                  "version": 2,
                  "options": [
                    "会",
                    "不会"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "样本",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "6",
                        "8"
                      ],
                      [
                        "乙",
                        "12",
                        "10"
                      ],
                      [
                        "丙",
                        "9",
                        "9"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "均方损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                }
              ]
            },
            {
              "id": "ml-02-03",
              "title": "数据空间与代价曲面",
              "pages": "27–32",
              "lesson": "数据图的点是观测记录，参数图的点是一组候选参数。每组参数对应一条模型直线及一个代价；等高线连接相同代价。",
              "topic": "参数空间",
              "questions": [
                {
                  "id": "ml-02-03-01",
                  "type": "s",
                  "prompt": "把三个模型画在参数平面上，横轴为斜率、纵轴为截距。乙的位置是哪里？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-03",
                  "source": [
                    "教师PPT 第02章 27–32页",
                    "参数空间",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "读乙行的斜率与截距，末列是曲面高度。",
                  "version": 2,
                  "options": [
                    "（2，1）",
                    "（1，1）",
                    "（1，2）"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "模型",
                      "斜率",
                      "截距",
                      "均方损失"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "0",
                        "5"
                      ],
                      [
                        "乙",
                        "1",
                        "2",
                        "1"
                      ],
                      [
                        "丙",
                        "2",
                        "2",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "线性回归的目标函数",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-03-02",
                  "type": "s",
                  "prompt": "哪一对模型的预测直线互相平行？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-03",
                  "source": [
                    "教师PPT 第02章 27–32页",
                    "参数空间",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "斜率相同，只有截距不同。",
                  "version": 2,
                  "options": [
                    "乙和丙",
                    "甲和丙",
                    "甲和乙"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "模型",
                      "斜率",
                      "截距",
                      "均方损失"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "0",
                        "5"
                      ],
                      [
                        "乙",
                        "1",
                        "2",
                        "1"
                      ],
                      [
                        "丙",
                        "2",
                        "2",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "线性回归的目标函数",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-03-03",
                  "type": "s",
                  "prompt": "要单独研究斜率变化对损失的影响，应比较哪两个模型？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-03",
                  "source": [
                    "教师PPT 第02章 27–32页",
                    "参数空间",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "乙、丙的截距同为2。",
                  "version": 2,
                  "options": [
                    "甲和乙",
                    "甲和丙",
                    "乙和丙"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "模型",
                      "斜率",
                      "截距",
                      "均方损失"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "0",
                        "5"
                      ],
                      [
                        "乙",
                        "1",
                        "2",
                        "1"
                      ],
                      [
                        "丙",
                        "2",
                        "2",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "线性回归的目标函数",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-03-04",
                  "type": "s",
                  "prompt": "如果纵向高度表示均方损失，哪一个点最低？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-03",
                  "source": [
                    "教师PPT 第02章 27–32页",
                    "参数空间",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "三组参数中，乙的损失最小。",
                  "version": 2,
                  "options": [
                    "乙",
                    "甲",
                    "丙"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "模型",
                      "斜率",
                      "截距",
                      "均方损失"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "0",
                        "5"
                      ],
                      [
                        "乙",
                        "1",
                        "2",
                        "1"
                      ],
                      [
                        "丙",
                        "2",
                        "2",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "线性回归的目标函数",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-03-05",
                  "type": "n",
                  "prompt": "甲换成乙，损失降低了多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-03",
                  "source": [
                    "教师PPT 第02章 27–32页",
                    "参数空间",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "固定斜率后，损失从5降到1。",
                  "version": 2,
                  "answer": 4.0,
                  "verification": "5-1",
                  "table": {
                    "head": [
                      "模型",
                      "斜率",
                      "截距",
                      "均方损失"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "0",
                        "5"
                      ],
                      [
                        "乙",
                        "1",
                        "2",
                        "1"
                      ],
                      [
                        "丙",
                        "2",
                        "2",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "线性回归的目标函数",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-03-06",
                  "type": "s",
                  "prompt": "乙的损失最低，能据此断言已经找到所有参数中的最优解吗？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-03",
                  "source": [
                    "教师PPT 第02章 27–32页",
                    "参数空间",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "其他斜率和截距组合没有列在表中。",
                  "version": 2,
                  "options": [
                    "不能，只检查了三个点",
                    "能，最小的数字就是全局最小值"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "模型",
                      "斜率",
                      "截距",
                      "均方损失"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "0",
                        "5"
                      ],
                      [
                        "乙",
                        "1",
                        "2",
                        "1"
                      ],
                      [
                        "丙",
                        "2",
                        "2",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "线性回归的目标函数",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-03-07",
                  "type": "n",
                  "prompt": "样本输入为2，模型丙对它的预测是多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-03",
                  "source": [
                    "教师PPT 第02章 27–32页",
                    "参数空间",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "斜率2乘输入2，再加截距2。",
                  "version": 2,
                  "answer": 6.0,
                  "verification": "2*2+2",
                  "table": {
                    "head": [
                      "模型",
                      "斜率",
                      "截距",
                      "均方损失"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "0",
                        "5"
                      ],
                      [
                        "乙",
                        "1",
                        "2",
                        "1"
                      ],
                      [
                        "丙",
                        "2",
                        "2",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "线性回归的目标函数",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-03-08",
                  "type": "s",
                  "prompt": "丙的损失为4，是不是每条记录的预测都相差4？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-03",
                  "source": [
                    "教师PPT 第02章 27–32页",
                    "参数空间",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "平均平方误差无法还原每个样本的偏差。",
                  "version": 2,
                  "options": [
                    "不是，表中是整批平方误差的平均值",
                    "是，每次都偏差4"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "模型",
                      "斜率",
                      "截距",
                      "均方损失"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "0",
                        "5"
                      ],
                      [
                        "乙",
                        "1",
                        "2",
                        "1"
                      ],
                      [
                        "丙",
                        "2",
                        "2",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "线性回归的目标函数",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                }
              ]
            },
            {
              "id": "ml-02-04",
              "title": "梯度下降与步长",
              "pages": "33–43",
              "lesson": "梯度提供代价局部上升最快的方向，向负梯度更新参数。学习率控制步幅；有限步长是否降低代价需观察实际结果。",
              "topic": "同步更新、收敛与步长",
              "questions": [
                {
                  "id": "ml-02-04-01",
                  "type": "s",
                  "prompt": "当前参数为3，梯度为正，学习率大于0。参数会往哪个方向变化？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-04",
                  "source": [
                    "教师PPT 第02章 33–43页",
                    "同步更新、收敛与步长",
                    "MIT 6.036 · 作业 4 · 第 6 题"
                  ],
                  "explanation": "沿负梯度方向走一步。",
                  "version": 2,
                  "options": [
                    "保持不变",
                    "减小",
                    "增大"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 4 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw4/MIT_6_036_HW04_Colab_notebook_%28OLL%29.ipynb",
                    "topic": "梯度下降的一步",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现梯度下降并用数值方法检查梯度。"
                  }
                },
                {
                  "id": "ml-02-04-02",
                  "type": "n",
                  "prompt": "当前参数为3，梯度为2，学习率为0.1。更新后的参数是多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-04",
                  "source": [
                    "教师PPT 第02章 33–43页",
                    "同步更新、收敛与步长",
                    "MIT 6.036 · 作业 4 · 第 6 题"
                  ],
                  "explanation": "本次减去0.2。",
                  "version": 2,
                  "answer": 2.8,
                  "verification": "3-0.1*2",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 4 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw4/MIT_6_036_HW04_Colab_notebook_%28OLL%29.ipynb",
                    "topic": "梯度下降的一步",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现梯度下降并用数值方法检查梯度。"
                  }
                },
                {
                  "id": "ml-02-04-03",
                  "type": "s",
                  "prompt": "梯度不变，学习率从0.1改为0.2，第一步的移动距离怎样变化？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-04",
                  "source": [
                    "教师PPT 第02章 33–43页",
                    "同步更新、收敛与步长",
                    "MIT 6.036 · 作业 4 · 第 6 题"
                  ],
                  "explanation": "同一位置的梯度相同，学习率直接控制步长。",
                  "version": 2,
                  "options": [
                    "不变",
                    "增至两倍",
                    "减半"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 4 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw4/MIT_6_036_HW04_Colab_notebook_%28OLL%29.ipynb",
                    "topic": "梯度下降的一步",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现梯度下降并用数值方法检查梯度。"
                  }
                },
                {
                  "id": "ml-02-04-04",
                  "type": "s",
                  "prompt": "梯度为负，参数本身也为负。用正学习率更新，参数值会怎样？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-04",
                  "source": [
                    "教师PPT 第02章 33–43页",
                    "同步更新、收敛与步长",
                    "MIT 6.036 · 作业 4 · 第 6 题"
                  ],
                  "explanation": "减去负数就是加上正数。",
                  "version": 2,
                  "options": [
                    "增大",
                    "减小",
                    "由参数符号决定"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 4 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw4/MIT_6_036_HW04_Colab_notebook_%28OLL%29.ipynb",
                    "topic": "梯度下降的一步",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现梯度下降并用数值方法检查梯度。"
                  }
                },
                {
                  "id": "ml-02-04-05",
                  "type": "s",
                  "prompt": "下降程序把学习率误设为0，损失连续不变。能说明已经最优吗？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-04",
                  "source": [
                    "教师PPT 第02章 33–43页",
                    "同步更新、收敛与步长",
                    "MIT 6.036 · 作业 4 · 第 6 题"
                  ],
                  "explanation": "步长为零，即使梯度很大也不会更新。",
                  "version": 2,
                  "options": [
                    "不能，参数根本没有移动",
                    "能，损失不再改变"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 4 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw4/MIT_6_036_HW04_Colab_notebook_%28OLL%29.ipynb",
                    "topic": "梯度下降的一步",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现梯度下降并用数值方法检查梯度。"
                  }
                },
                {
                  "id": "ml-02-04-06",
                  "type": "n",
                  "prompt": "记录初始位置和每次更新后的位置。迭代5次，共应保存几个位置？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-04",
                  "source": [
                    "教师PPT 第02章 33–43页",
                    "同步更新、收敛与步长",
                    "MIT 6.036 · 作业 4 · 第 6 题"
                  ],
                  "explanation": "还要包含最开始的位置。",
                  "version": 2,
                  "answer": 6.0,
                  "verification": "5+1",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 4 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw4/MIT_6_036_HW04_Colab_notebook_%28OLL%29.ipynb",
                    "topic": "梯度下降的一步",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现梯度下降并用数值方法检查梯度。"
                  }
                },
                {
                  "id": "ml-02-04-07",
                  "type": "s",
                  "prompt": "对同一个光滑的碗形损失函数，迭代时越过最低点且损失越来越大，优先试什么？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-04",
                  "source": [
                    "教师PPT 第02章 33–43页",
                    "同步更新、收敛与步长",
                    "MIT 6.036 · 作业 4 · 第 6 题"
                  ],
                  "explanation": "过大的步长会让参数来回越过谷底且越走越远。",
                  "version": 2,
                  "options": [
                    "降低学习率",
                    "继续增大学习率",
                    "把损失改名为准确率"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 4 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw4/MIT_6_036_HW04_Colab_notebook_%28OLL%29.ipynb",
                    "topic": "梯度下降的一步",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现梯度下降并用数值方法检查梯度。"
                  }
                },
                {
                  "id": "ml-02-04-08",
                  "type": "m",
                  "prompt": "要单独比较两种步长，哪些条件应相同？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-04",
                  "source": [
                    "教师PPT 第02章 33–43页",
                    "同步更新、收敛与步长",
                    "MIT 6.036 · 作业 4 · 第 6 题"
                  ],
                  "explanation": "轨迹是比较结果，不能预先固定。",
                  "version": 2,
                  "options": [
                    "目标函数",
                    "每一步的更新后位置",
                    "迭代次数",
                    "初始参数"
                  ],
                  "answer": [
                    0,
                    2,
                    3
                  ],
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 4 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw4/MIT_6_036_HW04_Colab_notebook_%28OLL%29.ipynb",
                    "topic": "梯度下降的一步",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现梯度下降并用数值方法检查梯度。"
                  }
                }
              ]
            },
            {
              "id": "ml-02-05",
              "title": "一次批量更新怎么算",
              "pages": "44–55",
              "lesson": "对 J=Σ(ŷ−y)²/(2m)，斜率梯度为 Σex/m，截距梯度为 Σe/m，使用全批训练样本。",
              "topic": "一元梯度与更新账本",
              "questions": [
                {
                  "id": "ml-02-05-01",
                  "type": "s",
                  "prompt": "两条记录的预测都为3。当前的直线是什么样？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-05",
                  "source": [
                    "教师PPT 第02章 44–55页",
                    "一元梯度与更新账本",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "不同输入得到相同预测，斜率为零。",
                  "version": 2,
                  "options": [
                    "向右上方倾斜",
                    "竖直线",
                    "水平线"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "样本",
                      "输入",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "2",
                        "3"
                      ],
                      [
                        "乙",
                        "3",
                        "4",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "整批梯度",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-05-02",
                  "type": "s",
                  "prompt": "按预测减实测计算，甲和乙的偏差分别是多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-05",
                  "source": [
                    "教师PPT 第02章 44–55页",
                    "一元梯度与更新账本",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "甲高估，乙低估。",
                  "version": 2,
                  "options": [
                    "正1和正1",
                    "负1和正1",
                    "正1和负1"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "样本",
                      "输入",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "2",
                        "3"
                      ],
                      [
                        "乙",
                        "3",
                        "4",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "整批梯度",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-05-03",
                  "type": "n",
                  "prompt": "在当前直线上，两条记录的偏差平均值为零。截距梯度是多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-05",
                  "source": [
                    "教师PPT 第02章 44–55页",
                    "一元梯度与更新账本",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "均方损失对截距的梯度等于平均偏差的两倍。",
                  "version": 2,
                  "answer": 0.0,
                  "verification": "2*(1-1)/2",
                  "table": {
                    "head": [
                      "样本",
                      "输入",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "2",
                        "3"
                      ],
                      [
                        "乙",
                        "3",
                        "4",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "整批梯度",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-05-04",
                  "type": "s",
                  "prompt": "哪条记录对斜率梯度的影响更大？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-05",
                  "source": [
                    "教师PPT 第02章 44–55页",
                    "一元梯度与更新账本",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "两条误差大小相同，乙的输入是甲的三倍。",
                  "version": 2,
                  "options": [
                    "乙",
                    "一样大",
                    "甲"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "样本",
                      "输入",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "2",
                        "3"
                      ],
                      [
                        "乙",
                        "3",
                        "4",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "整批梯度",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-05-05",
                  "type": "s",
                  "prompt": "用输入乘以偏差，甲和乙分别得到1和负3。斜率梯度的符号是什么？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-05",
                  "source": [
                    "教师PPT 第02章 44–55页",
                    "一元梯度与更新账本",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "加总后仍是负数。",
                  "version": 2,
                  "options": [
                    "负",
                    "零",
                    "正"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "样本",
                      "输入",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "2",
                        "3"
                      ],
                      [
                        "乙",
                        "3",
                        "4",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "整批梯度",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-05-06",
                  "type": "s",
                  "prompt": "用正学习率同时更新两个参数，结果如何？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-05",
                  "source": [
                    "教师PPT 第02章 44–55页",
                    "一元梯度与更新账本",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "斜率梯度为负，截距梯度为零。",
                  "version": 2,
                  "options": [
                    "斜率不变，截距增大",
                    "两者都不变",
                    "斜率增大，截距不变"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "样本",
                      "输入",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "2",
                        "3"
                      ],
                      [
                        "乙",
                        "3",
                        "4",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "整批梯度",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-05-07",
                  "type": "o",
                  "prompt": "要实现一次批量更新，请给操作排序。",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-05",
                  "source": [
                    "教师PPT 第02章 44–55页",
                    "一元梯度与更新账本",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "两个梯度都应来自同一组参数。",
                  "version": 2,
                  "options": [
                    "用当前参数算全部预测",
                    "同时更新斜率和截距",
                    "汇总两个参数各自的梯度"
                  ],
                  "answer": [
                    0,
                    2,
                    1
                  ],
                  "table": {
                    "head": [
                      "样本",
                      "输入",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "2",
                        "3"
                      ],
                      [
                        "乙",
                        "3",
                        "4",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "整批梯度",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                },
                {
                  "id": "ml-02-05-08",
                  "type": "s",
                  "prompt": "只根据甲就立即更新，再算乙。程序仍在做上表的整批更新吗？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-05",
                  "source": [
                    "教师PPT 第02章 44–55页",
                    "一元梯度与更新账本",
                    "MIT 6.036 · 作业 5 · 第 6 题"
                  ],
                  "explanation": "逐样本更新可能经过另一条路径。",
                  "version": 2,
                  "options": [
                    "是，最后都看过两条记录",
                    "没有，乙使用的参数已改变"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "样本",
                      "输入",
                      "实测",
                      "预测"
                    ],
                    "rows": [
                      [
                        "甲",
                        "1",
                        "2",
                        "3"
                      ],
                      [
                        "乙",
                        "3",
                        "4",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 6 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "整批梯度",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现线性回归损失及对权重和截距的梯度。"
                  }
                }
              ]
            },
            {
              "id": "ml-02-06",
              "title": "从一个特征到多个特征",
              "pages": "56–66",
              "lesson": "多元线性回归用多个特征的加权和加截距。梯度按特征列计算，各权重仍使用同一旧残差序列同步更新。",
              "topic": "多特征预测与梯度",
              "questions": [
                {
                  "id": "ml-02-06-01",
                  "type": "m",
                  "prompt": "在汽车里程预测中，可把哪些字段同时用作输入？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-06",
                  "source": [
                    "教师PPT 第02章 56–66页",
                    "多特征预测与梯度",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "前三项是车辆属性，MPG是回归目标。",
                  "version": 2,
                  "options": [
                    "车重",
                    "要预测的MPG",
                    "排量",
                    "马力"
                  ],
                  "answer": [
                    0,
                    2,
                    3
                  ],
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "多特征里程预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-02-06-02",
                  "type": "n",
                  "prompt": "只用车重和马力，不算截距，需要几个权重？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-06",
                  "source": [
                    "教师PPT 第02章 56–66页",
                    "多特征预测与梯度",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "每个输入各有一个权重。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "1+1",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "多特征里程预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-02-06-03",
                  "type": "s",
                  "prompt": "特征顺序从“车重、马力”换成“马力、车重”。怎样保持同一模型？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-06",
                  "source": [
                    "教师PPT 第02章 56–66页",
                    "多特征预测与梯度",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "权重始终要和对应的特征相乘。",
                  "version": 2,
                  "options": [
                    "把权重都变成正数",
                    "同步交换两个权重",
                    "只改截距"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "多特征里程预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-02-06-04",
                  "type": "s",
                  "prompt": "把产地编码为1、2、3，再直接乘一个权重，会引入什么假设？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-06",
                  "source": [
                    "教师PPT 第02章 56–66页",
                    "多特征预测与梯度",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "编号大小未必代表有意义的差异，可用独热编码。",
                  "version": 2,
                  "options": [
                    "产地都是连续测量值",
                    "产地之间有固定顺序和等间隔效应",
                    "产地对预测没有作用"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "多特征里程预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-02-06-05",
                  "type": "s",
                  "prompt": "产地有三类。保留全部三列做独热编码，第二类如何表示？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-06",
                  "source": [
                    "教师PPT 第02章 56–66页",
                    "多特征预测与梯度",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "只有所属类别的指示列为1。",
                  "version": 2,
                  "options": [
                    "0，2，0",
                    "1，1，0",
                    "0，1，0"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "多特征里程预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-02-06-06",
                  "type": "s",
                  "prompt": "在车重和马力之外加入两者的乘积，这一列能表示什么？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-06",
                  "source": [
                    "教师PPT 第02章 56–66页",
                    "多特征预测与梯度",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "乘积项能表达交互作用。",
                  "version": 2,
                  "options": [
                    "车辆所属行号",
                    "一种特征的影响随另一种特征而变",
                    "测试集真实里程"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "多特征里程预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-02-06-07",
                  "type": "s",
                  "prompt": "提高多项式次数后，训练误差降低了。还需要比较什么才知道新车预测有无改善？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-06",
                  "source": [
                    "教师PPT 第02章 56–66页",
                    "多特征预测与梯度",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "更复杂的模型也可能只是在拟合训练噪声。",
                  "version": 2,
                  "options": [
                    "相同验证划分上的误差",
                    "训练文件大小",
                    "特征名称的长度"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "多特征里程预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-02-06-08",
                  "type": "s",
                  "prompt": "两个模型使用不同输入。怎样比较才公平？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-06",
                  "source": [
                    "教师PPT 第02章 56–66页",
                    "多特征预测与梯度",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "更换样本或单位都会干扰比较。",
                  "version": 2,
                  "options": [
                    "一个报标准化误差，另一个报原单位",
                    "各自挑误差最小的车辆",
                    "用相同车辆和相同评价单位"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "多特征里程预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                }
              ]
            },
            {
              "id": "ml-02-07",
              "title": "特征缩放与原单位",
              "pages": "67–78",
              "lesson": "可对不同尺度特征进行缩放；缩放参数只从训练集计算，再应用到验证与测试。标准化改变输入单位，不代表删除真实记录。",
              "topic": "缩放、原单位",
              "questions": [
                {
                  "id": "ml-02-07-01",
                  "type": "n",
                  "prompt": "训练数据的最小值是10，最大值是50，均值是30，标准差是10。把数值线性缩放到0至1，原来的30变成多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-07",
                  "source": [
                    "教师PPT 第02章 67–78页",
                    "缩放、原单位",
                    "周志华《机器学习》 · 习题 2.8"
                  ],
                  "explanation": "30正好位于10和50的中间。",
                  "version": 2,
                  "answer": 0.5,
                  "verification": "(30-10)/(50-10)",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.8",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种特征缩放",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较最小最大规范化与标准化的特点。"
                  }
                },
                {
                  "id": "ml-02-07-02",
                  "type": "s",
                  "prompt": "训练数据的最小值是10，最大值是50，均值是30，标准差是10。使用训练范围做最小最大缩放，新样本60会落在哪里？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-07",
                  "source": [
                    "教师PPT 第02章 67–78页",
                    "缩放、原单位",
                    "周志华《机器学习》 · 习题 2.8"
                  ],
                  "explanation": "没有截断时，超过训练最大值就会超出原区间。",
                  "version": 2,
                  "options": [
                    "小于0",
                    "大于1",
                    "恰好等于1"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.8",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种特征缩放",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较最小最大规范化与标准化的特点。"
                  }
                },
                {
                  "id": "ml-02-07-03",
                  "type": "n",
                  "prompt": "训练数据的最小值是10，最大值是50，均值是30，标准差是10。按标准分数转换，原来的30变成多少？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-07",
                  "source": [
                    "教师PPT 第02章 67–78页",
                    "缩放、原单位",
                    "周志华《机器学习》 · 习题 2.8"
                  ],
                  "explanation": "先减均值，因此均值对应零。",
                  "version": 2,
                  "answer": 0.0,
                  "verification": "(30-30)/10",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.8",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种特征缩放",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较最小最大规范化与标准化的特点。"
                  }
                },
                {
                  "id": "ml-02-07-04",
                  "type": "n",
                  "prompt": "训练数据的最小值是10，最大值是50，均值是30，标准差是10。一个标准分数是负1，对应哪个原始值？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-07",
                  "source": [
                    "教师PPT 第02章 67–78页",
                    "缩放、原单位",
                    "周志华《机器学习》 · 习题 2.8"
                  ],
                  "explanation": "比均值低一个标准差。",
                  "version": 2,
                  "answer": 20.0,
                  "verification": "30-10",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.8",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种特征缩放",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较最小最大规范化与标准化的特点。"
                  }
                },
                {
                  "id": "ml-02-07-05",
                  "type": "s",
                  "prompt": "用训练集确定缩放规则，再处理新样本。新增一个极大的观测值后，原有普通数值在最小最大缩放下容易怎样变化？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-07",
                  "source": [
                    "教师PPT 第02章 67–78页",
                    "缩放、原单位",
                    "周志华《机器学习》 · 习题 2.8"
                  ],
                  "explanation": "极差被极端值拉大了。",
                  "version": 2,
                  "options": [
                    "挤在更窄的区间里",
                    "相对次序必定反转",
                    "总是均匀分布"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.8",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种特征缩放",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较最小最大规范化与标准化的特点。"
                  }
                },
                {
                  "id": "ml-02-07-06",
                  "type": "s",
                  "prompt": "用训练集确定缩放规则，再处理新样本。某列所有样本都相同。两种缩放会遇到什么共同问题？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-07",
                  "source": [
                    "教师PPT 第02章 67–78页",
                    "缩放、原单位",
                    "周志华《机器学习》 · 习题 2.8"
                  ],
                  "explanation": "极差和标准差都为零，应单独处理常数列。",
                  "version": 2,
                  "options": [
                    "平均值无法计算",
                    "出现无穷多个类别",
                    "分母为零"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.8",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种特征缩放",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较最小最大规范化与标准化的特点。"
                  }
                },
                {
                  "id": "ml-02-07-07",
                  "type": "m",
                  "prompt": "用训练集确定缩放规则，再处理新样本。下列哪些量应从训练集估计，再用于验证集？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-07",
                  "source": [
                    "教师PPT 第02章 67–78页",
                    "缩放、原单位",
                    "周志华《机器学习》 · 习题 2.8"
                  ],
                  "explanation": "验证集不应参与拟合输入转换。",
                  "version": 2,
                  "options": [
                    "训练标准差",
                    "训练均值",
                    "训练极值",
                    "验证集的目标平均误差"
                  ],
                  "answer": [
                    0,
                    1,
                    2
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.8",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种特征缩放",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较最小最大规范化与标准化的特点。"
                  }
                },
                {
                  "id": "ml-02-07-08",
                  "type": "n",
                  "prompt": "训练里程均值为25 MPG，标准差为5 MPG。模型预测标准分数为1，原单位预测是多少 MPG？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-07",
                  "source": [
                    "教师PPT 第02章 67–78页",
                    "缩放、原单位",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "在均值上加一个标准差。",
                  "version": 2,
                  "answer": 30.0,
                  "verification": "25+5",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "恢复里程单位",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                }
              ]
            },
            {
              "id": "ml-02-08",
              "title": "比较模型与专业迁移",
              "pages": "79–89",
              "lesson": "回归实验需要在相同数据和规则下比较；训练拟合不是最终目标。专业应用先明确预测时可知的特征、评价样本、指标与证据边界。",
              "topic": "专业验证与综合",
              "questions": [
                {
                  "id": "ml-02-08-01",
                  "type": "s",
                  "prompt": "三个模型共用一份训练集和另一份验证集。表中是均方根误差，单位为MPG。按验证误差选哪个模型？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-08",
                  "source": [
                    "教师PPT 第02章 79–89页",
                    "专业验证与综合",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "丙在未参与训练的车辆上误差最小。",
                  "version": 2,
                  "options": [
                    "乙",
                    "甲",
                    "丙"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "模型",
                      "训练误差",
                      "验证误差"
                    ],
                    "rows": [
                      [
                        "甲",
                        "2",
                        "4"
                      ],
                      [
                        "乙",
                        "1",
                        "5"
                      ],
                      [
                        "丙",
                        "3",
                        "3.5"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "交叉验证与里程误差",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-02-08-02",
                  "type": "s",
                  "prompt": "表中误差的单位都是MPG。哪个模型的训练误差和验证误差相差最大？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-08",
                  "source": [
                    "教师PPT 第02章 79–89页",
                    "专业验证与综合",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "乙从1升至5，相差4。",
                  "version": 2,
                  "options": [
                    "甲",
                    "丙",
                    "乙"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "模型",
                      "训练误差",
                      "验证误差"
                    ],
                    "rows": [
                      [
                        "甲",
                        "2",
                        "4"
                      ],
                      [
                        "乙",
                        "1",
                        "5"
                      ],
                      [
                        "丙",
                        "3",
                        "3.5"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "交叉验证与里程误差",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-02-08-03",
                  "type": "s",
                  "prompt": "模型乙只在训练误差上占优。为什么不能凭这一点推荐它？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-08",
                  "source": [
                    "教师PPT 第02章 79–89页",
                    "专业验证与综合",
                    "MIT 6.036 · 作业 5 · 第 9 题"
                  ],
                  "explanation": "已有验证结果与训练排名相反。",
                  "version": 2,
                  "options": [
                    "只要输入多就一定更差",
                    "它对未见车辆的预测误差更大",
                    "训练误差越小模型越差"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "模型",
                      "训练误差",
                      "验证误差"
                    ],
                    "rows": [
                      [
                        "甲",
                        "2",
                        "4"
                      ],
                      [
                        "乙",
                        "1",
                        "5"
                      ],
                      [
                        "丙",
                        "3",
                        "3.5"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 9 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "交叉验证与里程误差",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用汽车属性预测每加仑能行驶的英里数。"
                  }
                },
                {
                  "id": "ml-02-08-04",
                  "type": "s",
                  "prompt": "两套UCI数据分别用十折和留一法评估对率回归。应怎样整理结果？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-08",
                  "source": [
                    "教师PPT 第02章 79–89页",
                    "专业验证与综合",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "保留两组配对结果才能比较方法。",
                  "version": 2,
                  "options": [
                    "每套只报更好的分数",
                    "每套数据各列两种方法的错误率",
                    "所有数据混合成一个准确率"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种错误率的比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-02-08-05",
                  "type": "n",
                  "prompt": "某数据集有200条记录。留一验证需要拟合几次？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-08",
                  "source": [
                    "教师PPT 第02章 79–89页",
                    "专业验证与综合",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "每个样本都轮流做一次独立测试。",
                  "version": 2,
                  "answer": 200.0,
                  "verification": "200",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种错误率的比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-02-08-06",
                  "type": "n",
                  "prompt": "数据集共有200条记录，标准十折验证每次训练用多少条？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-08",
                  "source": [
                    "教师PPT 第02章 79–89页",
                    "专业验证与综合",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "每次留20条用于验证。",
                  "version": 2,
                  "answer": 180.0,
                  "verification": "200-20",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种错误率的比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-02-08-07",
                  "type": "s",
                  "prompt": "两种验证方法的错误率接近，能说明它们错的是同一批记录吗？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-08",
                  "source": [
                    "教师PPT 第02章 79–89页",
                    "专业验证与综合",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "相同的错误总数可以来自不同样本。",
                  "version": 2,
                  "options": [
                    "不能，还要核对逐条预测",
                    "能，比例相同就代表编号相同"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种错误率的比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-02-08-08",
                  "type": "m",
                  "prompt": "比较十折和留一时，应避免哪些做法？",
                  "chapter": "02",
                  "course": "ml",
                  "unit": "ml-02-08",
                  "source": [
                    "教师PPT 第02章 79–89页",
                    "专业验证与综合",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "模型不同或标签泄漏都会掩盖验证方式本身的差别。",
                  "version": 2,
                  "options": [
                    "只给留一法换模型",
                    "用同一组输入变量",
                    "用测试标签筛选特征"
                  ],
                  "answer": [
                    0,
                    2
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两种错误率的比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                }
              ]
            }
          ],
          "enabled": true
        },
        {
          "id": "03",
          "title": "逻辑回归、分类与正则化",
          "units": [
            {
              "id": "ml-03-01",
              "title": "分类任务、概率与阈值",
              "pages": "5–12",
              "lesson": "分类模型先给出样本属于正类的概率，再用阈值把概率变成决定。概率是模型的估计，真实类别要核实后才知道；阈值由人根据复核能力来定。",
              "topic": "分类任务与分类阈值",
              "questions": [
                {
                  "id": "ml-03-01-01",
                  "type": "s",
                  "prompt": "线性回归模型的输出，为什么不适合直接当作概率？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-01",
                  "source": [
                    "教师PPT 第03章 9、11页",
                    "分类任务与分类阈值",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "线性回归的输出可以是任意大或任意小的数，而概率必须在 0 和 1 之间。逻辑回归用 Sigmoid 函数把得分压回 0 到 1。",
                  "version": 1,
                  "options": [
                    "每个特征只有一个权重",
                    "只有一个输出值",
                    "偏置项会使输出偏斜",
                    "它的预测值不限于 0 到 1 之间"
                  ],
                  "answer": 3,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Logistic regression 测验第 1 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/logistic-regression/test-your-knowledge?hl=en",
                    "original": "Why is a linear regression model's output a poor predictor of probability?",
                    "options": [
                      "It only has one weight per feature.",
                      "It only has one output value.",
                      "The bias parameter skews the output value.",
                      "Its predictions are not restricted to values between 0 and 1."
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Notice that the linear equation can output very big or very small values of z, but the output of the sigmoid function, y', is always between 0 and 1, exclusive.",
                    "basisZh": "注意：线性方程可以输出很大或很小的 z 值，而 Sigmoid 函数的输出 y′ 始终严格介于 0 和 1 之间。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function?hl=en"
                  }
                },
                {
                  "id": "ml-03-01-02",
                  "type": "s",
                  "prompt": "Sigmoid 函数永远不会输出 0，也永远不会输出 1。",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-01",
                  "source": [
                    "教师PPT 第03章 9页",
                    "分类任务与分类阈值",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "Sigmoid 曲线无限接近 0 和 1，但只在输入趋于无穷大或无穷小时才逼近，永远取不到这两个值。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Logistic regression 测验第 2 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/logistic-regression/test-your-knowledge?hl=en",
                    "original": "True or false: A sigmoid function never outputs the value 0 or the value 1.",
                    "options": [
                      "True",
                      "False"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "As the input, x, increases, the output of the sigmoid function approaches but never reaches 1. Similarly, as the input decreases, the sigmoid function's output approaches but never reaches 0.",
                    "basisZh": "随着输入 x 增大，Sigmoid 函数的输出逼近 1 但永远达不到 1。同样，随着输入减小，输出逼近 0 但永远达不到 0。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/logistic-regression/sigmoid-function?hl=en"
                  }
                },
                {
                  "id": "ml-03-01-03",
                  "type": "s",
                  "prompt": "逻辑回归对每个样本给出各类别的概率。关于这些概率，下面哪一句正确？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-01",
                  "source": [
                    "教师PPT 第03章 5、11页",
                    "分类任务与分类阈值",
                    "改写自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "每个样本的概率是一个完整分布，各类相加等于 1；所以知道正类概率，就能得到负类概率。",
                  "version": 1,
                  "options": [
                    "同一个样本各类概率之和恒等于 1.0",
                    "同一类在所有样本上的概率之和恒等于 1.0",
                    "同一类在各特征上的概率之和恒等于 1.0"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "线性模型测验 M4.01 第 7 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/linear_models/linear_models_quiz_m4_01.md",
                    "original": "In logistic regression's predict_proba method in scikit-learn, which of the following statements is true regarding the predicted probabilities?",
                    "options": [
                      "The sum of probabilities across different classes for a given sample is always equal to 1.0.",
                      "The sum of probabilities across all samples for a given class is always equal to 1.0.",
                      "The sum of probabilities across all features for a given class is always equal to 1.0."
                    ],
                    "key": null,
                    "edit": "改写",
                    "basis": "Since probabilities sum to 1 we can get the class with the highest probability without using the threshold 0.5.",
                    "basisZh": "由于各类概率之和为 1，不设 0.5 的阈值也能直接取概率最大的那个类别。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/metrics_classification.ipynb",
                    "note": "原题提到 scikit-learn 的 predict_proba 方法，中文题面去掉了接口名。"
                  }
                },
                {
                  "id": "ml-03-01-04",
                  "type": "s",
                  "prompt": "用17只西瓜拟合对率回归，表中列出其中4只。概率达到50%就判为好瓜。哪只坏瓜被误判为好瓜？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-01",
                  "source": [
                    "教师PPT 第03章 5–12页",
                    "分类任务与分类阈值",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "15号的预测概率超过阈值，但实际是坏瓜。",
                  "version": 2,
                  "options": [
                    "15号",
                    "5号",
                    "9号"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "编号",
                      "好瓜概率",
                      "实际"
                    ],
                    "rows": [
                      [
                        "5",
                        "50.5%",
                        "好瓜"
                      ],
                      [
                        "6",
                        "45.3%",
                        "好瓜"
                      ],
                      [
                        "9",
                        "23.4%",
                        "坏瓜"
                      ],
                      [
                        "15",
                        "79.3%",
                        "坏瓜"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "好瓜的预测概率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-01-05",
                  "type": "s",
                  "prompt": "用17只西瓜拟合对率回归，表中列出其中4只。概率达到50%就判为好瓜。哪只好瓜被漏掉了？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-01",
                  "source": [
                    "教师PPT 第03章 5–12页",
                    "分类任务与分类阈值",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "6号实际是好瓜，预测概率低于阈值。",
                  "version": 2,
                  "options": [
                    "6号",
                    "5号",
                    "9号"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "编号",
                      "好瓜概率",
                      "实际"
                    ],
                    "rows": [
                      [
                        "5",
                        "50.5%",
                        "好瓜"
                      ],
                      [
                        "6",
                        "45.3%",
                        "好瓜"
                      ],
                      [
                        "9",
                        "23.4%",
                        "坏瓜"
                      ],
                      [
                        "15",
                        "79.3%",
                        "坏瓜"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "好瓜的预测概率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-01-06",
                  "type": "s",
                  "prompt": "用17只西瓜拟合对率回归，表中列出其中4只。概率达到50%就判为好瓜。5号的概率只比阈值高一点。这能说明什么？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-01",
                  "source": [
                    "教师PPT 第03章 5–12页",
                    "分类任务与分类阈值",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "预测概率和含糖率是不同的量。",
                  "version": 2,
                  "options": [
                    "含糖率为50.5%",
                    "判为好瓜，但对阈值变化敏感",
                    "实测标签有一半不确定"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "编号",
                      "好瓜概率",
                      "实际"
                    ],
                    "rows": [
                      [
                        "5",
                        "50.5%",
                        "好瓜"
                      ],
                      [
                        "6",
                        "45.3%",
                        "好瓜"
                      ],
                      [
                        "9",
                        "23.4%",
                        "坏瓜"
                      ],
                      [
                        "15",
                        "79.3%",
                        "坏瓜"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "好瓜的预测概率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-01-07",
                  "type": "p",
                  "prompt": "好瓜概率达到阈值就判为好瓜。把阈值从50%提高到60%，5号和15号分别会被判为什么？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-01",
                  "source": [
                    "教师PPT 第03章 5–12页",
                    "分类任务与分类阈值",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "5号的概率是50.5%，会从好瓜改判为坏瓜。15号仍然高于新阈值。",
                  "version": 2,
                  "options": [
                    "好瓜",
                    "坏瓜"
                  ],
                  "answer": [
                    "坏瓜",
                    "好瓜"
                  ],
                  "table": {
                    "head": [
                      "编号",
                      "好瓜概率",
                      "实际"
                    ],
                    "rows": [
                      [
                        "5",
                        "50.5%",
                        "好瓜"
                      ],
                      [
                        "6",
                        "45.3%",
                        "好瓜"
                      ],
                      [
                        "9",
                        "23.4%",
                        "坏瓜"
                      ],
                      [
                        "15",
                        "79.3%",
                        "坏瓜"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "好瓜的预测概率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  },
                  "items": [
                    "5号",
                    "15号"
                  ]
                },
                {
                  "id": "ml-03-01-08",
                  "type": "s",
                  "prompt": "下列哪个问题适合用逻辑回归来解决？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-01",
                  "source": [
                    "教师PPT 第03章 5页",
                    "分类任务与分类阈值",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "逻辑回归解决分类问题，输出样本属于某一类的概率；票数是连续值，要用回归。",
                  "version": 1,
                  "options": [
                    "判断一个苹果是否成熟",
                    "预测一个月能卖多少张票",
                    "预测明天下午 6 点天空是什么颜色"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Logistic Regression 课前测验第 1 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "Use Logistic Regression to predict",
                    "options": [
                      "whether an apple is ripe or not",
                      "how many tickets can be sold in a month",
                      "what color the sky will turn tomorrow at 6 PM"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                }
              ]
            },
            {
              "id": "ml-03-02",
              "title": "线性决策边界",
              "pages": "13–16",
              "lesson": "两项输入时，得分为 0 的所有输入点连成一条直线，这就是决策边界。得分大于 0 的一侧判为正类，线上的点达到阈值，按约定也判为正类。",
              "topic": "线性决策边界",
              "questions": [
                {
                  "id": "ml-03-02-01",
                  "type": "s",
                  "prompt": "逻辑回归的决策边界是怎样划分两类的？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-02",
                  "source": [
                    "教师PPT 第03章 15–16页",
                    "线性决策边界",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "边界方程是权重乘特征再相加、加上截距等于 0，几个输入一起决定边界；它是一条直线，不弯曲。",
                  "version": 1,
                  "options": [
                    "只用其中一个输入特征",
                    "用多个输入特征的组合",
                    "常常是弯曲的形状"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "线性模型测验 M4.01 第 5 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/linear_models/linear_models_quiz_m4_01.md",
                    "original": "The decision boundaries of a logistic regression model:",
                    "options": [
                      "split classes using only one of the input features",
                      "split classes using a combination of the input features",
                      "often have curved shapes"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "For the mathematically inclined reader, the equation of the decision boundary is: coef0 * x0 + coef1 * x1 + intercept = 0 where x0 is \"Culmen Length (mm)\" and x1 is \"Culmen Depth (mm)\".",
                    "basisZh": "决策边界的方程是 coef0 * x0 + coef1 * x1 + intercept = 0，其中 x0 是“喙峰长度（毫米）”，x1 是“喙峰深度（毫米）”。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/logistic_regression.ipynb"
                  }
                },
                {
                  "id": "ml-03-02-02",
                  "type": "s",
                  "prompt": "拟合得到的得分约为密度乘3.16，加含糖率乘12.52，再减4.43。哪条线是50%分类阈值对应的边界？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-02",
                  "source": [
                    "教师PPT 第03章 13–16页",
                    "线性决策边界",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "得分为零时，转换后的好瓜概率才是0.5。",
                  "version": 2,
                  "options": [
                    "得分等于0的直线",
                    "得分等于0.5的直线",
                    "含糖率等于0.5的直线"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度与含糖率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-02-03",
                  "type": "s",
                  "prompt": "拟合得到的得分约为密度乘3.16，加含糖率乘12.52，再减4.43。密度固定，含糖率增加。模型会怎样调整好瓜概率？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-02",
                  "source": [
                    "教师PPT 第03章 13–16页",
                    "线性决策边界",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "含糖率的权重为正，概率随得分增加。",
                  "version": 2,
                  "options": [
                    "保持不变",
                    "提高",
                    "降低"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度与含糖率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-02-04",
                  "type": "s",
                  "prompt": "拟合得到的得分约为密度乘3.16，加含糖率乘12.52，再减4.43。含糖率相同，两只瓜的密度分别为0.4和0.7。哪只瓜的得分更高？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-02",
                  "source": [
                    "教师PPT 第03章 13–16页",
                    "线性决策边界",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "模型给密度分配了正权重。",
                  "version": 2,
                  "options": [
                    "密度0.4的瓜",
                    "密度0.7的瓜",
                    "两者相同"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度与含糖率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-02-05",
                  "type": "s",
                  "prompt": "拟合得到的得分约为密度乘3.16，加含糖率乘12.52，再减4.43。9号瓜的得分约为负1.18。按50%阈值它属于哪一侧？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-02",
                  "source": [
                    "教师PPT 第03章 13–16页",
                    "线性决策边界",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "负得分对应低于50%的概率。",
                  "version": 2,
                  "options": [
                    "好瓜侧",
                    "正好在边界上",
                    "坏瓜侧"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度与含糖率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-02-06",
                  "type": "s",
                  "prompt": "拟合得到的得分约为密度乘3.16，加含糖率乘12.52，再减4.43。减去4.43这一项不再使用，边界会有什么变化？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-02",
                  "source": [
                    "教师PPT 第03章 13–16页",
                    "线性决策边界",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "截距改变位置，两个权重决定方向。",
                  "version": 2,
                  "options": [
                    "平移到经过原点",
                    "方向旋转90度",
                    "变成圆"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度与含糖率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-02-07",
                  "type": "s",
                  "prompt": "拟合得到的得分约为密度乘3.16，加含糖率乘12.52，再减4.43。三个数同时乘以正数2，阈值仍为50%。哪项保持不变？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-02",
                  "source": [
                    "教师PPT 第03章 13–16页",
                    "线性决策边界",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "乘正数不会改变得分的正负号。",
                  "version": 2,
                  "options": [
                    "所有非零得分",
                    "所有好瓜概率",
                    "分界直线"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度与含糖率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-02-08",
                  "type": "s",
                  "prompt": "拟合得到的得分约为密度乘3.16，加含糖率乘12.52，再减4.43。要让含糖率较低的瓜也恰好落在边界上，需要怎样调整它的密度？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-02",
                  "source": [
                    "教师PPT 第03章 13–16页",
                    "线性决策边界",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "两个权重都为正，密度的增加可以补偿含糖率的下降。",
                  "version": 2,
                  "options": [
                    "降低",
                    "提高",
                    "不变"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度与含糖率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                }
              ]
            },
            {
              "id": "ml-03-03",
              "title": "平方特征与圆形边界",
              "pages": "17–18",
              "lesson": "把输入换成平方项，直线边界就变成了圆。原始坐标里的边界是弯的，但得分仍是这些特征的线性组合：换了特征，就换了边界的形状。",
              "topic": "平方特征与圆形决策边界",
              "questions": [
                {
                  "id": "ml-03-03-01",
                  "type": "s",
                  "prompt": "数据不是线性可分的。单靠一个线性分类器，能在训练集上做到零预测误差吗？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-03",
                  "source": [
                    "教师PPT 第03章 17页",
                    "平方特征与圆形决策边界",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "线性分类器只有一条直的边界，分不开被内外包住的两类点，训练集上必然有错分的样本。",
                  "version": 1,
                  "options": [
                    "能",
                    "不能"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "线性模型测验 M4.01 第 2 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/linear_models/linear_models_quiz_m4_01.md",
                    "original": "Is it possible to get a perfect fit (zero prediction error on the training set) with a linear classifier **by itself** on a non-linearly separable dataset?",
                    "options": [
                      "yes",
                      "no"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "In the slides at the beginning of the module we mentioned that linear classification models are not suited to non-linearly separable data. … The three plots show typical cases of **underfitting** for linear models.",
                    "basisZh": "我们在本模块开头的幻灯片里提到，线性分类模型不适合非线性可分的数据。……这三张图显示的是线性模型典型的欠拟合情形。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/linear_models_feature_engineering_classification.ipynb"
                  }
                },
                {
                  "id": "ml-03-03-02",
                  "type": "s",
                  "prompt": "如果数据是非线性的，应该尝试哪一类回归？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-03",
                  "source": [
                    "教师PPT 第03章 17–18页",
                    "平方特征与圆形决策边界",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "数据不是直线关系时，用多项式特征去拟合；平方特征把直线边界变成圆，是同一个思路。",
                  "version": 1,
                  "options": [
                    "线性回归",
                    "球形回归",
                    "多项式回归"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Linear and Polynomial Regression 课后测验第 1 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "If your data is nonlinear, try a ___ type of Regression",
                    "options": [
                      "linear",
                      "spherical",
                      "polynomial"
                    ],
                    "key": "C",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-03-03-03",
                  "type": "s",
                  "prompt": "一个流水线先做 2 次多项式特征扩充，再接线性回归。假设回归系数都不为零，数据集只有一个特征。这条流水线的预测函数是直线吗？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-03",
                  "source": [
                    "教师PPT 第03章 18页",
                    "平方特征与圆形决策边界",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "特征扩充后多了平方项，预测值是输入的二次函数，图象是抛物线，不再是直线。",
                  "version": 1,
                  "options": [
                    "是",
                    "不是"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "线性模型测验 M4.02 第 1 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/linear_models/linear_models_quiz_m4_02.md",
                    "original": "Let us consider a pipeline that combines a polynomial feature extraction of degree 2 and a linear regression model. Let us assume that the linear regression coefficients are all non-zero and that the dataset contains a single feature. Is the prediction function of this pipeline a straight line?",
                    "options": [
                      "yes",
                      "no"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "This kind of transformation is called a polynomial feature expansion: … This makes our machine learning pipeline more expressive and less likely to underfit, even if the last stage of the pipeline is a simple linear regression model.",
                    "basisZh": "这种变换叫作多项式特征扩充：……它让流水线的表达能力更强、更不容易欠拟合，即使流水线的最后一级只是一个简单的线性回归模型。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/linear_regression_non_linear_link.ipynb"
                  }
                },
                {
                  "id": "ml-03-03-04",
                  "type": "m",
                  "prompt": "把特征工程变换器接进模型流水线，会带来什么？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-03",
                  "source": [
                    "教师PPT 第03章 18页",
                    "平方特征与圆形决策边界",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "多出变换后的特征，模型能表达更复杂的关系；变换本身的参数（比如多项式的次数）也要调，但并不保证消除欠拟合或外推准确。",
                  "version": 1,
                  "options": [
                    "模型的表达能力更强",
                    "无论数据怎样分布，模型都能准确外推",
                    "可能需要多调一些超参数",
                    "必然消除欠拟合"
                  ],
                  "answer": [
                    0,
                    2
                  ],
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "线性模型测验 M4.02 第 3 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/linear_models/linear_models_quiz_m4_02.md",
                    "original": "Combining (one or more) feature engineering transformers in a single pipeline:",
                    "options": [
                      "increases the expressivity of the model",
                      "ensures that models extrapolate accurately regardless of the distribution of the data",
                      "may require tuning additional hyperparameters",
                      "inherently prevents any underfitting"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "It can be useful to combine several feature engineering transformers in a single pipeline to build a more expressive model, for instance to favor axis-aligned extrapolation while also capturing interactions. … If we use too few knots, the model would underfit the data, as shown on the moons dataset. If we use too many knots, the model would overfit the data.",
                    "basisZh": "把几个特征工程变换器组合在一条流水线里，有助于建出表达能力更强的模型，例如既照顾沿坐标轴方向的外推，又捕捉交互作用。……节点太少，模型会欠拟合；节点太多，模型又会过拟合。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/linear_models_feature_engineering_classification.ipynb"
                  }
                },
                {
                  "id": "ml-03-03-05",
                  "type": "m",
                  "prompt": "构造两个变量的全部二次乘积，去掉重复项。应保留哪些？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-03",
                  "source": [
                    "教师PPT 第03章 17–18页",
                    "平方特征与圆形决策边界",
                    "MIT 6.036 · 作业 3 · 第 3 题"
                  ],
                  "explanation": "二次项只保留总次数为二的乘积。",
                  "version": 2,
                  "options": [
                    "两个变量的乘积",
                    "第一个变量的平方",
                    "第二个变量的平方",
                    "两个变量的和"
                  ],
                  "answer": [
                    0,
                    1,
                    2
                  ],
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "二次特征变换",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "对二维数据做多项式特征变换，分析分类边界。"
                  }
                },
                {
                  "id": "ml-03-03-06",
                  "type": "s",
                  "prompt": "加入两个坐标的平方和作为特征，按平方和是否超过1分类。原平面上的边界是什么？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-03",
                  "source": [
                    "教师PPT 第03章 17–18页",
                    "平方特征与圆形决策边界",
                    "MIT 6.036 · 作业 3 · 第 3 题"
                  ],
                  "explanation": "平方和为1的点到原点的距离都为1。",
                  "version": 2,
                  "options": [
                    "直线",
                    "圆",
                    "两个孤立点"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "二次特征变换",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "对二维数据做多项式特征变换，分析分类边界。"
                  }
                },
                {
                  "id": "ml-03-03-07",
                  "type": "s",
                  "prompt": "只保留平方项，原点两侧的（1，0）与（负1，0）能区分吗？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-03",
                  "source": [
                    "教师PPT 第03章 17–18页",
                    "平方特征与圆形决策边界",
                    "MIT 6.036 · 作业 3 · 第 3 题"
                  ],
                  "explanation": "两个点各个坐标的平方都相同。",
                  "version": 2,
                  "options": [
                    "能",
                    "不能"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "二次特征变换",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "对二维数据做多项式特征变换，分析分类边界。"
                  }
                },
                {
                  "id": "ml-03-03-08",
                  "type": "s",
                  "prompt": "在扩展后的空间用线性分类器，为什么原图上可以出现曲线？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-03",
                  "source": [
                    "教师PPT 第03章 17–18页",
                    "平方特征与圆形决策边界",
                    "MIT 6.036 · 作业 3 · 第 3 题"
                  ],
                  "explanation": "映射回原平面时，方程中含有平方项。",
                  "version": 2,
                  "options": [
                    "输入已经过非线性变换",
                    "因为用了更多样本",
                    "因为标签是数字"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 3 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw3/MIT6_036_hw03_colab_notebook.ipynb",
                    "topic": "二次特征变换",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "对二维数据做多项式特征变换，分析分类边界。"
                  }
                }
              ]
            },
            {
              "id": "ml-03-04",
              "title": "对数损失与训练代价",
              "pages": "19–23",
              "lesson": "错分数只看判得对不对，对数损失还看模型给真实类别分配了多少概率。真实类别拿到的概率越小，损失越大；一批记录的损失要先逐条算，再取平均。",
              "topic": "对数损失与训练代价",
              "questions": [
                {
                  "id": "ml-03-04-01",
                  "type": "s",
                  "prompt": "下面哪一组，正确对应了线性回归和逻辑回归各自使用的损失函数？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-04",
                  "source": [
                    "教师PPT 第03章 19、23页",
                    "对数损失与训练代价",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "线性回归用平方损失；逻辑回归的输出经过 Sigmoid，改用对数损失。两者训练过程相同，差别在损失函数和正则化。",
                  "version": 1,
                  "options": [
                    "线性回归：均方误差；逻辑回归：均方误差",
                    "线性回归：均方误差；逻辑回归：平均绝对误差",
                    "线性回归：均方误差；逻辑回归：对数损失",
                    "线性回归：对数损失；逻辑回归：均方误差"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Logistic regression 测验第 4 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/logistic-regression/test-your-knowledge?hl=en",
                    "original": "Which of the following options matches both Linear Regression and Logistic Regression with appropriate loss functions for calculating loss?",
                    "options": [
                      "Linear Regression: Mean squared error / Logistic Regression: Mean squared error",
                      "Linear Regression: Mean squared error / Logistic Regression: Mean absolute error",
                      "Linear Regression: Mean squared error / Logistic Regression: Log Loss",
                      "Linear Regression: Log Loss / Logistic Regression: Mean squared error"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Logistic regression models are trained similarly to linear regression models but use Log Loss instead of squared loss and require regularization.",
                    "basisZh": "逻辑回归的训练方式和线性回归类似，但用对数损失代替平方损失，并且需要正则化。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/logistic-regression/loss-regularization?hl=en"
                  }
                },
                {
                  "id": "ml-03-04-02",
                  "type": "s",
                  "prompt": "甲和乙的正类概率相同。哪个样本的对数损失更大？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-04",
                  "source": [
                    "教师PPT 第03章 19–23页",
                    "对数损失与训练代价",
                    "MIT 6.036 · 作业 6 · 第 1.2 题"
                  ],
                  "explanation": "乙真实为负类，模型只给真实类别10%的概率。",
                  "version": 2,
                  "options": [
                    "一样大",
                    "乙",
                    "甲"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "记录",
                      "正类概率",
                      "真实类别"
                    ],
                    "rows": [
                      [
                        "甲",
                        "90%",
                        "正"
                      ],
                      [
                        "乙",
                        "90%",
                        "负"
                      ],
                      [
                        "丙",
                        "60%",
                        "正"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 1.2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "对数损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "分析使用Sigmoid输出时的对数损失。"
                  }
                },
                {
                  "id": "ml-03-04-03",
                  "type": "s",
                  "prompt": "乙这条记录，计算损失时应对哪个概率取负对数？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-04",
                  "source": [
                    "教师PPT 第03章 19–23页",
                    "对数损失与训练代价",
                    "MIT 6.036 · 作业 6 · 第 1.2 题"
                  ],
                  "explanation": "选中的是负类概率。",
                  "version": 2,
                  "options": [
                    "90%",
                    "10%",
                    "50%"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "记录",
                      "正类概率",
                      "真实类别"
                    ],
                    "rows": [
                      [
                        "甲",
                        "90%",
                        "正"
                      ],
                      [
                        "乙",
                        "90%",
                        "负"
                      ],
                      [
                        "丙",
                        "60%",
                        "正"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 1.2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "对数损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "分析使用Sigmoid输出时的对数损失。"
                  }
                },
                {
                  "id": "ml-03-04-04",
                  "type": "s",
                  "prompt": "甲与丙都被正确分类，损失是否相同？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-04",
                  "source": [
                    "教师PPT 第03章 19–23页",
                    "对数损失与训练代价",
                    "MIT 6.036 · 作业 6 · 第 1.2 题"
                  ],
                  "explanation": "甲给真实类别的概率更高。",
                  "version": 2,
                  "options": [
                    "丙更小",
                    "相同",
                    "甲更小"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "记录",
                      "正类概率",
                      "真实类别"
                    ],
                    "rows": [
                      [
                        "甲",
                        "90%",
                        "正"
                      ],
                      [
                        "乙",
                        "90%",
                        "负"
                      ],
                      [
                        "丙",
                        "60%",
                        "正"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 1.2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "对数损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "分析使用Sigmoid输出时的对数损失。"
                  }
                },
                {
                  "id": "ml-03-04-05",
                  "type": "s",
                  "prompt": "如果把乙的正类概率从90%改成99%，损失怎样变化？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-04",
                  "source": [
                    "教师PPT 第03章 19–23页",
                    "对数损失与训练代价",
                    "MIT 6.036 · 作业 6 · 第 1.2 题"
                  ],
                  "explanation": "负类概率从10%降到1%，错得更有把握，惩罚更大。",
                  "version": 2,
                  "options": [
                    "上升",
                    "下降",
                    "不变"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "记录",
                      "正类概率",
                      "真实类别"
                    ],
                    "rows": [
                      [
                        "甲",
                        "90%",
                        "正"
                      ],
                      [
                        "乙",
                        "90%",
                        "负"
                      ],
                      [
                        "丙",
                        "60%",
                        "正"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 1.2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "对数损失",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "分析使用Sigmoid输出时的对数损失。"
                  }
                },
                {
                  "id": "ml-03-04-06",
                  "type": "s",
                  "prompt": "独立样本的似然是多项概率的乘积。取对数之后，对应怎样合并？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-04",
                  "source": [
                    "教师PPT 第03章 19–23页",
                    "对数损失与训练代价",
                    "周志华《机器学习》 · 习题 3.2"
                  ],
                  "explanation": "乘积的对数等于各项对数之和。",
                  "version": 2,
                  "options": [
                    "继续相乘",
                    "相加",
                    "只取最大值"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "对数似然与优化",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析对率回归中似然与对数目标的优化性质。"
                  }
                },
                {
                  "id": "ml-03-04-07",
                  "type": "s",
                  "prompt": "想让对数似然尽可能大，若程序只能最小化目标，应输入什么？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-04",
                  "source": [
                    "教师PPT 第03章 19–23页",
                    "对数损失与训练代价",
                    "周志华《机器学习》 · 习题 3.2"
                  ],
                  "explanation": "取负号就把最大化改成最小化。",
                  "version": 2,
                  "options": [
                    "对数似然",
                    "正确率",
                    "负对数似然"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "对数似然与优化",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析对率回归中似然与对数目标的优化性质。"
                  }
                },
                {
                  "id": "ml-03-04-08",
                  "type": "s",
                  "prompt": "线性对率回归的负对数似然是凸函数。这意味着什么？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-04",
                  "source": [
                    "教师PPT 第03章 19–23页",
                    "对数损失与训练代价",
                    "周志华《机器学习》 · 习题 3.2"
                  ],
                  "explanation": "凸性约束目标形状，不保证任意更新都稳定。",
                  "version": 2,
                  "options": [
                    "找到的局部最小值也是全局最小值",
                    "每条训练记录都分对",
                    "任何步长都能收敛"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "对数似然与优化",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析对率回归中似然与对数目标的优化性质。"
                  }
                }
              ]
            },
            {
              "id": "ml-03-05",
              "title": "梯度下降的更新",
              "pages": "25–30",
              "lesson": "损失对得分的导数是“预测概率减真实标签”。每条记录的差值乘上输入再取平均，得到权重的梯度；两个梯度都在同一组旧参数上算出，再同时更新。",
              "topic": "梯度下降与参数更新",
              "questions": [
                {
                  "id": "ml-03-05-01",
                  "type": "s",
                  "prompt": "下面哪一项控制梯度下降每一步的步长？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-05",
                  "source": [
                    "教师PPT 第03章 25页",
                    "梯度下降与参数更新",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "学习率决定每一步沿负梯度方向走多远：太小收敛慢，太大可能越过最低点。",
                  "version": 1,
                  "options": [
                    "学习率",
                    "损失函数",
                    "批量大小",
                    "正则化强度"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Linear regression 测验第 4 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/test-your-knowledge?hl=en",
                    "original": "Which of these controls the size of the steps of the gradient descent algorithm?",
                    "options": [
                      "Learning rate",
                      "Loss function",
                      "Batch size",
                      "Regularization rate"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "The learning rate determines the magnitude of the changes to make to the weights and bias during each step of the gradient descent process.",
                    "basisZh": "学习率决定梯度下降每一步对权重和偏置改动的大小。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters?hl=en"
                  }
                },
                {
                  "id": "ml-03-05-02",
                  "type": "s",
                  "prompt": "训练约 100 轮后，损失仍然偏高，并且在缓慢下降。最可能的原因是什么？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-05",
                  "source": [
                    "教师PPT 第03章 25页",
                    "梯度下降与参数更新",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "每轮只前进一点点、损失下降很慢，是学习率太小的典型表现；学习率太大会来回震荡甚至发散。",
                  "version": 1,
                  "options": [
                    "学习率太大",
                    "学习率太小",
                    "数据集样本太多",
                    "数据集样本太少"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Linear regression 测验第 5 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/test-your-knowledge?hl=en",
                    "original": "Suppose you are training a linear regression model and after about 100 iterations you notice that the loss is high and trending downward, but not by a significant amount. What is likely to be the problem?",
                    "options": [
                      "The learning rate is too large.",
                      "The learning rate is too small.",
                      "Your dataset has too many examples.",
                      "Your dataset does not have enough examples."
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "In contrast, a learning rate that's too small can take too many iterations to converge. In Figure 21, the loss curve shows the model making only minor improvements after each iteration",
                    "basisZh": "相反，学习率太小可能要很多轮才收敛。图 21 的损失曲线显示，模型每一轮只有很小的改进。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters?hl=en"
                  }
                },
                {
                  "id": "ml-03-05-03",
                  "type": "s",
                  "prompt": "下列哪一项是线性回归模型在训练中计算出来的参数？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-05",
                  "source": [
                    "教师PPT 第03章 29页",
                    "梯度下降与参数更新",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "权重和截距由训练算出，是参数；学习率由人设定，是超参数；预测值和标签不是参数。",
                  "version": 1,
                  "options": [
                    "权重",
                    "学习率",
                    "预测值",
                    "标签"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Linear regression 测验第 1 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/test-your-knowledge?hl=en",
                    "original": "Which of these is an example of a parameter that is calculated during training for a linear regression model?",
                    "options": [
                      "Weight",
                      "Learning rate",
                      "Prediction",
                      "Label"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "In contrast, parameters are the variables, like the weights and bias, that are part of the model itself. … hyperparameters are values that you control; parameters are values that the model calculates during training.",
                    "basisZh": "相反，参数是权重和偏置这样的变量，是模型本身的一部分。……超参数是你设定的值；参数是模型在训练中计算出来的值。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters?hl=en"
                  }
                },
                {
                  "id": "ml-03-05-04",
                  "type": "n",
                  "prompt": "二手车模型的标签是成交价，特征有 4 个：车型年份、厂商指导价、里程、油耗。这个线性回归模型有几个权重？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-05",
                  "source": [
                    "教师PPT 第03章 27–28页",
                    "梯度下降与参数更新",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "每个特征配一个单独的权重，4 个特征就有 4 个权重；截距另算。",
                  "version": 1,
                  "answer": 4.0,
                  "verification": "4",
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Linear regression 测验第 2 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/test-your-knowledge?hl=en",
                    "original": "Suppose you are building a linear regression model to predict the sale price of a used car. The training dataset includes the following information: sale price (label), model year (feature), MSRP (feature), odometer mileage (feature), gas mileage (feature). How many weights will there be for this model? ___",
                    "options": [],
                    "key": null,
                    "edit": "译",
                    "basis": "a more sophisticated model might rely on multiple features, each having a separate weight (w₁, w₂, etc.). For example, a model that relies on five features would be written as follows: … y' = b + w₁x₁ + w₂x₂ + w₃x₃ + w₄x₄ + w₅x₅",
                    "basisZh": "更复杂的模型可能依赖多个特征，每个特征有一个单独的权重（w1、w2 等）。例如，依赖五个特征的模型会写成 y′ = b + w1x1 + w2x2 + w3x3 + w4x4 + w5x5。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/linear-regression?hl=en",
                    "note": "原题是填空题，这里改成填写数值的计算题。"
                  }
                },
                {
                  "id": "ml-03-05-05",
                  "type": "m",
                  "prompt": "用西瓜数据集3.0α训练，初始参数全为0。平均损失的三个梯度如下。第一次更新，哪些参数会增加？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-05",
                  "source": [
                    "教师PPT 第03章 25–30页",
                    "梯度下降与参数更新",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "两个权重的梯度是负数。",
                  "version": 2,
                  "options": [
                    "截距",
                    "含糖率权重",
                    "密度权重"
                  ],
                  "answer": [
                    1,
                    2
                  ],
                  "table": {
                    "head": [
                      "参数",
                      "梯度"
                    ],
                    "rows": [
                      [
                        "密度权重",
                        "−0.00368"
                      ],
                      [
                        "含糖率权重",
                        "−0.02476"
                      ],
                      [
                        "截距",
                        "0.02941"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "对率回归的首次更新",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-05-06",
                  "type": "s",
                  "prompt": "用西瓜数据集3.0α训练，初始参数全为0。平均损失的三个梯度如下。统一学习率下，哪一个参数第一步变化的绝对值最大？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-05",
                  "source": [
                    "教师PPT 第03章 25–30页",
                    "梯度下降与参数更新",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "截距的梯度绝对值最大。",
                  "version": 2,
                  "options": [
                    "含糖率权重",
                    "截距",
                    "密度权重"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "参数",
                      "梯度"
                    ],
                    "rows": [
                      [
                        "密度权重",
                        "−0.00368"
                      ],
                      [
                        "含糖率权重",
                        "−0.02476"
                      ],
                      [
                        "截距",
                        "0.02941"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "对率回归的首次更新",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-05-07",
                  "type": "s",
                  "prompt": "用西瓜数据集3.0α训练，初始参数全为0。平均损失的三个梯度如下。为什么初始预测都是50%，截距梯度却不为零？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-05",
                  "source": [
                    "教师PPT 第03章 25–30页",
                    "梯度下降与参数更新",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "初始概率的均值高于实际正例比例。",
                  "version": 2,
                  "options": [
                    "所有密度都相同",
                    "17只瓜中好瓜只有8只",
                    "输入有两列"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "参数",
                      "梯度"
                    ],
                    "rows": [
                      [
                        "密度权重",
                        "−0.00368"
                      ],
                      [
                        "含糖率权重",
                        "−0.02476"
                      ],
                      [
                        "截距",
                        "0.02941"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "对率回归的首次更新",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                },
                {
                  "id": "ml-03-05-08",
                  "type": "s",
                  "prompt": "用西瓜数据集3.0α训练，初始参数全为0。平均损失的三个梯度如下。程序先改权重再重新计算截距梯度。还会得到表中同一轮的更新吗？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-05",
                  "source": [
                    "教师PPT 第03章 25–30页",
                    "梯度下降与参数更新",
                    "周志华《机器学习》 · 习题 3.3"
                  ],
                  "explanation": "同时更新应使用同一组旧参数。",
                  "version": 2,
                  "options": [
                    "一定，梯度只跟标签有关",
                    "不一定，因为参数位置变了"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "参数",
                      "梯度"
                    ],
                    "rows": [
                      [
                        "密度权重",
                        "−0.00368"
                      ],
                      [
                        "含糖率权重",
                        "−0.02476"
                      ],
                      [
                        "截距",
                        "0.02941"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "对率回归的首次更新",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据集3.0α上实现对率回归并检查结果。"
                  }
                }
              ]
            },
            {
              "id": "ml-03-06",
              "title": "过拟合与验证",
              "pages": "31–35",
              "lesson": "训练集上的表现只说明模型对已见记录拟合得怎样。要留出一批没有参与训练的记录做验证，用它比较候选模型；边界绕着个别训练点走，是过拟合的线索。",
              "topic": "过拟合与模型验证",
              "questions": [
                {
                  "id": "ml-03-06-01",
                  "type": "s",
                  "prompt": "一个模型的训练准确率是 95%，测试准确率是 30%。这种情况叫什么？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-06",
                  "source": [
                    "教师PPT 第03章 33、35页",
                    "过拟合与模型验证",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "训练集上很好、没见过的数据上很差，是过拟合：模型记住了训练数据的细节，没有学到能推广的规律。",
                  "version": 1,
                  "options": [
                    "过拟合",
                    "欠拟合",
                    "双重拟合"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Introduction to Regression 课后测验第 1 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "If your Machine Learning model's training accuracy is 95 % and the testing accuracy is 30 %, then what type of condition it is called?",
                    "options": [
                      "Overfitting",
                      "Underfitting",
                      "Double Fitting"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-03-06-02",
                  "type": "s",
                  "prompt": "一个模型处于过拟合状态时，训练误差和测试误差是怎样的？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-06",
                  "source": [
                    "教师PPT 第03章 33、35页",
                    "过拟合与模型验证",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "模型把训练集的变化几乎都记住了，训练误差很小；但这些变化里有不能推广的噪声，测试误差反而更大。",
                  "version": 1,
                  "options": [
                    "训练误差和测试误差都高",
                    "训练误差低，测试误差高",
                    "训练误差高，测试误差低",
                    "训练误差和测试误差都低"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "学习曲线与验证曲线测验 M2.02 第 1 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/overfit/learning_validation_curves_quiz_m2_02.md",
                    "original": "A model is overfitting when:",
                    "options": [
                      "both the train and test errors are high",
                      "train error is low but test error is high",
                      "train error is high but the test error is low",
                      "both train and test errors are low"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "For max_depth > 10, the decision tree overfits. The training error becomes very small, while the testing error increases.",
                    "basisZh": "当 max_depth > 10 时，决策树过拟合：训练误差变得很小，而测试误差上升。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/cross_validation_validation_curve.ipynb"
                  }
                },
                {
                  "id": "ml-03-06-03",
                  "type": "m",
                  "prompt": "一个欠拟合的模型有哪些特点？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-06",
                  "source": [
                    "教师PPT 第03章 33页",
                    "过拟合与模型验证",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "欠拟合的模型太简单、太受约束，连训练集的规律都抓不住，训练误差和测试误差都高。",
                  "version": 1,
                  "options": [
                    "太复杂，过于灵活",
                    "太受约束，表达能力有限",
                    "即使在训练样本上也常出错",
                    "过分关注训练集中的噪声细节"
                  ],
                  "answer": [
                    1,
                    2
                  ],
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "过拟合与欠拟合测验 M2.01 第 1 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/overfit/overfitting_vs_under_fitting_quiz_m2_01.md",
                    "original": "A model that is underfitting:",
                    "options": [
                      "is too complex and thus highly flexible",
                      "is too constrained and thus limited by its expressivity",
                      "often makes prediction errors, even on training samples",
                      "focuses too much on noisy details of the training set"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "The training error and therefore the testing error are both high. The model is too constrained and cannot capture much of the variability of the target variable.",
                    "basisZh": "训练误差和测试误差都很高。模型太受约束，抓不住目标变量的大部分变化。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/cross_validation_validation_curve.ipynb"
                  }
                },
                {
                  "id": "ml-03-06-04",
                  "type": "m",
                  "prompt": "一个过拟合的模型有哪些特点？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-06",
                  "source": [
                    "教师PPT 第03章 33页",
                    "过拟合与模型验证",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "过拟合的模型过于灵活，连训练集里的噪声都记住了；它训练误差小，但在测试集上表现差。",
                  "version": 1,
                  "options": [
                    "太复杂，过于灵活",
                    "太受约束，表达能力有限",
                    "即使在训练样本上也常出错",
                    "过分关注训练集中的噪声细节"
                  ],
                  "answer": [
                    0,
                    3
                  ],
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "过拟合与欠拟合测验 M2.01 第 2 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/overfit/overfitting_vs_under_fitting_quiz_m2_01.md",
                    "original": "A model that is overfitting:",
                    "options": [
                      "is too complex and thus highly flexible",
                      "is too constrained and thus limited by its expressivity",
                      "often makes prediction errors, even on training samples",
                      "focuses too much on noisy details of the training set"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Here, we observe a small training error (actually zero), meaning that the model is not under-fitting: it is flexible enough to capture any variations present in the training set. However the significantly larger testing error tells us that the model is over-fitting: the model has memorized many variations of the training set that could be considered \"noisy\" because they do not generalize",
                    "basisZh": "这里训练误差很小（实际为零），说明模型没有欠拟合：它足够灵活，能抓住训练集里的各种变化。但明显更大的测试误差告诉我们模型过拟合了：它记住了训练集里许多可以视为“噪声”的变化，而这些变化并不能推广。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/cross_validation_validation_curve.ipynb"
                  }
                },
                {
                  "id": "ml-03-06-05",
                  "type": "s",
                  "prompt": "开始训练模型之前，通常先把数据划分成哪两部分？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-06",
                  "source": [
                    "教师PPT 第03章 33页",
                    "过拟合与模型验证",
                    "改写自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "训练集用来拟合参数；测试集没有参与训练，用来检验模型面对新记录时的表现。",
                  "version": 1,
                  "options": [
                    "训练集和预测集",
                    "训练集和测试集",
                    "验证集和评估集"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Tools and Techniques 课后测验第 2 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "Split your data into:",
                    "options": [
                      "training and turing sets",
                      "training and test sets",
                      "validation and evaluation sets"
                    ],
                    "key": "B",
                    "edit": "改写",
                    "note": "原题第一个干扰项 “training and turing sets” 是拼写玩笑，中文改为“训练集和预测集”。"
                  }
                },
                {
                  "id": "ml-03-06-06",
                  "type": "s",
                  "prompt": "在同一批数据上，直接报告训练错误率与做十折验证有什么区别？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-06",
                  "source": [
                    "教师PPT 第03章 31–35页",
                    "过拟合与模型验证",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "训练时模型已见过训练记录。",
                  "version": 2,
                  "options": [
                    "后者给每条记录一次未参与训练的预测",
                    "前者更能保证泛化",
                    "后者把验证标签直接交给模型"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "未见样本的分类误差",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-03-06-07",
                  "type": "s",
                  "prompt": "做留一验证时，根据全体标签先选出最有利的特征，会有什么后果？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-06",
                  "source": [
                    "教师PPT 第03章 31–35页",
                    "过拟合与模型验证",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "特征筛选也必须在每个训练折内完成。",
                  "version": 2,
                  "options": [
                    "训练不再需要样本",
                    "被留出的标签也影响了模型",
                    "等价于普通留一法"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "未见样本的分类误差",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-03-06-08",
                  "type": "s",
                  "prompt": "十折结果略好于留一结果，可以断言十折训练出了更好的最终模型吗？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-06",
                  "source": [
                    "教师PPT 第03章 31–35页",
                    "过拟合与模型验证",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "两种方法的训练规模和划分不同，不等于两个部署模型。",
                  "version": 2,
                  "options": [
                    "不可以，两者是在估计误差",
                    "可以，十折一定最好"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "未见样本的分类误差",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                }
              ]
            },
            {
              "id": "ml-03-07",
              "title": "正则化与模型复杂度",
              "pages": "37–40",
              "lesson": "正则化在训练目标里加上对大权重的惩罚，降低模型对个别特征的依赖；惩罚过强，模型连主要规律都学不到。改变惩罚强度要重新训练，只改阈值可以直接用已有的概率。",
              "topic": "正则化与阈值选择",
              "questions": [
                {
                  "id": "ml-03-07-01",
                  "type": "s",
                  "prompt": "训练逻辑回归时，正则化不如训练线性回归时那么重要。",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-07",
                  "source": [
                    "教师PPT 第03章 39页",
                    "正则化与阈值选择",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "逻辑回归的输出逼近 0 和 1 却永远取不到。不加正则化时，特征一多，损失会一直被推向 0，模型越来越复杂。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Logistic regression 测验第 3 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/logistic-regression/test-your-knowledge?hl=en",
                    "original": "True or false: Applying regularization is less important when training logistic regression models than it is for training linear regression models.",
                    "options": [
                      "True",
                      "False"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Regularization, such as L2 regularization or early stopping, is crucial in logistic regression to prevent overfitting due to the model's asymptotic nature.",
                    "basisZh": "由于逻辑回归模型的渐近性质，L2 正则化或早停等正则化手段对防止过拟合至关重要。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/logistic-regression/loss-regularization?hl=en"
                  }
                },
                {
                  "id": "ml-03-07-02",
                  "type": "s",
                  "prompt": "下列哪一项是逻辑回归模型行之有效的正则化技术？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-07",
                  "source": [
                    "教师PPT 第03章 37页",
                    "正则化与阈值选择",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "早停是在损失还在下降时就停止训练，限制模型继续变复杂。梯度下降是训练算法，不是正则化。",
                  "version": 1,
                  "options": [
                    "暂退法（Dropout）正则化",
                    "晚停",
                    "早停",
                    "梯度下降"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Logistic regression 测验第 5 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/logistic-regression/test-your-knowledge?hl=en",
                    "original": "Which of the following is an effective regularization technique for logistic regression models?",
                    "options": [
                      "Dropout regularization",
                      "Late stopping",
                      "Early stopping",
                      "Gradient descent"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Consequently, most logistic regression models use one of the following two strategies to decrease model complexity: … Early stopping: Limiting the number of training steps to halt training while loss is still decreasing.",
                    "basisZh": "因此，大多数逻辑回归模型用下面两种策略之一来降低模型复杂度：……早停，即限制训练步数，在损失仍在下降时停止训练。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/logistic-regression/loss-regularization?hl=en"
                  }
                },
                {
                  "id": "ml-03-07-03",
                  "type": "s",
                  "prompt": "正则化的作用是什么？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-07",
                  "source": [
                    "教师PPT 第03章 37页",
                    "正则化与阈值选择",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "正则化约束权重的大小，让模型不能靠很大的权重去迁就个别训练点，过拟合随之减轻。",
                  "version": 1,
                  "options": [
                    "让模型对离群点更稳健",
                    "迫使权重接近 0，从而减少过拟合",
                    "让问题线性可分，从而减少欠拟合"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "线性模型测验 M4.03 第 2 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/linear_models/linear_models_quiz_m4_03.md",
                    "original": "Regularization allows:",
                    "options": [
                      "to create a model robust to outliers (samples that differ widely from other observations)",
                      "to reduce overfitting by forcing the weights to stay close to zero",
                      "to reduce underfitting by making the problem linearly separable"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Such a gap between the training and testing scores is an indication that our model overfitted the training set. … In fact, we could force large positive or negative weights to shrink toward zero. This is known as regularization.",
                    "basisZh": "训练得分和测试得分之间这样的差距，说明我们的模型过拟合了训练集。……我们可以迫使很大的正权重或负权重向零收缩，这就叫作正则化。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/linear_models_regularization.ipynb"
                  }
                },
                {
                  "id": "ml-03-07-04",
                  "type": "s",
                  "prompt": "增大正则化强度，对模型权重有什么效果？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-07",
                  "source": [
                    "教师PPT 第03章 37页",
                    "正则化与阈值选择",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "正则化强度越大，对大权重的惩罚越重，权重整体向 0 收缩；它不会让权重相等，也不会全部变成 0。",
                  "version": 1,
                  "options": [
                    "所有权重的绝对值都向 0 收缩",
                    "让所有权重相等",
                    "把一部分权重恰好变成 0",
                    "迫使所有权重大于 0"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "线性模型测验 M4.03 第 6 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/linear_models/linear_models_quiz_m4_03.md",
                    "original": "The effect of increasing the regularization strength in a ridge model is to:",
                    "options": [
                      "shrink all weights towards zero",
                      "make all weights equal",
                      "set a subset of the weights to exactly zero",
                      "constrain all the weights to be positive"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "On the other hand, regularization adds constraints on the weights of the model through the alpha parameter. … we could force large positive or negative weights to shrink toward zero. This is known as regularization.",
                    "basisZh": "正则化通过 alpha 参数给模型权重加上约束。……我们可以迫使很大的正权重或负权重向零收缩，这就叫作正则化。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/linear_models_regularization.ipynb"
                  }
                },
                {
                  "id": "ml-03-07-05",
                  "type": "s",
                  "prompt": "两个模型的均方误差相同，权重平方和分别为2和8。正则化系数为正时，哪个目标值更小？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-07",
                  "source": [
                    "教师PPT 第03章 37–40页",
                    "正则化与阈值选择",
                    "MIT 6.036 · 作业 5 · 第 7 题"
                  ],
                  "explanation": "系数相同，较小的权重平方和带来较小惩罚。",
                  "version": 2,
                  "options": [
                    "平方和为2的模型",
                    "平方和为8的模型",
                    "两者相同"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 7 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "岭回归的惩罚项",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现带权重惩罚的岭回归。"
                  }
                },
                {
                  "id": "ml-03-07-06",
                  "type": "s",
                  "prompt": "把岭回归的正则化系数设为0，目标函数还剩下什么？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-07",
                  "source": [
                    "教师PPT 第03章 37–40页",
                    "正则化与阈值选择",
                    "MIT 6.036 · 作业 5 · 第 7 题"
                  ],
                  "explanation": "惩罚项整体消失。",
                  "version": 2,
                  "options": [
                    "均方误差",
                    "只有权重平方和",
                    "常数零"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 7 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "岭回归的惩罚项",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现带权重惩罚的岭回归。"
                  }
                },
                {
                  "id": "ml-03-07-07",
                  "type": "s",
                  "prompt": "作业只惩罚特征权重。固定这些权重，单独改变截距，惩罚项怎么变？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-07",
                  "source": [
                    "教师PPT 第03章 37–40页",
                    "正则化与阈值选择",
                    "MIT 6.036 · 作业 5 · 第 7 题"
                  ],
                  "explanation": "截距不在被惩罚的参数里，拟合误差仍可能改变。",
                  "version": 2,
                  "options": [
                    "保持不变",
                    "一定减小",
                    "一定增大"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 7 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "岭回归的惩罚项",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现带权重惩罚的岭回归。"
                  }
                },
                {
                  "id": "ml-03-07-08",
                  "type": "s",
                  "prompt": "正则化非常强，权重几乎全为零，预测集中在同一个数附近。应警惕什么？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-07",
                  "source": [
                    "教师PPT 第03章 37–40页",
                    "正则化与阈值选择",
                    "MIT 6.036 · 作业 5 · 第 7 题"
                  ],
                  "explanation": "模型对不同输入反应太小，可能丢失有效规律。",
                  "version": 2,
                  "options": [
                    "输入记录一定重复",
                    "欠拟合",
                    "模型一定泄漏了标签"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 5 · 第 7 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw5/MIT_6_036_HW05_Colab_Notebook_%28OLL%29.ipynb",
                    "topic": "岭回归的惩罚项",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现带权重惩罚的岭回归。"
                  }
                }
              ]
            },
            {
              "id": "ml-03-08",
              "title": "阈值选择与专业案例",
              "pages": "41–43",
              "lesson": "同一个模型可以配不同的阈值。阈值降低，名单变长：可能找回漏掉的，也可能多出误报。选阈值要看错分的代价和复核的名额；名额不够时，可以按概率从高到低先查。",
              "topic": "阈值选择与专业案例",
              "questions": [
                {
                  "id": "ml-03-08-01",
                  "type": "s",
                  "prompt": "一个好的分类模型，它的混淆矩阵（统计误认、漏认的表格）里哪种格子最多？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-08",
                  "source": [
                    "教师PPT 第03章 41页",
                    "阈值选择与专业案例",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "真阳性是查对的，真阴性是放对的；两者多，误认和漏认才少。",
                  "version": 1,
                  "options": [
                    "假阳性和真阴性多",
                    "真阳性和真阴性多",
                    "真阳性和假阴性多"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Logistic Regression 课后测验第 3 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "A good model will have:",
                    "options": [
                      "a large number of false positives and true negatives in its confusion matrix",
                      "a large number of true positives and true negatives in its confusion matrix",
                      "a large number of true positives and false negatives in its confusion matrix"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-03-08-02",
                  "type": "s",
                  "prompt": "把好瓜误判为坏瓜损失3元，把坏瓜误判为好瓜损失1元。判对没有损失。把一只瓜判为坏瓜，在哪种情况下会有损失？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-08",
                  "source": [
                    "教师PPT 第03章 41–43页",
                    "阈值选择与专业案例",
                    "周志华《机器学习》 · 习题 3.10"
                  ],
                  "explanation": "错过好瓜才会损失3元。",
                  "version": 2,
                  "options": [
                    "任何情况下都有损失",
                    "它实际是坏瓜",
                    "它实际是好瓜"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "误判代价与决策",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据类别概率和误判代价选择损失更小的决策。"
                  }
                },
                {
                  "id": "ml-03-08-03",
                  "type": "n",
                  "prompt": "把好瓜误判为坏瓜损失3元，把坏瓜误判为好瓜损失1元。判对没有损失。某只瓜有40%的概率是好瓜。判为坏瓜的期望损失是多少元？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-08",
                  "source": [
                    "教师PPT 第03章 41–43页",
                    "阈值选择与专业案例",
                    "周志华《机器学习》 · 习题 3.10"
                  ],
                  "explanation": "损失3元的可能性是40%。",
                  "version": 2,
                  "answer": 1.2,
                  "verification": "0.4*3",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "误判代价与决策",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据类别概率和误判代价选择损失更小的决策。"
                  }
                },
                {
                  "id": "ml-03-08-04",
                  "type": "n",
                  "prompt": "把好瓜误判为坏瓜损失3元，把坏瓜误判为好瓜损失1元。判对没有损失。一只西瓜有40%的概率是好瓜。判为好瓜的期望损失是多少元？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-08",
                  "source": [
                    "教师PPT 第03章 41–43页",
                    "阈值选择与专业案例",
                    "周志华《机器学习》 · 习题 3.10"
                  ],
                  "explanation": "坏瓜概率为60%，此时损失1元。",
                  "version": 2,
                  "answer": 0.6,
                  "verification": "0.6*1",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "误判代价与决策",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据类别概率和误判代价选择损失更小的决策。"
                  }
                },
                {
                  "id": "ml-03-08-05",
                  "type": "s",
                  "prompt": "把好瓜误判为坏瓜损失3元，把坏瓜误判为好瓜损失1元。判对没有损失。一只瓜有40%的概率是好瓜。按最小期望损失应怎么判？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-08",
                  "source": [
                    "教师PPT 第03章 41–43页",
                    "阈值选择与专业案例",
                    "周志华《机器学习》 · 习题 3.10"
                  ],
                  "explanation": "判好损失0.6元，判坏损失1.2元。",
                  "version": 2,
                  "options": [
                    "两种损失相同",
                    "好瓜",
                    "坏瓜"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "误判代价与决策",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据类别概率和误判代价选择损失更小的决策。"
                  }
                },
                {
                  "id": "ml-03-08-06",
                  "type": "s",
                  "prompt": "把好瓜误判为坏瓜损失3元，把坏瓜误判为好瓜损失1元。判对没有损失。好瓜概率是多少时两种决策的期望损失相同？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-08",
                  "source": [
                    "教师PPT 第03章 41–43页",
                    "阈值选择与专业案例",
                    "周志华《机器学习》 · 习题 3.10"
                  ],
                  "explanation": "两种损失分别是好瓜概率的三倍和坏瓜概率，相等时都是0.75元。",
                  "version": 2,
                  "options": [
                    "50%",
                    "25%",
                    "75%"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "误判代价与决策",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据类别概率和误判代价选择损失更小的决策。"
                  }
                },
                {
                  "id": "ml-03-08-07",
                  "type": "s",
                  "prompt": "把好瓜误判为坏瓜损失3元，把坏瓜误判为好瓜损失1元。判对没有损失。如果错过好瓜的损失进一步增加，判为好瓜的概率门槛应怎样变？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-08",
                  "source": [
                    "教师PPT 第03章 41–43页",
                    "阈值选择与专业案例",
                    "周志华《机器学习》 · 习题 3.10"
                  ],
                  "explanation": "漏掉好瓜越昂贵，越应避免把它判为坏瓜。",
                  "version": 2,
                  "options": [
                    "降低",
                    "不受影响",
                    "提高"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "误判代价与决策",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据类别概率和误判代价选择损失更小的决策。"
                  }
                },
                {
                  "id": "ml-03-08-08",
                  "type": "s",
                  "prompt": "把好瓜误判为坏瓜损失3元，把坏瓜误判为好瓜损失1元。判对没有损失。只改判错的代价，不重训模型。什么量仍不变？",
                  "chapter": "03",
                  "course": "ml",
                  "unit": "ml-03-08",
                  "source": [
                    "教师PPT 第03章 41–43页",
                    "阈值选择与专业案例",
                    "周志华《机器学习》 · 习题 3.10"
                  ],
                  "explanation": "成本改变决策依据，不会修改已有参数。",
                  "version": 2,
                  "options": [
                    "最终预测类别必然不变",
                    "原模型给出的概率",
                    "两种决策的期望损失"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "误判代价与决策",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据类别概率和误判代价选择损失更小的决策。"
                  }
                }
              ]
            }
          ],
          "enabled": true
        },
        {
          "id": "04",
          "title": "神经网络的前向计算与训练",
          "units": [
            {
              "id": "ml-04-01",
              "title": "人工神经元与网络层",
              "pages": "4–9",
              "lesson": "人工神经元先算加权和：每个输入乘对应的权重，相加，再加一次偏置；激活函数把加权和变成单元的输出。一层有几个单元就收下几个激活，下一层接着用。",
              "topic": "人工神经元与网络层",
              "questions": [
                {
                  "id": "ml-04-01-01",
                  "type": "s",
                  "prompt": "传统机器学习和深度学习在技术上有什么区别？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-01",
                  "source": [
                    "教师PPT 第04章 4–5页",
                    "人工神经元与网络层",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "深度学习是神经网络层数很多的一类模型；本章从一个神经元、一层单元开始，再把这些层连接起来。",
                  "version": 1,
                  "options": [
                    "传统机器学习发明得更早",
                    "深度学习使用有很多层的神经网络",
                    "深度学习用在机器人上"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Introduction to Machine Learning 课前测验第 2 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "What is the technical difference between classical ML and deep learning?",
                    "options": [
                      "classical ML was invented first",
                      "deep learning uses neural networks with many layers",
                      "deep learning is used in robots"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-04-01-02",
                  "type": "s",
                  "prompt": "人工神经网络最初的灵感来自哪里？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-01",
                  "source": [
                    "教师PPT 第04章 5页",
                    "人工神经元与网络层",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "人工神经元是对生物神经元的简化模仿：收下多个输入，汇总后给出一个输出。",
                  "version": 1,
                  "options": [
                    "智能机器",
                    "人脑",
                    "猩猩"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Introduction to Machine Learning 课后测验第 2 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "Artificial neural networks were originally inspired by",
                    "options": [
                      "intelligent machines",
                      "the human brain",
                      "orangutans"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-04-01-03",
                  "type": "s",
                  "prompt": "感知机（最早的人工神经元模型）是一种什么类型的模型？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-01",
                  "source": [
                    "教师PPT 第04章 5页",
                    "人工神经元与网络层",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "感知机只输出 0 或 1，回答“是或不是”，所以是二分类模型；多分类要把多个这样的单元接起来。",
                  "version": 1,
                  "options": [
                    "多分类模型",
                    "聚类模型",
                    "二分类模型"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 3 Introduction to Neural Networks – Perceptron 课前测验第 3 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "A perceptron is a ___ type of model",
                    "options": [
                      "multi-class classification",
                      "clustering",
                      "binary classification"
                    ],
                    "key": "C",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-04-01-04",
                  "type": "n",
                  "prompt": "一个网络有 3 个输入、4 个隐藏单元、1 个输出，每个单元都带偏置。它一共有多少个参数（权重加偏置）？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-01",
                  "source": [
                    "教师PPT 第04章 8、11页",
                    "人工神经元与网络层",
                    "改写自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "隐藏层：每个单元 3 个权重加 1 个偏置，共 16；输出层：4 个权重加 1 个偏置，共 5；合计 21。",
                  "version": 1,
                  "answer": 21.0,
                  "verification": "(3+1)*4+(4+1)*1",
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Neural networks: Nodes and hidden layers 练习 2",
                    "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers?hl=en",
                    "original": "How many parameters (weights and biases) does this neural network model have? (3 input nodes, a hidden layer with 4 neurons, 1 output node)",
                    "options": [
                      "4",
                      "12",
                      "16",
                      "21"
                    ],
                    "key": "D",
                    "edit": "改写",
                    "basis": "There are 4 parameters used to calculate each of the 4 node values in the hidden layer—3 weights (one for each input value) and a bias—which sums to 16 parameters. Then there are 5 parameters used to calculate the output value: 4 weights (one for each node in the hidden layer) and a bias. In total, this neural network has 21 parameters.",
                    "basisZh": "隐藏层 4 个节点各用 4 个参数——3 个权重（每个输入一个）和 1 个偏置——共 16 个参数；输出值再用 5 个参数：4 个权重（每个隐藏节点一个）和 1 个偏置。这个神经网络总共有 21 个参数。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers?hl=en",
                    "note": "原题是四选一的练习题，这里改成填写数值。"
                  }
                },
                {
                  "id": "ml-04-01-05",
                  "type": "s",
                  "prompt": "一个神经元把输入加权求和，再加偏置，最后经过Sigmoid函数。它与哪种二分类模型的输出形式一致？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-01",
                  "source": [
                    "教师PPT 第04章 4–9页",
                    "人工神经元与网络层",
                    "周志华《机器学习》 · 习题 5.2"
                  ],
                  "explanation": "两者都把线性得分映射为正类概率。",
                  "version": 2,
                  "options": [
                    "最近邻",
                    "对率回归",
                    "K均值"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "神经元与对率回归",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较采用特定激活函数的单个神经元与对率回归。"
                  }
                },
                {
                  "id": "ml-04-01-06",
                  "type": "o",
                  "prompt": "按计算顺序排列神经元的输出步骤。",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-01",
                  "source": [
                    "教师PPT 第04章 4–9页",
                    "人工神经元与网络层",
                    "周志华《机器学习》 · 习题 5.2"
                  ],
                  "explanation": "激活函数作用在线性得分上。",
                  "version": 2,
                  "options": [
                    "用Sigmoid函数得到概率",
                    "求和并加偏置",
                    "各输入乘对应权重"
                  ],
                  "answer": [
                    2,
                    1,
                    0
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "神经元与对率回归",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较采用特定激活函数的单个神经元与对率回归。"
                  }
                },
                {
                  "id": "ml-04-01-07",
                  "type": "n",
                  "prompt": "加权和恰好抵消偏置，Sigmoid输出多少？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-01",
                  "source": [
                    "教师PPT 第04章 4–9页",
                    "人工神经元与网络层",
                    "周志华《机器学习》 · 习题 5.2"
                  ],
                  "explanation": "线性得分为零时，正负类概率相等。",
                  "version": 2,
                  "answer": 0.5,
                  "verification": "1/(1+1)",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "神经元与对率回归",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较采用特定激活函数的单个神经元与对率回归。"
                  }
                },
                {
                  "id": "ml-04-01-08",
                  "type": "s",
                  "prompt": "若写法从“加偏置”改成“减阈值”，怎样保持输出不变？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-01",
                  "source": [
                    "教师PPT 第04章 4–9页",
                    "人工神经元与网络层",
                    "周志华《机器学习》 · 习题 5.2"
                  ],
                  "explanation": "减去一个数相当于加上它的相反数。",
                  "version": 2,
                  "options": [
                    "阈值取偏置的相反数",
                    "阈值等于偏置",
                    "所有权重取零"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "神经元与对率回归",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较采用特定激活函数的单个神经元与对率回归。"
                  }
                }
              ]
            },
            {
              "id": "ml-04-02",
              "title": "前向预测与数组形状",
              "pages": "10–16",
              "lesson": "单条样本前向时，上一层输出的个数要等于下一层每个单元的输入个数：一行四列乘四行三列，得到一行三列的隐藏激活，再乘三行一列得到一个概率。阈值只改变判定，不改变概率。",
              "topic": "前向预测与数组形状",
              "questions": [
                {
                  "id": "ml-04-02-01",
                  "type": "n",
                  "prompt": "四个隐藏单元的得分依次是横坐标减1、纵坐标减1、横坐标取反再减1、纵坐标取反再减1。输出时用ReLU将负数置零。输入原点时，四个隐藏单元经过ReLU后有几个大于零？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-02",
                  "source": [
                    "教师PPT 第04章 10–16页",
                    "前向预测与数组形状",
                    "MIT 6.036 · 作业 6 · 第 3 题"
                  ],
                  "explanation": "四个得分都是负1。",
                  "version": 2,
                  "answer": 0.0,
                  "verification": "0",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "两层网络的前向计算",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据隐藏单元的激活范围判断网络输出。"
                  }
                },
                {
                  "id": "ml-04-02-02",
                  "type": "s",
                  "prompt": "四个隐藏单元的得分依次是横坐标减1、纵坐标减1、横坐标取反再减1、纵坐标取反再减1。输出时用ReLU将负数置零。输入（2，0）时，哪个隐藏单元输出为正？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-02",
                  "source": [
                    "教师PPT 第04章 10–16页",
                    "前向预测与数组形状",
                    "MIT 6.036 · 作业 6 · 第 3 题"
                  ],
                  "explanation": "四个得分为1、负1、负3、负1。",
                  "version": 2,
                  "options": [
                    "第一个",
                    "第四个",
                    "第三个",
                    "第二个"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "两层网络的前向计算",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据隐藏单元的激活范围判断网络输出。"
                  }
                },
                {
                  "id": "ml-04-02-03",
                  "type": "n",
                  "prompt": "四个隐藏单元的得分依次是横坐标减1、纵坐标减1、横坐标取反再减1、纵坐标取反再减1。输出时用ReLU将负数置零。输入（0，负3）时，第四个隐藏单元输出多少？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-02",
                  "source": [
                    "教师PPT 第04章 10–16页",
                    "前向预测与数组形状",
                    "MIT 6.036 · 作业 6 · 第 3 题"
                  ],
                  "explanation": "将负3取反得到3，再减1。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "3-1",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "两层网络的前向计算",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据隐藏单元的激活范围判断网络输出。"
                  }
                },
                {
                  "id": "ml-04-02-04",
                  "type": "s",
                  "prompt": "四个隐藏单元的得分依次是横坐标减1、纵坐标减1、横坐标取反再减1、纵坐标取反再减1。输出时用ReLU将负数置零。输入（2，2）时，隐藏层输出是什么？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-02",
                  "source": [
                    "教师PPT 第04章 10–16页",
                    "前向预测与数组形状",
                    "MIT 6.036 · 作业 6 · 第 3 题"
                  ],
                  "explanation": "前两个得分为1，后两个被ReLU截为零。",
                  "version": 2,
                  "options": [
                    "1，1，负3，负3",
                    "2，2，0，0",
                    "1，1，0，0"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "两层网络的前向计算",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据隐藏单元的激活范围判断网络输出。"
                  }
                },
                {
                  "id": "ml-04-02-05",
                  "type": "s",
                  "prompt": "四个隐藏单元的得分依次是横坐标减1、纵坐标减1、横坐标取反再减1、纵坐标取反再减1。输出时用ReLU将负数置零。第一单元输出为零和大于零的两个区域以哪条线为界？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-02",
                  "source": [
                    "教师PPT 第04章 10–16页",
                    "前向预测与数组形状",
                    "MIT 6.036 · 作业 6 · 第 3 题"
                  ],
                  "explanation": "第一单元只看横坐标减1。",
                  "version": 2,
                  "options": [
                    "纵坐标等于1",
                    "横坐标等于0",
                    "横坐标等于1"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "两层网络的前向计算",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据隐藏单元的激活范围判断网络输出。"
                  }
                },
                {
                  "id": "ml-04-02-06",
                  "type": "s",
                  "prompt": "四个隐藏单元的得分依次是横坐标减1、纵坐标减1、横坐标取反再减1、纵坐标取反再减1。输出时用ReLU将负数置零。同时让前两个单元有正输出，要满足什么条件？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-02",
                  "source": [
                    "教师PPT 第04章 10–16页",
                    "前向预测与数组形状",
                    "MIT 6.036 · 作业 6 · 第 3 题"
                  ],
                  "explanation": "两个得分需要同时大于零。",
                  "version": 2,
                  "options": [
                    "两个坐标都小于1",
                    "两个坐标都大于1",
                    "只要两数之和大于1"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "两层网络的前向计算",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据隐藏单元的激活范围判断网络输出。"
                  }
                },
                {
                  "id": "ml-04-02-07",
                  "type": "s",
                  "prompt": "四个隐藏单元的得分依次是横坐标减1、纵坐标减1、横坐标取反再减1、纵坐标取反再减1。输出时用ReLU将负数置零。第一和第三单元能同时输出正数吗？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-02",
                  "source": [
                    "教师PPT 第04章 10–16页",
                    "前向预测与数组形状",
                    "MIT 6.036 · 作业 6 · 第 3 题"
                  ],
                  "explanation": "横坐标不可能既大于1又小于负1。",
                  "version": 2,
                  "options": [
                    "不能",
                    "能"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "两层网络的前向计算",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据隐藏单元的激活范围判断网络输出。"
                  }
                },
                {
                  "id": "ml-04-02-08",
                  "type": "n",
                  "prompt": "四个隐藏单元的得分依次是横坐标减1、纵坐标减1、横坐标取反再减1、纵坐标取反再减1。输出时用ReLU将负数置零。每个输出单元都接收整个隐藏层的结果。每个输出单元要接收几个数？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-02",
                  "source": [
                    "教师PPT 第04章 10–16页",
                    "前向预测与数组形状",
                    "MIT 6.036 · 作业 6 · 第 3 题"
                  ],
                  "explanation": "每个隐藏单元提供一个值。",
                  "version": 2,
                  "answer": 4.0,
                  "verification": "4",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "两层网络的前向计算",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据隐藏单元的激活范围判断网络输出。"
                  }
                }
              ]
            },
            {
              "id": "ml-04-03",
              "title": "向量化前向与矩阵维度",
              "pages": "17–22",
              "lesson": "一批样本可以共用同一组权重：m 行 d 列的输入乘 d 行 h 列的权重，得到 m 行 h 列的隐藏激活。矩阵乘法沿特征轴求和；偏置按列加，最后逐项取激活。",
              "topic": "批量预测与矩阵形状",
              "questions": [
                {
                  "id": "ml-04-03-01",
                  "type": "n",
                  "prompt": "线性层有3个输入、2个输出，一次处理5个样本。权重矩阵按输入数乘输出数排列。输入矩阵有几行？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-03",
                  "source": [
                    "教师PPT 第04章 17–22页",
                    "批量预测与矩阵形状",
                    "MIT 6.036 · 作业 7 · 第 2 题"
                  ],
                  "explanation": "每行对应一个输入特征。",
                  "version": 2,
                  "answer": 3.0,
                  "verification": "3",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 7 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw7/MIT6_036_hw07_colab_notebook.ipynb",
                    "topic": "线性层的矩阵形状",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现神经网络中的线性层及其他模块。"
                  }
                },
                {
                  "id": "ml-04-03-02",
                  "type": "n",
                  "prompt": "线性层有3个输入、2个输出，一次处理5个样本。权重矩阵按输入数乘输出数排列。输入矩阵有几列？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-03",
                  "source": [
                    "教师PPT 第04章 17–22页",
                    "批量预测与矩阵形状",
                    "MIT 6.036 · 作业 7 · 第 2 题"
                  ],
                  "explanation": "每列放一个样本。",
                  "version": 2,
                  "answer": 5.0,
                  "verification": "5",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 7 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw7/MIT6_036_hw07_colab_notebook.ipynb",
                    "topic": "线性层的矩阵形状",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现神经网络中的线性层及其他模块。"
                  }
                },
                {
                  "id": "ml-04-03-03",
                  "type": "s",
                  "prompt": "线性层有3个输入、2个输出，一次处理5个样本。权重矩阵按输入数乘输出数排列。不含偏置的权重矩阵是什么形状？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-03",
                  "source": [
                    "教师PPT 第04章 17–22页",
                    "批量预测与矩阵形状",
                    "MIT 6.036 · 作业 7 · 第 2 题"
                  ],
                  "explanation": "每个输出各需3个权重。",
                  "version": 2,
                  "options": [
                    "3行2列",
                    "2行5列",
                    "5行3列"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 7 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw7/MIT6_036_hw07_colab_notebook.ipynb",
                    "topic": "线性层的矩阵形状",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现神经网络中的线性层及其他模块。"
                  }
                },
                {
                  "id": "ml-04-03-04",
                  "type": "n",
                  "prompt": "线性层有3个输入、2个输出，一次处理5个样本。权重矩阵按输入数乘输出数排列。两个输出单元各用一个偏置，整层共有几个可训练参数？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-03",
                  "source": [
                    "教师PPT 第04章 17–22页",
                    "批量预测与矩阵形状",
                    "MIT 6.036 · 作业 7 · 第 2 题"
                  ],
                  "explanation": "6个连接权重加2个偏置。",
                  "version": 2,
                  "answer": 8.0,
                  "verification": "3*2+2",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 7 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw7/MIT6_036_hw07_colab_notebook.ipynb",
                    "topic": "线性层的矩阵形状",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现神经网络中的线性层及其他模块。"
                  }
                },
                {
                  "id": "ml-04-03-05",
                  "type": "s",
                  "prompt": "线性层有3个输入、2个输出，一次处理5个样本。权重矩阵按输入数乘输出数排列。要用权重左乘输入，先要做什么？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-03",
                  "source": [
                    "教师PPT 第04章 17–22页",
                    "批量预测与矩阵形状",
                    "MIT 6.036 · 作业 7 · 第 2 题"
                  ],
                  "explanation": "转置后是2行3列，可乘3行5列的输入。",
                  "version": 2,
                  "options": [
                    "把所有特征取平均",
                    "转置权重矩阵",
                    "把样本列相加"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 7 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw7/MIT6_036_hw07_colab_notebook.ipynb",
                    "topic": "线性层的矩阵形状",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现神经网络中的线性层及其他模块。"
                  }
                },
                {
                  "id": "ml-04-03-06",
                  "type": "s",
                  "prompt": "线性层有3个输入、2个输出，一次处理5个样本。权重矩阵按输入数乘输出数排列。一次前向计算的输出矩阵是什么形状？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-03",
                  "source": [
                    "教师PPT 第04章 17–22页",
                    "批量预测与矩阵形状",
                    "MIT 6.036 · 作业 7 · 第 2 题"
                  ],
                  "explanation": "每列仍代表一条样本，但变成两个输出值。",
                  "version": 2,
                  "options": [
                    "5行2列",
                    "2行5列",
                    "3行5列"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 7 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw7/MIT6_036_hw07_colab_notebook.ipynb",
                    "topic": "线性层的矩阵形状",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现神经网络中的线性层及其他模块。"
                  }
                },
                {
                  "id": "ml-04-03-07",
                  "type": "p",
                  "prompt": "线性层有3个输入、2个输出，一次处理5个样本。权重矩阵按输入数乘输出数排列。把批量从5条改成10条。哪些形状需要跟着变？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-03",
                  "source": [
                    "教师PPT 第04章 17–22页",
                    "批量预测与矩阵形状",
                    "MIT 6.036 · 作业 7 · 第 2 题"
                  ],
                  "explanation": "同一层对所有样本共享权重与偏置。",
                  "version": 2,
                  "options": [
                    "不变",
                    "改变"
                  ],
                  "answer": [
                    "不变",
                    "改变",
                    "改变"
                  ],
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 7 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw7/MIT6_036_hw07_colab_notebook.ipynb",
                    "topic": "线性层的矩阵形状",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现神经网络中的线性层及其他模块。"
                  },
                  "items": [
                    "权重矩阵",
                    "输入矩阵",
                    "输出矩阵"
                  ]
                },
                {
                  "id": "ml-04-03-08",
                  "type": "s",
                  "prompt": "线性层有3个输入、2个输出，一次处理5个样本。权重矩阵按输入数乘输出数排列。把输入的第1列和第5列交换，其他都不动。输出怎样变化？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-03",
                  "source": [
                    "教师PPT 第04章 17–22页",
                    "批量预测与矩阵形状",
                    "MIT 6.036 · 作业 7 · 第 2 题"
                  ],
                  "explanation": "线性层独立处理每一列。",
                  "version": 2,
                  "options": [
                    "列顺序不变",
                    "两个输出单元互换",
                    "对应的两列交换"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 7 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw7/MIT6_036_hw07_colab_notebook.ipynb",
                    "topic": "线性层的矩阵形状",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现神经网络中的线性层及其他模块。"
                  }
                }
              ]
            },
            {
              "id": "ml-04-04",
              "title": "激活函数与训练目标",
              "pages": "23–28",
              "lesson": "矩阵乘法只能得到加权和；激活函数把它变换后才交给下一层。Sigmoid 把得分压到 0 和 1 之间，可作概率；ReLU 把负数截成 0；线性输出保留正负。两层乘加不加激活，合起来仍是直线。",
              "topic": "激活函数与训练目标",
              "questions": [
                {
                  "id": "ml-04-04-01",
                  "type": "s",
                  "prompt": "神经网络模型在训练中能够自动学到什么？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-04",
                  "source": [
                    "教师PPT 第04章 23、28页",
                    "激活函数与训练目标",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "堆叠非线性的激活，让网络学到输入之间很复杂的关系；激活函数、超参数和损失函数都要人来选。",
                  "version": 1,
                  "options": [
                    "激活函数",
                    "超参数",
                    "特征之间的非线性交互",
                    "损失函数"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Neural networks 测验第 1 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/test-your-knowledge?hl=en",
                    "original": "Fill in the blank in the following sentence: Neural network models can automatically learn ___ during training.",
                    "options": [
                      "Activation functions",
                      "Hyperparameters",
                      "Nonlinear feature interactions",
                      "The loss function"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Stacking nonlinearities on nonlinearities lets us model very complicated relationships between the inputs and the predicted outputs.",
                    "basisZh": "把非线性叠加在非线性之上，让我们能对输入和预测输出之间非常复杂的关系建模。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions?hl=en"
                  }
                },
                {
                  "id": "ml-04-04-02",
                  "type": "s",
                  "prompt": "计算 ReLU(−3)。",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-04",
                  "source": [
                    "教师PPT 第04章 25页",
                    "激活函数与训练目标",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "ReLU 在输入小于 0 时返回 0，在输入不小于 0 时返回输入本身。",
                  "version": 1,
                  "options": [
                    "−3",
                    "0",
                    "3",
                    "9"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Neural networks 测验第 2 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/test-your-knowledge?hl=en",
                    "original": "Evaluate this expression: ReLU(–3)",
                    "options": [
                      "–3",
                      "0",
                      "3",
                      "9"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "If the input value x is less than 0, return 0. If the input value x is greater than or equal to 0, return the input value. ReLU can be represented mathematically using the max() function: F(x)=max(0,x)",
                    "basisZh": "如果输入 x 小于 0，返回 0；如果输入 x 大于或等于 0，返回输入本身。ReLU 可以用 max() 函数表示：F(x)=max(0,x)。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions?hl=en"
                  }
                },
                {
                  "id": "ml-04-04-03",
                  "type": "s",
                  "prompt": "只增加隐藏层、不加激活函数，模型仍然不能表达非线性关系。",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-04",
                  "source": [
                    "教师PPT 第04章 27页",
                    "激活函数与训练目标",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "对线性计算的结果再做线性计算，仍然是线性的；要表达非线性关系，必须在层间加入激活函数。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Neural networks: Nodes and hidden layers 练习 2 最后一问",
                    "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers?hl=en",
                    "original": "Can this model learn nonlinearities? (a model with a hidden layer of four neurons, all calculations linear)",
                    "options": [
                      "Yes",
                      "No"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "If you then click on the output node and review the calculation below, you'll see that this calculation is also linear. Linear calculations performed on the output of linear calculations are also linear, which means this model cannot learn nonlinearities.",
                    "basisZh": "如果再点开输出节点看它的计算，会发现那一步计算也是线性的。对线性计算的结果再做线性计算仍然是线性的，这意味着这个模型学不到非线性。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers?hl=en"
                  }
                },
                {
                  "id": "ml-04-04-04",
                  "type": "s",
                  "prompt": "单层网络能把什么样的两类分开？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-04",
                  "source": [
                    "教师PPT 第04章 27页",
                    "激活函数与训练目标",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "单层网络只有一条直的边界，只能分开能用一条直线隔开的两类。",
                  "version": 1,
                  "options": [
                    "线性拼接的类",
                    "线性可分的类",
                    "单层的类"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 4 Neural Networks 课前测验第 2 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "One layer network is capable of classifying ____",
                    "options": [
                      "linearly joined classes",
                      "linearly separable classes",
                      "single layers of classes"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-04-04-05",
                  "type": "s",
                  "prompt": "回归任务常用哪些损失函数？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-04",
                  "source": [
                    "教师PPT 第04章 24、46页",
                    "激活函数与训练目标",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "绝对误差和均方误差都是回归常用的损失。本章计算图里用的“残差平方的一半”，就是均方误差的单样本形式。",
                  "version": 1,
                  "options": [
                    "绝对误差",
                    "均方误差",
                    "以上都是"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 4 Neural Networks 课后测验第 1 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "We use ____ for regression loss functions",
                    "options": [
                      "absolute error",
                      "mean squared error",
                      "all of the above"
                    ],
                    "key": "C",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-04-04-06",
                  "type": "n",
                  "prompt": "第一层把输入乘2，第二层再乘3。两层合并后相当于乘几？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-04",
                  "source": [
                    "教师PPT 第04章 23–28页",
                    "激活函数与训练目标",
                    "周志华《机器学习》 · 习题 5.1"
                  ],
                  "explanation": "两个线性变换合成后依旧线性。",
                  "version": 2,
                  "answer": 6.0,
                  "verification": "2*3",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "线性激活函数的局限",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析线性激活对多层网络表达能力的限制。"
                  }
                },
                {
                  "id": "ml-04-04-07",
                  "type": "s",
                  "prompt": "每一层只做加权求和、加偏置和恒等激活。加深网络能得到弯曲的分类边界吗？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-04",
                  "source": [
                    "教师PPT 第04章 23–28页",
                    "激活函数与训练目标",
                    "周志华《机器学习》 · 习题 5.1"
                  ],
                  "explanation": "多层仿射变换仍可合并成一层。",
                  "version": 2,
                  "options": [
                    "能",
                    "不能"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "线性激活函数的局限",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析线性激活对多层网络表达能力的限制。"
                  }
                },
                {
                  "id": "ml-04-04-08",
                  "type": "s",
                  "prompt": "下列哪个改变能打破这种等价关系？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-04",
                  "source": [
                    "教师PPT 第04章 23–28页",
                    "激活函数与训练目标",
                    "周志华《机器学习》 · 习题 5.1"
                  ],
                  "explanation": "ReLU对正负输入采取不同处理，产生非线性。",
                  "version": 2,
                  "options": [
                    "隐藏层改用ReLU",
                    "再加一个恒等层",
                    "增加一列常数输入"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "线性激活函数的局限",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析线性激活对多层网络表达能力的限制。"
                  }
                }
              ]
            },
            {
              "id": "ml-04-05",
              "title": "多分类概率与交叉熵",
              "pages": "29–35",
              "lesson": "互斥的多分类先给每个类别一个分数，再用 Softmax 把一行分数变成一行概率：每个分数取指数，除以这一行指数之和。损失只看真实类别分到的概率：−ln(真实类别的概率)。",
              "topic": "Softmax 与交叉熵",
              "questions": [
                {
                  "id": "ml-04-05-01",
                  "type": "s",
                  "prompt": "模型经过Softmax给出三个概率，依次对应“有启发、枯燥、无法完成”。实际类别是枯燥。独热标签应如何表示？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-05",
                  "source": [
                    "教师PPT 第04章 29–35页",
                    "Softmax 与交叉熵",
                    "MIT 6.036 · 作业 6 · 第 2 题"
                  ],
                  "explanation": "第二列对应枯燥。",
                  "version": 2,
                  "options": [
                    "0，1，0",
                    "0，0，1",
                    "1，0，0"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "三分类与交叉熵",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用多分类概率表示作业评价并分析损失。"
                  }
                },
                {
                  "id": "ml-04-05-02",
                  "type": "s",
                  "prompt": "模型经过Softmax给出三个概率，依次对应“有启发、枯燥、无法完成”。预测概率为0.2、0.5、0.3，模型选哪一类？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-05",
                  "source": [
                    "教师PPT 第04章 29–35页",
                    "Softmax 与交叉熵",
                    "MIT 6.036 · 作业 6 · 第 2 题"
                  ],
                  "explanation": "第二项概率最大。",
                  "version": 2,
                  "options": [
                    "有启发",
                    "无法完成",
                    "枯燥"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "三分类与交叉熵",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用多分类概率表示作业评价并分析损失。"
                  }
                },
                {
                  "id": "ml-04-05-03",
                  "type": "n",
                  "prompt": "模型经过Softmax给出三个概率，依次对应“有启发、枯燥、无法完成”。前两项概率为0.2和0.5，第三项是多少？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-05",
                  "source": [
                    "教师PPT 第04章 29–35页",
                    "Softmax 与交叉熵",
                    "MIT 6.036 · 作业 6 · 第 2 题"
                  ],
                  "explanation": "互斥且穷尽的三个类别概率之和为1。",
                  "version": 2,
                  "answer": 0.3,
                  "verification": "1-0.2-0.5",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "三分类与交叉熵",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用多分类概率表示作业评价并分析损失。"
                  }
                },
                {
                  "id": "ml-04-05-04",
                  "type": "s",
                  "prompt": "模型经过Softmax给出三个概率，依次对应“有启发、枯燥、无法完成”。真实类别是无法完成。预测为0.2、0.5、0.3，交叉熵取哪一项的负对数？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-05",
                  "source": [
                    "教师PPT 第04章 29–35页",
                    "Softmax 与交叉熵",
                    "MIT 6.036 · 作业 6 · 第 2 题"
                  ],
                  "explanation": "应读取真实类别所在的第三列。",
                  "version": 2,
                  "options": [
                    "0.3",
                    "0.5",
                    "0.2"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "三分类与交叉熵",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用多分类概率表示作业评价并分析损失。"
                  }
                },
                {
                  "id": "ml-04-05-05",
                  "type": "s",
                  "prompt": "模型经过Softmax给出三个概率，依次对应“有启发、枯燥、无法完成”。真实类别是有启发。甲给它0.4的概率，乙给它0.7。哪个模型在这一题上的损失更小？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-05",
                  "source": [
                    "教师PPT 第04章 29–35页",
                    "Softmax 与交叉熵",
                    "MIT 6.036 · 作业 6 · 第 2 题"
                  ],
                  "explanation": "真实类别概率越大，负对数越小。",
                  "version": 2,
                  "options": [
                    "甲",
                    "乙",
                    "两者相同"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "三分类与交叉熵",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用多分类概率表示作业评价并分析损失。"
                  }
                },
                {
                  "id": "ml-04-05-06",
                  "type": "s",
                  "prompt": "模型经过Softmax给出三个概率，依次对应“有启发、枯燥、无法完成”。三个类别得分完全相同。每个类别的概率是多少？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-05",
                  "source": [
                    "教师PPT 第04章 29–35页",
                    "Softmax 与交叉熵",
                    "MIT 6.036 · 作业 6 · 第 2 题"
                  ],
                  "explanation": "Softmax给同分的类别相同的概率。",
                  "version": 2,
                  "options": [
                    "二分之一",
                    "三分之一",
                    "零"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "三分类与交叉熵",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用多分类概率表示作业评价并分析损失。"
                  }
                },
                {
                  "id": "ml-04-05-07",
                  "type": "s",
                  "prompt": "模型经过Softmax给出三个概率，依次对应“有启发、枯燥、无法完成”。给三个得分都加上5，输出概率会变吗？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-05",
                  "source": [
                    "教师PPT 第04章 29–35页",
                    "Softmax 与交叉熵",
                    "MIT 6.036 · 作业 6 · 第 2 题"
                  ],
                  "explanation": "分子和分母都乘了相同倍数。",
                  "version": 2,
                  "options": [
                    "都会增大",
                    "最高一项必定变小",
                    "不变"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "三分类与交叉熵",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用多分类概率表示作业评价并分析损失。"
                  }
                },
                {
                  "id": "ml-04-05-08",
                  "type": "s",
                  "prompt": "模型经过Softmax给出三个概率，依次对应“有启发、枯燥、无法完成”。某程序输出0.8、0.6、0.1。为什么它不可能是本任务的Softmax结果？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-05",
                  "source": [
                    "教师PPT 第04章 29–35页",
                    "Softmax 与交叉熵",
                    "MIT 6.036 · 作业 6 · 第 2 题"
                  ],
                  "explanation": "三个概率的总和应为1。",
                  "version": 2,
                  "options": [
                    "每项都小于1",
                    "三个数互不相同",
                    "总和大于1"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 6 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw6/MIT6_036_hw06_colab_notebook.ipynb",
                    "topic": "三分类与交叉熵",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用多分类概率表示作业评价并分析损失。"
                  }
                }
              ]
            },
            {
              "id": "ml-04-06",
              "title": "输出接口与多标签任务",
              "pages": "36–43",
              "lesson": "互斥的多分类共用一个 Softmax 分母，一张图只有一个真实类别；多标签任务的每一项单独回答“有没有”，各用一个 Sigmoid 概率，可以同时为 1。类别编号不等于输出列的位置。",
              "topic": "多分类与多标签的输出",
              "questions": [
                {
                  "id": "ml-04-06-01",
                  "type": "s",
                  "prompt": "你在训练一个图像分类器，按纯种犬的类别表预测照片里狗的品种。纯种犬和混种犬都要能分出来。应该用哪种分类模型？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-06",
                  "source": [
                    "教师PPT 第04章 37页",
                    "多分类与多标签的输出",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "一张照片可能同时属于几个品种（混种犬），不能假定每个样本恰好属于一类；要用一对多，每个类别一个独立的逻辑回归。",
                  "version": 1,
                  "options": [
                    "二分类模型",
                    "一对多模型",
                    "一对一模型（带 Softmax 的多分类）",
                    "以上都不对"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Neural networks 测验第 5 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/test-your-knowledge?hl=en",
                    "original": "You are training an image classifier model to predict a dog's breed(s) from a photo of the dog, using a list of pure-breed classes provided by the international FCI breed registry. The model should successfully classify both pure-breed dogs and mixed-breed dogs. Which type of classification model should you use?",
                    "options": [
                      "Binary classification",
                      "One-vs.-all",
                      "One-vs.-one (multi-class with softmax)",
                      "None of the above"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Softmax assumes that each example is a member of exactly one class. Some examples, however, can simultaneously be a member of multiple classes. For such examples: You may not use softmax. You must rely on multiple logistic regressions.",
                    "basisZh": "Softmax 假定每个样本恰好属于一个类别。但有些样本可以同时属于多个类别。对这类样本：不能用 softmax，必须依靠多个逻辑回归。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/neural-networks/multi-class?hl=en"
                  }
                },
                {
                  "id": "ml-04-06-02",
                  "type": "n",
                  "prompt": "4个类别分别用9位码字表示，按类别逐行写，编码矩阵有几列？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-06",
                  "source": [
                    "教师PPT 第04章 36–43页",
                    "多分类与多标签的输出",
                    "周志华《机器学习》 · 习题 3.7"
                  ],
                  "explanation": "一列对应一次二分类。",
                  "version": 2,
                  "answer": 9.0,
                  "verification": "9",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.7",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多分类的二元编码",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "为四个类别设计长度为9的纠错码并比较码字间距。"
                  }
                },
                {
                  "id": "ml-04-06-03",
                  "type": "n",
                  "prompt": "4个类别需要几行不同的码字？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-06",
                  "source": [
                    "教师PPT 第04章 36–43页",
                    "多分类与多标签的输出",
                    "周志华《机器学习》 · 习题 3.7"
                  ],
                  "explanation": "每个类别要能从编码中区分出来。",
                  "version": 2,
                  "answer": 4.0,
                  "verification": "4",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.7",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多分类的二元编码",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "为四个类别设计长度为9的纠错码并比较码字间距。"
                  }
                },
                {
                  "id": "ml-04-06-04",
                  "type": "s",
                  "prompt": "两个类别使用了完全相同的码字，会遇到什么问题？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-06",
                  "source": [
                    "教师PPT 第04章 36–43页",
                    "多分类与多标签的输出",
                    "周志华《机器学习》 · 习题 3.7"
                  ],
                  "explanation": "相同的输出目标没有提供区分信息。",
                  "version": 2,
                  "options": [
                    "分类器自动多出一位",
                    "必定提高正确率",
                    "仅凭码字无法区分这两类"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.7",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多分类的二元编码",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "为四个类别设计长度为9的纠错码并比较码字间距。"
                  }
                },
                {
                  "id": "ml-04-06-05",
                  "type": "f",
                  "prompt": "两个码字只在第2、5、8位不同。它们的海明距离为____。",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-06",
                  "source": [
                    "教师PPT 第04章 36–43页",
                    "多分类与多标签的输出",
                    "周志华《机器学习》 · 习题 3.7"
                  ],
                  "explanation": "海明距离数的是不相同的位置。",
                  "version": 2,
                  "answer": [
                    "3",
                    "三",
                    "３"
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.7",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多分类的二元编码",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "为四个类别设计长度为9的纠错码并比较码字间距。"
                  }
                },
                {
                  "id": "ml-04-06-06",
                  "type": "n",
                  "prompt": "若四类码字之间的最小距离为6，按最近码字解码，最多能保证纠正几位错误？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-06",
                  "source": [
                    "教师PPT 第04章 36–43页",
                    "多分类与多标签的输出",
                    "周志华《机器学习》 · 习题 3.7"
                  ],
                  "explanation": "两位错误后仍离真实码字最近，三位时可能打平。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "(6-1)//2",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.7",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多分类的二元编码",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "为四个类别设计长度为9的纠错码并比较码字间距。"
                  }
                },
                {
                  "id": "ml-04-06-07",
                  "type": "s",
                  "prompt": "9个二元输出里有4个为1。能解释成一个样本同时属于4个类别吗？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-06",
                  "source": [
                    "教师PPT 第04章 36–43页",
                    "多分类与多标签的输出",
                    "周志华《机器学习》 · 习题 3.7"
                  ],
                  "explanation": "纠错编码的每位是划分任务，与独立标签不同。",
                  "version": 2,
                  "options": [
                    "能，每位就是一个类别",
                    "不能，这些位一起表示一个类别"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.7",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多分类的二元编码",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "为四个类别设计长度为9的纠错码并比较码字间距。"
                  }
                },
                {
                  "id": "ml-04-06-08",
                  "type": "n",
                  "prompt": "4类共6对。每一位把两类编为0、两类编为1，能使几对类别在这一位上不同？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-06",
                  "source": [
                    "教师PPT 第04章 36–43页",
                    "多分类与多标签的输出",
                    "周志华《机器学习》 · 习题 3.7"
                  ],
                  "explanation": "两边各两类，跨组配对有四种。",
                  "version": 2,
                  "answer": 4.0,
                  "verification": "2*2",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.7",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多分类的二元编码",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "为四个类别设计长度为9的纠错码并比较码字间距。"
                  }
                }
              ]
            },
            {
              "id": "ml-04-07",
              "title": "计算图与反向传播",
              "pages": "44–51",
              "lesson": "把前向计算画成计算图，每个节点留下中间值；求梯度时沿相反方向，把每一步的局部导数连乘。梯度要用这次前向的旧参数和中间值来算；ReLU 处于负段时斜率为 0，梯度在这里截断。",
              "topic": "计算图与反向传播",
              "questions": [
                {
                  "id": "ml-04-07-01",
                  "type": "s",
                  "prompt": "线性模型通常用梯度下降训练。神经网络在此之外还要用哪种算法？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-07",
                  "source": [
                    "教师PPT 第04章 44页",
                    "计算图与反向传播",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "反向传播让多层网络也能算梯度：沿计算图反向，把每一步的局部导数连乘到各个参数上。",
                  "version": 1,
                  "options": [
                    "Sigmoid",
                    "隐藏层",
                    "激活函数",
                    "反向传播"
                  ],
                  "answer": 3,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Neural networks 测验第 3 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/test-your-knowledge?hl=en",
                    "original": "Fill in the blank in the following sentence: A linear model is commonly trained using gradient descent. Neural networks additionally also use the ___ algorithm.",
                    "options": [
                      "Sigmoid",
                      "Hidden layers",
                      "Activation functions",
                      "Backpropagation"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Backpropagation is the most common training algorithm for neural networks. It makes gradient descent feasible for multi-layer neural networks.",
                    "basisZh": "反向传播是神经网络最常用的训练算法，它让梯度下降在多层神经网络上可行。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/neural-networks/backpropagation?hl=en"
                  }
                },
                {
                  "id": "ml-04-07-02",
                  "type": "s",
                  "prompt": "降低学习率有助于防止神经网络训练中的梯度爆炸。",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-07",
                  "source": [
                    "教师PPT 第04章 51页",
                    "计算图与反向传播",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "权重很大时梯度会由许多大数连乘而爆炸；批归一化和降低学习率都能缓解。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Neural networks 测验第 4 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/test-your-knowledge?hl=en",
                    "original": "True or False: Lowering the learning rate can help prevent exploding gradients during neural network training.",
                    "options": [
                      "True",
                      "False"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "If the weights in a network are very large, then the gradients for the lower layers involve products of many large terms. In this case you can have exploding gradients: gradients that get too large to converge. Batch normalization can help prevent exploding gradients, as can lowering the learning rate.",
                    "basisZh": "如果网络里的权重很大，较低层的梯度就会是许多大项的乘积，可能出现梯度爆炸：梯度大到无法收敛。批归一化有助于防止梯度爆炸，降低学习率也一样。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/neural-networks/backpropagation?hl=en"
                  }
                },
                {
                  "id": "ml-04-07-03",
                  "type": "s",
                  "prompt": "训练多层感知机的方法叫什么？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-07",
                  "source": [
                    "教师PPT 第04章 44页",
                    "计算图与反向传播",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "前向传播只负责算出预测；训练要靠反向传播，把损失对每个参数的梯度算出来。",
                  "version": 1,
                  "options": [
                    "反向传播",
                    "多重传播",
                    "前向传播"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 4 Neural Networks 课前测验第 3 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "The method of training multi-layered perceptron is called ____",
                    "options": [
                      "back propagation",
                      "multiple propagation",
                      "front propagation"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-04-07-04",
                  "type": "s",
                  "prompt": "一个隐藏单元连接两个输出。求它对损失的影响，需要看哪条路径？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-07",
                  "source": [
                    "教师PPT 第04章 44–51页",
                    "计算图与反向传播",
                    "周志华《机器学习》 · 习题 5.3"
                  ],
                  "explanation": "两条路径都可能把误差信号传回隐藏单元。",
                  "version": 2,
                  "options": [
                    "只看概率最大的输出",
                    "只看第一个输出",
                    "两条路径都要看"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "隐藏层权重的反向传播",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "推导隐藏层输入权重的反向传播更新。"
                  }
                },
                {
                  "id": "ml-04-07-05",
                  "type": "o",
                  "prompt": "请排列求输入层到隐藏层某个权重梯度的步骤。",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-07",
                  "source": [
                    "教师PPT 第04章 44–51页",
                    "计算图与反向传播",
                    "周志华《机器学习》 · 习题 5.3"
                  ],
                  "explanation": "求前层梯度需要后层的误差信号和前向记录。",
                  "version": 2,
                  "options": [
                    "结合相应输入求权重梯度",
                    "把信号传回隐藏层",
                    "计算输出层的误差信号",
                    "前向计算并保存各层输出"
                  ],
                  "answer": [
                    3,
                    2,
                    1,
                    0
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "隐藏层权重的反向传播",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "推导隐藏层输入权重的反向传播更新。"
                  }
                },
                {
                  "id": "ml-04-07-06",
                  "type": "n",
                  "prompt": "某输入在这条样本中等于零。只考虑数据损失，与它相连的权重从该样本得到的梯度是多少？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-07",
                  "source": [
                    "教师PPT 第04章 44–51页",
                    "计算图与反向传播",
                    "周志华《机器学习》 · 习题 5.3"
                  ],
                  "explanation": "这条边的梯度中含有该输入因子。",
                  "version": 2,
                  "answer": 0.0,
                  "verification": "0*1",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "隐藏层权重的反向传播",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "推导隐藏层输入权重的反向传播更新。"
                  }
                },
                {
                  "id": "ml-04-07-07",
                  "type": "n",
                  "prompt": "两个输出经权重传回的贡献分别为正0.3和负0.3。合并后的信号是多少？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-07",
                  "source": [
                    "教师PPT 第04章 44–51页",
                    "计算图与反向传播",
                    "周志华《机器学习》 · 习题 5.3"
                  ],
                  "explanation": "同一隐藏单元收到的两项贡献相加后抵消。",
                  "version": 2,
                  "answer": 0.0,
                  "verification": "0.3-0.3",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "隐藏层权重的反向传播",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "推导隐藏层输入权重的反向传播更新。"
                  }
                },
                {
                  "id": "ml-04-07-08",
                  "type": "s",
                  "prompt": "先修改输出层权重再反传，会有什么风险？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-07",
                  "source": [
                    "教师PPT 第04章 44–51页",
                    "计算图与反向传播",
                    "周志华《机器学习》 · 习题 5.3"
                  ],
                  "explanation": "计算本轮梯度应保留前向时的参数。",
                  "version": 2,
                  "options": [
                    "一定收敛得更快",
                    "输入特征数量增加",
                    "梯度对应的网络与刚才前向计算的网络不一致"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "隐藏层权重的反向传播",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "推导隐藏层输入权重的反向传播更新。"
                  }
                }
              ]
            },
            {
              "id": "ml-04-08",
              "title": "参数更新与验证",
              "pages": "52–54",
              "lesson": "各参数的梯度要在同一个旧点上一次算齐，再同时更新；先改一项再算另一项，两组梯度就不再对应同一个模型。更新后重算同一条记录，只说明这次更新对它有效，新样本上的表现要另外验证。",
              "topic": "参数更新与验证",
              "questions": [
                {
                  "id": "ml-04-08-01",
                  "type": "s",
                  "prompt": "梯度下降的每一步更新的是什么？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-08",
                  "source": [
                    "教师PPT 第04章 53页",
                    "参数更新与验证",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "梯度指出方向，学习率给出步长，被更新的是权重（和偏置）。",
                  "version": 1,
                  "options": [
                    "学习率",
                    "权重",
                    "梯度"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 3 Introduction to Neural Networks – Perceptron 课后测验第 3 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "During gradient descent, each step updates the ___",
                    "options": [
                      "learning rate",
                      "weights",
                      "gradient"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-04-08-02",
                  "type": "s",
                  "prompt": "要最小化关于权重的函数，可以使用梯度下降。",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-08",
                  "source": [
                    "教师PPT 第04章 51、53页",
                    "参数更新与验证",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "损失是关于权重的函数；沿负梯度方向一小步一小步地改权重，损失逐步下降。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 3 Introduction to Neural Networks – Perceptron 课后测验第 2 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "To minimize the function of weights, you can use gradient descent",
                    "options": [
                      "True",
                      "False"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-04-08-03",
                  "type": "s",
                  "prompt": "深度学习里常选用随机梯度下降（SGD），因为经典的（全批量）梯度下降可能怎样？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-08",
                  "source": [
                    "教师PPT 第04章 51页",
                    "参数更新与验证",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "每走一步都要把全部样本算一遍，样本多时很慢；SGD 每步只用少量样本估计梯度。",
                  "version": 1,
                  "options": [
                    "很快",
                    "很慢"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 8 Pre-trained Networks and Transfer Learning 课前测验第 3 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "We choose Stochastic Gradient Descent(SGD) in deep learning because classical gradient descent can be ____",
                    "options": [
                      "fast",
                      "slow"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-04-08-04",
                  "type": "s",
                  "prompt": "训练深度神经网络需要大量的计算。",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-08",
                  "source": [
                    "教师PPT 第04章 51页",
                    "参数更新与验证",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "层数多、参数多，每一步都要在大量样本上做前向和反向计算。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 5 Neural Networks: Frameworks 课前测验第 1 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "Deep Neural Network training requires a lot of computations",
                    "options": [
                      "True",
                      "False"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-04-08-05",
                  "type": "s",
                  "prompt": "标准BP逐条更新，累积BP看完一轮再更新。哪种方法在读第二个样本时可能已改变权重？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-08",
                  "source": [
                    "教师PPT 第04章 52–54页",
                    "参数更新与验证",
                    "周志华《机器学习》 · 习题 5.5"
                  ],
                  "explanation": "标准BP已经用第一条记录更新了一次。",
                  "version": 2,
                  "options": [
                    "累积BP",
                    "两者都不会",
                    "标准BP"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "标准BP与累积BP",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据上比较标准BP与累积BP。"
                  }
                },
                {
                  "id": "ml-04-08-06",
                  "type": "n",
                  "prompt": "西瓜数据集有17条记录。按每轮汇总全部样本再更新的做法，一轮更新几次？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-08",
                  "source": [
                    "教师PPT 第04章 52–54页",
                    "参数更新与验证",
                    "周志华《机器学习》 · 习题 5.5"
                  ],
                  "explanation": "一次汇总对应一次参数更新。",
                  "version": 2,
                  "answer": 1.0,
                  "verification": "17/17",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "标准BP与累积BP",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据上比较标准BP与累积BP。"
                  }
                },
                {
                  "id": "ml-04-08-07",
                  "type": "m",
                  "prompt": "比较两种BP训练算法时，哪些设置应该一致？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-08",
                  "source": [
                    "教师PPT 第04章 52–54页",
                    "参数更新与验证",
                    "周志华《机器学习》 · 习题 5.5"
                  ],
                  "explanation": "样本汇总方式是要比较的差异，其他条件应尽量一致。",
                  "version": 2,
                  "options": [
                    "初始参数",
                    "每步更新所用的样本数",
                    "网络结构",
                    "训练和验证划分"
                  ],
                  "answer": [
                    0,
                    2,
                    3
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "标准BP与累积BP",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据上比较标准BP与累积BP。"
                  }
                },
                {
                  "id": "ml-04-08-08",
                  "type": "s",
                  "prompt": "两个网络都训练了十轮，能直接说更新次数相同吗？",
                  "chapter": "04",
                  "course": "ml",
                  "unit": "ml-04-08",
                  "source": [
                    "教师PPT 第04章 52–54页",
                    "参数更新与验证",
                    "周志华《机器学习》 · 习题 5.5"
                  ],
                  "explanation": "逐条更新与整轮更新的计算节奏不同。",
                  "version": 2,
                  "options": [
                    "不能，还要看每次汇总的样本数",
                    "能，一轮就是一次更新"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "标准BP与累积BP",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据上比较标准BP与累积BP。"
                  }
                }
              ]
            }
          ],
          "enabled": true
        },
        {
          "id": "05",
          "title": "模型评价、误差分析与项目迭代",
          "units": [
            {
              "id": "ml-05-01",
              "title": "评价目的与评分口径",
              "pages": "4–7",
              "lesson": "比较两个模型，要让它们面对同一批记录，并说清指标在哪一段数据上、用什么口径算。带符号的残差相加会抵消，评分要用平方或绝对值。交叉熵看概率质量，错分率只数判错多少条。",
              "topic": "模型评价与评价指标",
              "questions": [
                {
                  "id": "ml-05-01-01",
                  "type": "s",
                  "prompt": "怎样知道一个分类算法是否按预期工作？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-01",
                  "source": [
                    "教师PPT 第05章 7页",
                    "模型评价与评价指标",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "先看预测和真值的吻合程度。本章继续追问：在哪段数据上算、分母是谁。",
                  "version": 1,
                  "options": [
                    "检查它预测的准确率",
                    "拿它和其他算法比较",
                    "查历史上类似算法的表现"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Classification 2 课后测验第 3 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "How do you know if the classification algorithm is working as expected?",
                    "options": [
                      "By checking the accuracy of its predictions",
                      "By checking it against other algorithms",
                      "By looking at historical data for how good this algorithm is at solving similar problems"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-05-01-02",
                  "type": "s",
                  "prompt": "数据中正负例各50个。模型总猜训练集中较多的一类，平手就等概率猜。某一折留出6个正例和4个反例，训练集中哪类更多？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-01",
                  "source": [
                    "教师PPT 第05章 4–7页",
                    "模型评价与评价指标",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "还剩44个正例和46个反例。",
                  "version": 2,
                  "options": [
                    "正例",
                    "两类一样多",
                    "反例"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多数类模型的错误率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                },
                {
                  "id": "ml-05-01-03",
                  "type": "s",
                  "prompt": "数据中正负例各50个。模型总猜训练集中较多的一类，平手就等概率猜。某一折留出6正4负，模型全部预测为负类。这一折错误率是多少？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-01",
                  "source": [
                    "教师PPT 第05章 4–7页",
                    "模型评价与评价指标",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "十个里面六个正例都判断错了。",
                  "version": 2,
                  "options": [
                    "40%",
                    "50%",
                    "60%"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多数类模型的错误率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                },
                {
                  "id": "ml-05-01-04",
                  "type": "n",
                  "prompt": "数据中正负例各50个。模型总猜训练集中较多的一类，平手就等概率猜。某一折留出4正6负，这一折模型猜对几条？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-01",
                  "source": [
                    "教师PPT 第05章 4–7页",
                    "模型评价与评价指标",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "训练集中正例较多，模型猜正，测试集只有4个正例。",
                  "version": 2,
                  "answer": 4.0,
                  "verification": "4",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多数类模型的错误率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                },
                {
                  "id": "ml-05-01-05",
                  "type": "n",
                  "prompt": "数据中正负例各50个。模型总猜训练集中较多的一类，平手就等概率猜。每折严格分层，测试集均为5正5负。单折期望猜错几条？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-01",
                  "source": [
                    "教师PPT 第05章 4–7页",
                    "模型评价与评价指标",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "每条猜错的概率都是一半。",
                  "version": 2,
                  "answer": 5.0,
                  "verification": "10*0.5",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多数类模型的错误率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                },
                {
                  "id": "ml-05-01-06",
                  "type": "n",
                  "prompt": "数据中正负例各50个。模型总猜训练集中较多的一类，平手就等概率猜。留一法恰好留出一个负例。训练集比负例多几个正例？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-01",
                  "source": [
                    "教师PPT 第05章 4–7页",
                    "模型评价与评价指标",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "50个正例对49个负例。",
                  "version": 2,
                  "answer": 1.0,
                  "verification": "50-49",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多数类模型的错误率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                },
                {
                  "id": "ml-05-01-07",
                  "type": "s",
                  "prompt": "数据中正负例各50个。模型总猜训练集中较多的一类，平手就等概率猜。为什么留一验证可能比十折的结果差得多？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-01",
                  "source": [
                    "教师PPT 第05章 4–7页",
                    "模型评价与评价指标",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "这个规则对训练类别数量的微小变化很敏感。",
                  "version": 2,
                  "options": [
                    "模型看到了被留出的标签",
                    "留一法不能算错误率",
                    "被留出的类别在训练集中恰好变成少数"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多数类模型的错误率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                },
                {
                  "id": "ml-05-01-08",
                  "type": "s",
                  "prompt": "数据中正负例各50个。模型总猜训练集中较多的一类，平手就等概率猜。只说用了十折，没说是否分层，能保证每折都随机猜吗？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-01",
                  "source": [
                    "教师PPT 第05章 4–7页",
                    "模型评价与评价指标",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "只有每折正负数量相等时训练集才会平手。",
                  "version": 2,
                  "options": [
                    "不能",
                    "能"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多数类模型的错误率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                }
              ]
            },
            {
              "id": "ml-05-02",
              "title": "泛化误差与数据边界",
              "pages": "8–13",
              "lesson": "已用过的记录回答模型拟合得怎样，留出的记录才回答能否推广。训练段确定参数和预处理量，验证段用来选候选，测试段只在方案定下后检验。用测试分数反复挑选，分数就会偏乐观。",
              "topic": "数据划分与泄漏",
              "questions": [
                {
                  "id": "ml-05-02-01",
                  "type": "s",
                  "prompt": "在测试数据上一直训练到损失很低，是防止过拟合的好办法。",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-02",
                  "source": [
                    "教师PPT 第05章 11页",
                    "数据划分与泄漏",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "测试数据只能用来检验，不能参与训练或挑选；盯着测试分数改模型，测试就影响了最终方案。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Datasets, generalization, and overfitting 测验第 4 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/overfitting/test-your-knowledge?hl=en",
                    "original": "True or False: Training your model until it achieves a low loss value on your test data is a good way to prevent overfitting.",
                    "options": [
                      "True",
                      "False"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "The more often you use the same test set, the more likely the model closely fits the test set. Like a teacher \"teaching to the test,\" the model inadvertently fits the test set, which might make it harder for the model to fit real-world data.",
                    "basisZh": "同一批测试集用得越多，模型就越可能紧紧拟合这批测试集。就像老师“照着考题教”，模型在不知不觉中拟合了测试集，这可能让它更难拟合真实数据。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets?hl=en"
                  }
                },
                {
                  "id": "ml-05-02-02",
                  "type": "s",
                  "prompt": "为什么要把数据分成训练集和测试集？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-02",
                  "source": [
                    "教师PPT 第05章 8、10页",
                    "数据划分与泄漏",
                    "改写自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "训练误差只说明对已见数据拟合得怎样；目的是让没见过的数据上的误差小，那才是要检验的。",
                  "version": 1,
                  "options": [
                    "让模型训练得更快",
                    "在没有见过的数据上检验模型",
                    "提高模型的准确率"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "数值流水线测验 M1.02 第 1 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/predictive_modeling_pipeline/02_numerical_pipeline_quiz_m1_02.md",
                    "original": "Why do we need two sets: a train set and a test set?",
                    "options": [
                      "to train the model faster",
                      "to validate the model on unseen data",
                      "to improve the accuracy of the model"
                    ],
                    "key": null,
                    "edit": "改写",
                    "basis": "We trained a predictive model to minimize the training error but our aim is to minimize the error on data that has not been seen during training.",
                    "basisZh": "我们训练预测模型是为了最小化训练误差，但我们的目标是最小化模型在训练时没见过的数据上的误差。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/cross_validation_train_test.ipynb",
                    "note": "原题是多选题，这里改为单选。"
                  }
                },
                {
                  "id": "ml-05-02-03",
                  "type": "s",
                  "prompt": "按一定比例把数据拆成训练集和测试集（比如调用 train_test_split），这种做法叫什么？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-02",
                  "source": [
                    "教师PPT 第05章 9页",
                    "数据划分与泄漏",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "留出一部分数据不参与训练，专门用来检验，叫留出验证。",
                  "version": 1,
                  "options": [
                    "交叉验证",
                    "留出验证",
                    "留一验证"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Introduction to Regression 课后测验第 3 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "The process of splitting a dataset into a certain ratio of training and testing dataset using Scikit Learn's 'train_test_split()' method/function is called:",
                    "options": [
                      "Cross-Validation",
                      "Hold-Out Validation",
                      "Leave one out Validation"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-05-02-04",
                  "type": "s",
                  "prompt": "“向前滚动”验证（walk-forward validation）是怎样做的？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-02",
                  "source": [
                    "教师PPT 第05章 8页",
                    "数据划分与泄漏",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "要预测将来的批次，就留下更晚的记录做验证：每向前推进一段，就用截至那时的数据重新训练再检验。",
                  "version": 1,
                  "options": [
                    "边验证边重新评价模型",
                    "随着验证向前推进，逐步重新训练模型",
                    "边验证边重新配置模型"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Time Series ARIMA 课后测验第 3 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "'Walk-Forward' validation involves",
                    "options": [
                      "re-evaluating a model progressively as it is validated",
                      "re-training a model progressively as it is validated",
                      "re-configuring a model progressively as it is validated"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-05-02-05",
                  "type": "n",
                  "prompt": "1000条记录按七三划分，训练集700条、测试集300条，却有20条同时出现。两集合合起来有多少条不同记录？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-02",
                  "source": [
                    "教师PPT 第05章 8–13页",
                    "数据划分与泄漏",
                    "周志华《机器学习》 · 习题 2.1"
                  ],
                  "explanation": "相加时重复计算了交集中的20条。",
                  "version": 2,
                  "answer": 980.0,
                  "verification": "700+300-20",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "留出法的独立性",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "计算保持类别占比的留出法有多少种不同划分。"
                  }
                },
                {
                  "id": "ml-05-02-06",
                  "type": "s",
                  "prompt": "同一批记录反复尝试不同划分，只报告准确率最高的一次，估计会偏向哪里？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-02",
                  "source": [
                    "教师PPT 第05章 8–13页",
                    "数据划分与泄漏",
                    "周志华《机器学习》 · 习题 2.1"
                  ],
                  "explanation": "按结果挑划分会保留偶然有利的一次。",
                  "version": 2,
                  "options": [
                    "完全不变",
                    "过于乐观",
                    "必然过低"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "留出法的独立性",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "计算保持类别占比的留出法有多少种不同划分。"
                  }
                },
                {
                  "id": "ml-05-02-07",
                  "type": "s",
                  "prompt": "500正500负，分层抽取70%训练。若只计正例，应该用排列还是组合？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-02",
                  "source": [
                    "教师PPT 第05章 8–13页",
                    "数据划分与泄漏",
                    "周志华《机器学习》 · 习题 2.1"
                  ],
                  "explanation": "划分只关心成员，和内部顺序无关。",
                  "version": 2,
                  "options": [
                    "从500个中选350个的组合",
                    "把所有500个样本排序",
                    "把350个样本排成一列"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "留出法的独立性",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "计算保持类别占比的留出法有多少种不同划分。"
                  }
                },
                {
                  "id": "ml-05-02-08",
                  "type": "s",
                  "prompt": "另有300条数据已被用来挑模型。怎样获得更独立的最终评价？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-02",
                  "source": [
                    "教师PPT 第05章 8–13页",
                    "数据划分与泄漏",
                    "周志华《机器学习》 · 习题 2.1"
                  ],
                  "explanation": "挑模型时用过的结果已经影响决策。",
                  "version": 2,
                  "options": [
                    "重复报告这300条上的最高成绩",
                    "再用未参与选择的数据测试",
                    "重新排列这300条"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "留出法的独立性",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "计算保持类别占比的留出法有多少种不同划分。"
                  }
                }
              ]
            },
            {
              "id": "ml-05-03",
              "title": "比较基准与模型选择",
              "pages": "14–17",
              "lesson": "比较模型要有比较基准：均值基线忽略所有特征，对每套房报同一个价。候选模型要在同一批验证记录上比较，均值要从训练段算；方案选定后，测试记录才第一次打开。",
              "topic": "比较基准与验证选型",
              "questions": [
                {
                  "id": "ml-05-03-01",
                  "type": "s",
                  "prompt": "均值基线（总是预测训练集目标均值的模型）做预测时，用到输入特征吗？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-03",
                  "source": [
                    "教师PPT 第05章 14–15页",
                    "比较基准与验证选型",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "它对所有房子报同一个价，完全忽略面积。候选模型的误差要和它比，才知道建模有没有带来好处。",
                  "version": 1,
                  "options": [
                    "用到",
                    "不用到"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "模型评价测验 M7.01 第 2 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/evaluation/evaluation_quiz_m7_01.md",
                    "original": "Does a dummy classifier or regressor rely on the input feature values in the input data X to make the predictions?",
                    "options": [
                      "Yes",
                      "No"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "In regression, we can use the DummyRegressor class to predict the mean target value observed on the training set without using the input features.",
                    "basisZh": "在回归里，可以用 DummyRegressor 预测训练集上观察到的目标均值，完全不使用输入特征。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/cross_validation_baseline.ipynb"
                  }
                },
                {
                  "id": "ml-05-03-02",
                  "type": "s",
                  "prompt": "表中为验证结果示例。哪套数据上十折估计的错误率更低？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-03",
                  "source": [
                    "教师PPT 第05章 14–17页",
                    "比较基准与验证选型",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "甲是8%对10%，乙的顺序相反。",
                  "version": 2,
                  "options": [
                    "乙",
                    "两套都是",
                    "甲"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "数据集",
                      "十折错误率",
                      "留一错误率"
                    ],
                    "rows": [
                      [
                        "甲",
                        "8%",
                        "10%"
                      ],
                      [
                        "乙",
                        "15%",
                        "12%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两套数据上的模型比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-05-03-03",
                  "type": "n",
                  "prompt": "在乙数据上，两种估计相差几个百分点？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-03",
                  "source": [
                    "教师PPT 第05章 14–17页",
                    "比较基准与验证选型",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "15%减12%相差3个百分点。",
                  "version": 2,
                  "answer": 3.0,
                  "verification": "15-12",
                  "table": {
                    "head": [
                      "数据集",
                      "十折错误率",
                      "留一错误率"
                    ],
                    "rows": [
                      [
                        "甲",
                        "8%",
                        "10%"
                      ],
                      [
                        "乙",
                        "15%",
                        "12%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两套数据上的模型比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-05-03-04",
                  "type": "s",
                  "prompt": "可以只报甲的8%和乙的12%，声称十折更好吗？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-03",
                  "source": [
                    "教师PPT 第05章 14–17页",
                    "比较基准与验证选型",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "要先控制数据集，不能把数据本身的难度混进来。",
                  "version": 2,
                  "options": [
                    "不可以，比较对象不同",
                    "可以，8小于12"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "数据集",
                      "十折错误率",
                      "留一错误率"
                    ],
                    "rows": [
                      [
                        "甲",
                        "8%",
                        "10%"
                      ],
                      [
                        "乙",
                        "15%",
                        "12%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两套数据上的模型比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-05-03-05",
                  "type": "s",
                  "prompt": "哪套数据的两种误差估计更接近？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-03",
                  "source": [
                    "教师PPT 第05章 14–17页",
                    "比较基准与验证选型",
                    "周志华《机器学习》 · 习题 3.4"
                  ],
                  "explanation": "甲相差2个百分点，乙相差3个百分点。",
                  "version": 2,
                  "options": [
                    "乙",
                    "甲",
                    "一样"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "数据集",
                      "十折错误率",
                      "留一错误率"
                    ],
                    "rows": [
                      [
                        "甲",
                        "8%",
                        "10%"
                      ],
                      [
                        "乙",
                        "15%",
                        "12%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 3.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "两套数据上的模型比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在两套UCI数据上比较对率回归的十折和留一验证结果。"
                  }
                },
                {
                  "id": "ml-05-03-06",
                  "type": "n",
                  "prompt": "三种划分方法各比较不剪枝、预剪枝、后剪枝。一个数据集要比较几种组合？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-03",
                  "source": [
                    "教师PPT 第05章 14–17页",
                    "比较基准与验证选型",
                    "周志华《机器学习》 · 习题 4.6"
                  ],
                  "explanation": "每种划分方法配三种剪枝方案。",
                  "version": 2,
                  "answer": 9.0,
                  "verification": "3*3",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多个数据集上的剪枝比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在多个数据集上比较不同的决策树算法。"
                  }
                },
                {
                  "id": "ml-05-03-07",
                  "type": "n",
                  "prompt": "四个数据集各比较九种组合，每种只记录一个测试错误率。需要多少条结果？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-03",
                  "source": [
                    "教师PPT 第05章 14–17页",
                    "比较基准与验证选型",
                    "周志华《机器学习》 · 习题 4.6"
                  ],
                  "explanation": "每个数据集都要保留完整的九组记录。",
                  "version": 2,
                  "answer": 36.0,
                  "verification": "4*9",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多个数据集上的剪枝比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在多个数据集上比较不同的决策树算法。"
                  }
                },
                {
                  "id": "ml-05-03-08",
                  "type": "m",
                  "prompt": "若要比较剪枝的作用，应固定哪两项？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-03",
                  "source": [
                    "教师PPT 第05章 14–17页",
                    "比较基准与验证选型",
                    "周志华《机器学习》 · 习题 4.6"
                  ],
                  "explanation": "改变剪枝时机，其他条件不变，才能解释差异。",
                  "version": 2,
                  "options": [
                    "节点划分方法",
                    "剪枝时机",
                    "数据划分"
                  ],
                  "answer": [
                    0,
                    2
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "多个数据集上的剪枝比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在多个数据集上比较不同的决策树算法。"
                  }
                }
              ]
            },
            {
              "id": "ml-05-04",
              "title": "偏差方差与学习曲线",
              "pages": "18–27",
              "lesson": "训练误差离参照水平有多远，验证误差比训练误差高多少，这两个差值是诊断信号。模型越复杂，训练误差越低而验证误差可能回升；数据越多，验证误差往往下降。先判断该改模型还是补数据，再动手。",
              "topic": "误差诊断与学习曲线",
              "questions": [
                {
                  "id": "ml-05-04-01",
                  "type": "s",
                  "prompt": "过拟合通常是因为什么？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-04",
                  "source": [
                    "教师PPT 第05章 20–21页",
                    "误差诊断与学习曲线",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "模型太灵活，连训练数据里的偶然细节也学了进去，换一批数据就不灵。",
                  "version": 1,
                  "options": [
                    "测试数据不够多",
                    "模型太强（太复杂）",
                    "输出数据噪声太多"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 5 Neural Networks: Frameworks 课前测验第 2 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "Overfitting occurs because of ____",
                    "options": [
                      "Not enough testing data",
                      "Too powerful model",
                      "Too much noise in output data"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-05-04-02",
                  "type": "m",
                  "prompt": "训练集不变，逐个给模型增加参数、让它更灵活。更可能观察到什么？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-04",
                  "source": [
                    "教师PPT 第05章 21页",
                    "误差诊断与学习曲线",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "模型越灵活越能把训练集拟合得好，训练误差下降；但多出来的灵活性可能只记住了噪声，测试误差上升，差距变宽。",
                  "version": 1,
                  "options": [
                    "训练误差与测试误差的差距变宽",
                    "训练误差与测试误差的差距缩小",
                    "训练误差不变或上升",
                    "训练误差下降"
                  ],
                  "answer": [
                    0,
                    3
                  ],
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "学习曲线与验证曲线测验 M2.02 第 3 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/overfit/learning_validation_curves_quiz_m2_02.md",
                    "original": "For a fixed training set, by sequentially adding parameters to give more flexibility to the model, we are more likely to observe:",
                    "options": [
                      "a wider difference between train and test errors",
                      "a reduction in the difference between train and test errors",
                      "an increased or steady train error",
                      "a decrease in the train error"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "For max_depth > 10, the decision tree overfits. The training error becomes very small, while the testing error increases.",
                    "basisZh": "当 max_depth > 10 时，决策树过拟合：训练误差变得很小，而测试误差上升。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/cross_validation_validation_curve.ipynb"
                  }
                },
                {
                  "id": "ml-05-04-03",
                  "type": "s",
                  "prompt": "训练集由50正49负换成49正50负。多数类模型对同一个新样本的判断怎样变化？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-04",
                  "source": [
                    "教师PPT 第05章 18–27页",
                    "误差诊断与学习曲线",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "模型对很小的训练集变化也可能敏感。",
                  "version": 2,
                  "options": [
                    "由正变负",
                    "始终为负",
                    "始终为正"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "验证结果对抽样的敏感性",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                },
                {
                  "id": "ml-05-04-04",
                  "type": "s",
                  "prompt": "如果多数类规则根本不看特征，增加一个很有用的特征但不改规则，预测会变吗？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-04",
                  "source": [
                    "教师PPT 第05章 18–27页",
                    "误差诊断与学习曲线",
                    "周志华《机器学习》 · 习题 2.2"
                  ],
                  "explanation": "规则只使用标签数量，无法利用新特征。",
                  "version": 2,
                  "options": [
                    "不会",
                    "会"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "验证结果对抽样的敏感性",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较多数类预测在十折交叉验证和留一法下的错误率。"
                  }
                },
                {
                  "id": "ml-05-04-05",
                  "type": "s",
                  "prompt": "相同输入分别出现3次正标记和1次负标记。让错误数最少应预测哪类？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-04",
                  "source": [
                    "教师PPT 第05章 18–27页",
                    "误差诊断与学习曲线",
                    "周志华《机器学习》 · 习题 1.3"
                  ],
                  "explanation": "猜正只错1次，猜负会错3次。",
                  "version": 2,
                  "options": [
                    "负类",
                    "正类",
                    "必须放弃这四条记录"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "标签冲突与训练误差",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析训练记录互相冲突时如何选择假设。"
                  }
                },
                {
                  "id": "ml-05-04-06",
                  "type": "s",
                  "prompt": "对这四条输入相同、标签为三正一负的样本，固定分类器的最低训练错误率是多少？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-04",
                  "source": [
                    "教师PPT 第05章 18–27页",
                    "误差诊断与学习曲线",
                    "周志华《机器学习》 · 习题 1.3"
                  ],
                  "explanation": "至少有1条无法同时满足。",
                  "version": 2,
                  "options": [
                    "0%",
                    "50%",
                    "25%"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "标签冲突与训练误差",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析训练记录互相冲突时如何选择假设。"
                  }
                },
                {
                  "id": "ml-05-04-07",
                  "type": "s",
                  "prompt": "冲突来自重复标注错误。只把模型换成更深的网络，能消除这种冲突吗？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-04",
                  "source": [
                    "教师PPT 第05章 18–27页",
                    "误差诊断与学习曲线",
                    "周志华《机器学习》 · 习题 1.3"
                  ],
                  "explanation": "问题出在标注信息，增加容量不能区分相同输入。",
                  "version": 2,
                  "options": [
                    "能，层数够多就行",
                    "不能，输入相同仍给出相同预测"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "标签冲突与训练误差",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析训练记录互相冲突时如何选择假设。"
                  }
                },
                {
                  "id": "ml-05-04-08",
                  "type": "s",
                  "prompt": "存在少量可疑错标时，怎样在多个候选规则之间取舍更合理？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-04",
                  "source": [
                    "教师PPT 第05章 18–27页",
                    "误差诊断与学习曲线",
                    "周志华《机器学习》 · 习题 1.3"
                  ],
                  "explanation": "噪声可能让完全一致的规则根本不存在。",
                  "version": 2,
                  "options": [
                    "只接受零训练错误",
                    "容许少数错误并用独立数据比较",
                    "把所有反例删除"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "标签冲突与训练误差",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析训练记录互相冲突时如何选择假设。"
                  }
                }
              ]
            },
            {
              "id": "ml-05-05",
              "title": "错误分析与数据改进",
              "pages": "28–33",
              "lesson": "导出同一批验证样本的输入、预测和真值，逐条查看错例，数出可见的现象，再估计每类现象最多能减少多少错例。现象可以重叠，改进建议要回到验证集上复测。",
              "topic": "错误分析与数据改进",
              "questions": [
                {
                  "id": "ml-05-05-01",
                  "type": "m",
                  "prompt": "二手车数据集 2500 条，其中 150 条的里程缺失。下列哪些做法合理？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-05",
                  "source": [
                    "教师PPT 第05章 31页",
                    "错误分析与数据改进",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "缺失值要么删除、要么用合理办法填补；直接填 0 是凭空造出一个不存在的数，会误导模型。",
                  "version": 1,
                  "options": [
                    "删掉这 150 条记录",
                    "删掉里程这一列，只用年份和车型训练",
                    "在所有空着的里程栏里填 0",
                    "用车的年龄乘以全体车的年均里程来估算"
                  ],
                  "answer": [
                    0,
                    1,
                    3
                  ],
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Datasets, generalization, and overfitting 测验第 2 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/overfitting/test-your-knowledge?hl=en",
                    "original": "You are preparing to train a model for predicting the sale price of used cars using a dataset that contains the following features: year, model, and mileage. When you examine the dataset, you discover that mileage values are missing for 150 out of 2,500 examples. Which of the following options would be reasonable actions to take? (Choose all that apply)",
                    "options": [
                      "Removing those 150 examples from the dataset",
                      "Removing the mileage column from the dataset, and training the model on just year and model",
                      "Inserting a value of 0 into all the empty mileage fields",
                      "Inferring a mileage estimate for each empty field by multiplying the age of the car by the average yearly mileage for all cars in the dataset"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Incomplete examples with missing feature values should be handled by either deletion or imputation to avoid negatively impacting model training. … When imputing missing values, use reliable methods like mean/median imputation and consider adding an indicator column to signal imputed values to the model.",
                    "basisZh": "特征值缺失的不完整样本应当通过删除或填补来处理，以免对模型训练产生负面影响。……填补缺失值时，要使用均值/中位数填补等可靠办法，并考虑增加一列指示标记，告诉模型哪些值是填补的。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/overfitting/data-characteristics?hl=en"
                  }
                },
                {
                  "id": "ml-05-05-02",
                  "type": "m",
                  "prompt": "鞋码应在 6 到 16 之间。表中的六条记录，训练前应考虑清理掉哪些？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-05",
                  "source": [
                    "教师PPT 第05章 31页",
                    "错误分析与数据改进",
                    "改写自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "样品 3 缺失，样品 4 的 105 明显是录入错误。重复的 9 不是错误，11 也在正常范围内。",
                  "version": 1,
                  "options": [
                    "样品 2 或样品 6 中的一个",
                    "样品 3",
                    "样品 4",
                    "样品 5"
                  ],
                  "answer": [
                    1,
                    2
                  ],
                  "table": {
                    "head": [
                      "样品",
                      "鞋码"
                    ],
                    "rows": [
                      [
                        "1",
                        "8.5"
                      ],
                      [
                        "2",
                        "9"
                      ],
                      [
                        "3",
                        "缺失"
                      ],
                      [
                        "4",
                        "105"
                      ],
                      [
                        "5",
                        "11"
                      ],
                      [
                        "6",
                        "9"
                      ]
                    ]
                  },
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Working with numerical data 测验第 4 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/numerical-data/test-your-knowledge?hl=en",
                    "original": "Your training data for a shoe recommendation model contains the feature shoe_size, which should contain values between 6 and 16. The following table shows the shoe_size values for six examples in the dataset: Example shoe_size 1 8.5 / 2 9 / 3 N/A / 4 105 / 5 11 / 6 9. Which examples should you consider scrubbing from the dataset prior to training? (Choose all that apply.)",
                    "options": [
                      "Example 1",
                      "Either Example 2 or Example 6",
                      "Example 3",
                      "Example 4",
                      "Example 5"
                    ],
                    "key": null,
                    "edit": "改写",
                    "basis": "Data should be checked and tested for bad data or outliers like inappropriate values before being used for training. … Features should be sensible, avoiding \"magic values\" that create discontinuities; instead, use separate boolean features or new discrete values to indicate missing data.",
                    "basisZh": "训练前应当检查并测试数据中是否有坏数据或离群值（比如不合理的取值）。……特征应当合理，避免会造成不连续的“魔法值”；应改用单独的布尔特征或新的离散取值来表示数据缺失。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/numerical-data/qualities-of-good-numerical-features?hl=en",
                    "note": "原题有五个选项，这里删去干扰项“样品 1”，并把六条记录排成表格"
                  }
                },
                {
                  "id": "ml-05-05-03",
                  "type": "s",
                  "prompt": "下列哪一项不属于特征工程？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-05",
                  "source": [
                    "教师PPT 第05章 31页",
                    "错误分析与数据改进",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "归一化、分箱（也叫分桶）都是把原始数据变成模型更好学的表示；调超参数是训练设置，不改输入表示。",
                  "version": 1,
                  "options": [
                    "分箱",
                    "超参数调优",
                    "分桶",
                    "归一化"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Working with numerical data 测验第 1 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/numerical-data/test-your-knowledge?hl=en",
                    "original": "Which of the following techniques is not a form of feature engineering?",
                    "options": [
                      "Binning",
                      "Hyperparameter tuning",
                      "Bucketing",
                      "Normalizing"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "The most common feature engineering techniques are: Normalization: Converting numerical values into a standard range. Binning (also referred to as bucketing): Converting numerical values into buckets of ranges.",
                    "basisZh": "最常见的特征工程技术有：归一化，把数值转换到一个标准范围；分箱（也叫分桶），把数值转换成若干区间的桶。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/numerical-data/feature-vectors?hl=en"
                  }
                },
                {
                  "id": "ml-05-05-04",
                  "type": "s",
                  "prompt": "为什么要先把数据可视化？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-05",
                  "source": [
                    "教师PPT 第05章 29页",
                    "错误分析与数据改进",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "逐条查看验证样本、把现象数出来，是错误分析的第一步；离群值和偏差的线索都藏在数据里。",
                  "version": 1,
                  "options": [
                    "能发现离群值",
                    "能发现偏差的潜在来源",
                    "两者都是"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Tools and Techniques 课后测验第 1 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "You should visualize your data because",
                    "options": [
                      "you can discover outliers",
                      "you can discover potential cause for bias",
                      "both of these"
                    ],
                    "key": "C",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-05-05-05",
                  "type": "s",
                  "prompt": "只用表中的色泽和敲声，哪两条存在标注冲突？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-05",
                  "source": [
                    "教师PPT 第05章 28–33页",
                    "错误分析与数据改进",
                    "周志华《机器学习》 · 习题 1.3"
                  ],
                  "explanation": "甲、乙的输入完全相同，标签相反。",
                  "version": 2,
                  "options": [
                    "乙和丙",
                    "甲和丙",
                    "甲和乙"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "记录",
                      "色泽",
                      "敲声",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "甲",
                        "青绿",
                        "浊响",
                        "是"
                      ],
                      [
                        "乙",
                        "青绿",
                        "浊响",
                        "否"
                      ],
                      [
                        "丙",
                        "乌黑",
                        "浊响",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "冲突样本的复查",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析训练记录互相冲突时如何选择假设。"
                  }
                },
                {
                  "id": "ml-05-05-06",
                  "type": "s",
                  "prompt": "先复核哪项最有助于判断冲突来自哪里？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-05",
                  "source": [
                    "教师PPT 第05章 28–33页",
                    "错误分析与数据改进",
                    "周志华《机器学习》 · 习题 1.3"
                  ],
                  "explanation": "标错或遗漏区分属性都可能造成冲突。",
                  "version": 2,
                  "options": [
                    "全体样本的正例比例",
                    "甲乙的原始标注和未记录的属性",
                    "样本在表中的先后位置"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "记录",
                      "色泽",
                      "敲声",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "甲",
                        "青绿",
                        "浊响",
                        "是"
                      ],
                      [
                        "乙",
                        "青绿",
                        "浊响",
                        "否"
                      ],
                      [
                        "丙",
                        "乌黑",
                        "浊响",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "冲突样本的复查",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析训练记录互相冲突时如何选择假设。"
                  }
                },
                {
                  "id": "ml-05-05-07",
                  "type": "s",
                  "prompt": "补录根蒂之后，甲乙的根蒂不同。原来的冲突还有可能消除吗？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-05",
                  "source": [
                    "教师PPT 第05章 28–33页",
                    "错误分析与数据改进",
                    "周志华《机器学习》 · 习题 1.3"
                  ],
                  "explanation": "新增特征让原来相同的输入可以区分。",
                  "version": 2,
                  "options": [
                    "有可能",
                    "不可能"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "记录",
                      "色泽",
                      "敲声",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "甲",
                        "青绿",
                        "浊响",
                        "是"
                      ],
                      [
                        "乙",
                        "青绿",
                        "浊响",
                        "否"
                      ],
                      [
                        "丙",
                        "乌黑",
                        "浊响",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "冲突样本的复查",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析训练记录互相冲突时如何选择假设。"
                  }
                },
                {
                  "id": "ml-05-05-08",
                  "type": "s",
                  "prompt": "若甲的记录无意间被重复复制十次，多数投票能证明甲的标注正确吗？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-05",
                  "source": [
                    "教师PPT 第05章 28–33页",
                    "错误分析与数据改进",
                    "周志华《机器学习》 · 习题 1.3"
                  ],
                  "explanation": "重复数据会改变计数，却没有增加信息。",
                  "version": 2,
                  "options": [
                    "不能，复制不增加独立证据",
                    "能，多数必然是真值"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "记录",
                      "色泽",
                      "敲声",
                      "好瓜"
                    ],
                    "rows": [
                      [
                        "甲",
                        "青绿",
                        "浊响",
                        "是"
                      ],
                      [
                        "乙",
                        "青绿",
                        "浊响",
                        "否"
                      ],
                      [
                        "丙",
                        "乌黑",
                        "浊响",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 1.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "冲突样本的复查",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析训练记录互相冲突时如何选择假设。"
                  }
                }
              ]
            },
            {
              "id": "ml-05-06",
              "title": "数据增强与迁移学习",
              "pages": "34–36",
              "lesson": "数据增强是在标签不变的前提下模拟真实使用环境的变化：样本仍能可靠辨认，才共享原标签。数据少时可以复用通用模型学到的早期层，只重训输出头。改进后要在新数据上独立复测。",
              "topic": "数据增强与迁移学习",
              "questions": [
                {
                  "id": "ml-05-06-01",
                  "type": "s",
                  "prompt": "迁移学习用的是完全没有训练过的模型来做分类。",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-06",
                  "source": [
                    "教师PPT 第05章 35页",
                    "数据增强与迁移学习",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "迁移学习恰恰是复用已经在通用数据上训练好的模型：复制早期层，只重训输出头。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 8 Pre-trained Networks and Transfer Learning 课前测验第 1 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "Transfer learning approach uses untrained models for classification",
                    "options": [
                      "true",
                      "false"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-05-06-02",
                  "type": "s",
                  "prompt": "在MNIST上训练卷积网络，哪个字段是训练目标？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-06",
                  "source": [
                    "教师PPT 第05章 34–36页",
                    "数据增强与迁移学习",
                    "周志华《机器学习》 · 习题 5.10"
                  ],
                  "explanation": "分类任务要认出图中的数字。",
                  "version": 2,
                  "options": [
                    "图像对应的数字类别",
                    "图像文件名",
                    "像素总数"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "手写数字识别",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用卷积神经网络完成手写数字识别。"
                  }
                },
                {
                  "id": "ml-05-06-03",
                  "type": "n",
                  "prompt": "按0到9顺序使用十个输出。数字7对应从左起第几个输出？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-06",
                  "source": [
                    "教师PPT 第05章 34–36页",
                    "数据增强与迁移学习",
                    "周志华《机器学习》 · 习题 5.10"
                  ],
                  "explanation": "首位对应0。",
                  "version": 2,
                  "answer": 8.0,
                  "verification": "10-2",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "手写数字识别",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用卷积神经网络完成手写数字识别。"
                  }
                },
                {
                  "id": "ml-05-06-04",
                  "type": "s",
                  "prompt": "训练时把一幅数字图轻微平移并保留原标签，前提是什么？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-06",
                  "source": [
                    "教师PPT 第05章 34–36页",
                    "数据增强与迁移学习",
                    "周志华《机器学习》 · 习题 5.10"
                  ],
                  "explanation": "增强操作必须保留类别含义。",
                  "version": 2,
                  "options": [
                    "只要总像素值没变",
                    "移动后仍能认出相同数字",
                    "只要图片分辨率不变"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "手写数字识别",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用卷积神经网络完成手写数字识别。"
                  }
                },
                {
                  "id": "ml-05-06-05",
                  "type": "s",
                  "prompt": "把数字6旋转半圈后，为什么不能总沿用标签6？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-06",
                  "source": [
                    "教师PPT 第05章 34–36页",
                    "数据增强与迁移学习",
                    "周志华《机器学习》 · 习题 5.10"
                  ],
                  "explanation": "增广后要检查真实语义。",
                  "version": 2,
                  "options": [
                    "方向变化可能使它看起来像9",
                    "图像一定变成全黑",
                    "旋转会改变训练集的来源"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "手写数字识别",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用卷积神经网络完成手写数字识别。"
                  }
                },
                {
                  "id": "ml-05-06-06",
                  "type": "m",
                  "prompt": "比较两种训练方案，哪两种操作会污染测试？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-06",
                  "source": [
                    "教师PPT 第05章 34–36页",
                    "数据增强与迁移学习",
                    "周志华《机器学习》 · 习题 5.10"
                  ],
                  "explanation": "两种做法都让测试信息参与了模型选择或训练。",
                  "version": 2,
                  "options": [
                    "把测试图像的变体放入训练集",
                    "单独划出验证集",
                    "用测试成绩挑最好轮次"
                  ],
                  "answer": [
                    0,
                    2
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "手写数字识别",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用卷积神经网络完成手写数字识别。"
                  }
                },
                {
                  "id": "ml-05-06-07",
                  "type": "s",
                  "prompt": "把学过手写数字的网络用于另一个字符集，先检查什么？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-06",
                  "source": [
                    "教师PPT 第05章 34–36页",
                    "数据增强与迁移学习",
                    "周志华《机器学习》 · 习题 5.10"
                  ],
                  "explanation": "新标签可能需要更换输出层并重新训练。",
                  "version": 2,
                  "options": [
                    "两套图像每类的样本数是否相同",
                    "两套数据文件总数是否相同",
                    "新字符类别和输出层是否匹配"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "手写数字识别",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用卷积神经网络完成手写数字识别。"
                  }
                },
                {
                  "id": "ml-05-06-08",
                  "type": "s",
                  "prompt": "验证数据表明加入轻微平移后更准。怎样确认提升能否推广？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-06",
                  "source": [
                    "教师PPT 第05章 34–36页",
                    "数据增强与迁移学习",
                    "周志华《机器学习》 · 习题 5.10"
                  ],
                  "explanation": "独立样本才能验证观察到的改善。",
                  "version": 2,
                  "options": [
                    "只展示训练最好的图像",
                    "把验证成绩当独立测试成绩",
                    "固定方案再测未见图像"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 5.10",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "手写数字识别",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用卷积神经网络完成手写数字识别。"
                  }
                }
              ]
            },
            {
              "id": "ml-05-07",
              "title": "偏斜分类与混淆矩阵",
              "pages": "37–42",
              "lesson": "正类很少时，准确率会掩盖问题：全报无病也能很准。要看真阳性、误报、漏报各多少。精确率的分母是报为正类的数目，召回率的分母是实际正类的数目。",
              "topic": "类别偏斜与混淆矩阵",
              "questions": [
                {
                  "id": "ml-05-07-01",
                  "type": "s",
                  "prompt": "数据里有 9,998 个负样本、2 个正样本，模型准确率 99.9%。只凭这个准确率，能信任这个模型吗？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-07",
                  "source": [
                    "教师PPT 第05章 40页",
                    "类别偏斜与混淆矩阵",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "一个把所有样本都判成负类的模型，准确率也有 99.98%，却毫无用处；类别严重不平衡时要看召回率、精确率。",
                  "version": 1,
                  "options": [
                    "能",
                    "不能"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Classification 测验第 2 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/classification/test-your-knowledge?hl=en",
                    "original": "The dataset that you split into train, test and evaluate sets has 9,998 negative examples and 2 positive examples. The resulting model has an accuracy rate of 99.9%. Can you trust this model based on that accuracy metric?",
                    "options": [
                      "Yes",
                      "No"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "For heavily imbalanced datasets, where one class appears very rarely, say 1% of the time, a model that predicts negative 100% of the time would score 99% on accuracy, despite being useless.",
                    "basisZh": "在严重不平衡的数据集里，某一类很少出现（比如只占 1%），一个永远预测为负类的模型准确率也能达到 99%，尽管它毫无用处。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=en"
                  }
                },
                {
                  "id": "ml-05-07-02",
                  "type": "s",
                  "prompt": "为什么要平衡数据？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-07",
                  "source": [
                    "教师PPT 第05章 39–40页",
                    "类别偏斜与混淆矩阵",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "一类样本过多时，模型学会偏向多数类也能得很高的分数；平衡之后才逼它学会分辨少数类。",
                  "version": 1,
                  "options": [
                    "不平衡的数据画图难看",
                    "平衡后模型不会偏向某一个类别，结果更好",
                    "平衡能增加样本数"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Classification 1 课后测验第 3 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "What's the best reason to balance your data?",
                    "options": [
                      "Imbalanced data looks bad in visualizations",
                      "Balancing your data yields better results because an ML model won't skew towards one class",
                      "Balancing your data gives you more data points"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-05-07-03",
                  "type": "n",
                  "prompt": "表中实际正例一共有几个？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-07",
                  "source": [
                    "教师PPT 第05章 37–42页",
                    "类别偏斜与混淆矩阵",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "实际正例包括查出的8个和遗漏的2个。",
                  "version": 2,
                  "answer": 10.0,
                  "verification": "8+2",
                  "table": {
                    "head": [
                      "实际类别",
                      "预测正",
                      "预测负"
                    ],
                    "rows": [
                      [
                        "正",
                        "8",
                        "2"
                      ],
                      [
                        "负",
                        "4",
                        "16"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                },
                {
                  "id": "ml-05-07-04",
                  "type": "s",
                  "prompt": "真正例率和哪个指标使用完全相同的分子和分母？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-07",
                  "source": [
                    "教师PPT 第05章 37–42页",
                    "类别偏斜与混淆矩阵",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "都用正确查出的正例数除以实际正例数。",
                  "version": 2,
                  "options": [
                    "查准率",
                    "假正例率",
                    "查全率"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "实际类别",
                      "预测正",
                      "预测负"
                    ],
                    "rows": [
                      [
                        "正",
                        "8",
                        "2"
                      ],
                      [
                        "负",
                        "4",
                        "16"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                },
                {
                  "id": "ml-05-07-05",
                  "type": "n",
                  "prompt": "计算查准率时，分母应取几？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-07",
                  "source": [
                    "教师PPT 第05章 37–42页",
                    "类别偏斜与混淆矩阵",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "预测为正的共有8个真正例和4个假正例。",
                  "version": 2,
                  "answer": 12.0,
                  "verification": "8+4",
                  "table": {
                    "head": [
                      "实际类别",
                      "预测正",
                      "预测负"
                    ],
                    "rows": [
                      [
                        "正",
                        "8",
                        "2"
                      ],
                      [
                        "负",
                        "4",
                        "16"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                },
                {
                  "id": "ml-05-07-06",
                  "type": "s",
                  "prompt": "假正例率是多少？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-07",
                  "source": [
                    "教师PPT 第05章 37–42页",
                    "类别偏斜与混淆矩阵",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "20个实际负例中，有4个被误报。",
                  "version": 2,
                  "options": [
                    "20%",
                    "80%",
                    "40%"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "实际类别",
                      "预测正",
                      "预测负"
                    ],
                    "rows": [
                      [
                        "正",
                        "8",
                        "2"
                      ],
                      [
                        "负",
                        "4",
                        "16"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                },
                {
                  "id": "ml-05-07-07",
                  "type": "s",
                  "prompt": "如果额外增加十个判断正确的负例，哪个指标会下降？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-07",
                  "source": [
                    "教师PPT 第05章 37–42页",
                    "类别偏斜与混淆矩阵",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "误报数量不变，实际负例总数增加。",
                  "version": 2,
                  "options": [
                    "查准率",
                    "查全率",
                    "假正例率"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "实际类别",
                      "预测正",
                      "预测负"
                    ],
                    "rows": [
                      [
                        "正",
                        "8",
                        "2"
                      ],
                      [
                        "负",
                        "4",
                        "16"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                },
                {
                  "id": "ml-05-07-08",
                  "type": "s",
                  "prompt": "有人把查全率80%解释成“发出的警报中80%是真的”。错在哪里？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-07",
                  "source": [
                    "教师PPT 第05章 37–42页",
                    "类别偏斜与混淆矩阵",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "警报中真的比例是查准率，本表为8除以12。",
                  "version": 2,
                  "options": [
                    "把实际正例与预测正例混淆了",
                    "应该把80%改成正确率",
                    "漏报数必须等于误报数"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "实际类别",
                      "预测正",
                      "预测负"
                    ],
                    "rows": [
                      [
                        "正",
                        "8",
                        "2"
                      ],
                      [
                        "负",
                        "4",
                        "16"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                }
              ]
            },
            {
              "id": "ml-05-08",
              "title": "阈值、F1 与专业验证",
              "pages": "43–50",
              "lesson": "阈值降低，召回不会降低，精确率可能波动；选阈值要同时满足复核量的上限和召回率的底线。F1 是精确率和召回率的调和平均，两项相差大时靠近较小的那个。合成分数不能替代单项约束。",
              "topic": "阈值选择与综合评价",
              "questions": [
                {
                  "id": "ml-05-08-01",
                  "type": "s",
                  "prompt": "提高一个二分类器的分类阈值，通常会带来下列哪种影响？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-08",
                  "source": [
                    "教师PPT 第05章 43页",
                    "阈值选择与综合评价",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "阈值提高，进入名单的样品变少，误报（假阳性）随之减少；被挡在外面的真正类变多，漏报（假阴性）增加。",
                  "version": 1,
                  "options": [
                    "假阳性增加",
                    "假阳性减少",
                    "假阳性和假阴性都增加",
                    "假阳性和假阴性都减少"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Classification 测验第 1 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/classification/test-your-knowledge?hl=en",
                    "original": "Increasing a binary classifier’s threshold value is likely to produce which of the following effects?",
                    "options": [
                      "False positives increase",
                      "False positives decrease",
                      "False positives and false negatives both increase",
                      "False positives and false negatives both decrease"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "increasing the classification threshold tends to decrease the number of false positives and increase the number of false negatives, while decreasing the threshold has the opposite effects.",
                    "basisZh": "提高分类阈值往往会减少假阳性、增加假阴性；降低阈值则效果相反。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=en"
                  }
                },
                {
                  "id": "ml-05-08-02",
                  "type": "s",
                  "prompt": "一般来说，精确率升高时，召回率会怎样？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-08",
                  "source": [
                    "教师PPT 第05章 43页",
                    "阈值选择与综合评价",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "提高阈值减少了假阳性，精确率上升；但假阴性增多，召回率下降。两者往往此消彼长。",
                  "version": 1,
                  "options": [
                    "不受影响",
                    "按指数增长",
                    "下降",
                    "线性增长"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Classification 测验第 3 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/classification/test-your-knowledge?hl=en",
                    "original": "In general, when precision increases, what happens to recall?",
                    "options": [
                      "Recall is unaffected.",
                      "Recall increases exponentially.",
                      "Recall decreases.",
                      "Recall increases linearly."
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "As a result, precision and recall often show an inverse relationship, where improving one of them worsens the other.",
                    "basisZh": "因此，精确率和召回率往往呈反向关系，提升其中一个会使另一个变差。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=en"
                  }
                },
                {
                  "id": "ml-05-08-03",
                  "type": "s",
                  "prompt": "二分类模型 ROC 曲线上最靠近 (1,1)（右上角）的点，通常代表表现最好的那些阈值。",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-08",
                  "source": [
                    "教师PPT 第05章 43页",
                    "阈值选择与综合评价",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "ROC 曲线横轴是假阳性率，纵轴是真阳性率，最好的阈值在靠近左上角 (0,1) 的地方。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Classification 测验第 4 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/classification/test-your-knowledge?hl=en",
                    "original": "True or False: The points on a binary classification model’s ROC (receiver-operating characteristic) curve closest to (1,1) (the upper-right corner) generally represent the best-performing thresholds for the model",
                    "options": [
                      "True",
                      "False"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "The points on a ROC curve closest to (0,1) represent a range of the best-performing thresholds for the given model.",
                    "basisZh": "ROC 曲线上最靠近 (0,1) 的点，代表给定模型的一组表现最好的阈值。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc?hl=en"
                  }
                },
                {
                  "id": "ml-05-08-04",
                  "type": "s",
                  "prompt": "模型 A 的 AUC 是 0.5，模型 B 的预测完全靠随机。哪个说法对？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-08",
                  "source": [
                    "教师PPT 第05章 43页",
                    "阈值选择与综合评价",
                    "译自Google 机器学习速成课程（CC BY 4.0）"
                  ],
                  "explanation": "完全随机猜测的模型，ROC 曲线是从 (0,0) 到 (1,1) 的对角线，AUC 正好是 0.5。所以 A 并不比瞎猜强。",
                  "version": 1,
                  "options": [
                    "A 比 B 好",
                    "B 比 A 好",
                    "A 和 B 表现一样",
                    "以上都不对"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "MLCC",
                    "name": "Google 机器学习速成课程",
                    "licence": "CC BY 4.0",
                    "item": "Classification 测验第 5 题",
                    "url": "https://developers.google.com/machine-learning/crash-course/classification/test-your-knowledge?hl=en",
                    "original": "You are evaluating the performance of two binary classification models: Model A and Model B. Model A has an AUC of 0.5. Model B's predictions are made completely randomly. Which of the following statements is true?",
                    "options": [
                      "Model A performs better than Model B",
                      "Model B performs better than Model A",
                      "Model A and Model B perform equally well",
                      "None of the above"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "For a binary classifier, a model that does exactly as well as random guesses or coin flips has a ROC that is a diagonal line from (0,0) to (1,1). The AUC is 0.5, representing a 50% probability of correctly ranking a random positive and negative example.",
                    "basisZh": "对二分类器来说，表现和随机猜测或抛硬币完全一样的模型，它的 ROC 是一条从 (0,0) 到 (1,1) 的对角线。AUC 为 0.5，表示正确排序一个随机正例和一个随机负例的概率是 50%。",
                    "basisUrl": "https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc?hl=en"
                  }
                },
                {
                  "id": "ml-05-08-05",
                  "type": "s",
                  "prompt": "某阈值下查准率和查全率都为80%，此时F1是多少？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-08",
                  "source": [
                    "教师PPT 第05章 43–50页",
                    "阈值选择与综合评价",
                    "周志华《机器学习》 · 习题 2.3"
                  ],
                  "explanation": "两个相等的正数的调和平均数就是它们本身。",
                  "version": 2,
                  "options": [
                    "80%",
                    "64%",
                    "40%"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "F1与平衡点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较分类器的F1分数和查准率、查全率平衡点之间的关系。"
                  }
                },
                {
                  "id": "ml-05-08-06",
                  "type": "s",
                  "prompt": "一条查准率与查全率曲线上，哪一处称为平衡点？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-08",
                  "source": [
                    "教师PPT 第05章 43–50页",
                    "阈值选择与综合评价",
                    "周志华《机器学习》 · 习题 2.3"
                  ],
                  "explanation": "平衡点用两个指标相等来定义。",
                  "version": 2,
                  "options": [
                    "查准率等于查全率",
                    "阈值恰好为一半",
                    "查全率最大"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "F1与平衡点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较分类器的F1分数和查准率、查全率平衡点之间的关系。"
                  }
                },
                {
                  "id": "ml-05-08-07",
                  "type": "s",
                  "prompt": "模型甲当前的F1高于乙，就能断定甲的平衡点也更高吗？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-08",
                  "source": [
                    "教师PPT 第05章 43–50页",
                    "阈值选择与综合评价",
                    "周志华《机器学习》 · 习题 2.3"
                  ],
                  "explanation": "当前操作点不能确定两条完整曲线各自与对角线的交点。",
                  "version": 2,
                  "options": [
                    "不能",
                    "能"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "F1与平衡点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较分类器的F1分数和查准率、查全率平衡点之间的关系。"
                  }
                },
                {
                  "id": "ml-05-08-08",
                  "type": "s",
                  "prompt": "要检验两个模型的平衡点谁更高，还需要哪些信息？",
                  "chapter": "05",
                  "course": "ml",
                  "unit": "ml-05-08",
                  "source": [
                    "教师PPT 第05章 43–50页",
                    "阈值选择与综合评价",
                    "周志华《机器学习》 · 习题 2.3"
                  ],
                  "explanation": "沿曲线找两个指标相等的位置，才能比较。",
                  "version": 2,
                  "options": [
                    "当前阈值下的准确率",
                    "不同阈值下成对的查准率和查全率",
                    "两次训练的运行时间"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "F1与平衡点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较分类器的F1分数和查准率、查全率平衡点之间的关系。"
                  }
                }
              ]
            }
          ],
          "enabled": true
        },
        {
          "id": "06",
          "title": "决策树、随机森林与梯度提升",
          "units": [
            {
              "id": "ml-06-01",
              "title": "沿树预测：根、节点与叶",
              "pages": "4–9",
              "lesson": "决策树由根节点、内部节点和叶节点组成。预测一条新记录时，从根出发，每个节点用一个特征的条件选一条路，走到叶才读出类别；没走到的节点不参与判断。训练标签只在建树时使用，预测时拿不到。每个节点只统计走到那里的训练记录。",
              "topic": "决策树的预测过程与节点纯度",
              "questions": [
                {
                  "id": "ml-06-01-01",
                  "type": "m",
                  "prompt": "决策树可以用于哪些监督学习任务？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-01",
                  "source": [
                    "教师PPT 第06章 5页",
                    "决策树的预测过程与节点纯度",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "决策树既能给出类别（分类），也能给出数值（回归）。聚类没有标签，不属于这里的监督学习任务。",
                  "version": 1,
                  "options": [
                    "分类任务",
                    "回归任务",
                    "聚类任务"
                  ],
                  "answer": [
                    0,
                    1
                  ],
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "决策树测验 M5.01 第 1 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/trees/trees_quiz_m5_01.md",
                    "original": "From the presentation given in the video, for which kind of supervised learning tasks decision trees can be applied to:",
                    "options": [
                      "classification tasks",
                      "regression tasks",
                      "clustering tasks"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Decision tree are built as a set of rules for both classification and regression problems.",
                    "basisZh": "决策树对分类和回归问题都是按一组规则建立起来的。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/slides/trees.md"
                  }
                },
                {
                  "id": "ml-06-01-02",
                  "type": "s",
                  "prompt": "分类决策树里的一个切分节点，做的是什么样的判断？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-01",
                  "source": [
                    "教师PPT 第06章 7页",
                    "决策树的预测过程与节点纯度",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "每个节点只问一个条件，答案只有“是”和“否”两种，所以是看单个特征的二元判断。",
                  "version": 1,
                  "options": [
                    "只看一个特征的二元判断",
                    "综合全部特征的二元判断",
                    "对同一特征做多个二元判断",
                    "全部特征非线性组合的判断"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "决策树测验 M5.01 第 2 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/trees/trees_quiz_m5_01.md",
                    "original": "A given split node in a decision tree classifier makes:",
                    "options": [
                      "a binary decision considering a single feature at a time",
                      "a binary decision considering a combination of all the input features",
                      "multiple binary decisions considering a single feature",
                      "a binary decision considering a non-linear combination of all input features"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Sequence of simple decision rules: one feature and one threshold at a time",
                    "basisZh": "一系列简单的决策规则：每次只用一个特征和一个阈值。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/slides/trees.md"
                  }
                },
                {
                  "id": "ml-06-01-03",
                  "type": "s",
                  "prompt": "决策树是这样逐步建起来的：",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-01",
                  "source": [
                    "教师PPT 第06章 8页",
                    "决策树的预测过程与节点纯度",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "建树就是不断切分：每切一次，样本被分到更小的子集，再在子集里继续找下一个切分。",
                  "version": 1,
                  "options": [
                    "一次又一次地切分数据",
                    "反复修正每个节点的规则",
                    "反复修正每个叶的规则"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "决策树测验 M5.02 第 2 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/trees/trees_quiz_m5_02.md",
                    "original": "Trees are built incrementally:",
                    "options": [
                      "by splitting data over and over",
                      "by refining the rules of each node",
                      "by refining the rules of each leaf"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "We can incrementally expand any leaf to refine the decision function. At each step, the leaf focuses on a smaller subregion of the space.",
                    "basisZh": "可以逐步展开任一叶节点来细化决策函数。每一步，这个叶只关注空间中更小的一块区域。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/slides/trees.md"
                  }
                },
                {
                  "id": "ml-06-01-04",
                  "type": "s",
                  "prompt": "用测量值判断新瓜的品质。表中哪一项是决策树要预测的标签？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-01",
                  "source": [
                    "教师PPT 第06章 4–9页",
                    "决策树的预测过程与节点纯度",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "密度和含糖率可以先测量，好坏是要预测的结果。",
                  "version": 2,
                  "options": [
                    "密度",
                    "含糖率",
                    "好瓜"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "字段",
                      "第1号西瓜"
                    ],
                    "rows": [
                      [
                        "密度",
                        "0.697"
                      ],
                      [
                        "含糖率",
                        "0.460"
                      ],
                      [
                        "好瓜",
                        "是"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "决策树的特征与标签",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-01-05",
                  "type": "s",
                  "prompt": "按西瓜数据集3.0建树。根节点检查纹理，模糊分支是坏瓜叶节点，清晰分支继续检查根蒂。一只新瓜的纹理模糊，根蒂蜷缩。沿这棵树会怎样预测？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-01",
                  "source": [
                    "教师PPT 第06章 4–9页",
                    "决策树的预测过程与节点纯度",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "到达叶节点后就停止，另一分支的条件无关。",
                  "version": 2,
                  "options": [
                    "直接判为好瓜",
                    "直接判为坏瓜",
                    "继续检查根蒂"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "从根节点到叶节点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-01-06",
                  "type": "s",
                  "prompt": "按西瓜数据集3.0建树。根节点检查纹理，模糊分支是坏瓜叶节点，清晰分支继续检查根蒂。纹理清晰的瓜，下一步应读取什么？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-01",
                  "source": [
                    "教师PPT 第06章 4–9页",
                    "决策树的预测过程与节点纯度",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "清晰分支仍是内部节点。",
                  "version": 2,
                  "options": [
                    "编号",
                    "根蒂",
                    "好坏标签"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "从根节点到叶节点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-01-07",
                  "type": "s",
                  "prompt": "两个瓜所有输入都相同，标签却相反。继续加深决策树能把它们分开吗？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-01",
                  "source": [
                    "教师PPT 第06章 4–9页",
                    "决策树的预测过程与节点纯度",
                    "周志华《机器学习》 · 习题 4.1"
                  ],
                  "explanation": "每一层它们都会走同一条分支。",
                  "version": 2,
                  "options": [
                    "能",
                    "不能"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "训练冲突与决策树",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "论证无冲突训练集能否用决策树完全分对。"
                  }
                },
                {
                  "id": "ml-06-01-08",
                  "type": "s",
                  "prompt": "离散特征有限且没有冲突标签。证明存在训练误差为零的树，可以怎样构造？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-01",
                  "source": [
                    "教师PPT 第06章 4–9页",
                    "决策树的预测过程与节点纯度",
                    "周志华《机器学习》 · 习题 4.1"
                  ],
                  "explanation": "每个完整特征组合对应的标签唯一。",
                  "version": 2,
                  "options": [
                    "沿路径逐一检查全部特征，最后按相同特征组合赋标签",
                    "所有样本都送到一个叶节点",
                    "只选一种特征且禁止继续分裂"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "训练冲突与决策树",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "论证无冲突训练集能否用决策树完全分对。"
                  }
                }
              ]
            },
            {
              "id": "ml-06-02",
              "title": "熵：节点里的类别有多杂",
              "pages": "10–14",
              "lesson": "熵衡量一个节点里类别有多混杂：只有一种标签时为 0，两类各半时最高（1 比特）。算比例时分母是本节点的记录数，不是根节点的 10 条。多数类预测只说明“多数明显”，不等于“全都相同”。",
              "topic": "熵与节点纯度",
              "questions": [
                {
                  "id": "ml-06-02-01",
                  "type": "s",
                  "prompt": "哪组样本全属于同一类？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-02",
                  "source": [
                    "教师PPT 第06章 10–14页",
                    "熵与节点纯度",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "模糊组里3个全是坏瓜。",
                  "version": 2,
                  "options": [
                    "稍糊",
                    "模糊",
                    "清晰"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "纹理",
                      "好瓜",
                      "坏瓜"
                    ],
                    "rows": [
                      [
                        "清晰",
                        "7",
                        "2"
                      ],
                      [
                        "稍糊",
                        "1",
                        "4"
                      ],
                      [
                        "模糊",
                        "0",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "纹理分组与信息熵",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-02-02",
                  "type": "n",
                  "prompt": "模糊组的信息熵是多少？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-02",
                  "source": [
                    "教师PPT 第06章 10–14页",
                    "熵与节点纯度",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "知道组别后已经能确定标签。",
                  "version": 2,
                  "answer": 0.0,
                  "verification": "0",
                  "table": {
                    "head": [
                      "纹理",
                      "好瓜",
                      "坏瓜"
                    ],
                    "rows": [
                      [
                        "清晰",
                        "7",
                        "2"
                      ],
                      [
                        "稍糊",
                        "1",
                        "4"
                      ],
                      [
                        "模糊",
                        "0",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "纹理分组与信息熵",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-02-03",
                  "type": "s",
                  "prompt": "清晰组与模糊组相比，哪组更需要继续区分？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-02",
                  "source": [
                    "教师PPT 第06章 10–14页",
                    "熵与节点纯度",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "清晰组还有两类样本。",
                  "version": 2,
                  "options": [
                    "清晰组",
                    "两组一样",
                    "模糊组"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "纹理",
                      "好瓜",
                      "坏瓜"
                    ],
                    "rows": [
                      [
                        "清晰",
                        "7",
                        "2"
                      ],
                      [
                        "稍糊",
                        "1",
                        "4"
                      ],
                      [
                        "模糊",
                        "0",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "纹理分组与信息熵",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-02-04",
                  "type": "s",
                  "prompt": "稍糊组占多数的是哪一类？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-02",
                  "source": [
                    "教师PPT 第06章 10–14页",
                    "熵与节点纯度",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "五个样本中四个为坏瓜。",
                  "version": 2,
                  "options": [
                    "好瓜",
                    "坏瓜",
                    "两类一样多"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "纹理",
                      "好瓜",
                      "坏瓜"
                    ],
                    "rows": [
                      [
                        "清晰",
                        "7",
                        "2"
                      ],
                      [
                        "稍糊",
                        "1",
                        "4"
                      ],
                      [
                        "模糊",
                        "0",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "纹理分组与信息熵",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-02-05",
                  "type": "s",
                  "prompt": "若将稍糊组的好瓜数与坏瓜数互换，其信息熵如何变化？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-02",
                  "source": [
                    "教师PPT 第06章 10–14页",
                    "熵与节点纯度",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "类别名称交换不改变混杂程度。",
                  "version": 2,
                  "options": [
                    "增加",
                    "不变",
                    "减少"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "纹理",
                      "好瓜",
                      "坏瓜"
                    ],
                    "rows": [
                      [
                        "清晰",
                        "7",
                        "2"
                      ],
                      [
                        "稍糊",
                        "1",
                        "4"
                      ],
                      [
                        "模糊",
                        "0",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "纹理分组与信息熵",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-02-06",
                  "type": "s",
                  "prompt": "清晰组的7比2和稍糊组的1比4，哪组类别比例更接近各半？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-02",
                  "source": [
                    "教师PPT 第06章 10–14页",
                    "熵与节点纯度",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "清晰组少数类约22%，稍糊组20%。",
                  "version": 2,
                  "options": [
                    "两组一样",
                    "清晰组",
                    "稍糊组"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "纹理",
                      "好瓜",
                      "坏瓜"
                    ],
                    "rows": [
                      [
                        "清晰",
                        "7",
                        "2"
                      ],
                      [
                        "稍糊",
                        "1",
                        "4"
                      ],
                      [
                        "模糊",
                        "0",
                        "3"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "纹理分组与信息熵",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-02-07",
                  "type": "n",
                  "prompt": "一个节点原有6正4负，分成4正1负和2正3负。划分后按各组多数类预测，一共错几条？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-02",
                  "source": [
                    "教师PPT 第06章 10–14页",
                    "熵与节点纯度",
                    "周志华《机器学习》 · 习题 4.2"
                  ],
                  "explanation": "第一组错1条，第二组错2条。",
                  "version": 2,
                  "answer": 3.0,
                  "verification": "1+2",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "训练错误与节点纯度",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析仅用训练错误率挑选划分属性的局限。"
                  }
                },
                {
                  "id": "ml-06-02-08",
                  "type": "s",
                  "prompt": "原节点6正4负，分成4正1负和2正3负。若只按错误数比较，分裂前后怎样变化？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-02",
                  "source": [
                    "教师PPT 第06章 10–14页",
                    "熵与节点纯度",
                    "周志华《机器学习》 · 习题 4.2"
                  ],
                  "explanation": "分裂前全猜正会错4条。",
                  "version": 2,
                  "options": [
                    "由4条降到2条",
                    "没有变化",
                    "由4条降到3条"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "训练错误与节点纯度",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析仅用训练错误率挑选划分属性的局限。"
                  }
                }
              ]
            },
            {
              "id": "ml-06-03",
              "title": "候选切分、权重与信息增益",
              "pages": "15–21",
              "lesson": "比较候选切分，看它把父节点的混杂减掉了多少：信息增益 = 父节点熵 − 按人数加权的子节点熵。权重要按各支的记录数，否则一个只有一条记录的小纯叶会被过度夸大，掩盖另一支还很混杂的事实。",
              "topic": "信息增益与加权熵",
              "questions": [
                {
                  "id": "ml-06-03-01",
                  "type": "s",
                  "prompt": "计算分裂后的平均熵，清晰组的权重是多少？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-03",
                  "source": [
                    "教师PPT 第06章 15–21页",
                    "信息增益与加权熵",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "应按进入该组的样本占总数的比例加权。",
                  "version": 2,
                  "options": [
                    "7/9",
                    "1/3",
                    "9/17"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "纹理",
                      "样本数",
                      "熵（约）"
                    ],
                    "rows": [
                      [
                        "清晰",
                        "9",
                        "0.764"
                      ],
                      [
                        "稍糊",
                        "5",
                        "0.722"
                      ],
                      [
                        "模糊",
                        "3",
                        "0"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "信息增益的比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-03-02",
                  "type": "s",
                  "prompt": "模糊组的熵为零。计算各组权重的分母时还要算上这3只瓜吗？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-03",
                  "source": [
                    "教师PPT 第06章 15–21页",
                    "信息增益与加权熵",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "贡献为零和不属于训练集是两件事。",
                  "version": 2,
                  "options": [
                    "要",
                    "不要"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "纹理",
                      "样本数",
                      "熵（约）"
                    ],
                    "rows": [
                      [
                        "清晰",
                        "9",
                        "0.764"
                      ],
                      [
                        "稍糊",
                        "5",
                        "0.722"
                      ],
                      [
                        "模糊",
                        "3",
                        "0"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "信息增益的比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-03-03",
                  "type": "s",
                  "prompt": "按纹理分组后的加权平均熵约为多少？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-03",
                  "source": [
                    "教师PPT 第06章 15–21页",
                    "信息增益与加权熵",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "清晰组的熵乘9，稍糊组的熵乘5，相加后除以17。",
                  "version": 2,
                  "options": [
                    "0.495",
                    "1.486",
                    "0.617"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "纹理",
                      "样本数",
                      "熵（约）"
                    ],
                    "rows": [
                      [
                        "清晰",
                        "9",
                        "0.764"
                      ],
                      [
                        "稍糊",
                        "5",
                        "0.722"
                      ],
                      [
                        "模糊",
                        "3",
                        "0"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "信息增益的比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-03-04",
                  "type": "s",
                  "prompt": "分裂前熵约0.998，分裂后约0.617。信息增益最接近哪个值？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-03",
                  "source": [
                    "教师PPT 第06章 15–21页",
                    "信息增益与加权熵",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "用分裂前的熵减去分裂后的加权平均熵。",
                  "version": 2,
                  "options": [
                    "0.617",
                    "0.381",
                    "1.615"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "纹理",
                      "样本数",
                      "熵（约）"
                    ],
                    "rows": [
                      [
                        "清晰",
                        "9",
                        "0.764"
                      ],
                      [
                        "稍糊",
                        "5",
                        "0.722"
                      ],
                      [
                        "模糊",
                        "3",
                        "0"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "信息增益的比较",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-03-05",
                  "type": "s",
                  "prompt": "以信息增益最大为准，三个候选中选谁？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-03",
                  "source": [
                    "教师PPT 第06章 15–21页",
                    "信息增益与加权熵",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "纹理使加权熵下降最多。",
                  "version": 2,
                  "options": [
                    "色泽",
                    "含糖率",
                    "纹理"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "属性",
                      "信息增益（约）"
                    ],
                    "rows": [
                      [
                        "色泽",
                        "0.108"
                      ],
                      [
                        "纹理",
                        "0.381"
                      ],
                      [
                        "含糖率",
                        "0.349"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "根节点的属性选择",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-03-06",
                  "type": "n",
                  "prompt": "只在两项离散属性中选，纹理比色泽多降低多少熵？保留三位小数。",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-03",
                  "source": [
                    "教师PPT 第06章 15–21页",
                    "信息增益与加权熵",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "0.381减0.108得到0.273。",
                  "version": 2,
                  "answer": 0.273,
                  "verification": "0.381-0.108",
                  "table": {
                    "head": [
                      "属性",
                      "信息增益（约）"
                    ],
                    "rows": [
                      [
                        "色泽",
                        "0.108"
                      ],
                      [
                        "纹理",
                        "0.381"
                      ],
                      [
                        "含糖率",
                        "0.349"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "根节点的属性选择",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-03-07",
                  "type": "s",
                  "prompt": "进入清晰分支后，能否直接照搬根节点的增益排序？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-03",
                  "source": [
                    "教师PPT 第06章 15–21页",
                    "信息增益与加权熵",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "样本组成改变，各属性的区分能力也会变化。",
                  "version": 2,
                  "options": [
                    "不能，需要用该分支样本重算",
                    "可以，属性名称没有变"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "属性",
                      "信息增益（约）"
                    ],
                    "rows": [
                      [
                        "色泽",
                        "0.108"
                      ],
                      [
                        "纹理",
                        "0.381"
                      ],
                      [
                        "含糖率",
                        "0.349"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "根节点的属性选择",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-03-08",
                  "type": "s",
                  "prompt": "两组分别为4正1负、2正1负。都预测正类，训练错误没有减少。能据此断定分组毫无价值吗？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-03",
                  "source": [
                    "教师PPT 第06章 15–21页",
                    "信息增益与加权熵",
                    "周志华《机器学习》 · 习题 4.2"
                  ],
                  "explanation": "多数类没变，分布却变了，后续分裂仍可能受益。",
                  "version": 2,
                  "options": [
                    "不能，两组正例比例不同",
                    "能，错误数不变就没有信息"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "训练误差准则的局限",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析仅用训练错误率挑选划分属性的局限。"
                  }
                }
              ]
            },
            {
              "id": "ml-06-04",
              "title": "递归建树、独热编码与停止",
              "pages": "22–26",
              "lesson": "每到一个子节点，只拿走到那里的记录重新比较候选切分，父熵和权重要重算，根上的排名不能一路往下套。类别特征可用独热编码表示。停止的原因有三种：节点已纯、达到深度上限、样本不足或改善太小。",
              "topic": "递归切分与停止条件",
              "questions": [
                {
                  "id": "ml-06-04-01",
                  "type": "s",
                  "prompt": "决策树的学习过程中，最常用来控制欠拟合与过拟合权衡的是什么？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-04",
                  "source": [
                    "教师PPT 第06章 26页",
                    "递归切分与停止条件",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "深度上限是最常用的控制手段：树太深容易过拟合，太浅则欠拟合。课件用“只允许问一层”演示上限的作用。",
                  "version": 1,
                  "options": [
                    "切分节点的子节点个数",
                    "权重系数的大小",
                    "决策树的最大深度"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "决策树测验 M5.01 第 3 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/trees/trees_quiz_m5_01.md",
                    "original": "Which aspect of the decision tree learning procedure is most typically used to control the underfitting/overfitting trade-off?",
                    "options": [
                      "The number of children of a split node",
                      "The magnitude of the weight coefficients",
                      "The maximum depth of the decision tree"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "`max_depth` controls the trade-off between underfitting and overfitting",
                    "basisZh": "max_depth（最大深度）控制欠拟合与过拟合之间的权衡。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/slides/trees.md"
                  }
                },
                {
                  "id": "ml-06-04-02",
                  "type": "s",
                  "prompt": "如果决策树过拟合了，应该增大最大深度。",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-04",
                  "source": [
                    "教师PPT 第06章 26页",
                    "递归切分与停止条件",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "过拟合说明树已经太复杂，应该减小最大深度（或限制叶的大小），而不是加大。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "决策树测验 M5.04 第 1 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/trees/trees_quiz_m5_04.md",
                    "original": "If a decision tree is overfitting, you need to increase the maximum depth.",
                    "options": [
                      "True",
                      "False"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "increasing the depth makes the tree model more expressive. However, a tree that is too deep may overfit the training data",
                    "basisZh": "增加深度让树模型更有表达能力。然而太深的树可能过拟合训练数据。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/trees_hyperparameters.ipynb"
                  }
                },
                {
                  "id": "ml-06-04-03",
                  "type": "s",
                  "prompt": "应该怎样选择决策树的最大深度？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-04",
                  "source": [
                    "教师PPT 第06章 26页",
                    "递归切分与停止条件",
                    "改写自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "深度是超参数，要用交叉验证来选。按训练集选会偏向过深的树；测试集要留到最终评价，不能用来调参。",
                  "version": 1,
                  "options": [
                    "选训练集上得分最高的深度",
                    "用交叉验证选验证集上得分最高的深度",
                    "选测试集上得分最高的深度"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "决策树测验 M5.04 第 2 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/trees/trees_quiz_m5_04.md",
                    "original": "How should you choose the maximum depth of a decision tree?",
                    "options": [
                      "choosing the depth maximizing the score on a validation set with a cross-validation, with a grid-search for instance",
                      "choosing the depth maximizing the score on the train set",
                      "choosing the depth maximizing the score on the test set"
                    ],
                    "key": null,
                    "edit": "改写",
                    "basis": "The `max_depth` is one of the hyperparameters that one should optimize via cross-validation and grid-search.",
                    "basisZh": "max_depth 是应当通过交叉验证和网格搜索来优化的超参数之一。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/trees_hyperparameters.ipynb",
                    "note": "原题为多选，这里改为单选，三个选项不变"
                  }
                },
                {
                  "id": "ml-06-04-04",
                  "type": "s",
                  "prompt": "当前分支里全是好瓜。为了让训练误差为零，应怎样处理？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-04",
                  "source": [
                    "教师PPT 第06章 22–26页",
                    "递归切分与停止条件",
                    "周志华《机器学习》 · 习题 4.1"
                  ],
                  "explanation": "类别已经纯净，无需继续切分。",
                  "version": 2,
                  "options": [
                    "强制用完所有属性",
                    "随机给一半样本改标签",
                    "设为好瓜叶节点"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "递归建树的停止条件",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "论证无冲突训练集能否用决策树完全分对。"
                  }
                },
                {
                  "id": "ml-06-04-05",
                  "type": "s",
                  "prompt": "两个样本在所有输入上都相同，标签也相同。建树时必须把它们分到两个叶子吗？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-04",
                  "source": [
                    "教师PPT 第06章 22–26页",
                    "递归切分与停止条件",
                    "周志华《机器学习》 · 习题 4.1"
                  ],
                  "explanation": "同一叶节点给出的标签能同时满足两条记录。",
                  "version": 2,
                  "options": [
                    "不必",
                    "必须"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "递归建树的停止条件",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "论证无冲突训练集能否用决策树完全分对。"
                  }
                },
                {
                  "id": "ml-06-04-06",
                  "type": "s",
                  "prompt": "如果某组仍有两类标签，但已经用完全部离散属性，说明什么？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-04",
                  "source": [
                    "教师PPT 第06章 22–26页",
                    "递归切分与停止条件",
                    "周志华《机器学习》 · 习题 4.1"
                  ],
                  "explanation": "完整的特征组合仍不能唯一决定标签。",
                  "version": 2,
                  "options": [
                    "必须再重复使用相同输入",
                    "样本量一定太小",
                    "组内存在相同输入对应不同标签的冲突"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "递归建树的停止条件",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "论证无冲突训练集能否用决策树完全分对。"
                  }
                },
                {
                  "id": "ml-06-04-07",
                  "type": "s",
                  "prompt": "划分前先比较验证表现，如果不改善就不再长出子树。这是什么操作？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-04",
                  "source": [
                    "教师PPT 第06章 22–26页",
                    "递归切分与停止条件",
                    "周志华《机器学习》 · 习题 4.4"
                  ],
                  "explanation": "预剪枝在创建新分支前判断是否值得分裂。",
                  "version": 2,
                  "options": [
                    "预剪枝",
                    "后剪枝",
                    "自助抽样"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "预剪枝与后剪枝",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用基尼指数建树并比较剪枝前后的结果。"
                  }
                },
                {
                  "id": "ml-06-04-08",
                  "type": "s",
                  "prompt": "已生成完整子树，改成一个叶子后验证错误更少。后剪枝应怎样处理？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-04",
                  "source": [
                    "教师PPT 第06章 22–26页",
                    "递归切分与停止条件",
                    "周志华《机器学习》 · 习题 4.4"
                  ],
                  "explanation": "在验证表现更好时可以用更简单的叶节点替代。",
                  "version": 2,
                  "options": [
                    "只比较训练准确率",
                    "用叶子替换子树",
                    "进一步加深子树"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "预剪枝与后剪枝",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用基尼指数建树并比较剪枝前后的结果。"
                  }
                }
              ]
            },
            {
              "id": "ml-06-05",
              "title": "连续特征的阈值与等号归属",
              "pages": "27–32",
              "lesson": "连续特征要先排序，在相邻两个不同观测值之间取中点作候选阈值，等于阈值走左支。阈值单位与特征相同。选阈值不能只看一支是否纯，要像分类切分一样比较两支的人数和标签，算加权余熵。",
              "topic": "连续特征的切分阈值",
              "questions": [
                {
                  "id": "ml-06-05-01",
                  "type": "s",
                  "prompt": "决策树的切分阈值是怎样确定的？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-05",
                  "source": [
                    "教师PPT 第06章 30、32页",
                    "连续特征的切分阈值",
                    "改写自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "候选阈值来自相邻观测值的中点，再逐一比较，留下误差（混杂）最小的那个。中点只是候选，不是答案。",
                  "version": 1,
                  "options": [
                    "随机取一个阈值",
                    "取某个特征的中位数",
                    "取使误差最小的阈值"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "决策树测验 M5.02 第 3 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/trees/trees_quiz_m5_02.md",
                    "original": "A decision tree split is built:",
                    "options": [
                      "using a random threshold",
                      "using the median value of a single feature as a threshold",
                      "using a threshold that minimizes an error"
                    ],
                    "key": null,
                    "edit": "改写",
                    "basis": "Whenever we add a new split node, the selected feature and the optimal threshold are tuned by maximizing the improvement in prediction error that would result by the introduction of the split.",
                    "basisZh": "每增加一个切分节点，所选的特征和最优阈值都要调整，使这次切分带来的预测误差改进最大。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/slides/trees.md",
                    "note": "原题为多选，这里改为单选，三个选项不变"
                  }
                },
                {
                  "id": "ml-06-05-02",
                  "type": "n",
                  "prompt": "西瓜含糖率由小到大排列，分界附近的两个相邻值是0.103和0.149。约定不超过阈值走左支。采用两值的中点作阈值，应取多少？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-05",
                  "source": [
                    "教师PPT 第06章 27–32页",
                    "连续特征的切分阈值",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "两个相邻值相加后除以2。",
                  "version": 2,
                  "answer": 0.126,
                  "verification": "(0.103+0.149)/2",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "连续属性的候选阈值",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-05-03",
                  "type": "s",
                  "prompt": "西瓜含糖率由小到大排列，分界附近的两个相邻值是0.103和0.149。约定不超过阈值走左支。新瓜含糖率恰好为0.126，阈值也为0.126。它走哪边？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-05",
                  "source": [
                    "教师PPT 第06章 27–32页",
                    "连续特征的切分阈值",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "条件包含等号。",
                  "version": 2,
                  "options": [
                    "右支",
                    "不参与分类",
                    "左支"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "连续属性的候选阈值",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-05-04",
                  "type": "s",
                  "prompt": "西瓜含糖率由小到大排列，分界附近的两个相邻值是0.103和0.149。约定不超过阈值走左支。在0.103和0.149之间把阈值由0.12移到0.13，现有训练样本的分组会变吗？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-05",
                  "source": [
                    "教师PPT 第06章 27–32页",
                    "连续特征的切分阈值",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "这一区间内没有训练样本。",
                  "version": 2,
                  "options": [
                    "一定改变",
                    "不变"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "连续属性的候选阈值",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-05-05",
                  "type": "s",
                  "prompt": "西瓜含糖率由小到大排列，分界附近的两个相邻值是0.103和0.149。约定不超过阈值走左支。一只新瓜含糖率为0.125。阈值从0.12改到0.13时，它会怎样？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-05",
                  "source": [
                    "教师PPT 第06章 27–32页",
                    "连续特征的切分阈值",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "新样本可能落在原本没有训练点的区间内。",
                  "version": 2,
                  "options": [
                    "从右支改走左支",
                    "始终走右支",
                    "始终走左支"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "连续属性的候选阈值",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-05-06",
                  "type": "s",
                  "prompt": "哪个分支可以直接作为纯叶节点？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-05",
                  "source": [
                    "教师PPT 第06章 27–32页",
                    "连续特征的切分阈值",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "左支没有好瓜。",
                  "version": 2,
                  "options": [
                    "左支",
                    "两边都能",
                    "右支"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "含糖率",
                      "好瓜",
                      "坏瓜"
                    ],
                    "rows": [
                      [
                        "左支，不超过0.126",
                        "0",
                        "5"
                      ],
                      [
                        "右支，大于0.126",
                        "8",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "含糖率划分的结果",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-05-07",
                  "type": "n",
                  "prompt": "两侧直接按多数类别判断，17条训练样本会错几条？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-05",
                  "source": [
                    "教师PPT 第06章 27–32页",
                    "连续特征的切分阈值",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "右支判为好瓜，里面的4只坏瓜分错。",
                  "version": 2,
                  "answer": 4.0,
                  "verification": "0+4",
                  "table": {
                    "head": [
                      "含糖率",
                      "好瓜",
                      "坏瓜"
                    ],
                    "rows": [
                      [
                        "左支，不超过0.126",
                        "0",
                        "5"
                      ],
                      [
                        "右支，大于0.126",
                        "8",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "含糖率划分的结果",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                },
                {
                  "id": "ml-06-05-08",
                  "type": "s",
                  "prompt": "程序遇到两个完全相同的含糖率，能只靠含糖率把这两只瓜分开吗？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-05",
                  "source": [
                    "教师PPT 第06章 27–32页",
                    "连续特征的切分阈值",
                    "周志华《机器学习》 · 习题 4.3"
                  ],
                  "explanation": "相同数值与任何固定阈值比较，结果都一样。",
                  "version": 2,
                  "options": [
                    "不能",
                    "能"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "含糖率",
                      "好瓜",
                      "坏瓜"
                    ],
                    "rows": [
                      [
                        "左支，不超过0.126",
                        "0",
                        "5"
                      ],
                      [
                        "右支，大于0.126",
                        "8",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 4.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "含糖率划分的结果",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用信息熵选择划分属性，在西瓜数据集3.0上建立决策树。"
                  }
                }
              ]
            },
            {
              "id": "ml-06-06",
              "title": "回归树：叶均值与方差比较",
              "pages": "33–38",
              "lesson": "回归树的叶给出到达该叶的训练目标的平均值，单位与目标相同。比较切分时看加权方差：两支的方差各按人数加权，越小越好。方差减少量用平方单位，叶预测用原单位。小而集中的一支不足以决定胜负，还要看另一支。",
              "topic": "回归树的预测与切分",
              "questions": [
                {
                  "id": "ml-06-06-01",
                  "type": "s",
                  "prompt": "拟合决策树回归器时，一片叶上的预测值对应什么？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-06",
                  "source": [
                    "教师PPT 第06章 33、35页",
                    "回归树的预测与切分",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "叶预测是到达该叶的训练目标的均值。课件尖耳圆脸叶 4 条体重平均 8.35 磅，叶里就写 8.35。",
                  "version": 1,
                  "options": [
                    "该节点训练样本的中位数",
                    "该节点训练样本的均值",
                    "该节点训练样本中出现最多的值"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "决策树测验 M5.03 第 1 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/trees/trees_quiz_m5_03.md",
                    "original": "When fitting a decision tree regressor in scikit-learn, the predicted values on a leaf correspond to:",
                    "options": [
                      "the median of the training samples at this node",
                      "the mean of the training samples at this node",
                      "the most frequent value of the training samples at this node"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "These values corresponds to the mean values of the training samples in each partition.",
                    "basisZh": "这些数值对应每个分区中训练样本的均值。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/trees_regression.ipynb"
                  }
                },
                {
                  "id": "ml-06-06-02",
                  "type": "s",
                  "prompt": "决策树回归器能预测怎样的值？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-06",
                  "source": [
                    "教师PPT 第06章 35页",
                    "回归树的预测与切分",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "叶预测是训练目标的平均数，平均数不会超出最小值和最大值，所以回归树不能外推。",
                  "version": 1,
                  "options": [
                    "任何值，包括超出训练目标范围的值",
                    "只能是训练目标最小值到最大值之间的值"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "决策树测验 M5.03 第 2 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/trees/trees_quiz_m5_03.md",
                    "original": "Decision tree regressors can predict:",
                    "options": [
                      "any values, including values larger or smaller than those observed in `y_train`;",
                      "only values in the range from `np.min(y_train)` to `np.max(y_train)`."
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "are not able to extrapolate;",
                    "basisZh": "决策树不能外推。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/trees/trees_module_take_away.md"
                  }
                },
                {
                  "id": "ml-06-06-03",
                  "type": "s",
                  "prompt": "树回归器的预测函数是什么形状？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-06",
                  "source": [
                    "教师PPT 第06章 35、38页",
                    "回归树的预测与切分",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "每片叶只给一个常数，特征空间被分成几块，每块一个值，所以预测是分段常数。",
                  "version": 1,
                  "options": [
                    "分段线性",
                    "分段常数",
                    "分段三次"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "决策树测验 M5.03 第 3 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/trees/trees_quiz_m5_03.md",
                    "original": "The predictions of a tree regressor correspond to:",
                    "options": [
                      "a piecewise-linear function",
                      "a piecewise-constant function",
                      "a piecewise-cubic function"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "we observe that the predictions of the tree are piecewise constant.",
                    "basisZh": "可以看到树的预测是分段常数。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/trees_regression.ipynb"
                  }
                },
                {
                  "id": "ml-06-06-04",
                  "type": "s",
                  "prompt": "MIT州数据作业用人口、收入等属性估计预期寿命。为什么要建回归树？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-06",
                  "source": [
                    "教师PPT 第06章 33–38页",
                    "回归树的预测与切分",
                    "MIT 15.071 · 作业 4 · 州数据第 2 组"
                  ],
                  "explanation": "要预测年数而不是类别。",
                  "version": 2,
                  "options": [
                    "目标是连续的年数",
                    "输入都是州名",
                    "只有两个类别"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT15071",
                    "name": "MIT 15.071",
                    "item": "作业 4 · 州数据第 2 组",
                    "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/pages/trees/assignment-4/state-data-revisted/",
                    "topic": "预期寿命回归树",
                    "credit": "MIT OpenCourseWare，2017 春季，CC BY-NC-SA 4.0。中文分步改编，简化数据。",
                    "task": "用州级数据拟合回归树并预测预期寿命。"
                  }
                },
                {
                  "id": "ml-06-06-05",
                  "type": "n",
                  "prompt": "用三个示例值70、72、74年演示叶节点预测。要使平方误差和最小，叶子应预测几年？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-06",
                  "source": [
                    "教师PPT 第06章 33–38页",
                    "回归树的预测与切分",
                    "MIT 15.071 · 作业 4 · 州数据第 2 组"
                  ],
                  "explanation": "平方损失下最优常数是样本均值。",
                  "version": 2,
                  "answer": 72.0,
                  "verification": "(70+72+74)/3",
                  "reference": {
                    "set": "MIT15071",
                    "name": "MIT 15.071",
                    "item": "作业 4 · 州数据第 2 组",
                    "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/pages/trees/assignment-4/state-data-revisted/",
                    "topic": "预期寿命回归树",
                    "credit": "MIT OpenCourseWare，2017 春季，CC BY-NC-SA 4.0。中文分步改编，简化数据。",
                    "task": "用州级数据拟合回归树并预测预期寿命。"
                  }
                },
                {
                  "id": "ml-06-06-06",
                  "type": "n",
                  "prompt": "同一叶节点预测72年，实际为70、72、74年。平方误差和是多少？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-06",
                  "source": [
                    "教师PPT 第06章 33–38页",
                    "回归树的预测与切分",
                    "MIT 15.071 · 作业 4 · 州数据第 2 组"
                  ],
                  "explanation": "两次偏差为2年，一次为零，平方后相加得到8。",
                  "version": 2,
                  "answer": 8.0,
                  "verification": "(72-70)**2+(72-74)**2",
                  "reference": {
                    "set": "MIT15071",
                    "name": "MIT 15.071",
                    "item": "作业 4 · 州数据第 2 组",
                    "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/pages/trees/assignment-4/state-data-revisted/",
                    "topic": "预期寿命回归树",
                    "credit": "MIT OpenCourseWare，2017 春季，CC BY-NC-SA 4.0。中文分步改编，简化数据。",
                    "task": "用州级数据拟合回归树并预测预期寿命。"
                  }
                },
                {
                  "id": "ml-06-06-07",
                  "type": "s",
                  "prompt": "把叶节点最小样本数降到1，对树的生长有什么影响？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-06",
                  "source": [
                    "教师PPT 第06章 33–38页",
                    "回归树的预测与切分",
                    "MIT 15.071 · 作业 4 · 州数据第 2 组"
                  ],
                  "explanation": "最小样本数是限制树复杂度的条件之一。",
                  "version": 2,
                  "options": [
                    "改为分类树",
                    "强制只留下根节点",
                    "允许形成更小的叶节点"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT15071",
                    "name": "MIT 15.071",
                    "item": "作业 4 · 州数据第 2 组",
                    "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/pages/trees/assignment-4/state-data-revisted/",
                    "topic": "预期寿命回归树",
                    "credit": "MIT OpenCourseWare，2017 春季，CC BY-NC-SA 4.0。中文分步改编，简化数据。",
                    "task": "用州级数据拟合回归树并预测预期寿命。"
                  }
                },
                {
                  "id": "ml-06-06-08",
                  "type": "s",
                  "prompt": "只用面积一个变量且允许单样本叶，训练误差很低，能证明新数据上也更好吗？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-06",
                  "source": [
                    "教师PPT 第06章 33–38页",
                    "回归树的预测与切分",
                    "MIT 15.071 · 作业 4 · 州数据第 2 组"
                  ],
                  "explanation": "细分可能记住已有样本。",
                  "version": 2,
                  "options": [
                    "不能，要用独立数据检查",
                    "能，训练误差低就够了"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT15071",
                    "name": "MIT 15.071",
                    "item": "作业 4 · 州数据第 2 组",
                    "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/pages/trees/assignment-4/state-data-revisted/",
                    "topic": "预期寿命回归树",
                    "credit": "MIT OpenCourseWare，2017 春季，CC BY-NC-SA 4.0。中文分步改编，简化数据。",
                    "task": "用州级数据拟合回归树并预测预期寿命。"
                  }
                }
              ]
            },
            {
              "id": "ml-06-07",
              "title": "投票、自助抽样与随机森林",
              "pages": "39–43",
              "lesson": "多棵树对同一记录各给一个结果：分类按多数投票合并，回归取平均。自助抽样是每棵树训练前有放回地重抽训练记录，有的记录重复、有的漏掉。随机森林还让每个节点只在随机抽出的一部分特征里比较切分，使各棵树的错误不相关，合起来更稳。",
              "topic": "自助抽样与随机森林",
              "questions": [
                {
                  "id": "ml-06-07-01",
                  "type": "s",
                  "prompt": "默认情况下，装袋（Bagging）分类器或回归器怎样得到每棵树的训练数据？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-07",
                  "source": [
                    "教师PPT 第06章 42–43页",
                    "自助抽样与随机森林",
                    "改写自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "默认做法是对训练样本有放回地抽样，抽同样多条，于是有的记录重复、有的没被抽到。",
                  "version": 1,
                  "options": [
                    "对训练样本无放回地随机抽样",
                    "对特征有放回地随机抽样",
                    "对训练样本有放回地随机抽样",
                    "对特征无放回地随机抽样"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "集成方法测验 M6.01 第 1 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/ensemble/ensemble_quiz_m6_01.md",
                    "original": "By default, a BaggingClassifier or BaggingRegressor draw:",
                    "options": [
                      "random samples with replacement over training points",
                      "random samples with replacement over features",
                      "random samples without replacement over training points",
                      "random samples without replacement over features"
                    ],
                    "key": null,
                    "edit": "改写",
                    "basis": "It uses bootstrap resampling (random sampling with replacement) to learn several models on random variations of the training set.",
                    "basisZh": "它用自助重抽样（有放回的随机抽样）在训练集的不同随机变体上学习若干模型。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/ensemble_bagging.ipynb",
                    "note": "原题为多选，这里改为单选，四个选项内容不变、顺序调整"
                  }
                },
                {
                  "id": "ml-06-07-02",
                  "type": "s",
                  "prompt": "在装袋分类器或回归器里，参数 base_estimator 可以是什么？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-07",
                  "source": [
                    "教师PPT 第06章 43页",
                    "自助抽样与随机森林",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "装袋是一种通用策略，基础模型可以是决策树、线性模型等任意预测器；随机森林则限定为决策树。",
                  "version": 1,
                  "options": [
                    "任意一种预测器",
                    "只能是决策树",
                    "只能是线性模型"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "集成方法测验 M6.01 第 2 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/ensemble/ensemble_quiz_m6_01.md",
                    "original": "In a BaggingClassifier or BaggingRegressor, the parameter `base_estimator` can be:",
                    "options": [
                      "any predictor",
                      "a decision tree predictor",
                      "a linear model predictor"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "Even if here we used a decision tree as a base model, nothing prevents us from using any other type of model.",
                    "basisZh": "即使这里我们用决策树作基础模型，也没有什么能阻止我们使用任何其他类型的模型。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/ensemble_bagging.ipynb"
                  }
                },
                {
                  "id": "ml-06-07-03",
                  "type": "m",
                  "prompt": "在分类问题中，随机森林分类器与普通装袋分类器有哪些不同？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-07",
                  "source": [
                    "教师PPT 第06章 43页",
                    "自助抽样与随机森林",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "随机森林的基础模型固定是决策树，并且在样本（重抽记录）和特征（每个节点抽一部分候选）两处都随机。阈值仍在候选里选最好的，不是完全随机。",
                  "version": 1,
                  "options": [
                    "随机森林的基本模型总是决策树",
                    "随机森林的切分阈值完全随机决定",
                    "随机森林对特征和样本都做随机重抽样"
                  ],
                  "answer": [
                    0,
                    2
                  ],
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "集成方法测验 M6.01 第 3 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/ensemble/ensemble_quiz_m6_01.md",
                    "original": "In the context of a classification problem, what are the differences between a bagging classifier and a random forest classifier:",
                    "options": [
                      "in a random forest, the base model is always a decision tree",
                      "in a random forest, the split threshold values are decided completely at random",
                      "in a random forest, a random resampling is performed both over features as well as over samples"
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "In random forests, the base classifier or regressor is always a decision tree. Random forests have another particularity: when training a tree, the search for the best split is done only on a subset of the original features taken at random.",
                    "basisZh": "在随机森林中，基础分类器或回归器总是决策树。随机森林还有另一个特点：训练一棵树时，只在随机抽取的一部分原始特征里搜索最佳切分。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/ensemble_random_forest.ipynb"
                  }
                },
                {
                  "id": "ml-06-07-04",
                  "type": "s",
                  "prompt": "随机森林属于哪一类分类器？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-07",
                  "source": [
                    "教师PPT 第06章 39、43页",
                    "自助抽样与随机森林",
                    "改写自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "随机森林把许多棵树的判断合成一次预测，属于集成方法。课件里的多棵树投票就是一种集成。",
                  "version": 1,
                  "options": [
                    "集成（组合多个模型）",
                    "单个决策树",
                    "线性模型"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Classification 3 课后测验第 2 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "Random Forest is a ___ type of classifier",
                    "options": [
                      "Ensemble",
                      "Dissemble",
                      "Assemble"
                    ],
                    "key": "A",
                    "edit": "改写",
                    "note": "原题三个选项是英文近形词（Ensemble / Dissemble / Assemble），中文无法保留文字游戏，改为意思对应的三个选项"
                  }
                },
                {
                  "id": "ml-06-07-05",
                  "type": "s",
                  "prompt": "从17只瓜中有放回地抽17次。同一只瓜能否出现两次？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-07",
                  "source": [
                    "教师PPT 第06章 39–43页",
                    "自助抽样与随机森林",
                    "周志华《机器学习》 · 习题 8.5"
                  ],
                  "explanation": "抽完会放回，下一次仍有机会抽到。",
                  "version": 2,
                  "options": [
                    "不能",
                    "能"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 8.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "决策树桩的装袋集成",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用决策树桩组成装袋集成并检查预测结果。"
                  }
                },
                {
                  "id": "ml-06-07-06",
                  "type": "s",
                  "prompt": "三个树桩判断依次为好、坏、好。多数投票结果是什么？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-07",
                  "source": [
                    "教师PPT 第06章 39–43页",
                    "自助抽样与随机森林",
                    "周志华《机器学习》 · 习题 8.5"
                  ],
                  "explanation": "好瓜获得两票。",
                  "version": 2,
                  "options": [
                    "坏瓜",
                    "无法确定",
                    "好瓜"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 8.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "决策树桩的装袋集成",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用决策树桩组成装袋集成并检查预测结果。"
                  }
                },
                {
                  "id": "ml-06-07-07",
                  "type": "s",
                  "prompt": "为什么多棵树桩不一定选择同一个划分条件？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-07",
                  "source": [
                    "教师PPT 第06章 39–43页",
                    "自助抽样与随机森林",
                    "周志华《机器学习》 · 习题 8.5"
                  ],
                  "explanation": "重采样会改变最优属性或阈值。",
                  "version": 2,
                  "options": [
                    "各自抽到的记录可能不同",
                    "每棵树的目标类别都不同",
                    "预测时重新编造标签"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 8.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "决策树桩的装袋集成",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用决策树桩组成装袋集成并检查预测结果。"
                  }
                },
                {
                  "id": "ml-06-07-08",
                  "type": "s",
                  "prompt": "两种方法建同样多的树，为什么随机森林在节点处通常能少做些计算？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-07",
                  "source": [
                    "教师PPT 第06章 39–43页",
                    "自助抽样与随机森林",
                    "周志华《机器学习》 · 习题 8.7"
                  ],
                  "explanation": "普通决策树装袋通常要在每个节点搜索全部候选属性。",
                  "version": 2,
                  "options": [
                    "不再训练任何树",
                    "不需要读取样本",
                    "每次只检查随机选出的一部分属性"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 8.7",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "随机森林的候选特征",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "解释随机森林相对普通决策树装袋的计算差别。"
                  }
                }
              ]
            },
            {
              "id": "ml-06-08",
              "title": "逐轮提升与专业数据验证",
              "pages": "44–50",
              "lesson": "提升逐轮修正：先算当前预测与实测的残差，再让新树学习这些校正量，按学习率加到现有预测上。残差为正表示低估，要向上修正。分类提升的校正量由损失和当前分数决定，不能只凭类别标签读出。专业数据上要回到新记录检验。",
              "topic": "梯度提升与专业验证",
              "questions": [
                {
                  "id": "ml-06-08-01",
                  "type": "s",
                  "prompt": "一个弱分类器优于随机猜测。经过一次AdaBoost更新，错分样本相对正确样本的权重怎样变？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-08",
                  "source": [
                    "教师PPT 第06章 44–50页",
                    "梯度提升与专业验证",
                    "周志华《机器学习》 · 习题 8.3"
                  ],
                  "explanation": "下一轮会更关注上一轮难以分对的记录。",
                  "version": 2,
                  "options": [
                    "降低",
                    "提高",
                    "始终相等"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 8.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "AdaBoost的样本权重",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据上用浅层树训练AdaBoost。"
                  }
                },
                {
                  "id": "ml-06-08-02",
                  "type": "s",
                  "prompt": "与随机森林相比，梯度提升通常用什么样的树来训练？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-08",
                  "source": [
                    "教师PPT 第06章 45页",
                    "梯度提升与专业验证",
                    "改写自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "随机森林让每棵深树各自拟合，再靠平均抵消过拟合；提升用许多浅树，每棵只做一点修正，逐轮减少欠拟合。",
                  "version": 1,
                  "options": [
                    "较深的树",
                    "较浅的树",
                    "和随机森林一样深"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "集成方法测验 M6.03 第 1 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/ensemble/ensemble_quiz_m6_03.md",
                    "original": "When compared to random forests, gradient boosting is usually trained using:",
                    "options": [
                      "shallower trees",
                      "deeper trees",
                      "a subset of features",
                      "all features"
                    ],
                    "key": null,
                    "edit": "改写",
                    "basis": "random forests typically rely on deep trees (that overfit individually) whereas boosting models build shallow trees (that underfit individually) which are faster to fit and predict.",
                    "basisZh": "随机森林通常依赖很深的树（单棵会过拟合），而提升模型建立很浅的树（单棵会欠拟合），训练和预测都更快。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/ensemble_gradient_boosting.ipynb",
                    "note": "原题为多选、四个选项，这里只保留关于树深的两个选项并加一个对照项，改为单选"
                  }
                },
                {
                  "id": "ml-06-08-03",
                  "type": "s",
                  "prompt": "下面哪个超参数随机森林没有、而梯度提升有？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-08",
                  "source": [
                    "教师PPT 第06章 45页",
                    "梯度提升与专业验证",
                    "改写自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "学习率控制每棵新树校正的步长，只有逐轮累加的提升才有；森林是各树独立训练后合并，没有这个量。",
                  "version": 1,
                  "options": [
                    "估计器（树）的个数",
                    "最大深度",
                    "学习率"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "集成方法测验 M6.03 第 2 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/ensemble/ensemble_quiz_m6_03.md",
                    "original": "Which of the hyperparameter(s) do not exist in random forest but exists in gradient boosting:",
                    "options": [
                      "number of estimators",
                      "maximum depth",
                      "learning rate"
                    ],
                    "key": null,
                    "edit": "改写",
                    "basis": "For gradient-boosting, hyperparameters are coupled, so we cannot set them one after the other anymore. The important hyperparameters are `max_iter`, `learning_rate`, and `max_depth` or `max_leaf_nodes`",
                    "basisZh": "对梯度提升来说，超参数相互耦合，不能再一个接一个地设定。重要的超参数是 max_iter、learning_rate 以及 max_depth 或 max_leaf_nodes。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/ensemble_hyperparameters.ipynb",
                    "note": "原题为多选，这里改为单选，三个选项内容不变、顺序调整"
                  }
                },
                {
                  "id": "ml-06-08-04",
                  "type": "s",
                  "prompt": "AdaBoost 的特点是：",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-08",
                  "source": [
                    "教师PPT 第06章 46页",
                    "梯度提升与专业验证",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "AdaBoost 每轮提高分错样本的权重，让下一轮更重视它们。课件里判错的记录 2、6、8 就是下一轮要重点改进的对象。",
                  "version": 1,
                  "options": [
                    "关注被分错的样本的权重",
                    "关注离群点",
                    "关注不正确的数据"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Classification 3 课后测验第 3 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "Adaboost is known for:",
                    "options": [
                      "focusing on the weights of incorrectly classified items",
                      "focusing on outliers",
                      "focusing on incorrect data"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-06-08-05",
                  "type": "s",
                  "prompt": "上一轮把一只坏瓜判为好瓜。下一轮需要把它的真实标签改为好瓜吗？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-08",
                  "source": [
                    "教师PPT 第06章 44–50页",
                    "梯度提升与专业验证",
                    "周志华《机器学习》 · 习题 8.3"
                  ],
                  "explanation": "真实标签用来判断错误，不能随预测而改。",
                  "version": 2,
                  "options": [
                    "改成上一轮预测",
                    "不改，只调整权重"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 8.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "AdaBoost的样本权重",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据上用浅层树训练AdaBoost。"
                  }
                },
                {
                  "id": "ml-06-08-06",
                  "type": "s",
                  "prompt": "为什么不能提前独立训练好所有轮次再组合？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-08",
                  "source": [
                    "教师PPT 第06章 44–50页",
                    "梯度提升与专业验证",
                    "周志华《机器学习》 · 习题 8.3"
                  ],
                  "explanation": "后续训练所用的权重由前一轮决定。",
                  "version": 2,
                  "options": [
                    "因为样本没有标签",
                    "后续轮次依赖前面各轮的错误",
                    "因为一棵树只能有一个节点"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 8.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "AdaBoost的样本权重",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "在西瓜数据上用浅层树训练AdaBoost。"
                  }
                },
                {
                  "id": "ml-06-08-07",
                  "type": "n",
                  "prompt": "当前预测12，实测9。新树的残差目标是多少？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-08",
                  "source": [
                    "教师PPT 第06章 44–50页",
                    "梯度提升与专业验证",
                    "周志华《机器学习》 · 习题 8.4"
                  ],
                  "explanation": "模型高估3，需要向下修正。",
                  "version": 2,
                  "answer": -3.0,
                  "verification": "9-12",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 8.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "梯度提升与残差",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析梯度提升与AdaBoost的异同。"
                  }
                },
                {
                  "id": "ml-06-08-08",
                  "type": "n",
                  "prompt": "实测9，当前预测12。新树给出修正量负3，学习率0.5。更新后的预测是多少？",
                  "chapter": "06",
                  "course": "ml",
                  "unit": "ml-06-08",
                  "source": [
                    "教师PPT 第06章 44–50页",
                    "梯度提升与专业验证",
                    "周志华《机器学习》 · 习题 8.4"
                  ],
                  "explanation": "这轮只加上修正量的一半。",
                  "version": 2,
                  "answer": 10.5,
                  "verification": "12-3*0.5",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 8.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "梯度提升与残差",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析梯度提升与AdaBoost的异同。"
                  }
                }
              ]
            }
          ],
          "enabled": true
        },
        {
          "id": "07",
          "title": "聚类、异常检测与推荐系统",
          "units": [
            {
              "id": "ml-07-01",
              "title": "无监督任务、特征与距离",
              "pages": "4–7",
              "lesson": "没有标签时，只能按特征把相近的观测分到一组，交出的输出是组号，不是类别名。距离由各特征的差合成，特征的尺度决定每一维在距离里的份量。几何上相近本身不能判定真实类别，簇的编号也可以互换。",
              "topic": "无监督学习、特征与距离",
              "questions": [
                {
                  "id": "ml-07-01-01",
                  "type": "s",
                  "prompt": "聚类属于哪一类机器学习？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-01",
                  "source": [
                    "教师PPT 第07章 5页",
                    "无监督学习、特征与距离",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "聚类没有目标标签，只按特征的相近程度分组，属于无监督学习。课件说去掉标签后能交出的只有分组。",
                  "version": 1,
                  "options": [
                    "监督学习",
                    "无监督学习",
                    "强化学习"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Introduction to Clustering 课前测验第 3 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "Clustering is a type of:",
                    "options": [
                      "supervised learning",
                      "unsupervised learning",
                      "reinforcement learning"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-07-01-02",
                  "type": "m",
                  "prompt": "音乐平台想按收听习惯给用户分组，又不想用“流行乐迷”这类预设标签。这是什么问题？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-01",
                  "source": [
                    "教师PPT 第07章 5页",
                    "无监督学习、特征与距离",
                    "改写自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "没有预设标签、要按行为自动分组，既是无监督任务，也是聚类任务。分类和监督学习都要有标签。",
                  "version": 1,
                  "options": [
                    "监督学习任务",
                    "无监督学习任务",
                    "分类任务",
                    "聚类任务"
                  ],
                  "answer": [
                    1,
                    3
                  ],
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "聚类测验 M4.01 第 1 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/clustering/clustering_quiz_m4_01.md",
                    "original": "Imagine you work for a music streaming platform that hosts a vast library of songs, playlists, and podcasts. You have access to detailed listening data from millions of users. For each user, you know their most-listened genres, the devices they use, their average session length, and how often they explore new content. You want to segment users based on their listening patterns to improve personalized recommendations, without relying on rigid, predefined labels like \"pop fan\" or \"casual listener\" which may fail to capture the complexity of their behavior. What kind of problem are you dealing with?",
                    "options": [
                      "a supervised task",
                      "an unsupervised task",
                      "a classification task",
                      "a clustering task"
                    ],
                    "key": null,
                    "edit": "改写",
                    "basis": "In this module we introduce unsupervised learning for the first time. In this notebook we explore the k-means algorithm, which seeks to group data based on the pairwise distances between data points.",
                    "basisZh": "本模块首次介绍无监督学习。本 notebook 探索 k 均值算法，它试图根据数据点之间的成对距离来分组。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/clustering_kmeans.ipynb",
                    "note": "原题情境较长，这里压缩成两句；四个选项不变"
                  }
                },
                {
                  "id": "ml-07-01-03",
                  "type": "n",
                  "prompt": "从（0，0）到（3，4），沿两条坐标轴分别走，路程相加是多少？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-01",
                  "source": [
                    "教师PPT 第07章 4–7页",
                    "无监督学习、特征与距离",
                    "周志华《机器学习》 · 习题 9.1"
                  ],
                  "explanation": "两个方向分别走3和4，对应曼哈顿距离。",
                  "version": 2,
                  "answer": 7.0,
                  "verification": "3+4",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "距离的基本性质",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "检验闵可夫斯基距离的基本性质。"
                  }
                },
                {
                  "id": "ml-07-01-04",
                  "type": "n",
                  "prompt": "从（0，0）直接走到（3，4），欧氏距离是多少？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-01",
                  "source": [
                    "教师PPT 第07章 4–7页",
                    "无监督学习、特征与距离",
                    "周志华《机器学习》 · 习题 9.1"
                  ],
                  "explanation": "直角三角形的两条直角边长3和4。",
                  "version": 2,
                  "answer": 5.0,
                  "verification": "(3**2+4**2)**0.5",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "距离的基本性质",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "检验闵可夫斯基距离的基本性质。"
                  }
                },
                {
                  "id": "ml-07-01-05",
                  "type": "s",
                  "prompt": "若甲到乙的距离是2，乙到甲却是5，违反了距离的哪条性质？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-01",
                  "source": [
                    "教师PPT 第07章 4–7页",
                    "无监督学习、特征与距离",
                    "周志华《机器学习》 · 习题 9.1"
                  ],
                  "explanation": "互换两个样本不应改变距离。",
                  "version": 2,
                  "options": [
                    "非负性",
                    "对称性",
                    "相同点距离为零"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "距离的基本性质",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "检验闵可夫斯基距离的基本性质。"
                  }
                },
                {
                  "id": "ml-07-01-06",
                  "type": "n",
                  "prompt": "甲到乙为2，乙到丙为3。满足三角不等式时，甲到丙最多为多少？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-01",
                  "source": [
                    "教师PPT 第07章 4–7页",
                    "无监督学习、特征与距离",
                    "周志华《机器学习》 · 习题 9.1"
                  ],
                  "explanation": "直达距离不能大于经乙中转的距离。",
                  "version": 2,
                  "answer": 5.0,
                  "verification": "2+3",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "距离的基本性质",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "检验闵可夫斯基距离的基本性质。"
                  }
                },
                {
                  "id": "ml-07-01-07",
                  "type": "s",
                  "prompt": "两个不同的点算出的距离为零，能作为严格的距离度量吗？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-01",
                  "source": [
                    "教师PPT 第07章 4–7页",
                    "无监督学习、特征与距离",
                    "周志华《机器学习》 · 习题 9.1"
                  ],
                  "explanation": "严格度量要求只有同一点到自身距离为零。",
                  "version": 2,
                  "options": [
                    "能",
                    "不能"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "距离的基本性质",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "检验闵可夫斯基距离的基本性质。"
                  }
                },
                {
                  "id": "ml-07-01-08",
                  "type": "s",
                  "prompt": "西瓜有密度和色泽两列。色泽用1、2、3编号，为什么不能把编号差直接当作色泽距离？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-01",
                  "source": [
                    "教师PPT 第07章 4–7页",
                    "无监督学习、特征与距离",
                    "周志华《机器学习》 · 习题 9.9"
                  ],
                  "explanation": "无序类别可按相同或不同处理，再与缩放后的数值差合并。",
                  "version": 2,
                  "options": [
                    "色泽一定比密度更重要",
                    "编号不表示颜色之间的远近",
                    "编号只能用字母"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.9",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "混合类型属性",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "为数值、类别等混合属性设计距离。"
                  }
                }
              ]
            },
            {
              "id": "ml-07-02",
              "title": "K 均值：分配、更新与失真",
              "pages": "8–18",
              "lesson": "K 均值交替做两步：固定中心，把每个样本分给最近的中心；固定成员，把中心移到成员的均值。失真是各样本到所属中心的平均平方距离，每次更新不会让它变大，但不同起点可能停在不同的划分。",
              "topic": "K 均值的迭代与失真",
              "questions": [
                {
                  "id": "ml-07-02-01",
                  "type": "s",
                  "prompt": "使用 K 均值时，必须先确定 k 的值。",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-02",
                  "source": [
                    "教师PPT 第07章 9、18页",
                    "K 均值的迭代与失真",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "簇数是算法的输入，要在运行前给定。课件说簇数是正整数，且不超过样本数。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "K-Means Clustering 课后测验第 3 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "Using K-Means, you must first determine the value of 'k'",
                    "options": [
                      "true",
                      "false"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-07-02-02",
                  "type": "s",
                  "prompt": "惯性（inertia，簇内平方距离和）是",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-02",
                  "source": [
                    "教师PPT 第07章 11页",
                    "K 均值的迭代与失真",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "惯性就是各点到所属中心距离的平方和，衡量簇内部的紧凑程度。课件里的失真按样本数取平均，是同一个量。",
                  "version": 1,
                  "options": [
                    "衡量簇内部有多紧凑一致的量",
                    "衡量簇移动了多大的量",
                    "衡量聚类质量的量"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "K-Means Clustering 课后测验第 2 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "Inertia is",
                    "options": [
                      "a measure of how internally coherent clusters are",
                      "a measure of how much clusters move",
                      "a measure of cluster quality"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-07-02-03",
                  "type": "m",
                  "prompt": "关于簇内平方距离和（WCSS），哪些说法正确？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-02",
                  "source": [
                    "教师PPT 第07章 11、18页",
                    "K 均值的迭代与失真",
                    "译自INRIA scikit-learn 在线课程（CC BY 4.0）"
                  ],
                  "explanation": "簇越紧凑，各点到中心的平方距离越小；中心越多，每个点离某个中心更近，WCSS 只会下降或不变。它和计算成本没有这种关系。",
                  "version": 1,
                  "options": [
                    "簇数固定时，簇越紧凑，WCSS 越低",
                    "簇数固定时，簇越宽，WCSS 越低",
                    "簇数固定时，WCSS 越低说明训练的计算成本越低",
                    "只要 n_init 足够大以保证收敛，WCSS 总随簇数增加而下降"
                  ],
                  "answer": [
                    0,
                    3
                  ],
                  "provenance": {
                    "set": "SKL",
                    "name": "INRIA scikit-learn 在线课程",
                    "licence": "CC BY 4.0",
                    "item": "聚类测验 M4.01 第 4 题",
                    "url": "https://github.com/inria/scikit-learn-mooc/blob/main/jupyter-book/clustering/clustering_quiz_m4_01.md",
                    "original": "Which of the following statements correctly describe how WCSS (within-cluster sum of squares, or inertia) behaves in k-means clustering?",
                    "options": [
                      "For a fixed number of clusters, WCSS is lower when clusters are compact.",
                      "For a fixed number of clusters, WCSS is lower for wider clusters.",
                      "For a fixed number of clusters, lower WCSS implies lower computational cost during training.",
                      "Assuming `n_init` is large enough to ensure convergence, WCSS always decreases as the number of clusters increases."
                    ],
                    "key": null,
                    "edit": "译",
                    "basis": "However, the WCSS value decreases monotonically as the number of clusters increases",
                    "basisZh": "然而，WCSS 的值随簇数增加而单调下降。",
                    "basisUrl": "https://github.com/inria/scikit-learn-mooc/blob/main/notebooks/clustering_kmeans.ipynb"
                  }
                },
                {
                  "id": "ml-07-02-04",
                  "type": "s",
                  "prompt": "以1号和9号瓜为初始中心。3号应分到哪组？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-02",
                  "source": [
                    "教师PPT 第07章 8–18页",
                    "K 均值的迭代与失真",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "到乙的距离0.176小于到甲的距离0.206。",
                  "version": 2,
                  "options": [
                    "乙组",
                    "两组一样近",
                    "甲组"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "西瓜",
                      "到甲中心",
                      "到乙中心"
                    ],
                    "rows": [
                      [
                        "1号",
                        "0",
                        "0.370"
                      ],
                      [
                        "2号",
                        "0.114",
                        "0.305"
                      ],
                      [
                        "3号",
                        "0.206",
                        "0.176"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "K均值的一轮更新",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-07-02-05",
                  "type": "n",
                  "prompt": "如果只看表中三只瓜，这轮分配后甲组有几只？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-02",
                  "source": [
                    "教师PPT 第07章 8–18页",
                    "K 均值的迭代与失真",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "1号和2号都离甲更近。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "1+1",
                  "table": {
                    "head": [
                      "西瓜",
                      "到甲中心",
                      "到乙中心"
                    ],
                    "rows": [
                      [
                        "1号",
                        "0",
                        "0.370"
                      ],
                      [
                        "2号",
                        "0.114",
                        "0.305"
                      ],
                      [
                        "3号",
                        "0.206",
                        "0.176"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "K均值的一轮更新",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-07-02-06",
                  "type": "n",
                  "prompt": "演示一次更新。某组只有1号和2号，密度为0.697和0.774。新中心的密度是多少？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-02",
                  "source": [
                    "教师PPT 第07章 8–18页",
                    "K 均值的迭代与失真",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "两条密度相加除以2。",
                  "version": 2,
                  "answer": 0.7355,
                  "verification": "(0.697+0.774)/2",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "聚类中心的更新",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-07-02-07",
                  "type": "o",
                  "prompt": "按先后顺序排好一次完整的K均值实验。",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-02",
                  "source": [
                    "教师PPT 第07章 8–18页",
                    "K 均值的迭代与失真",
                    "周志华《机器学习》 · 习题 9.4"
                  ],
                  "explanation": "更新后的中心会影响下一轮分组。",
                  "version": 2,
                  "options": [
                    "重复分配和更新直至满足停止条件",
                    "选定分组数和初始中心",
                    "按距离分配样本",
                    "按组更新中心"
                  ],
                  "answer": [
                    1,
                    2,
                    3,
                    0
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "聚类中心的更新",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "改变初始中心，在西瓜数据上比较k均值聚类。"
                  }
                },
                {
                  "id": "ml-07-02-08",
                  "type": "s",
                  "prompt": "同一数据和分组数，两次迭代都停稳了，组内平方和分别为0.8和0.6。这说明什么？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-02",
                  "source": [
                    "教师PPT 第07章 8–18页",
                    "K 均值的迭代与失真",
                    "周志华《机器学习》 · 习题 9.3"
                  ],
                  "explanation": "已知有更优的0.6，只能排除0.8，不能保证0.6最低。",
                  "version": 2,
                  "options": [
                    "两套结果一定都最优",
                    "第二套必定是全局最优",
                    "第一套结果不是全局最优"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "局部最优和全局最优",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "判断k均值迭代能否保证全局最优。"
                  }
                }
              ]
            },
            {
              "id": "ml-07-03",
              "title": "概率密度、正常基线与告警",
              "pages": "19–23",
              "lesson": "异常检测先用正常记录估计参考分布，再看新测量在这个分布下是否少见。密度的高度随单位变化，曲线下的面积才是概率。均值和方差只由正常训练记录确定。低密度触发复查，是否有故障还要检修证据。",
              "topic": "异常检测与概率密度",
              "questions": [
                {
                  "id": "ml-07-03-01",
                  "type": "s",
                  "prompt": "在DBSCAN中，半径范围内至少有4个样本才是核心点。邻域计数包含自己。甲附近还有3个样本。甲是不是核心点？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-03",
                  "source": [
                    "教师PPT 第07章 19–23页",
                    "异常检测与概率密度",
                    "周志华《机器学习》 · 习题 9.5"
                  ],
                  "explanation": "加上自己共4个，刚好达到要求。",
                  "version": 2,
                  "options": [
                    "不是",
                    "是"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度可达与噪声点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明密度可达样本集的连接性和最大性。"
                  }
                },
                {
                  "id": "ml-07-03-02",
                  "type": "s",
                  "prompt": "在DBSCAN中，半径范围内至少有4个样本才是核心点。邻域计数包含自己。乙附近还有2个样本，其中一个是核心点甲。乙属于哪一类？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-03",
                  "source": [
                    "教师PPT 第07章 19–23页",
                    "异常检测与概率密度",
                    "周志华《机器学习》 · 习题 9.5"
                  ],
                  "explanation": "乙自己不够密，但在核心点的邻域内。",
                  "version": 2,
                  "options": [
                    "核心点",
                    "一定是噪声",
                    "边界点"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度可达与噪声点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明密度可达样本集的连接性和最大性。"
                  }
                },
                {
                  "id": "ml-07-03-03",
                  "type": "s",
                  "prompt": "在DBSCAN中，半径范围内至少有4个样本才是核心点。邻域计数包含自己。丙不是核心点，也不在任何核心点的邻域内。算法如何处理它？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-03",
                  "source": [
                    "教师PPT 第07章 19–23页",
                    "异常检测与概率密度",
                    "周志华《机器学习》 · 习题 9.5"
                  ],
                  "explanation": "没有核心点能把丙纳入簇。",
                  "version": 2,
                  "options": [
                    "单独作为核心点",
                    "标为噪声",
                    "一定加入最近的簇"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度可达与噪声点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明密度可达样本集的连接性和最大性。"
                  }
                },
                {
                  "id": "ml-07-03-04",
                  "type": "s",
                  "prompt": "在DBSCAN中，半径范围内至少有4个样本才是核心点。邻域计数包含自己。从核心点甲出发，能经过另一个相邻的核心点乙去找到乙的邻居吗？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-03",
                  "source": [
                    "教师PPT 第07章 19–23页",
                    "异常检测与概率密度",
                    "周志华《机器学习》 · 习题 9.5"
                  ],
                  "explanation": "核心点可以继续扩展密度可达的范围。",
                  "version": 2,
                  "options": [
                    "不能",
                    "能"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度可达与噪声点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明密度可达样本集的连接性和最大性。"
                  }
                },
                {
                  "id": "ml-07-03-05",
                  "type": "s",
                  "prompt": "在DBSCAN中，半径范围内至少有4个样本才是核心点。邻域计数包含自己。甲是核心点，乙只是一处边界点，丙只与乙相邻。能只靠乙把丙带入甲的簇吗？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-03",
                  "source": [
                    "教师PPT 第07章 19–23页",
                    "异常检测与概率密度",
                    "周志华《机器学习》 · 习题 9.5"
                  ],
                  "explanation": "密度可达链上的中间点需要能继续扩展。",
                  "version": 2,
                  "options": [
                    "能",
                    "不能"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度可达与噪声点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明密度可达样本集的连接性和最大性。"
                  }
                },
                {
                  "id": "ml-07-03-06",
                  "type": "s",
                  "prompt": "在DBSCAN中，半径范围内至少有4个样本才是核心点。邻域计数包含自己。甲可以直接扩展到边界点乙，乙能直接反向扩展到甲吗？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-03",
                  "source": [
                    "教师PPT 第07章 19–23页",
                    "异常检测与概率密度",
                    "周志华《机器学习》 · 习题 9.5"
                  ],
                  "explanation": "距离是对称的，扩展资格却未必对称。",
                  "version": 2,
                  "options": [
                    "一定能，因为距离相等",
                    "不能，乙不是核心点"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度可达与噪声点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明密度可达样本集的连接性和最大性。"
                  }
                },
                {
                  "id": "ml-07-03-07",
                  "type": "s",
                  "prompt": "在DBSCAN中，半径范围内至少有4个样本才是核心点。邻域计数包含自己。邻域半径不变，所需最少样本数从4调到6。原来恰含5个样本的点还是核心点吗？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-03",
                  "source": [
                    "教师PPT 第07章 19–23页",
                    "异常检测与概率密度",
                    "周志华《机器学习》 · 习题 9.5"
                  ],
                  "explanation": "未达到新的核心点条件。",
                  "version": 2,
                  "options": [
                    "是",
                    "不是"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度可达与噪声点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明密度可达样本集的连接性和最大性。"
                  }
                },
                {
                  "id": "ml-07-03-08",
                  "type": "s",
                  "prompt": "在DBSCAN中，半径范围内至少有4个样本才是核心点。邻域计数包含自己。一个点被标为噪声，能直接证明设备出了故障吗？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-03",
                  "source": [
                    "教师PPT 第07章 19–23页",
                    "异常检测与概率密度",
                    "周志华《机器学习》 · 习题 9.5"
                  ],
                  "explanation": "算法没有使用故障标签，结论还需核对。",
                  "version": 2,
                  "options": [
                    "能，噪声点就是故障点",
                    "不能，只说明当前设置下附近的样本稀少"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 9.5",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "密度可达与噪声点",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明密度可达样本集的连接性和最大性。"
                  }
                }
              ]
            },
            {
              "id": "ml-07-04",
              "title": "异常阈值、四格与独立评估",
              "pages": "24–31",
              "lesson": "告警只是待核对的判断。以故障为正类，每条记录按真实状态和是否告警落入 TP、FP、FN、TN 四格。门槛在验证集上选，测试集只做独立复验。没有标签时只能约束告警工作量，不能把告警率读成误报率。",
              "topic": "告警阈值与四格评估",
              "questions": [
                {
                  "id": "ml-07-04-01",
                  "type": "n",
                  "prompt": "一共触发了多少次告警？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-04",
                  "source": [
                    "教师PPT 第07章 24–31页",
                    "告警阈值与四格评估",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "6次命中加4次误报。",
                  "version": 2,
                  "answer": 10.0,
                  "verification": "6+4",
                  "table": {
                    "head": [
                      "真实状态",
                      "告警",
                      "未告警"
                    ],
                    "rows": [
                      [
                        "故障",
                        "6",
                        "2"
                      ],
                      [
                        "正常",
                        "4",
                        "88"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "告警记录的查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                },
                {
                  "id": "ml-07-04-02",
                  "type": "n",
                  "prompt": "有几次故障没有被发现？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-04",
                  "source": [
                    "教师PPT 第07章 24–31页",
                    "告警阈值与四格评估",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "漏报在故障行、未告警列。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "2",
                  "table": {
                    "head": [
                      "真实状态",
                      "告警",
                      "未告警"
                    ],
                    "rows": [
                      [
                        "故障",
                        "6",
                        "2"
                      ],
                      [
                        "正常",
                        "4",
                        "88"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "告警记录的查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                },
                {
                  "id": "ml-07-04-03",
                  "type": "s",
                  "prompt": "告警中有多少比例确实是故障？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-04",
                  "source": [
                    "教师PPT 第07章 24–31页",
                    "告警阈值与四格评估",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "发出10次告警，6次是真的。",
                  "version": 2,
                  "options": [
                    "60%",
                    "75%",
                    "6%"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "真实状态",
                      "告警",
                      "未告警"
                    ],
                    "rows": [
                      [
                        "故障",
                        "6",
                        "2"
                      ],
                      [
                        "正常",
                        "4",
                        "88"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "告警记录的查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                },
                {
                  "id": "ml-07-04-04",
                  "type": "s",
                  "prompt": "实际故障中有多少比例被查出？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-04",
                  "source": [
                    "教师PPT 第07章 24–31页",
                    "告警阈值与四格评估",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "8次故障里查出6次。",
                  "version": 2,
                  "options": [
                    "94%",
                    "75%",
                    "60%"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "真实状态",
                      "告警",
                      "未告警"
                    ],
                    "rows": [
                      [
                        "故障",
                        "6",
                        "2"
                      ],
                      [
                        "正常",
                        "4",
                        "88"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "告警记录的查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                },
                {
                  "id": "ml-07-04-05",
                  "type": "s",
                  "prompt": "降低告警阈值后，只多查出原先漏掉的2次故障。查全率变成多少？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-04",
                  "source": [
                    "教师PPT 第07章 24–31页",
                    "告警阈值与四格评估",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "全部8次故障都已查出。",
                  "version": 2,
                  "options": [
                    "60%",
                    "80%",
                    "100%"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "真实状态",
                      "告警",
                      "未告警"
                    ],
                    "rows": [
                      [
                        "故障",
                        "6",
                        "2"
                      ],
                      [
                        "正常",
                        "4",
                        "88"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "告警记录的查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                },
                {
                  "id": "ml-07-04-06",
                  "type": "s",
                  "prompt": "如果新增5次告警全部是误报，哪个指标一定下降？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-04",
                  "source": [
                    "教师PPT 第07章 24–31页",
                    "告警阈值与四格评估",
                    "周志华《机器学习》 · 习题 2.4"
                  ],
                  "explanation": "分母中告警变多，真正查出的故障没增加。",
                  "version": 2,
                  "options": [
                    "查全率",
                    "查准率",
                    "实际故障数"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "真实状态",
                      "告警",
                      "未告警"
                    ],
                    "rows": [
                      [
                        "故障",
                        "6",
                        "2"
                      ],
                      [
                        "正常",
                        "4",
                        "88"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "告警记录的查准率与查全率",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "说明真正例率、假正例率与查准率、查全率的关系。"
                  }
                },
                {
                  "id": "ml-07-04-07",
                  "type": "s",
                  "prompt": "100条记录中误报4次、漏报2次。总体错误率是多少？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-04",
                  "source": [
                    "教师PPT 第07章 24–31页",
                    "告警阈值与四格评估",
                    "周志华《机器学习》 · 习题 2.6"
                  ],
                  "explanation": "两种错误合起来有6条。",
                  "version": 2,
                  "options": [
                    "4%",
                    "6%",
                    "2%"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "错误率与告警阈值",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析不同决策阈值下错误率与ROC曲线的关系。"
                  }
                },
                {
                  "id": "ml-07-04-08",
                  "type": "s",
                  "prompt": "调低阈值少漏报2条，却多误报5条。若两种错误等价，总错误数改变了多少？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-04",
                  "source": [
                    "教师PPT 第07章 24–31页",
                    "告警阈值与四格评估",
                    "周志华《机器学习》 · 习题 2.6"
                  ],
                  "explanation": "多5次错误，少2次错误，净增3次。",
                  "version": 2,
                  "options": [
                    "不变",
                    "减少3条",
                    "增加3条"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 2.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "错误率与告警阈值",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析不同决策阈值下错误率与ROC曲线的关系。"
                  }
                }
              ]
            },
            {
              "id": "ml-07-05",
              "title": "评分矩阵、掩码与协同过滤",
              "pages": "32–36",
              "lesson": "评分矩阵里每行是一部影片、每列是一位用户，空白表示没有评分。拟合只用已观察的格子，用观测掩码把它们选出来。预测分是用户权重与影片属性的内积，误差只累加在已评分的配对上，用户参数和影片特征联合学习。",
              "topic": "评分矩阵与协同过滤",
              "questions": [
                {
                  "id": "ml-07-05-01",
                  "type": "s",
                  "prompt": "推荐系统可以用来做什么？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-05",
                  "source": [
                    "教师PPT 第07章 32页",
                    "评分矩阵与协同过滤",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "推荐系统的任务是从大量候选里挑出值得展示的对象，餐馆、穿搭、电影都在其列。",
                  "version": 1,
                  "options": [
                    "推荐一家好餐馆",
                    "推荐值得尝试的穿搭",
                    "以上都可以"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Classification 4 课前测验第 1 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "Recommendation systems might be used for",
                    "options": [
                      "Recommending a good restaurant",
                      "Recommending fashions to try",
                      "Both of these"
                    ],
                    "key": "C",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-07-05-02",
                  "type": "n",
                  "prompt": "0号用户有几条已知评分？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-05",
                  "source": [
                    "教师PPT 第07章 32–36页",
                    "评分矩阵与协同过滤",
                    "MIT 6.036 · 作业 12 · 第 3.1 题"
                  ],
                  "explanation": "他评过电影0、1和3。",
                  "version": 2,
                  "answer": 3.0,
                  "verification": "1+1+1",
                  "table": {
                    "head": [
                      "用户",
                      "电影0",
                      "电影1",
                      "电影2",
                      "电影3"
                    ],
                    "rows": [
                      [
                        "0号",
                        "5",
                        "3",
                        "—",
                        "1"
                      ],
                      [
                        "1号",
                        "4",
                        "—",
                        "—",
                        "1"
                      ],
                      [
                        "2号",
                        "1",
                        "1",
                        "—",
                        "5"
                      ],
                      [
                        "3号",
                        "1",
                        "—",
                        "—",
                        "4"
                      ],
                      [
                        "4号",
                        "—",
                        "1",
                        "5",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 3.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "稀疏电影评分表",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用交替最小二乘拟合不完整的电影评分表。"
                  }
                },
                {
                  "id": "ml-07-05-03",
                  "type": "s",
                  "prompt": "0号用户的哪部电影需要模型补全评分？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-05",
                  "source": [
                    "教师PPT 第07章 32–36页",
                    "评分矩阵与协同过滤",
                    "MIT 6.036 · 作业 12 · 第 3.1 题"
                  ],
                  "explanation": "该格没有现成的评分。",
                  "version": 2,
                  "options": [
                    "电影2",
                    "电影3",
                    "电影0"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "用户",
                      "电影0",
                      "电影1",
                      "电影2",
                      "电影3"
                    ],
                    "rows": [
                      [
                        "0号",
                        "5",
                        "3",
                        "—",
                        "1"
                      ],
                      [
                        "1号",
                        "4",
                        "—",
                        "—",
                        "1"
                      ],
                      [
                        "2号",
                        "1",
                        "1",
                        "—",
                        "5"
                      ],
                      [
                        "3号",
                        "1",
                        "—",
                        "—",
                        "4"
                      ],
                      [
                        "4号",
                        "—",
                        "1",
                        "5",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 3.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "稀疏电影评分表",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用交替最小二乘拟合不完整的电影评分表。"
                  }
                },
                {
                  "id": "ml-07-05-04",
                  "type": "s",
                  "prompt": "哪位用户给电影2打过分？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-05",
                  "source": [
                    "教师PPT 第07章 32–36页",
                    "评分矩阵与协同过滤",
                    "MIT 6.036 · 作业 12 · 第 3.1 题"
                  ],
                  "explanation": "这一列只有最后一格有记录。",
                  "version": 2,
                  "options": [
                    "2号",
                    "0号",
                    "4号"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "用户",
                      "电影0",
                      "电影1",
                      "电影2",
                      "电影3"
                    ],
                    "rows": [
                      [
                        "0号",
                        "5",
                        "3",
                        "—",
                        "1"
                      ],
                      [
                        "1号",
                        "4",
                        "—",
                        "—",
                        "1"
                      ],
                      [
                        "2号",
                        "1",
                        "1",
                        "—",
                        "5"
                      ],
                      [
                        "3号",
                        "1",
                        "—",
                        "—",
                        "4"
                      ],
                      [
                        "4号",
                        "—",
                        "1",
                        "5",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 3.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "稀疏电影评分表",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用交替最小二乘拟合不完整的电影评分表。"
                  }
                },
                {
                  "id": "ml-07-05-05",
                  "type": "m",
                  "prompt": "0号和1号共同评过哪些电影？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-05",
                  "source": [
                    "教师PPT 第07章 32–36页",
                    "评分矩阵与协同过滤",
                    "MIT 6.036 · 作业 12 · 第 3.1 题"
                  ],
                  "explanation": "比较两行都有数字的列。",
                  "version": 2,
                  "options": [
                    "电影1",
                    "电影3",
                    "电影0",
                    "电影2"
                  ],
                  "answer": [
                    1,
                    2
                  ],
                  "table": {
                    "head": [
                      "用户",
                      "电影0",
                      "电影1",
                      "电影2",
                      "电影3"
                    ],
                    "rows": [
                      [
                        "0号",
                        "5",
                        "3",
                        "—",
                        "1"
                      ],
                      [
                        "1号",
                        "4",
                        "—",
                        "—",
                        "1"
                      ],
                      [
                        "2号",
                        "1",
                        "1",
                        "—",
                        "5"
                      ],
                      [
                        "3号",
                        "1",
                        "—",
                        "—",
                        "4"
                      ],
                      [
                        "4号",
                        "—",
                        "1",
                        "5",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 3.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "稀疏电影评分表",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用交替最小二乘拟合不完整的电影评分表。"
                  }
                },
                {
                  "id": "ml-07-05-06",
                  "type": "s",
                  "prompt": "若只用0号已有评分拟合他的偏好，哪些分数进入拟合？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-05",
                  "source": [
                    "教师PPT 第07章 32–36页",
                    "评分矩阵与协同过滤",
                    "MIT 6.036 · 作业 12 · 第 3.1 题"
                  ],
                  "explanation": "空缺代表未知，不能补零当作真实反馈。",
                  "version": 2,
                  "options": [
                    "5、3、0、1",
                    "5、4、1、1",
                    "5、3、1"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "用户",
                      "电影0",
                      "电影1",
                      "电影2",
                      "电影3"
                    ],
                    "rows": [
                      [
                        "0号",
                        "5",
                        "3",
                        "—",
                        "1"
                      ],
                      [
                        "1号",
                        "4",
                        "—",
                        "—",
                        "1"
                      ],
                      [
                        "2号",
                        "1",
                        "1",
                        "—",
                        "5"
                      ],
                      [
                        "3号",
                        "1",
                        "—",
                        "—",
                        "4"
                      ],
                      [
                        "4号",
                        "—",
                        "1",
                        "5",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 3.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "稀疏电影评分表",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用交替最小二乘拟合不完整的电影评分表。"
                  }
                },
                {
                  "id": "ml-07-05-07",
                  "type": "n",
                  "prompt": "整张表共有几条可用于训练的评分？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-05",
                  "source": [
                    "教师PPT 第07章 32–36页",
                    "评分矩阵与协同过滤",
                    "MIT 6.036 · 作业 12 · 第 3.1 题"
                  ],
                  "explanation": "五行分别有3、2、3、2、3条。",
                  "version": 2,
                  "answer": 13.0,
                  "verification": "3+2+3+2+3",
                  "table": {
                    "head": [
                      "用户",
                      "电影0",
                      "电影1",
                      "电影2",
                      "电影3"
                    ],
                    "rows": [
                      [
                        "0号",
                        "5",
                        "3",
                        "—",
                        "1"
                      ],
                      [
                        "1号",
                        "4",
                        "—",
                        "—",
                        "1"
                      ],
                      [
                        "2号",
                        "1",
                        "1",
                        "—",
                        "5"
                      ],
                      [
                        "3号",
                        "1",
                        "—",
                        "—",
                        "4"
                      ],
                      [
                        "4号",
                        "—",
                        "1",
                        "5",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 3.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "稀疏电影评分表",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用交替最小二乘拟合不完整的电影评分表。"
                  }
                },
                {
                  "id": "ml-07-05-08",
                  "type": "s",
                  "prompt": "要测试4号对电影2的真实评分能否被预测，应先怎样做？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-05",
                  "source": [
                    "教师PPT 第07章 32–36页",
                    "评分矩阵与协同过滤",
                    "MIT 6.036 · 作业 12 · 第 3.1 题"
                  ],
                  "explanation": "检验时不能让被预测的评分参与拟合。",
                  "version": 2,
                  "options": [
                    "先把它改成零分",
                    "训练前遮住这一格",
                    "用这一格训练后再测同一格"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "用户",
                      "电影0",
                      "电影1",
                      "电影2",
                      "电影3"
                    ],
                    "rows": [
                      [
                        "0号",
                        "5",
                        "3",
                        "—",
                        "1"
                      ],
                      [
                        "1号",
                        "4",
                        "—",
                        "—",
                        "1"
                      ],
                      [
                        "2号",
                        "1",
                        "1",
                        "—",
                        "5"
                      ],
                      [
                        "3号",
                        "1",
                        "—",
                        "—",
                        "4"
                      ],
                      [
                        "4号",
                        "—",
                        "1",
                        "5",
                        "4"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 3.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "稀疏电影评分表",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用交替最小二乘拟合不完整的电影评分表。"
                  }
                }
              ]
            },
            {
              "id": "ml-07-06",
              "title": "二元反馈、居中与冷启动",
              "pages": "37–43",
              "lesson": "曝光之后的点击与否才记成 1 或 0，没展示的保持未知。新用户没有记录时，先把每部影片的评分减去行均值，再给新用户预测 0，加回均值。评价要用时间切分：今天的预测只能和后来收到的评分比。",
              "topic": "二元反馈与冷启动",
              "questions": [
                {
                  "id": "ml-07-06-01",
                  "type": "n",
                  "prompt": "作业中羊驼片的向量为（10，1），机器人片为（1，10）。预测由用户和电影向量的点积、用户偏置、电影偏置相加得到。羊驼片和机器人片的向量有几个分量？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-06",
                  "source": [
                    "教师PPT 第07章 37–43页",
                    "二元反馈与冷启动",
                    "MIT 6.036 · 作业 12 · 第 2 题"
                  ],
                  "explanation": "每部电影用两个数表达。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "2",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "新电影的评分预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在电影评分模型中区分电影偏置与用户偏好。"
                  }
                },
                {
                  "id": "ml-07-06-02",
                  "type": "s",
                  "prompt": "作业中羊驼片的向量为（10，1），机器人片为（1，10）。预测由用户和电影向量的点积、用户偏置、电影偏置相加得到。若用户向量为（1，0），不计偏置时，哪种电影得分更高？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-06",
                  "source": [
                    "教师PPT 第07章 37–43页",
                    "二元反馈与冷启动",
                    "MIT 6.036 · 作业 12 · 第 2 题"
                  ],
                  "explanation": "只取第一项，10大于1。",
                  "version": 2,
                  "options": [
                    "相同",
                    "机器人片",
                    "羊驼片"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "新电影的评分预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在电影评分模型中区分电影偏置与用户偏好。"
                  }
                },
                {
                  "id": "ml-07-06-03",
                  "type": "s",
                  "prompt": "作业中羊驼片的向量为（10，1），机器人片为（1，10）。预测由用户和电影向量的点积、用户偏置、电影偏置相加得到。若用户向量为（0，1），不计偏置时，哪种电影得分更高？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-06",
                  "source": [
                    "教师PPT 第07章 37–43页",
                    "二元反馈与冷启动",
                    "MIT 6.036 · 作业 12 · 第 2 题"
                  ],
                  "explanation": "用户只看第二项。",
                  "version": 2,
                  "options": [
                    "相同",
                    "羊驼片",
                    "机器人片"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "新电影的评分预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在电影评分模型中区分电影偏置与用户偏好。"
                  }
                },
                {
                  "id": "ml-07-06-04",
                  "type": "n",
                  "prompt": "作业中羊驼片的向量为（10，1），机器人片为（1，10）。预测由用户和电影向量的点积、用户偏置、电影偏置相加得到。两部机器人片内容向量相同，电影偏置分别为5和3。对同一用户，预测分数相差多少？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-06",
                  "source": [
                    "教师PPT 第07章 37–43页",
                    "二元反馈与冷启动",
                    "MIT 6.036 · 作业 12 · 第 2 题"
                  ],
                  "explanation": "其余各项相同，差异来自电影偏置。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "5-3",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "新电影的评分预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在电影评分模型中区分电影偏置与用户偏好。"
                  }
                },
                {
                  "id": "ml-07-06-05",
                  "type": "s",
                  "prompt": "作业中羊驼片的向量为（10，1），机器人片为（1，10）。预测由用户和电影向量的点积、用户偏置、电影偏置相加得到。同一用户的偏置上升1，其他参数不动，哪项会变化？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-06",
                  "source": [
                    "教师PPT 第07章 37–43页",
                    "二元反馈与冷启动",
                    "MIT 6.036 · 作业 12 · 第 2 题"
                  ],
                  "explanation": "所有预测分数同时加1。",
                  "version": 2,
                  "options": [
                    "每部电影的预测分数",
                    "电影内容向量",
                    "同一用户的电影排序"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "新电影的评分预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在电影评分模型中区分电影偏置与用户偏好。"
                  }
                },
                {
                  "id": "ml-07-06-06",
                  "type": "s",
                  "prompt": "作业中羊驼片的向量为（10，1），机器人片为（1，10）。预测由用户和电影向量的点积、用户偏置、电影偏置相加得到。新电影已有内容向量和电影偏置，用户向量也已知。没有这位用户的实际评分，还能估分吗？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-06",
                  "source": [
                    "教师PPT 第07章 37–43页",
                    "二元反馈与冷启动",
                    "MIT 6.036 · 作业 12 · 第 2 题"
                  ],
                  "explanation": "模型需要向量和偏置，实际评分留作核验。",
                  "version": 2,
                  "options": [
                    "能",
                    "不能"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "新电影的评分预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在电影评分模型中区分电影偏置与用户偏好。"
                  }
                },
                {
                  "id": "ml-07-06-07",
                  "type": "s",
                  "prompt": "作业中羊驼片的向量为（10，1），机器人片为（1，10）。预测由用户和电影向量的点积、用户偏置、电影偏置相加得到。把“是否点过”当成一到五星的真实评分，丢掉了什么信息？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-06",
                  "source": [
                    "教师PPT 第07章 37–43页",
                    "二元反馈与冷启动",
                    "MIT 6.036 · 作业 12 · 第 2 题"
                  ],
                  "explanation": "点击只能表明发生过某个动作，不能直接替代偏好强度。",
                  "version": 2,
                  "options": [
                    "用户是否存在",
                    "喜欢程度的差异",
                    "电影的编号"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "新电影的评分预测",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在电影评分模型中区分电影偏置与用户偏好。"
                  }
                },
                {
                  "id": "ml-07-06-08",
                  "type": "s",
                  "prompt": "某个用户没有任何评分。更新用户向量时，为什么不能照常拟合？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-06",
                  "source": [
                    "教师PPT 第07章 37–43页",
                    "二元反馈与冷启动",
                    "MIT 6.036 · 作业 12 · 第 4.1 题"
                  ],
                  "explanation": "这时没有个人监督信号，作业要求跳过该用户的更新。",
                  "version": 2,
                  "options": [
                    "所有电影都应记零分",
                    "没有该用户的观测目标",
                    "用户一定不喜欢电影"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 4.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "缺少评分的新用户",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据MovieLens已有评分生成推荐。"
                  }
                }
              ]
            },
            {
              "id": "ml-07-07",
              "title": "双塔推荐：候选检索与排序",
              "pages": "44–50",
              "lesson": "片库很大时先检索候选、去重去已看，再排序。双塔分别编码用户和影片，两侧输出同维向量后做点积得到匹配分。影片向量可以离线算好。没入围的影片排序再准也推荐不出来，检索质量用候选召回率核对。",
              "topic": "双塔推荐与候选检索",
              "questions": [
                {
                  "id": "ml-07-07-01",
                  "type": "s",
                  "prompt": "只推荐未评过的电影，第一名是哪部？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-07",
                  "source": [
                    "教师PPT 第07章 44–50页",
                    "双塔推荐与候选检索",
                    "MIT 6.036 · 作业 12 · 第 4.1 题"
                  ],
                  "explanation": "先排除甲，再按预测分数选乙。",
                  "version": 2,
                  "options": [
                    "甲",
                    "丁",
                    "乙"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "电影",
                      "预测评分",
                      "已评过"
                    ],
                    "rows": [
                      [
                        "甲",
                        "4.8",
                        "是"
                      ],
                      [
                        "乙",
                        "4.5",
                        "否"
                      ],
                      [
                        "丙",
                        "3.9",
                        "否"
                      ],
                      [
                        "丁",
                        "4.1",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 4.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "MovieLens候选电影排序",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据MovieLens已有评分生成推荐。"
                  }
                },
                {
                  "id": "ml-07-07-02",
                  "type": "m",
                  "prompt": "如果推荐前两部未评过的电影，分别是哪两部？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-07",
                  "source": [
                    "教师PPT 第07章 44–50页",
                    "双塔推荐与候选检索",
                    "MIT 6.036 · 作业 12 · 第 4.1 题"
                  ],
                  "explanation": "乙的4.5和丁的4.1高于丙的3.9。",
                  "version": 2,
                  "options": [
                    "甲",
                    "乙",
                    "丁",
                    "丙"
                  ],
                  "answer": [
                    1,
                    2
                  ],
                  "table": {
                    "head": [
                      "电影",
                      "预测评分",
                      "已评过"
                    ],
                    "rows": [
                      [
                        "甲",
                        "4.8",
                        "是"
                      ],
                      [
                        "乙",
                        "4.5",
                        "否"
                      ],
                      [
                        "丙",
                        "3.9",
                        "否"
                      ],
                      [
                        "丁",
                        "4.1",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 4.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "MovieLens候选电影排序",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据MovieLens已有评分生成推荐。"
                  }
                },
                {
                  "id": "ml-07-07-03",
                  "type": "s",
                  "prompt": "若初选时漏掉了乙，后面只给候选电影排序，乙还能进前两名吗？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-07",
                  "source": [
                    "教师PPT 第07章 44–50页",
                    "双塔推荐与候选检索",
                    "MIT 6.036 · 作业 12 · 第 4.1 题"
                  ],
                  "explanation": "重排只能改变现有候选的顺序。",
                  "version": 2,
                  "options": [
                    "不能",
                    "能"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "电影",
                      "预测评分",
                      "已评过"
                    ],
                    "rows": [
                      [
                        "甲",
                        "4.8",
                        "是"
                      ],
                      [
                        "乙",
                        "4.5",
                        "否"
                      ],
                      [
                        "丙",
                        "3.9",
                        "否"
                      ],
                      [
                        "丁",
                        "4.1",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 4.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "MovieLens候选电影排序",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据MovieLens已有评分生成推荐。"
                  }
                },
                {
                  "id": "ml-07-07-04",
                  "type": "n",
                  "prompt": "若先取全部电影中评分最高的两部，再去掉已评过的电影，最后还剩几部？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-07",
                  "source": [
                    "教师PPT 第07章 44–50页",
                    "双塔推荐与候选检索",
                    "MIT 6.036 · 作业 12 · 第 4.1 题"
                  ],
                  "explanation": "前两名是甲和乙，去掉甲只剩乙。",
                  "version": 2,
                  "answer": 1.0,
                  "verification": "2-1",
                  "table": {
                    "head": [
                      "电影",
                      "预测评分",
                      "已评过"
                    ],
                    "rows": [
                      [
                        "甲",
                        "4.8",
                        "是"
                      ],
                      [
                        "乙",
                        "4.5",
                        "否"
                      ],
                      [
                        "丙",
                        "3.9",
                        "否"
                      ],
                      [
                        "丁",
                        "4.1",
                        "否"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 4.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "MovieLens候选电影排序",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "根据MovieLens已有评分生成推荐。"
                  }
                },
                {
                  "id": "ml-07-07-05",
                  "type": "n",
                  "prompt": "用户向量有三个分量，电影向量应有几个分量才能直接计算点积？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-07",
                  "source": [
                    "教师PPT 第07章 44–50页",
                    "双塔推荐与候选检索",
                    "MIT 6.036 · 作业 12 · 第 3.1 题"
                  ],
                  "explanation": "点积要求对应分量相乘再求和。",
                  "version": 2,
                  "answer": 3.0,
                  "verification": "3",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 3.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "用户向量与电影向量",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用交替最小二乘拟合不完整的电影评分表。"
                  }
                },
                {
                  "id": "ml-07-07-06",
                  "type": "s",
                  "prompt": "电影向量固定，交替最小二乘的下一步更新什么？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-07",
                  "source": [
                    "教师PPT 第07章 44–50页",
                    "双塔推荐与候选检索",
                    "MIT 6.036 · 作业 12 · 第 3.1 题"
                  ],
                  "explanation": "固定一侧，利用已知评分估计另一侧。",
                  "version": 2,
                  "options": [
                    "所有真实评分",
                    "用户向量和用户偏置",
                    "电影名称"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 3.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "用户向量与电影向量",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用交替最小二乘拟合不完整的电影评分表。"
                  }
                },
                {
                  "id": "ml-07-07-07",
                  "type": "s",
                  "prompt": "两部电影与用户的点积相同，电影偏置不同。谁的预测分数更高？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-07",
                  "source": [
                    "教师PPT 第07章 44–50页",
                    "双塔推荐与候选检索",
                    "MIT 6.036 · 作业 12 · 第 3.1 题"
                  ],
                  "explanation": "同一用户的偏置相同，因此差别来自电影偏置。",
                  "version": 2,
                  "options": [
                    "电影偏置较大的",
                    "一定一样",
                    "电影偏置较小的"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 3.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "用户向量与电影向量",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用交替最小二乘拟合不完整的电影评分表。"
                  }
                },
                {
                  "id": "ml-07-07-08",
                  "type": "s",
                  "prompt": "将同一个用户向量用于所有用户，且用户偏置也相同，模型会失去什么？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-07",
                  "source": [
                    "教师PPT 第07章 44–50页",
                    "双塔推荐与候选检索",
                    "MIT 6.036 · 作业 12 · 第 3.1 题"
                  ],
                  "explanation": "相同输入会对同一部电影给出相同分数。",
                  "version": 2,
                  "options": [
                    "个性化的排序",
                    "表示电影的能力",
                    "计算电影平均分的能力"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 12 · 第 3.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw12/MIT_6_036_HW12_Colab.ipynb",
                    "topic": "用户向量与电影向量",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用交替最小二乘拟合不完整的电影评分表。"
                  }
                }
              ]
            },
            {
              "id": "ml-07-08",
              "title": "主成分：投影、重构与残差",
              "pages": "51–59",
              "lesson": "主成分分析不用标签，先对训练数据居中，再找坐标方差最大的方向作为第一主轴。投影只保留沿主轴的位置，丢掉垂直方向的差异。逆变换回到原来的列数，但保留的成分少时重构有残差，残差平方的平均衡量丢了多少。",
              "topic": "主成分分析与重构误差",
              "questions": [
                {
                  "id": "ml-07-08-01",
                  "type": "n",
                  "prompt": "特征甲在中心化前的均值是多少？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-08",
                  "source": [
                    "教师PPT 第07章 51–59页",
                    "主成分分析与重构误差",
                    "周志华《机器学习》 · 习题 10.3"
                  ],
                  "explanation": "三个数之和为12。",
                  "version": 2,
                  "answer": 4.0,
                  "verification": "(2+4+6)/3",
                  "table": {
                    "head": [
                      "样本",
                      "特征甲",
                      "特征乙"
                    ],
                    "rows": [
                      [
                        "1",
                        "2",
                        "10"
                      ],
                      [
                        "2",
                        "4",
                        "10"
                      ],
                      [
                        "3",
                        "6",
                        "10"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 10.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "主成分分析前的中心化",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析在数据降维前进行中心化的作用。"
                  }
                },
                {
                  "id": "ml-07-08-02",
                  "type": "n",
                  "prompt": "中心化后，1号的特征甲是多少？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-08",
                  "source": [
                    "教师PPT 第07章 51–59页",
                    "主成分分析与重构误差",
                    "周志华《机器学习》 · 习题 10.3"
                  ],
                  "explanation": "用2减去均值4。",
                  "version": 2,
                  "answer": -2.0,
                  "verification": "2-4",
                  "table": {
                    "head": [
                      "样本",
                      "特征甲",
                      "特征乙"
                    ],
                    "rows": [
                      [
                        "1",
                        "2",
                        "10"
                      ],
                      [
                        "2",
                        "4",
                        "10"
                      ],
                      [
                        "3",
                        "6",
                        "10"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 10.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "主成分分析前的中心化",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析在数据降维前进行中心化的作用。"
                  }
                },
                {
                  "id": "ml-07-08-03",
                  "type": "s",
                  "prompt": "中心化后，特征乙这一列变成什么？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-08",
                  "source": [
                    "教师PPT 第07章 51–59页",
                    "主成分分析与重构误差",
                    "周志华《机器学习》 · 习题 10.3"
                  ],
                  "explanation": "这一列的值都等于列均值。",
                  "version": 2,
                  "options": [
                    "全为0",
                    "全为1",
                    "仍全为10"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "样本",
                      "特征甲",
                      "特征乙"
                    ],
                    "rows": [
                      [
                        "1",
                        "2",
                        "10"
                      ],
                      [
                        "2",
                        "4",
                        "10"
                      ],
                      [
                        "3",
                        "6",
                        "10"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 10.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "主成分分析前的中心化",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析在数据降维前进行中心化的作用。"
                  }
                },
                {
                  "id": "ml-07-08-04",
                  "type": "s",
                  "prompt": "数据点之间的距离会因一起减去同一个均值向量而改变吗？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-08",
                  "source": [
                    "教师PPT 第07章 51–59页",
                    "主成分分析与重构误差",
                    "周志华《机器学习》 · 习题 10.3"
                  ],
                  "explanation": "共同平移不改变点与点的差。",
                  "version": 2,
                  "options": [
                    "不会",
                    "会"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "样本",
                      "特征甲",
                      "特征乙"
                    ],
                    "rows": [
                      [
                        "1",
                        "2",
                        "10"
                      ],
                      [
                        "2",
                        "4",
                        "10"
                      ],
                      [
                        "3",
                        "6",
                        "10"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 10.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "主成分分析前的中心化",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析在数据降维前进行中心化的作用。"
                  }
                },
                {
                  "id": "ml-07-08-05",
                  "type": "s",
                  "prompt": "在这三个样本上，哪个方向保留了全部变化？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-08",
                  "source": [
                    "教师PPT 第07章 51–59页",
                    "主成分分析与重构误差",
                    "周志华《机器学习》 · 习题 10.3"
                  ],
                  "explanation": "特征乙没有方差。",
                  "version": 2,
                  "options": [
                    "特征乙方向",
                    "两个方向一样",
                    "特征甲方向"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "样本",
                      "特征甲",
                      "特征乙"
                    ],
                    "rows": [
                      [
                        "1",
                        "2",
                        "10"
                      ],
                      [
                        "2",
                        "4",
                        "10"
                      ],
                      [
                        "3",
                        "6",
                        "10"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 10.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "主成分分析前的中心化",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析在数据降维前进行中心化的作用。"
                  }
                },
                {
                  "id": "ml-07-08-06",
                  "type": "s",
                  "prompt": "保留同样多的方向，PCA优先保留哪些方向？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-08",
                  "source": [
                    "教师PPT 第07章 51–59页",
                    "主成分分析与重构误差",
                    "周志华《机器学习》 · 习题 10.6"
                  ],
                  "explanation": "主成分根据数据变化量排序。",
                  "version": 2,
                  "options": [
                    "训练样本方差最大的方向",
                    "亮度平均值最高的方向",
                    "像素编号最小的方向"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 10.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "人脸降维与重构",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用主成分分析压缩并重构人脸图像。"
                  }
                },
                {
                  "id": "ml-07-08-07",
                  "type": "s",
                  "prompt": "把中心化的人脸投影还原到原图亮度范围，应加回什么？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-08",
                  "source": [
                    "教师PPT 第07章 51–59页",
                    "主成分分析与重构误差",
                    "周志华《机器学习》 · 习题 10.6"
                  ],
                  "explanation": "投影在中心化空间中完成，还原时要恢复均值。",
                  "version": 2,
                  "options": [
                    "第一张测试图",
                    "第一主成分的方向向量",
                    "训练集平均脸"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 10.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "人脸降维与重构",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用主成分分析压缩并重构人脸图像。"
                  }
                },
                {
                  "id": "ml-07-08-08",
                  "type": "s",
                  "prompt": "同一主成分基底上，从保留10个方向改成保留20个，平方重构误差会怎样？",
                  "chapter": "07",
                  "course": "ml",
                  "unit": "ml-07-08",
                  "source": [
                    "教师PPT 第07章 51–59页",
                    "主成分分析与重构误差",
                    "周志华《机器学习》 · 习题 10.6"
                  ],
                  "explanation": "原有10个方向仍在，新增正交方向只可能补回更多成分。",
                  "version": 2,
                  "options": [
                    "一定增加",
                    "不会增加",
                    "一定变成零"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 10.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "人脸降维与重构",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "用主成分分析压缩并重构人脸图像。"
                  }
                }
              ]
            }
          ],
          "enabled": true
        },
        {
          "id": "08",
          "title": "强化学习与序贯决策",
          "units": [
            {
              "id": "ml-08-01",
              "title": "火星车：状态、动作与奖励",
              "pages": "4–9",
              "lesson": "序贯决策里，智能体读到当前状态后选择动作，环境返回奖励和后继状态。一步的得分叫奖励，一条轨迹上的奖励按时间顺序排好。火星车从 4 号出发，每步按出发格记分：中间格 0 分，1 号 100 分，6 号 40 分。",
              "topic": "状态、动作、奖励与轨迹",
              "questions": [
                {
                  "id": "ml-08-01-01",
                  "type": "s",
                  "prompt": "什么是强化学习？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-01",
                  "source": [
                    "教师PPT 第08章 5页",
                    "状态、动作、奖励与轨迹",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "强化学习让智能体在环境里反复试验，从奖励里找出最好的行为。火星车没有每一步的标准答案，靠走到格子上的得分来评价走法。",
                  "version": 1,
                  "options": [
                    "反复教某件事，直到学会为止",
                    "通过大量实验弄清智能体在环境中最佳行为的学习方法",
                    "理解怎样同时运行多个实验"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Reinforcement 1 课前测验第 1 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "What is reinforcement learning?",
                    "options": [
                      "teaching someone something over and over again until they understand",
                      "a learning technique that deciphers the optimal behavior of an agent in some environment by running many experiments",
                      "understanding how to run multiple experiments at once"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-01-02",
                  "type": "n",
                  "prompt": "智能体从0到1，这一步拿到多少奖励？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-01",
                  "source": [
                    "教师PPT 第08章 4–9页",
                    "状态、动作、奖励与轨迹",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "本步离开0，不能提前领取离开1的奖励。",
                  "version": 2,
                  "answer": 0.0,
                  "verification": "0",
                  "table": {
                    "head": [
                      "当前状态",
                      "离开时的奖励"
                    ],
                    "rows": [
                      [
                        "0",
                        "0"
                      ],
                      [
                        "1",
                        "1"
                      ],
                      [
                        "2",
                        "0"
                      ],
                      [
                        "3",
                        "2"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "四状态决策过程",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                },
                {
                  "id": "ml-08-01-03",
                  "type": "s",
                  "prompt": "奖励函数为环境的每个状态返回一个分数。",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-01",
                  "source": [
                    "教师PPT 第08章 7页",
                    "状态、动作、奖励与轨迹",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "火星车的奖励表正是给每个格子一个分数：中间格 0，1 号 100，6 号 40。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Reinforcement 1 课前测验第 3 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "A reward function returns a score for each state of an environment.",
                    "options": [
                      "true",
                      "false"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-01-04",
                  "type": "s",
                  "prompt": "强化学习的训练算法靠什么知道自己做得好不好？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-01",
                  "source": [
                    "教师PPT 第08章 5、7页",
                    "状态、动作、奖励与轨迹",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "没有标准答案可对，算法只能看奖励。火星车每走一步读到的分数，就是这种反馈。",
                  "version": 1,
                  "options": [
                    "看准确率高不高",
                    "看困惑度这个指标",
                    "用奖励函数"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 22E Reinforcement Learning 课后测验第 1 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "How does RL training algorithm knows how well it did?",
                    "options": [
                      "It achieves high accuracy",
                      "Using perplexity metric",
                      "Using reward function"
                    ],
                    "key": "C",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-01-05",
                  "type": "n",
                  "prompt": "从3回到0，收到多少奖励？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-01",
                  "source": [
                    "教师PPT 第08章 4–9页",
                    "状态、动作、奖励与轨迹",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "奖励来自刚离开的3号状态。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "2",
                  "table": {
                    "head": [
                      "当前状态",
                      "离开时的奖励"
                    ],
                    "rows": [
                      [
                        "0",
                        "0"
                      ],
                      [
                        "1",
                        "1"
                      ],
                      [
                        "2",
                        "0"
                      ],
                      [
                        "3",
                        "2"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "四状态决策过程",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                },
                {
                  "id": "ml-08-01-06",
                  "type": "s",
                  "prompt": "一步交互的正确顺序是什么？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-01",
                  "source": [
                    "教师PPT 第08章 5页",
                    "状态、动作、奖励与轨迹",
                    "译自Hugging Face 深度强化学习课程（Apache-2.0）"
                  ],
                  "explanation": "每一步：智能体先收到状态 s0，据此采取动作 a0，环境进入新状态 s1，再给出奖励 r1。",
                  "version": 1,
                  "options": [
                    "动作 a0、动作 a0、状态 s0、状态 s1、奖励 r1",
                    "状态 s0、状态 s0、动作 a0、新状态 s1、奖励 r1",
                    "状态 s0、状态 s0、动作 a0、状态 s1、动作 a1"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "HFRL",
                    "name": "Hugging Face 深度强化学习课程",
                    "licence": "Apache-2.0",
                    "item": "Unit 1 测验第 2 题",
                    "url": "https://huggingface.co/learn/deep-rl-course/unit1/quiz",
                    "original": "At every step: Our Agent receives ______ from the environment. Based on that ______ the Agent takes an ______. The Environment goes to a ______. The Environment gives a ______ to the Agent.",
                    "options": [
                      "an action a0, action a0, state s0, state s1, reward r1",
                      "state s0, state s0, action a0, new state s1, reward r1",
                      "a state s0, state s0, action a0, state s1, action a1"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-01-07",
                  "type": "n",
                  "prompt": "沿着0、2、3、0走完三步，未折扣的总奖励是多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-01",
                  "source": [
                    "教师PPT 第08章 4–9页",
                    "状态、动作、奖励与轨迹",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "离开0和2各得0，最后离开3得2。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "0+0+2",
                  "table": {
                    "head": [
                      "当前状态",
                      "离开时的奖励"
                    ],
                    "rows": [
                      [
                        "0",
                        "0"
                      ],
                      [
                        "1",
                        "1"
                      ],
                      [
                        "2",
                        "0"
                      ],
                      [
                        "3",
                        "2"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "四状态决策过程",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                },
                {
                  "id": "ml-08-01-08",
                  "type": "s",
                  "prompt": "0号状态可以选动作b或c，执行后可能进入1或2。哪个量是智能体直接选择的？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-01",
                  "source": [
                    "教师PPT 第08章 4–9页",
                    "状态、动作、奖励与轨迹",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "动作由策略选，实际落点由环境按概率产生。",
                  "version": 2,
                  "options": [
                    "动作b或c",
                    "实际落到的状态",
                    "奖励表里的数值"
                  ],
                  "answer": 0,
                  "table": {
                    "head": [
                      "当前状态",
                      "离开时的奖励"
                    ],
                    "rows": [
                      [
                        "0",
                        "0"
                      ],
                      [
                        "1",
                        "1"
                      ],
                      [
                        "2",
                        "0"
                      ],
                      [
                        "3",
                        "2"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "四状态决策过程",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                }
              ]
            },
            {
              "id": "ml-08-02",
              "title": "折扣回报与状态到动作的策略",
              "pages": "10–17",
              "lesson": "折扣回报把一条轨迹上的奖励按等待步数加权再求和：G = R₁ + γR₂ + γ²R₃ + …。折扣越小，晚到的奖励越不值钱。同一策略在不同状态可以给出不同方向；策略是从状态到动作的映射，一条轨迹只显示它实际经过的状态。",
              "topic": "折扣回报与策略",
              "questions": [
                {
                  "id": "ml-08-02-01",
                  "type": "m",
                  "prompt": "强化学习的任务有哪两类？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-02",
                  "source": [
                    "教师PPT 第08章 7、9页",
                    "折扣回报与策略",
                    "译自Hugging Face 深度强化学习课程（Apache-2.0）"
                  ],
                  "explanation": "回合式任务有起点和终点，火星车走到端点就是一局；持续式任务没有终止状态，要一直交互。",
                  "version": 1,
                  "options": [
                    "回合式任务",
                    "递归任务",
                    "对抗任务",
                    "持续式任务"
                  ],
                  "answer": [
                    0,
                    3
                  ],
                  "provenance": {
                    "set": "HFRL",
                    "name": "Hugging Face 深度强化学习课程",
                    "licence": "Apache-2.0",
                    "item": "Unit 1 测验第 4 题",
                    "url": "https://huggingface.co/learn/deep-rl-course/unit1/quiz",
                    "original": "A task is an instance of a Reinforcement Learning problem. What are the two types of tasks?",
                    "options": [
                      "Episodic",
                      "Recursive",
                      "Adversarial",
                      "Continuing"
                    ],
                    "key": "AD",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-02-02",
                  "type": "n",
                  "prompt": "当前奖励为2，下一状态的价值为10，折扣因子为0.9。本次评估得到多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-02",
                  "source": [
                    "教师PPT 第08章 10–17页",
                    "折扣回报与策略",
                    "周志华《机器学习》 · 习题 16.2"
                  ],
                  "explanation": "当前2分加上未来价值的九成。",
                  "version": 2,
                  "answer": 11.0,
                  "verification": "2+0.9*10",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "折扣奖励与策略评估",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据折扣奖赏评估策略的价值。"
                  }
                },
                {
                  "id": "ml-08-02-03",
                  "type": "n",
                  "prompt": "奖励依次为0、0、2，折扣因子是0.9。站在起点看，这2分折算为多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-02",
                  "source": [
                    "教师PPT 第08章 10–17页",
                    "折扣回报与策略",
                    "周志华《机器学习》 · 习题 16.2"
                  ],
                  "explanation": "奖励在第三步获得，要乘两次0.9。",
                  "version": 2,
                  "answer": 1.62,
                  "verification": "2*0.9**2",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "折扣奖励与策略评估",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据折扣奖赏评估策略的价值。"
                  }
                },
                {
                  "id": "ml-08-02-04",
                  "type": "s",
                  "prompt": "折扣因子改为0，固定策略的价值还取决于什么？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-02",
                  "source": [
                    "教师PPT 第08章 10–17页",
                    "折扣回报与策略",
                    "周志华《机器学习》 · 习题 16.2"
                  ],
                  "explanation": "未来回报全被乘以零。",
                  "version": 2,
                  "options": [
                    "最后一步的奖励",
                    "当前一步的期望奖励",
                    "所有未来奖励之和"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "折扣奖励与策略评估",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据折扣奖赏评估策略的价值。"
                  }
                },
                {
                  "id": "ml-08-02-05",
                  "type": "s",
                  "prompt": "什么是策略？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-02",
                  "source": [
                    "教师PPT 第08章 15页",
                    "折扣回报与策略",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "策略就是“状态 → 动作”的规则：4 号向左，5 号向右。完整的策略还要覆盖 2 号和 3 号。",
                  "version": 1,
                  "options": [
                    "在任意给定状态下返回动作的函数",
                    "告诉你能不能退货的文件",
                    "用于随机目的的函数"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Reinforcement 1 课前测验第 2 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "What is a policy?",
                    "options": [
                      "a function that returns the action at any given state",
                      "a document that tells you whether or not you can return an item",
                      "a function that is used for a random purpose"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-02-06",
                  "type": "s",
                  "prompt": "固定策略的评估过程中，应不应该在每一步临时改选价值最高的动作？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-02",
                  "source": [
                    "教师PPT 第08章 10–17页",
                    "折扣回报与策略",
                    "周志华《机器学习》 · 习题 16.2"
                  ],
                  "explanation": "改选动作属于策略改进，会改变被评估的对象。",
                  "version": 2,
                  "options": [
                    "不应该，先按指定策略评估",
                    "应该，否则不能评价策略"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.2",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "折扣奖励与策略评估",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据折扣奖赏评估策略的价值。"
                  }
                },
                {
                  "id": "ml-08-02-07",
                  "type": "p",
                  "prompt": "不打折时，剩余步数不同，如何选择期望回报更高的动作？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-02",
                  "source": [
                    "教师PPT 第08章 10–17页",
                    "折扣回报与策略",
                    "MIT 6.036 · 作业 9 · 第 2.1 题"
                  ],
                  "explanation": "两步时b占优，三步时c有机会得到更高的延迟奖励。",
                  "version": 2,
                  "options": [
                    "动作b",
                    "动作c"
                  ],
                  "answer": [
                    "动作b",
                    "动作c"
                  ],
                  "table": {
                    "head": [
                      "从0出发",
                      "选b的期望回报",
                      "选c的期望回报"
                    ],
                    "rows": [
                      [
                        "还剩2步",
                        "0.90",
                        "0.10"
                      ],
                      [
                        "还剩3步",
                        "1.17",
                        "1.73"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "剩余步数与动作选择",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "判断剩余决策步数改变时最优动作是否改变。"
                  },
                  "items": [
                    "还剩2步",
                    "还剩3步"
                  ]
                },
                {
                  "id": "ml-08-02-08",
                  "type": "s",
                  "prompt": "原有五步，走过0、2、3又回到0。此时应选哪个动作？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-02",
                  "source": [
                    "教师PPT 第08章 10–17页",
                    "折扣回报与策略",
                    "MIT 6.036 · 作业 9 · 第 2.1 题"
                  ],
                  "explanation": "已经用了三步，只剩两步，应读第一行。",
                  "version": 2,
                  "options": [
                    "c",
                    "两个一样",
                    "b"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "从0出发",
                      "选b的期望回报",
                      "选c的期望回报"
                    ],
                    "rows": [
                      [
                        "还剩2步",
                        "0.90",
                        "0.10"
                      ],
                      [
                        "还剩3步",
                        "1.17",
                        "1.73"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "剩余步数与动作选择",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "判断剩余决策步数改变时最优动作是否改变。"
                  }
                }
              ]
            },
            {
              "id": "ml-08-03",
              "title": "动作价值、贝尔曼与最优方向",
              "pages": "18–23",
              "lesson": "动作价值回答：在这个状态先走这一步、之后按规定走，能得多少期望回报。贝尔曼方程把它拆成当前奖励和折扣后的后继价值。六格火星车用 0.5 折扣填出动作价值表，每个状态比较两个首动作，取较大的方向。",
              "topic": "动作价值与贝尔曼方程",
              "questions": [
                {
                  "id": "ml-08-03-01",
                  "type": "s",
                  "prompt": "旧策略在某状态选甲。评估发现改走乙的期望回报为5，继续甲为3。改进后应选谁？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-03",
                  "source": [
                    "教师PPT 第08章 18–23页",
                    "动作价值与贝尔曼方程",
                    "周志华《机器学习》 · 习题 16.3"
                  ],
                  "explanation": "同一状态下优先选回报较高的动作。",
                  "version": 2,
                  "options": [
                    "乙",
                    "甲",
                    "两者价值一样"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "策略改进",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据折扣奖赏进行策略迭代。"
                  }
                },
                {
                  "id": "ml-08-03-02",
                  "type": "s",
                  "prompt": "什么是 Q 学习？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-03",
                  "source": [
                    "教师PPT 第08章 21页",
                    "动作价值与贝尔曼方程",
                    "译自Hugging Face 深度强化学习课程（Apache-2.0）"
                  ],
                  "explanation": "Q 学习是训练 Q 函数的算法，不是函数本身，也不是那张表。火星车的动作价值表是它要填出来的结果。",
                  "version": 1,
                  "options": [
                    "用来训练 Q 函数的算法",
                    "一种价值函数",
                    "确定某状态下采取某动作的价值的算法",
                    "一张表"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "HFRL",
                    "name": "Hugging Face 深度强化学习课程",
                    "licence": "Apache-2.0",
                    "item": "Unit 2 第二次测验第 1 题",
                    "url": "https://huggingface.co/learn/deep-rl-course/unit2/quiz2",
                    "original": "What is Q-Learning?",
                    "options": [
                      "The algorithm we use to train our Q-function",
                      "A value function",
                      "An algorithm that determines the value of being at a particular state and taking a specific action at that state",
                      "A table"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-03-03",
                  "type": "s",
                  "prompt": "用字典保存 Q 表时，键和值各是什么？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-03",
                  "source": [
                    "教师PPT 第08章 21页",
                    "动作价值与贝尔曼方程",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "Q 表按（状态，动作）查估值：4 号向左是一个键，4 号向右是另一个键。",
                  "version": 1,
                  "options": [
                    "（状态, 动作）作键，Q 表条目作值",
                    "状态作键，动作作值",
                    "qvalues 函数的值作键，动作作值"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Reinforcement 2 课后测验第 2 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "What pair did we use as the dictionary key-value?",
                    "options": [
                      "(state, action) as the key, Q-Table entry as the value",
                      "state as the key, action as the value",
                      "the value of the qvalues function as the key, action as the value"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-03-04",
                  "type": "s",
                  "prompt": "甲立刻得2分，后续价值为0。乙立刻得0分，后续价值为4。折扣为0.9，改进时应选哪个？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-03",
                  "source": [
                    "教师PPT 第08章 18–23页",
                    "动作价值与贝尔曼方程",
                    "周志华《机器学习》 · 习题 16.3"
                  ],
                  "explanation": "乙的折扣回报是3.6，超过甲的2。",
                  "version": 2,
                  "options": [
                    "两者相等",
                    "甲",
                    "乙"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "策略改进",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据折扣奖赏进行策略迭代。"
                  }
                },
                {
                  "id": "ml-08-03-05",
                  "type": "o",
                  "prompt": "请排好一次基于模型的策略迭代过程。",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-03",
                  "source": [
                    "教师PPT 第08章 18–23页",
                    "动作价值与贝尔曼方程",
                    "周志华《机器学习》 · 习题 16.3"
                  ],
                  "explanation": "固定策略的评价和按评价改进是两个阶段。",
                  "version": 2,
                  "options": [
                    "选定初始策略",
                    "比较动作并更新策略",
                    "检查策略是否稳定",
                    "估计执行当前策略的各状态价值"
                  ],
                  "answer": [
                    0,
                    3,
                    1,
                    2
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.3",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "策略改进",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "根据折扣奖赏进行策略迭代。"
                  }
                },
                {
                  "id": "ml-08-03-06",
                  "type": "n",
                  "prompt": "3号状态无论选哪个动作，离开时都得2分。动作价值从零开始，第一轮选b的价值是多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-03",
                  "source": [
                    "教师PPT 第08章 18–23页",
                    "动作价值与贝尔曼方程",
                    "MIT 6.036 · 作业 9 · 第 3 题"
                  ],
                  "explanation": "旧的未来价值全为零。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "2+0.9*0",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "动作价值迭代",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在小型决策模型上迭代更新动作价值。"
                  }
                },
                {
                  "id": "ml-08-03-07",
                  "type": "n",
                  "prompt": "在0号状态当前奖励为0。选b有90%到1、10%到2。旧状态价值分别为1和0，折扣0.9。新的动作价值是多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-03",
                  "source": [
                    "教师PPT 第08章 18–23页",
                    "动作价值与贝尔曼方程",
                    "MIT 6.036 · 作业 9 · 第 3 题"
                  ],
                  "explanation": "下一状态的期望价值为0.9，再折扣一次。",
                  "version": 2,
                  "answer": 0.81,
                  "verification": "0.9*(0.9*1+0.1*0)",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "动作价值迭代",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在小型决策模型上迭代更新动作价值。"
                  }
                },
                {
                  "id": "ml-08-03-08",
                  "type": "s",
                  "prompt": "同步更新一轮时，算后面的状态应该用哪份价值表？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-03",
                  "source": [
                    "教师PPT 第08章 18–23页",
                    "动作价值与贝尔曼方程",
                    "MIT 6.036 · 作业 9 · 第 3 题"
                  ],
                  "explanation": "同步迭代要让每个状态使用同一轮旧估计。",
                  "version": 2,
                  "options": [
                    "本轮开始前的整张旧表",
                    "最早的全零表永远不改",
                    "刚算完一半的新表"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "动作价值迭代",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在小型决策模型上迭代更新动作价值。"
                  }
                }
              ]
            },
            {
              "id": "ml-08-04",
              "title": "随机转移、概率与期望备份",
              "pages": "24–28",
              "lesson": "随机转移下，同一状态同一动作不再唯一决定后继，环境给各落点分配条件概率。先对可能的落点取期望，再把后继的期望折扣到当前。概率描述落点的机会，折扣描述未来的价值，两者数值相同也不能互换。",
              "topic": "随机转移与期望备份",
              "questions": [
                {
                  "id": "ml-08-04-01",
                  "type": "s",
                  "prompt": "想让下一步更有可能进入2，应选哪个动作？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-04",
                  "source": [
                    "教师PPT 第08章 24–28页",
                    "随机转移与期望备份",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "c有90%的概率进入2。",
                  "version": 2,
                  "options": [
                    "b",
                    "c",
                    "一样"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "从0出发",
                      "到1",
                      "到2"
                    ],
                    "rows": [
                      [
                        "动作b",
                        "90%",
                        "10%"
                      ],
                      [
                        "动作c",
                        "10%",
                        "90%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "状态转移与期望",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                },
                {
                  "id": "ml-08-04-02",
                  "type": "s",
                  "prompt": "执行b一次，实际却落到2，能断言程序写错了吗？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-04",
                  "source": [
                    "教师PPT 第08章 24–28页",
                    "随机转移与期望备份",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "低概率不等于不可能。",
                  "version": 2,
                  "options": [
                    "能，应该总到1",
                    "不能，这个结果有10%的概率"
                  ],
                  "answer": 1,
                  "table": {
                    "head": [
                      "从0出发",
                      "到1",
                      "到2"
                    ],
                    "rows": [
                      [
                        "动作b",
                        "90%",
                        "10%"
                      ],
                      [
                        "动作c",
                        "10%",
                        "90%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "状态转移与期望",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                },
                {
                  "id": "ml-08-04-03",
                  "type": "n",
                  "prompt": "独立地从0执行b共100次，预计有多少次到1？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-04",
                  "source": [
                    "教师PPT 第08章 24–28页",
                    "随机转移与期望备份",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "次数的期望是100乘0.9，实测次数可以不同。",
                  "version": 2,
                  "answer": 90.0,
                  "verification": "100*0.9",
                  "table": {
                    "head": [
                      "从0出发",
                      "到1",
                      "到2"
                    ],
                    "rows": [
                      [
                        "动作b",
                        "90%",
                        "10%"
                      ],
                      [
                        "动作c",
                        "10%",
                        "90%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "状态转移与期望",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                },
                {
                  "id": "ml-08-04-04",
                  "type": "n",
                  "prompt": "动作c有10%的机会到1，其余都到2。这两个转移概率之和是多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-04",
                  "source": [
                    "教师PPT 第08章 24–28页",
                    "随机转移与期望备份",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "两个目的地穷尽了可能结果。",
                  "version": 2,
                  "answer": 1.0,
                  "verification": "0.1+0.9",
                  "table": {
                    "head": [
                      "从0出发",
                      "到1",
                      "到2"
                    ],
                    "rows": [
                      [
                        "动作b",
                        "90%",
                        "10%"
                      ],
                      [
                        "动作c",
                        "10%",
                        "90%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "状态转移与期望",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                },
                {
                  "id": "ml-08-04-05",
                  "type": "n",
                  "prompt": "下一状态的价值分别为1和0。执行b后，未折扣的期望价值是多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-04",
                  "source": [
                    "教师PPT 第08章 24–28页",
                    "随机转移与期望备份",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "按0.9和0.1加权。",
                  "version": 2,
                  "answer": 0.9,
                  "verification": "0.9*1+0.1*0",
                  "table": {
                    "head": [
                      "从0出发",
                      "到1",
                      "到2"
                    ],
                    "rows": [
                      [
                        "动作b",
                        "90%",
                        "10%"
                      ],
                      [
                        "动作c",
                        "10%",
                        "90%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "状态转移与期望",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                },
                {
                  "id": "ml-08-04-06",
                  "type": "n",
                  "prompt": "下一状态的价值分别为1和0。把动作从b换成c，未折扣的期望价值减少多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-04",
                  "source": [
                    "教师PPT 第08章 24–28页",
                    "随机转移与期望备份",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "从0.9降到0.1。",
                  "version": 2,
                  "answer": 0.8,
                  "verification": "0.9-0.1",
                  "table": {
                    "head": [
                      "从0出发",
                      "到1",
                      "到2"
                    ],
                    "rows": [
                      [
                        "动作b",
                        "90%",
                        "10%"
                      ],
                      [
                        "动作c",
                        "10%",
                        "90%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "状态转移与期望",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                },
                {
                  "id": "ml-08-04-07",
                  "type": "s",
                  "prompt": "若到1与到2的后续价值都等于4，两个动作的即时奖励也相同，哪个动作更优？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-04",
                  "source": [
                    "教师PPT 第08章 24–28页",
                    "随机转移与期望备份",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "无论到哪都得到相同价值，概率差异不再影响结果。",
                  "version": 2,
                  "options": [
                    "c",
                    "b",
                    "两者相等"
                  ],
                  "answer": 2,
                  "table": {
                    "head": [
                      "从0出发",
                      "到1",
                      "到2"
                    ],
                    "rows": [
                      [
                        "动作b",
                        "90%",
                        "10%"
                      ],
                      [
                        "动作c",
                        "10%",
                        "90%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "状态转移与期望",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                },
                {
                  "id": "ml-08-04-08",
                  "type": "n",
                  "prompt": "假设到1的价值为1.1，到2的价值为1.8。当前奖励为0，不折扣。选c的期望回报是多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-04",
                  "source": [
                    "教师PPT 第08章 24–28页",
                    "随机转移与期望备份",
                    "MIT 6.036 · 作业 9 · 第 2 题"
                  ],
                  "explanation": "1.1乘0.1再加1.8乘0.9。",
                  "version": 2,
                  "answer": 1.73,
                  "verification": "0.1*1.1+0.9*1.8",
                  "table": {
                    "head": [
                      "从0出发",
                      "到1",
                      "到2"
                    ],
                    "rows": [
                      [
                        "动作b",
                        "90%",
                        "10%"
                      ],
                      [
                        "动作c",
                        "10%",
                        "90%"
                      ]
                    ]
                  },
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 9 · 第 2 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw9/MIT_6_036_HW09_Colab.ipynb",
                    "topic": "状态转移与期望",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "在四状态决策过程中比较动作的期望回报。"
                  }
                }
              ]
            },
            {
              "id": "ml-08-05",
              "title": "着陆器的状态、动作与奖励",
              "pages": "29–33",
              "lesson": "位置和速度可以连续变化，无法把所有状态列成表，只能用向量表示观测、用网络估计价值。着陆器有八项观测：六个连续量和两个腿的接触标记；四种动作是不点火、左、主、右推进器。点火立即扣分，是否值得要看后续回报。",
              "topic": "连续状态与着陆器",
              "questions": [
                {
                  "id": "ml-08-05-01",
                  "type": "s",
                  "prompt": "国际象棋和围棋这类游戏的状态是连续的。",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-05",
                  "source": [
                    "教师PPT 第08章 30页",
                    "连续状态与着陆器",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "棋盘上的布局只有有限种，是离散状态。着陆器的位置和速度可以连续变化，才是连续状态。",
                  "version": 1,
                  "options": [
                    "正确",
                    "错误"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Reinforcement 2 课前测验第 1 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "Chess and Go are games with continuous states.",
                    "options": [
                      "true",
                      "false"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-05-02",
                  "type": "s",
                  "prompt": "强化学习适用于哪些问题？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-05",
                  "source": [
                    "教师PPT 第08章 30页",
                    "连续状态与着陆器",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "离散和连续环境都可以：火星车的六个格子是离散状态，着陆器的位置和速度是连续状态。",
                  "version": 1,
                  "options": [
                    "只有离散环境",
                    "只有连续环境",
                    "两者都适用"
                  ],
                  "answer": 2,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 22E Reinforcement Learning 课后测验第 2 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "Which problem(s) is RL is applicable to?",
                    "options": [
                      "With discrete environment",
                      "With continuous environment",
                      "Both"
                    ],
                    "key": "C",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-05-03",
                  "type": "s",
                  "prompt": "为什么不能直接用经典的 Q 学习去玩雅达利游戏？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-05",
                  "source": [
                    "教师PPT 第08章 29–30页",
                    "连续状态与着陆器",
                    "译自Hugging Face 深度强化学习课程（Apache-2.0）"
                  ],
                  "explanation": "状态太多时没法逐格填表，只能让网络根据观测来估计价值。着陆器的连续状态也是同样的困难。",
                  "version": 1,
                  "options": [
                    "雅达利环境对 Q 学习来说太快了",
                    "观测空间很大，建立和更新 Q 表效率太低"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "HFRL",
                    "name": "Hugging Face 深度强化学习课程",
                    "licence": "Apache-2.0",
                    "item": "Unit 3 测验第 2 题",
                    "url": "https://huggingface.co/learn/deep-rl-course/unit3/quiz",
                    "original": "Why can't we use a classical Q-Learning to solve an Atari Game?",
                    "options": [
                      "Atari environments are too fast for Q-Learning",
                      "Atari environments have a big observation space. So creating an updating the Q-Table would not be efficient"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-05-04",
                  "type": "m",
                  "prompt": "不知道转移概率，先收集交互记录。每条记录至少要包括哪些信息？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-05",
                  "source": [
                    "教师PPT 第08章 29–33页",
                    "连续状态与着陆器",
                    "周志华《机器学习》 · 习题 16.4"
                  ],
                  "explanation": "已发生的转移能够用于估计环境，不需要知道反事实结果。",
                  "version": 2,
                  "options": [
                    "即时奖励",
                    "下一状态",
                    "所有未执行动作的真实回报",
                    "原状态和动作"
                  ],
                  "answer": [
                    0,
                    1,
                    3
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "从经历中估计环境模型",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较先估计环境模型和直接从经验中学习的做法。"
                  }
                },
                {
                  "id": "ml-08-05-05",
                  "type": "s",
                  "prompt": "同一状态下执行同一动作20次，其中15次到达目标状态。经验转移概率是多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-05",
                  "source": [
                    "教师PPT 第08章 29–33页",
                    "连续状态与着陆器",
                    "周志华《机器学习》 · 习题 16.4"
                  ],
                  "explanation": "在同一状态和动作的记录中计算比例。",
                  "version": 2,
                  "options": [
                    "75%",
                    "20%",
                    "15%"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "从经历中估计环境模型",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较先估计环境模型和直接从经验中学习的做法。"
                  }
                },
                {
                  "id": "ml-08-05-06",
                  "type": "s",
                  "prompt": "某动作从来没试过。记录中没有它成功的例子，能把成功概率直接定为零吗？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-05",
                  "source": [
                    "教师PPT 第08章 29–33页",
                    "连续状态与着陆器",
                    "周志华《机器学习》 · 习题 16.4"
                  ],
                  "explanation": "分母为零时不能估计频率。",
                  "version": 2,
                  "options": [
                    "不能，没有尝试就缺少估计依据",
                    "能，没有成功就是概率为零"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "从经历中估计环境模型",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较先估计环境模型和直接从经验中学习的做法。"
                  }
                },
                {
                  "id": "ml-08-05-07",
                  "type": "o",
                  "prompt": "随机收集经历后再做规划，步骤怎样安排？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-05",
                  "source": [
                    "教师PPT 第08章 29–33页",
                    "连续状态与着陆器",
                    "周志华《机器学习》 · 习题 16.4"
                  ],
                  "explanation": "最后一步检验估计模型与真实环境的差异。",
                  "version": 2,
                  "options": [
                    "收集状态转移与奖励",
                    "用估计的模型计算策略",
                    "估计转移规律和奖励",
                    "在实际环境中检验"
                  ],
                  "answer": [
                    0,
                    2,
                    1,
                    3
                  ],
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "从经历中估计环境模型",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较先估计环境模型和直接从经验中学习的做法。"
                  }
                },
                {
                  "id": "ml-08-05-08",
                  "type": "s",
                  "prompt": "把高空和近地两种状态的着陆记录混在一起只按动作统计，会丢失什么？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-05",
                  "source": [
                    "教师PPT 第08章 29–33页",
                    "连续状态与着陆器",
                    "周志华《机器学习》 · 习题 16.4"
                  ],
                  "explanation": "估计转移规律要同时以状态和动作为条件。",
                  "version": 2,
                  "options": [
                    "已经记录的总次数",
                    "同一动作在不同高度的效果差异",
                    "动作本身的名称"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.4",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "从经历中估计环境模型",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "比较先估计环境模型和直接从经验中学习的做法。"
                  }
                }
              ]
            },
            {
              "id": "ml-08-06",
              "title": "动作价值网络与训练目标",
              "pages": "34–42",
              "lesson": "深度 Q 网络把观测和动作编码一起输入，输出一个动作价值。非终止状态的训练目标是即时奖励加折扣后的后继最大估值；真实终止时只用奖励。时序差分误差是目标减估计，带符号说明调整方向，平方后只剩大小。",
              "topic": "深度 Q 网络与训练目标",
              "questions": [
                {
                  "id": "ml-08-06-01",
                  "type": "m",
                  "prompt": "蒙特卡洛方法和时序差分方法有什么区别？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-06",
                  "source": [
                    "教师PPT 第08章 39页",
                    "深度 Q 网络与训练目标",
                    "译自Hugging Face 深度强化学习课程（Apache-2.0）"
                  ],
                  "explanation": "蒙特卡洛要等一局结束，把奖励加总；时序差分只走一步，就用下一步的估值来更新。着陆器的训练目标用的就是后一种。",
                  "version": 1,
                  "options": [
                    "蒙特卡洛方法用完整的一局来更新价值函数",
                    "蒙特卡洛方法用一步来更新价值函数",
                    "时序差分方法用完整的一局来更新价值函数",
                    "时序差分方法用一步来更新价值函数"
                  ],
                  "answer": [
                    0,
                    3
                  ],
                  "provenance": {
                    "set": "HFRL",
                    "name": "Hugging Face 深度强化学习课程",
                    "licence": "Apache-2.0",
                    "item": "Unit 2 阶段测验第 4 题",
                    "url": "https://huggingface.co/learn/deep-rl-course/unit2/mid-way-quiz",
                    "original": "What is the difference between Monte Carlo and Temporal Difference learning methods?",
                    "options": [
                      "With Monte Carlo methods, we update the value function from a complete episode",
                      "With Monte Carlo methods, we update the value function from a step",
                      "With TD learning methods, we update the value function from a complete episode",
                      "With TD learning methods, we update the value function from a step"
                    ],
                    "key": "AD",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-06-02",
                  "type": "n",
                  "prompt": "当前动作价值为3，目标为5。按目标减预测计算，误差是多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-06",
                  "source": [
                    "教师PPT 第08章 34–42页",
                    "深度 Q 网络与训练目标",
                    "周志华《机器学习》 · 习题 16.6"
                  ],
                  "explanation": "目标高于当前估计，应向上修正。",
                  "version": 2,
                  "answer": 2.0,
                  "verification": "5-3",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "动作价值的函数近似",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "考察函数近似下的动作价值学习。"
                  }
                },
                {
                  "id": "ml-08-06-03",
                  "type": "n",
                  "prompt": "奖励为1，下一状态两个动作价值为2和4，折扣0.5。Q学习的目标是多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-06",
                  "source": [
                    "教师PPT 第08章 34–42页",
                    "深度 Q 网络与训练目标",
                    "周志华《机器学习》 · 习题 16.6"
                  ],
                  "explanation": "选择较大的4，折扣后加上即时奖励。",
                  "version": 2,
                  "answer": 3.0,
                  "verification": "1+0.5*4",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "动作价值的函数近似",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "考察函数近似下的动作价值学习。"
                  }
                },
                {
                  "id": "ml-08-06-04",
                  "type": "n",
                  "prompt": "一条经历到达终止状态，最后奖励为负2。没有后续奖励，目标是多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-06",
                  "source": [
                    "教师PPT 第08章 34–42页",
                    "深度 Q 网络与训练目标",
                    "周志华《机器学习》 · 习题 16.6"
                  ],
                  "explanation": "终止后不再加未来价值。",
                  "version": 2,
                  "answer": -2.0,
                  "verification": "-2+0",
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "动作价值的函数近似",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "考察函数近似下的动作价值学习。"
                  }
                },
                {
                  "id": "ml-08-06-05",
                  "type": "s",
                  "prompt": "线性近似把某个特征乘以权重。这个特征在当前记录为0，仅按本次误差更新，它对应的权重怎样变化？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-06",
                  "source": [
                    "教师PPT 第08章 34–42页",
                    "深度 Q 网络与训练目标",
                    "周志华《机器学习》 · 习题 16.6"
                  ],
                  "explanation": "该特征对当前预测的梯度为零。",
                  "version": 2,
                  "options": [
                    "不变",
                    "一定增大",
                    "一定减小"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.6",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "动作价值的函数近似",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "考察函数近似下的动作价值学习。"
                  }
                },
                {
                  "id": "ml-08-06-06",
                  "type": "n",
                  "prompt": "有三个可选动作，按每个动作一个网络的实现，需要几个网络？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-06",
                  "source": [
                    "教师PPT 第08章 34–42页",
                    "深度 Q 网络与训练目标",
                    "MIT 6.036 · 作业 10 · 第 3 题"
                  ],
                  "explanation": "每个网络估计指定动作在不同状态下的价值。",
                  "version": 2,
                  "answer": 3.0,
                  "verification": "3",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "神经网络表示动作价值",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用神经网络表示动作价值。"
                  }
                },
                {
                  "id": "ml-08-06-07",
                  "type": "s",
                  "prompt": "想查某个状态下动作b的价值，应该怎样做？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-06",
                  "source": [
                    "教师PPT 第08章 34–42页",
                    "深度 Q 网络与训练目标",
                    "MIT 6.036 · 作业 10 · 第 3 题"
                  ],
                  "explanation": "选哪个网络就指定了要估计的动作。",
                  "version": 2,
                  "options": [
                    "把状态输入动作b的网络",
                    "把真实最优动作当成输入",
                    "对所有网络直接取平均"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "神经网络表示动作价值",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用神经网络表示动作价值。"
                  }
                },
                {
                  "id": "ml-08-06-08",
                  "type": "s",
                  "prompt": "为什么连续状态下用网络估值可能比逐格填表更合适？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-06",
                  "source": [
                    "教师PPT 第08章 34–42页",
                    "深度 Q 网络与训练目标",
                    "MIT 6.036 · 作业 10 · 第 3 题"
                  ],
                  "explanation": "参数共享让模型有机会对没有逐一记录的状态作出估计。",
                  "version": 2,
                  "options": [
                    "不同状态可以共享预测参数",
                    "网络不再需要经历",
                    "网络一定给出最优值"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "神经网络表示动作价值",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用神经网络表示动作价值。"
                  }
                }
              ]
            },
            {
              "id": "ml-08-07",
              "title": "探索、经验回放与小批量",
              "pages": "43–49",
              "lesson": "模型只能用已经收集的经验训练。探索让没试过的动作也有机会被选中：以概率 ε 随机抽动作，以 1 − ε 利用当前最大估值。回放缓冲区保存转移记录，训练时抽一小批量重复使用。探索改变采到哪些转移，回放决定本轮用哪些记录。",
              "topic": "探索、经验回放与小批量",
              "questions": [
                {
                  "id": "ml-08-07-01",
                  "type": "s",
                  "prompt": "两个选项的平均收益完全相同，一个只试2次，另一个试过50次。在同一时刻，哪个探索加分更大？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-07",
                  "source": [
                    "教师PPT 第08章 43–49页",
                    "探索、经验回放与小批量",
                    "周志华《机器学习》 · 习题 16.1"
                  ],
                  "explanation": "尝试较少，估计更不确定。",
                  "version": 2,
                  "options": [
                    "只试2次的",
                    "试过50次的",
                    "相同"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "探索与利用",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析上置信界方法如何权衡探索和利用。"
                  }
                },
                {
                  "id": "ml-08-07-02",
                  "type": "m",
                  "prompt": "深度 Q 学习有哪两个阶段？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-07",
                  "source": [
                    "教师PPT 第08章 47–48页",
                    "探索、经验回放与小批量",
                    "译自Hugging Face 深度强化学习课程（Apache-2.0）"
                  ],
                  "explanation": "采样是执行动作并把经验存入回放记忆；训练是随机取一小批经验做梯度更新。",
                  "version": 1,
                  "options": [
                    "采样",
                    "打乱",
                    "重排",
                    "训练"
                  ],
                  "answer": [
                    0,
                    3
                  ],
                  "provenance": {
                    "set": "HFRL",
                    "name": "Hugging Face 深度强化学习课程",
                    "licence": "Apache-2.0",
                    "item": "Unit 3 测验第 4 题",
                    "url": "https://huggingface.co/learn/deep-rl-course/unit3/quiz",
                    "original": "What are the two phases of Deep Q-Learning?",
                    "options": [
                      "Sampling",
                      "Shuffling",
                      "Reranking",
                      "Training"
                    ],
                    "key": "AD",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-07-03",
                  "type": "s",
                  "prompt": "某个选项保持总轮次不变作比较，尝试次数越多，它的探索加分通常怎样变化？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-07",
                  "source": [
                    "教师PPT 第08章 43–49页",
                    "探索、经验回放与小批量",
                    "周志华《机器学习》 · 习题 16.1"
                  ],
                  "explanation": "上置信界中的探索项随该选项试验次数增多而减小。",
                  "version": 2,
                  "options": [
                    "只看平均收益",
                    "变小",
                    "变大"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "探索与利用",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析上置信界方法如何权衡探索和利用。"
                  }
                },
                {
                  "id": "ml-08-07-04",
                  "type": "s",
                  "prompt": "Q 学习中用到哪些超参数？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-07",
                  "source": [
                    "教师PPT 第08章 47页",
                    "探索、经验回放与小批量",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "学习率、折扣因子和探索率都是训练前要定的量。课件的 ε 就是探索/利用因子。",
                  "version": 1,
                  "options": [
                    "Q 表的值、当前奖励、随机动作",
                    "学习率、折扣因子、探索/利用因子",
                    "累计奖励、学习率、探索因子"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Reinforcement 2 课后测验第 3 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "What are the hyperparameters we used during Q-Learning?",
                    "options": [
                      "q-table value, current reward, random action",
                      "learning rate, discount factor, exploration/exploitation factor",
                      "cumulative rewards, learning rate, exploration factor"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-07-05",
                  "type": "s",
                  "prompt": "从未试过的选项，直接用尝试次数当分母会出现什么问题？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-07",
                  "source": [
                    "教师PPT 第08章 43–49页",
                    "探索、经验回放与小批量",
                    "周志华《机器学习》 · 习题 16.1"
                  ],
                  "explanation": "一种常见处理是先让每个选项试一次。",
                  "version": 2,
                  "options": [
                    "分母为零",
                    "奖励一定是负数",
                    "模型立即收敛"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "Zhou",
                    "name": "周志华《机器学习》",
                    "item": "习题 16.1",
                    "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
                    "topic": "探索与利用",
                    "credit": "清华大学出版社，2016 年。链接为作者书目页，完整题面见纸书相应章末。",
                    "task": "分析上置信界方法如何权衡探索和利用。"
                  }
                },
                {
                  "id": "ml-08-07-06",
                  "type": "s",
                  "prompt": "普通Q学习和批量Q学习最直接的区别是什么？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-07",
                  "source": [
                    "教师PPT 第08章 43–49页",
                    "探索、经验回放与小批量",
                    "MIT 6.036 · 作业 10 · 第 2.3 题"
                  ],
                  "explanation": "批量版本先收集经历，再集中构造训练目标。",
                  "version": 2,
                  "options": [
                    "一个不需要状态",
                    "一次转移就更新，或先积累多条再更新",
                    "一个有奖励另一个没有"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 2.3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "逐步更新与批量更新",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较逐步学习与批量学习的更新过程。"
                  }
                },
                {
                  "id": "ml-08-07-07",
                  "type": "s",
                  "prompt": "把连续轨迹拆开抽取小批量的主要目的是什么？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-07",
                  "source": [
                    "教师PPT 第08章 43–49页",
                    "探索、经验回放与小批量",
                    "MIT 6.036 · 作业 10 · 第 2.3 题"
                  ],
                  "explanation": "相邻经历往往相关，混合抽样能降低相关性。",
                  "version": 2,
                  "options": [
                    "删去失败记录",
                    "减弱相邻经历过于相似的影响",
                    "让所有动作完全等价"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 2.3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "逐步更新与批量更新",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较逐步学习与批量学习的更新过程。"
                  }
                },
                {
                  "id": "ml-08-07-08",
                  "type": "s",
                  "prompt": "只保存奖励和动作，漏掉下一状态。非终止转移中哪一步会受影响？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-07",
                  "source": [
                    "教师PPT 第08章 43–49页",
                    "探索、经验回放与小批量",
                    "MIT 6.036 · 作业 10 · 第 2.3 题"
                  ],
                  "explanation": "更新目标需要知道转移到了哪里。",
                  "version": 2,
                  "options": [
                    "读取即时奖励",
                    "估计后续最大动作价值",
                    "识别这次执行的动作"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 2.3 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "逐步更新与批量更新",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "比较逐步学习与批量学习的更新过程。"
                  }
                }
              ]
            },
            {
              "id": "ml-08-08",
              "title": "软更新、仿真与策略评价",
              "pages": "50–54",
              "lesson": "软更新把在线网络的一小部分新参数和大部分旧目标参数加权平均，写回目标网络，让训练目标跟得慢一些。评价策略要在同条件下比较：同一初温、相同的逐步外部信号、同样的计分与终止，同时报告平均回报和是否越界。",
              "topic": "软更新与策略评价",
              "questions": [
                {
                  "id": "ml-08-08-01",
                  "type": "n",
                  "prompt": "当前估计2，目标10，学习率0.25。更新后是多少？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-08",
                  "source": [
                    "教师PPT 第08章 50–54页",
                    "软更新与策略评价",
                    "MIT 6.036 · 作业 10 · 第 2.1 题"
                  ],
                  "explanation": "差距8，这次向目标移动2。",
                  "version": 2,
                  "answer": 4.0,
                  "verification": "2+0.25*(10-2)",
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 2.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "价值估计的渐进更新",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现一次Q值更新。"
                  }
                },
                {
                  "id": "ml-08-08-02",
                  "type": "s",
                  "prompt": "如果学习率改成1，更新后保留什么？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-08",
                  "source": [
                    "教师PPT 第08章 50–54页",
                    "软更新与策略评价",
                    "MIT 6.036 · 作业 10 · 第 2.1 题"
                  ],
                  "explanation": "学习率为1时旧值的权重为零。",
                  "version": 2,
                  "options": [
                    "直接采用目标值",
                    "取两者均值",
                    "完全保留旧值"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 2.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "价值估计的渐进更新",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现一次Q值更新。"
                  }
                },
                {
                  "id": "ml-08-08-03",
                  "type": "s",
                  "prompt": "要训练强化学习模型，我们需要什么？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-08",
                  "source": [
                    "教师PPT 第08章 52页",
                    "软更新与策略评价",
                    "译自微软《人工智能入门》（MIT）"
                  ],
                  "explanation": "强化学习靠交互取得经验，所以要有一个能反复交互的环境。课件的温控仿真就是这样的环境。",
                  "version": 1,
                  "options": [
                    "仿真环境",
                    "有标签的数据集",
                    "无标签的数据集"
                  ],
                  "answer": 0,
                  "provenance": {
                    "set": "AIFB",
                    "name": "微软《人工智能入门》",
                    "licence": "MIT",
                    "item": "Lesson 22B Reinforcement Learning 课前测验第 1 题",
                    "url": "https://github.com/microsoft/AI-For-Beginners/blob/main/etc/quiz-src/questions-en.txt",
                    "original": "To train RL model, we need",
                    "options": [
                      "Simulation environment",
                      "Labeled dataset",
                      "Unlabeled dataset"
                    ],
                    "key": "A",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-08-04",
                  "type": "s",
                  "prompt": "用什么工具可以推演一局游戏里各种可能的状态？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-08",
                  "source": [
                    "教师PPT 第08章 51–52页",
                    "软更新与策略评价",
                    "译自微软《机器学习入门》（MIT）"
                  ],
                  "explanation": "仿真能让规则从同一初温出发、遇到相同的外部信号，反复比较。",
                  "version": 1,
                  "options": [
                    "猜和试",
                    "仿真环境",
                    "状态转移测试"
                  ],
                  "answer": 1,
                  "provenance": {
                    "set": "MLFB",
                    "name": "微软《机器学习入门》",
                    "licence": "MIT",
                    "item": "Reinforcement 2 课前测验第 3 题",
                    "url": "https://github.com/microsoft/ML-For-Beginners/blob/main/quiz-app/src/assets/translations/en.json",
                    "original": "What tool can we use to play out different scenarios of potential states in a game?",
                    "options": [
                      "guess and check",
                      "simulation environments",
                      "state transition testing"
                    ],
                    "key": "B",
                    "edit": "译"
                  }
                },
                {
                  "id": "ml-08-08-05",
                  "type": "s",
                  "prompt": "从同一估计出发，目标固定，学习率0.1与0.5哪个对单次异常目标更敏感？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-08",
                  "source": [
                    "教师PPT 第08章 50–54页",
                    "软更新与策略评价",
                    "MIT 6.036 · 作业 10 · 第 2.1 题"
                  ],
                  "explanation": "步长越大，这次观测的影响越大。",
                  "version": 2,
                  "options": [
                    "敏感程度相同",
                    "0.1",
                    "0.5"
                  ],
                  "answer": 2,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 2.1 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "价值估计的渐进更新",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "实现一次Q值更新。"
                  }
                },
                {
                  "id": "ml-08-08-06",
                  "type": "s",
                  "prompt": "比较两种学习算法时，一种每次都从最有利状态起步，另一种随机起步。为什么不能直接比胜率？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-08",
                  "source": [
                    "教师PPT 第08章 50–54页",
                    "软更新与策略评价",
                    "MIT 6.036 · 作业 10 · 第 4 题"
                  ],
                  "explanation": "策略和初始状态两个因素都变了。",
                  "version": 2,
                  "options": [
                    "胜率只能评价分类模型",
                    "起点差异也会改变胜率",
                    "起点对回报没有影响"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 4 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "策略的仿真比较",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用仿真比较不同学习设置下的决策表现。"
                  }
                },
                {
                  "id": "ml-08-08-07",
                  "type": "s",
                  "prompt": "只展示一次成功的对局能证明某种策略更稳定吗？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-08",
                  "source": [
                    "教师PPT 第08章 50–54页",
                    "软更新与策略评价",
                    "MIT 6.036 · 作业 10 · 第 4 题"
                  ],
                  "explanation": "单局成绩可能受随机转移影响。",
                  "version": 2,
                  "options": [
                    "不能，应在相同条件下重复并报告波动",
                    "能，成功一次就足够"
                  ],
                  "answer": 0,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 4 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "策略的仿真比较",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用仿真比较不同学习设置下的决策表现。"
                  }
                },
                {
                  "id": "ml-08-08-08",
                  "type": "s",
                  "prompt": "若两种方案的平均回报相同，哪项记录能帮助判断哪种更稳定？",
                  "chapter": "08",
                  "course": "ml",
                  "unit": "ml-08-08",
                  "source": [
                    "教师PPT 第08章 50–54页",
                    "软更新与策略评价",
                    "MIT 6.036 · 作业 10 · 第 4 题"
                  ],
                  "explanation": "均值相同不等于波动相同。",
                  "version": 2,
                  "options": [
                    "训练用的轮数",
                    "多次独立对局的回报分布",
                    "最后一局的回报"
                  ],
                  "answer": 1,
                  "reference": {
                    "set": "MIT6036",
                    "name": "MIT 6.036",
                    "item": "作业 10 · 第 4 题",
                    "url": "https://github.com/stevenbooke/MIT-OCW-6.036/blob/c7cbdd54eef9e5961115f0063b1cb368f245b2f5/hw10/MIT_6_036_HW10_Colab_Notebook.ipynb",
                    "topic": "策略的仿真比较",
                    "credit": "2019 春季课程。链接指向 GitHub 学习者存档，非官方答案。",
                    "task": "用仿真比较不同学习设置下的决策表现。"
                  }
                }
              ]
            }
          ],
          "enabled": true
        }
      ]
    },
    {
      "id": "python",
      "title": "Python 基础",
      "description": "待开课",
      "enabled": false,
      "chapters": []
    },
    {
      "id": "math",
      "title": "机器学习数学基础",
      "description": "待开课",
      "enabled": false,
      "chapters": []
    }
  ]
};
