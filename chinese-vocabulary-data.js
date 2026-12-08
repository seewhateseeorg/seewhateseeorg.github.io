'use strict';

// One word belongs to one topic. The displayed total is computed from these entries.
const vocabularyTopics = [
  {id:'family', icon:'🏠', title:'家人和家里', words:`
    爸爸 妈妈 爷爷 奶奶 哥哥 姐姐 弟弟 妹妹 家人 客厅 卧室 厨房 浴室 阳台 沙发 床铺 枕头 被子 台灯 钥匙`},
  {id:'body', icon:'👋', title:'身体和洗漱', words:`
    头发 眼睛 耳朵 鼻子 嘴巴 牙齿 脸蛋 手指 手掌 胳膊 膝盖 脚趾 刷牙 洗脸 洗手 洗澡 梳头 毛巾 牙刷 肥皂`},
  {id:'food', icon:'🍎', title:'吃饭和点心', words:`
    米饭 面条 面包 馒头 鸡蛋 牛奶 豆浆 清水 苹果 香蕉 西瓜 草莓 葡萄 胡萝卜 土豆 玉米 饼干 酸奶 勺子 筷子`},
  {id:'school', icon:'🏫', title:'幼儿园和学校', words:`
    老师 同桌 同学 小朋友 教室 操场 校门 书包 彩笔 铅笔 橡皮 尺子 黑板 作业 早上好 举手 排队 上课 下课 放学`},
  {id:'books', icon:'📚', title:'图书角', words:`
    图书馆 图书角 图画书 故事书 书架 封面 书页 插图 书签 书名 故事 童话 借书 还书 看书 读书 翻页 找书 书桌 读完`},
  {id:'shopping', icon:'🛒', title:'出门购物', words:`
    购物 超市 商店 店员 货架 购物车 购物篮 价钱 收银台 零钱 纸袋 小票 试穿 挑选 付款 找零 买东西 买苹果 装袋 称重`},
  {id:'toys', icon:'🧸', title:'玩具和收拾', words:`
    玩具 积木 小汽车 玩偶 拼图 皮球 风车 木马 火车模型 玩具盒 搭积木 收玩具 整理 放回 拿出 找到 倒下 搭桥 高塔 轮子`},
  {id:'sea', icon:'🌊', title:'看海和沙滩', words:`
    大海 海浪 海边 沙滩 沙子 贝壳 海鸥 海星 螃蟹 小船 灯塔 小桶 小铲子 沙堡 遮阳伞 太阳帽 玩沙子 看海 踩水 捡贝壳`},
  {id:'fishing', icon:'🎣', title:'钓鱼和湖边', words:`
    钓鱼 鱼竿 鱼饵 鱼线 浮漂 鱼钩 小鱼 大鱼 湖边 池塘 水面 水草 石头 岸边 柳树 露营 草地 等一等 收线 放生`},
  {id:'craft', icon:'🎨', title:'画画和手工', words:`
    手工 彩纸 剪刀 胶水 胶带 画笔 颜料 画纸 贴纸 纸船 纸飞机 生日卡 画画 涂色 剪纸 折纸 做手工 描线 圆圈 三角形`},
  {id:'play', icon:'⚽', title:'运动和户外玩耍', words:`
    跑步 跳绳 踢球 拍球 投球 接球 摆手 拍手 转圈 散步 跳远 爬山 滑梯 秋千 跷跷板 沙坑 游乐场 赛跑 平衡木 热身`},
  {id:'travel', icon:'🚌', title:'出门和交通', words:`
    汽车 公交车 火车 地铁 飞机 轮船 自行车 滑板车 车站 停车场 车票 红绿灯 斑马线 马路 人行道 上车 下车 过马路 出发 到达`},
  {id:'weather', icon:'☁️', title:'天气和穿衣', words:`
    太阳 月亮 星星 白云 彩虹 晴天 阴天 刮风 下雨 下雪 雨伞 雨鞋 雨衣 外套 毛衣 袜子 围巾 手套 短裤 裙子`},
  {id:'animals', icon:'🐾', title:'小动物', words:`
    小猫 小狗 小鸟 小兔 小鸡 小鸭 小羊 小马 小牛 青蛙 乌龟 蝴蝶 蜜蜂 蜗牛 蚂蚁 熊猫 斑马 长颈鹿 袋鼠 企鹅`},
  {id:'feelings', icon:'💬', title:'心情和礼貌', words:`
    开心 难过 生气 害怕 紧张 着急 放心 惊喜 喜欢 谢谢 对不起 没关系 不客气 请问 再见 帮忙 分享 轮流 再说一遍 一起玩`}
].map(topic => ({...topic, words:topic.words.trim().split(/\s+/)}));

const vocabularyCount = new Set(vocabularyTopics.flatMap(topic => topic.words)).size;
