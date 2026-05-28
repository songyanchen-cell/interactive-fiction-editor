import type { Project, Chapter, ChapterNode, Material, Variable, Version } from '@/types';
import { nanoid } from 'nanoid';

// 创建示例变量
export const sampleVariables: Variable[] = [
  { id: 'var_1', name: 'playerName', type: 'string', defaultValue: '勇者', description: '玩家角色名称', category: '角色' },
  { id: 'var_2', name: 'health', type: 'number', defaultValue: 100, description: '生命值', category: '属性' },
  { id: 'var_3', name: 'mana', type: 'number', defaultValue: 50, description: '魔法值', category: '属性' },
  { id: 'var_4', name: 'gold', type: 'number', defaultValue: 0, description: '金币', category: '物品' },
  { id: 'var_5', name: 'hasSword', type: 'boolean', defaultValue: false, description: '是否拥有剑', category: '物品' },
  { id: 'var_6', name: 'reputation', type: 'number', defaultValue: 0, description: '声望值', category: '属性' },
];

// 创建示例节点
export const createSampleNodes = (): ChapterNode[] => [
  {
    id: 'node_start',
    type: 'start',
    title: '开始',
    content: '你站在一座古老的城堡前，夕阳的余晖洒在斑驳的石墙上。风从北方吹来，带着一丝神秘的气息。',
    position: { x: 400, y: 50 },
    choices: [
      { id: 'choice_1', text: '进入城堡', targetNodeId: 'node_castle_entrance' },
      { id: 'choice_2', text: '绕到后门', targetNodeId: 'node_back_door' },
    ],
  },
  {
    id: 'node_castle_entrance',
    type: 'scene',
    title: '城堡大门',
    content: '大门紧闭，一位身穿铠甲的守卫拦住了你的去路。「站住！报上名来！」守卫厉声喝道。',
    position: { x: 400, y: 250 },
    choices: [
      { id: 'choice_3', text: '我是来寻找失落宝藏的冒险者', targetNodeId: 'node_guard_response' },
      { id: 'choice_4', text: '（拔剑威胁）让开！', targetNodeId: 'node_combat', condition: { variableId: 'var_5', operator: 'eq', value: true } },
      { id: 'choice_5', text: '悄悄离开', targetNodeId: 'node_leave' },
    ],
  },
  {
    id: 'node_back_door',
    type: 'scene',
    title: '城堡后门',
    content: '你发现一扇半开的后门，里面传来微弱的光亮。这里似乎没有守卫。',
    position: { x: 700, y: 250 },
    choices: [
      { id: 'choice_6', text: '悄悄潜入', targetNodeId: 'node_sneak' },
      { id: 'choice_7', text: '敲敲门', targetNodeId: 'node_knock' },
    ],
  },
  {
    id: 'node_guard_response',
    type: 'condition',
    title: '守卫的回应',
    content: '守卫上下打量着你...',
    condition: { variableId: 'var_6', operator: 'gte', value: 10 },
    position: { x: 250, y: 450 },
    choices: [
      { id: 'choice_8', text: '通过', targetNodeId: 'node_enter_castle' },
      { id: 'choice_9', text: '被拒绝', targetNodeId: 'node_rejected' },
    ],
  },
  {
    id: 'node_combat',
    type: 'scene',
    title: '战斗',
    content: '你拔出剑，守卫大吃一惊，双方陷入激战！',
    position: { x: 550, y: 450 },
    choices: [
      { id: 'choice_10', text: '继续战斗', targetNodeId: 'node_victory' },
      { id: 'choice_11', text: '逃跑', targetNodeId: 'node_escape' },
    ],
    variables: [{ variableId: 'var_2', operation: 'sub', value: 20 }],
  },
  {
    id: 'node_enter_castle',
    type: 'scene',
    title: '城堡大厅',
    content: '你成功进入了城堡。宏伟的大厅里摆满了珍贵的艺术品，空气中弥漫着古老的气息。',
    position: { x: 150, y: 650 },
    choices: [
      { id: 'choice_12', text: '探索大厅', targetNodeId: 'node_treasure' },
      { id: 'choice_13', text: '上楼梯', targetNodeId: 'node_upstairs' },
    ],
  },
  {
    id: 'node_treasure',
    type: 'scene',
    title: '发现宝藏',
    content: '在一幅油画后面，你发现了一个隐藏的密室，里面堆满了金银珠宝！',
    position: { x: 100, y: 850 },
    choices: [
      { id: 'choice_14', text: '带走宝藏', targetNodeId: 'node_rich_ending', variables: [{ variableId: 'var_4', operation: 'add', value: 1000 }] },
    ],
  },
  {
    id: 'node_upstairs',
    type: 'scene',
    title: '楼上走廊',
    content: '昏暗的走廊尽头有一扇神秘的石门，上面刻满了古老的符文。',
    position: { x: 300, y: 850 },
    choices: [
      { id: 'choice_15', text: '推开石门', targetNodeId: 'node_mystery' },
    ],
  },
  {
    id: 'node_mystery',
    type: 'scene',
    title: '神秘房间',
    content: '房间里坐着一位白发老者，他抬起头看着你：「终于有人来了...我已经等了太久。」',
    position: { x: 350, y: 1050 },
    choices: [
      { id: 'choice_16', text: '询问老者的身份', targetNodeId: 'node_wisdom_ending' },
    ],
  },
  {
    id: 'node_sneak',
    type: 'scene',
    title: '潜入成功',
    content: '你成功潜入城堡，发现自己在一个储藏室里。',
    position: { x: 800, y: 450 },
    choices: [
      { id: 'choice_17', text: '继续探索', targetNodeId: 'node_kitchen' },
    ],
  },
  {
    id: 'node_kitchen',
    type: 'scene',
    title: '厨房',
    content: '厨房里飘来诱人的香味，你看到了一把挂在墙上的精美匕首。',
    position: { x: 900, y: 650 },
    choices: [
      { id: 'choice_18', text: '拿走匕首', targetNodeId: 'node_armed', variables: [{ variableId: 'var_5', operation: 'set', value: true }] },
      { id: 'choice_19', text: '离开', targetNodeId: 'node_hallway' },
    ],
  },
  {
    id: 'node_armed',
    type: 'scene',
    title: '获得武器',
    content: '你现在有了武器，感觉更有信心了。',
    position: { x: 900, y: 850 },
    choices: [
      { id: 'choice_20', text: '返回大厅', targetNodeId: 'node_enter_castle' },
    ],
  },
  {
    id: 'node_hallway',
    type: 'scene',
    title: '走廊',
    content: '走廊尽头传来了脚步声...',
    position: { x: 1100, y: 850 },
    choices: [
      { id: 'choice_21', text: '躲起来', targetNodeId: 'node_hide' },
      { id: 'choice_22', text: '正面迎击', targetNodeId: 'node_combat' },
    ],
  },
  {
    id: 'node_rich_ending',
    type: 'end',
    title: '富裕结局',
    content: '你带着满袋的财宝离开了城堡，从此过上了富足的生活。你的冒险故事成为了酒馆里流传的传奇。',
    position: { x: 50, y: 1050 },
  },
  {
    id: 'node_wisdom_ending',
    type: 'end',
    title: '智慧结局',
    content: '老者传授给你古老的智慧和强大的魔法。你成为了新一代的守护者，保护着这座城堡和它的秘密。',
    position: { x: 350, y: 1250 },
  },
  {
    id: 'node_leave',
    type: 'end',
    title: '离开',
    content: '你决定放弃这次冒险，转身离开。有时候，明智的选择比盲目的勇气更重要。',
    position: { x: 500, y: 450 },
  },
  {
    id: 'node_rejected',
    type: 'scene',
    title: '被拒绝',
    content: '「你的名声还不够响亮，」守卫摇头道，「等你有了足够的声望再来吧。」',
    position: { x: 250, y: 650 },
    choices: [
      { id: 'choice_23', text: '黯然离开', targetNodeId: 'node_leave' },
    ],
  },
  {
    id: 'node_victory',
    type: 'scene',
    title: '胜利',
    content: '你击败了守卫，但更多的脚步声正在靠近...',
    position: { x: 550, y: 650 },
    choices: [
      { id: 'choice_24', text: '逃入城堡', targetNodeId: 'node_enter_castle' },
    ],
  },
  {
    id: 'node_escape',
    type: 'end',
    title: '逃跑',
    content: '你成功逃脱了，但这次冒险空手而归。',
    position: { x: 700, y: 650 },
  },
  {
    id: 'node_hide',
    type: 'scene',
    title: '躲藏',
    content: '你躲在一个大花瓶后面，屏住呼吸...巡逻的守卫走过去了，没有发现你。',
    position: { x: 1100, y: 1050 },
    choices: [
      { id: 'choice_25', text: '继续潜行', targetNodeId: 'node_sneak_success' },
    ],
  },
  {
    id: 'node_sneak_success',
    type: 'end',
    title: '潜行大师',
    content: '凭借出色的潜行技巧，你发现了城堡的所有秘密并成功逃离，没有触发任何警报。',
    position: { x: 1100, y: 1250 },
  },
  {
    id: 'node_knock',
    type: 'scene',
    title: '敲门',
    content: '你敲了敲门，一位老妇人打开了门。「哦，孩子，你是来讨碗水喝的吗？」',
    position: { x: 650, y: 450 },
    choices: [
      { id: 'choice_26', text: '接受帮助', targetNodeId: 'node_kind_ending', variables: [{ variableId: 'var_2', operation: 'add', value: 10 }] },
    ],
  },
  {
    id: 'node_kind_ending',
    type: 'end',
    title: '善意结局',
    content: '老妇人不仅给了你水和食物，还告诉你一个秘密通道。善良总会得到回报。',
    position: { x: 650, y: 650 },
  },
];

// 创建示例连接线
export const createSampleEdges = () => [
  { id: 'edge_1', source: 'node_start', target: 'node_castle_entrance' },
  { id: 'edge_2', source: 'node_start', target: 'node_back_door' },
  { id: 'edge_3', source: 'node_castle_entrance', target: 'node_guard_response' },
  { id: 'edge_4', source: 'node_castle_entrance', target: 'node_combat' },
  { id: 'edge_5', source: 'node_castle_entrance', target: 'node_leave' },
  { id: 'edge_6', source: 'node_back_door', target: 'node_sneak' },
  { id: 'edge_7', source: 'node_back_door', target: 'node_knock' },
  { id: 'edge_8', source: 'node_guard_response', target: 'node_enter_castle' },
  { id: 'edge_9', source: 'node_guard_response', target: 'node_rejected' },
  { id: 'edge_10', source: 'node_combat', target: 'node_victory' },
  { id: 'edge_11', source: 'node_combat', target: 'node_escape' },
  { id: 'edge_12', source: 'node_enter_castle', target: 'node_treasure' },
  { id: 'edge_13', source: 'node_enter_castle', target: 'node_upstairs' },
  { id: 'edge_14', source: 'node_treasure', target: 'node_rich_ending' },
  { id: 'edge_15', source: 'node_upstairs', target: 'node_mystery' },
  { id: 'edge_16', source: 'node_mystery', target: 'node_wisdom_ending' },
  { id: 'edge_17', source: 'node_sneak', target: 'node_kitchen' },
  { id: 'edge_18', source: 'node_kitchen', target: 'node_armed' },
  { id: 'edge_19', source: 'node_kitchen', target: 'node_hallway' },
  { id: 'edge_20', source: 'node_armed', target: 'node_enter_castle' },
  { id: 'edge_21', source: 'node_hallway', target: 'node_hide' },
  { id: 'edge_22', source: 'node_hallway', target: 'node_combat' },
  { id: 'edge_23', source: 'node_hide', target: 'node_sneak_success' },
  { id: 'edge_24', source: 'node_rejected', target: 'node_leave' },
  { id: 'edge_25', source: 'node_victory', target: 'node_enter_castle' },
  { id: 'edge_26', source: 'node_knock', target: 'node_kind_ending' },
];

// 创建示例素材
export const sampleMaterials: Material[] = [
  {
    id: 'mat_1',
    name: '主角设定',
    type: 'character',
    content: '一位年轻的冒险者，怀揣着对未知世界的好奇和探索欲望。虽然经验不足，但勇气可嘉。',
    tags: ['角色', '主角'],
    createdAt: Date.now() - 86400000 * 7,
    updatedAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'mat_2',
    name: '城堡守卫',
    type: 'character',
    content: '身穿重甲的资深守卫，对城堡忠心耿耿。虽然外表严厉，但内心正直。',
    tags: ['角色', 'NPC'],
    createdAt: Date.now() - 86400000 * 6,
    updatedAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'mat_3',
    name: '神秘老者',
    type: 'character',
    content: '白发苍苍的古老魔法师，在城堡中隐居多年。掌握着失传的古老魔法。',
    tags: ['角色', 'NPC', '关键人物'],
    createdAt: Date.now() - 86400000 * 5,
    updatedAt: Date.now() - 86400000,
  },
  {
    id: 'mat_4',
    name: '传说之剑',
    type: 'item',
    content: '一把散发着微光的古老长剑，剑身上刻有神秘的符文。据说是古代英雄的佩剑。',
    tags: ['武器', '传说物品'],
    createdAt: Date.now() - 86400000 * 4,
    updatedAt: Date.now() - 86400000,
  },
  {
    id: 'mat_5',
    name: '古老城堡',
    type: 'location',
    content: '矗立在荒野中的古老城堡，有着数百年的历史。传说这里隐藏着巨大的宝藏和古老的秘密。',
    tags: ['场景', '主要地点'],
    createdAt: Date.now() - 86400000 * 7,
    updatedAt: Date.now(),
  },
  {
    id: 'mat_6',
    name: '剧情大纲',
    type: 'note',
    content: '故事主线：主角探索城堡 -> 遇到守卫/潜入 -> 发现宝藏或遇到老者 -> 不同结局分支。\n\n需要添加更多支线任务和隐藏要素。',
    tags: ['笔记', '剧情'],
    createdAt: Date.now() - 86400000 * 3,
    updatedAt: Date.now() - 3600000,
  },
];

// 创建示例章节
export const createSampleChapter = (): Chapter => ({
  id: nanoid(),
  title: '第一章：古老城堡的秘密',
  description: '冒险者来到了传说中的古老城堡，等待他的是宝藏还是危险？',
  nodes: createSampleNodes(),
  edges: createSampleEdges(),
  startNodeId: 'node_start',
  variables: sampleVariables,
  createdAt: Date.now(),
  updatedAt: Date.now(),
});

// 创建示例版本历史
export const createSampleVersions = (chapter: Chapter): Version[] => [
  {
    id: nanoid(),
    chapterId: chapter.id,
    name: '初稿',
    description: '初始版本，包含基本剧情框架',
    data: { ...chapter, nodes: chapter.nodes.slice(0, 5) },
    createdAt: Date.now() - 86400000 * 7,
  },
  {
    id: nanoid(),
    chapterId: chapter.id,
    name: '添加分支',
    description: '增加了后门潜入分支',
    data: { ...chapter, nodes: chapter.nodes.slice(0, 10) },
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: nanoid(),
    chapterId: chapter.id,
    name: '完整版',
    description: '所有结局分支完成',
    data: chapter,
    createdAt: Date.now() - 86400000 * 2,
  },
];

// 创建示例项目
export const createSampleProject = (): Project => {
  const chapter = createSampleChapter();
  return {
    id: nanoid(),
    name: '失落的宝藏',
    description: '一个关于冒险、选择和命运的经典互动小说',
    chapters: [chapter],
    materials: sampleMaterials,
    versions: createSampleVersions(chapter),
    settings: {
      autoSave: true,
      autoSaveInterval: 30000,
      defaultNodeSpacing: 200,
      theme: 'light',
    },
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
};
