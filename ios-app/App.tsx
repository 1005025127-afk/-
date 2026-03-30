import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Screen = 'home' | 'loading' | 'report' | 'history' | 'compare' | 'poster' | 'export';
type Platform = '抖音' | '小红书';

type ReportData = {
  accountName: string;
  platform: Platform;
  coreSummary: string;
  profile: string[];
  viralPatterns: string[];
  strategy: string[];
  actions: string[];
};

const REPORTS: Record<Platform, ReportData> = {
  抖音: {
    accountName: '@增长笔记By阿青',
    platform: '抖音',
    coreSummary: '这个账号的核心增长来自高频更新和强互动问题，评论区本身就在推动下一轮内容增长。',
    profile: [
      '定位：面向创作者和小团队的增长拆解账号',
      '内容方向：选题复盘、结构拆解、评论驱动增长',
      '更新节奏：高频日更，栏目感明显',
      '互动表现：评论强于点赞，讨论密度高',
    ],
    viralPatterns: [
      '开头先抛一个让人想反驳的问题',
      '标题更偏“为什么”和“别再这样做”',
      '内容里不断留可评论的争议点',
      '高表现内容会被反复做成系列',
    ],
    strategy: [
      '不是单条内容爆，而是靠连续更新抢心智',
      '通过评论区问题反向生成新内容',
      '让用户参与判断，从旁观变成讨论者',
      '稳定栏目感提升复访率',
    ],
    actions: [
      '先固定一个内容栏目，连续发 7 天',
      '每条都留一个值得评论的问题',
      '把评论里的高频问题直接做成下一条',
    ],
  },
  小红书: {
    accountName: '@慢慢做内容',
    platform: '小红书',
    coreSummary: '这个账号的增长核心来自高共鸣问题切入和低门槛可执行建议，适合新手照着做。',
    profile: [
      '定位：新手友好型内容成长账号',
      '内容方向：避坑、模板、执行清单',
      '更新节奏：稳定更新，封面统一',
      '互动表现：收藏明显高于点赞',
    ],
    viralPatterns: [
      '封面先给结论，再给步骤',
      '标题偏结果导向，比如“照着发就行”',
      '内容结构短平快，降低理解门槛',
      '高收藏内容大多是模板和清单',
    ],
    strategy: [
      '把复杂问题压缩成可执行动作',
      '用统一封面和排版建立识别度',
      '优先服务想立刻照做的人',
      '靠模板化内容提升保存和复看',
    ],
    actions: [
      '先做一个固定模板栏目',
      '每条内容结尾给一个直接动作',
      '减少空泛表达，多给步骤和示例',
    ],
  },
};

const HISTORY = [
  { accountName: '@美妆实验室Luna', platform: '小红书' as Platform, time: '2026.03.22 21:18' },
  { accountName: '@增长笔记By阿青', platform: '抖音' as Platform, time: '2026.03.20 19:42' },
  { accountName: '@通勤穿搭研究所', platform: '小红书' as Platform, time: '2026.03.18 20:05' },
];

const LOADING_STEPS = ['识别账号', '抓取内容', '拆解结构', '生成结论'];

function guessPlatform(value: string): Platform {
  const text = value.toLowerCase();
  return text.includes('抖音') ? '抖音' : '小红书';
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [inputValue, setInputValue] = useState('');
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedReport, setSelectedReport] = useState<ReportData>(REPORTS.小红书);

  useEffect(() => {
    if (screen !== 'loading') return;

    const timers = [
      setTimeout(() => setStepIndex(1), 450),
      setTimeout(() => setStepIndex(2), 900),
      setTimeout(() => setStepIndex(3), 1350),
      setTimeout(() => setScreen('report'), 1800),
    ];

    return () => timers.forEach(clearTimeout);
  }, [screen]);

  const startAnalysis = (value?: string) => {
    const next = (value ?? inputValue).trim();
    const platform = guessPlatform(next);
    setInputValue(next);
    setSelectedReport(REPORTS[platform]);
    setStepIndex(0);
    setScreen('loading');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      {screen === 'home' ? (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.heroGlow} />
          <Text style={styles.title}>输入一个抖音或小红书账号，快速生成竞品分析结论</Text>
          <Text style={styles.subtitle}>
            不只看粉丝和互动，还直接告诉你这个账号的内容策略、爆款规律和可借鉴方向。
          </Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>开始竞品分析</Text>
            <TextInput
              value={inputValue}
              onChangeText={setInputValue}
              placeholder="支持输入账号主页链接、账号名或昵称"
              placeholderTextColor="#A195AE"
              style={styles.input}
            />

            <View style={styles.tagRow}>
              <View style={[styles.tag, { backgroundColor: '#F4D6E3' }]}>
                <Text style={styles.tagText}>抖音</Text>
              </View>
              <View style={[styles.tag, { backgroundColor: '#E8DFF9' }]}>
                <Text style={styles.tagText}>小红书</Text>
              </View>
            </View>

            <Pressable style={styles.primaryButton} onPress={() => startAnalysis()}>
              <Text style={styles.primaryButtonText}>开始分析</Text>
            </Pressable>
          </View>

          <View style={styles.infoPanel}>
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>示例账号</Text>
              <Pressable onPress={() => startAnalysis('小红书 @慢慢做内容')}>
                <Text style={styles.infoLine}>小红书 @慢慢做内容</Text>
              </Pressable>
              <Pressable onPress={() => startAnalysis('抖音 @增长笔记By阿青')}>
                <Text style={styles.infoLine}>抖音 @增长笔记By阿青</Text>
              </Pressable>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>你会拿到什么</Text>
              <Text style={styles.infoLine}>• 账号全景画像</Text>
              <Text style={styles.infoLine}>• 爆款规律拆解</Text>
              <Text style={styles.infoLine}>• 策略解读和行动建议</Text>
            </View>
          </View>

          <Pressable style={styles.secondaryEntry} onPress={() => setScreen('history')}>
            <Text style={styles.secondaryEntryText}>查看历史分析记录</Text>
          </Pressable>
        </ScrollView>
      ) : null}

      {screen === 'loading' ? (
        <View style={styles.loadingWrap}>
          <Text style={styles.loadingTitle}>正在分析账号</Text>
          <Text style={styles.loadingSubTitle}>系统正在生成你的竞品分析结果</Text>

          <View style={styles.loadingCard}>
            <Text style={styles.progressNumber}>{[24, 51, 78, 100][stepIndex]}%</Text>
            <Text style={styles.progressHint}>{LOADING_STEPS[stepIndex]}</Text>

            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${[24, 51, 78, 100][stepIndex]}%` }]} />
            </View>

            <View style={styles.stepList}>
              {LOADING_STEPS.map((step, index) => (
                <View key={step} style={styles.stepRow}>
                  <View style={[styles.stepDot, index <= stepIndex && styles.stepDotActive]} />
                  <Text style={[styles.stepText, index <= stepIndex && styles.stepTextActive]}>{step}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      ) : null}

      {screen === 'report' ? (
        <View style={styles.pageWrap}>
          <ScrollView
            contentContainerStyle={[styles.scrollContent, styles.scrollContentWithFooter]}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.accountCard}>
              <Text style={styles.accountName}>{selectedReport.accountName}</Text>
              <View style={[styles.tag, styles.platformBadge]}>
                <Text style={styles.tagText}>{selectedReport.platform}</Text>
              </View>
            </View>

            <View style={[styles.card, styles.summaryCard]}>
              <Text style={styles.summaryLabel}>核心结论</Text>
              <Text style={styles.summaryText}>{selectedReport.coreSummary}</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>账号全景画像</Text>
              {selectedReport.profile.map((line) => (
                <Text key={line} style={styles.listLine}>{line}</Text>
              ))}
            </View>

            <View style={styles.doubleRow}>
              <View style={[styles.card, styles.halfCard]}>
                <Text style={styles.cardTitleSmall}>爆款规律</Text>
                {selectedReport.viralPatterns.map((line) => (
                  <Text key={line} style={styles.listLineSmall}>• {line}</Text>
                ))}
              </View>

              <View style={[styles.card, styles.halfCard]}>
                <Text style={styles.cardTitleSmall}>策略解读</Text>
                {selectedReport.strategy.map((line) => (
                  <Text key={line} style={styles.listLineSmall}>• {line}</Text>
                ))}
              </View>
            </View>

            <View style={[styles.card, styles.summaryCard]}>
              <Text style={styles.cardTitle}>行动建议</Text>
              {selectedReport.actions.map((line, index) => (
                <Text key={line} style={styles.listLine}>{index + 1}. {line}</Text>
              ))}
            </View>
          </ScrollView>

          <View style={styles.bottomBar}>
            <Pressable style={styles.lightButton} onPress={() => setScreen('home')}>
              <Text style={styles.lightButtonText}>上一页</Text>
            </Pressable>
            <Pressable style={styles.primaryButtonSmall} onPress={() => setScreen('history')}>
              <Text style={styles.primaryButtonText}>下一页</Text>
            </Pressable>
          </View>
        </View>
      ) : null}

      {screen === 'history' ? (
        <View style={styles.pageWrap}>
          <ScrollView
            contentContainerStyle={[styles.scrollContent, styles.scrollContentWithFooter]}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.titleSmall}>历史记录</Text>
            <Text style={styles.subtitleSmall}>快速回到过往分析结果</Text>

            {HISTORY.map((item) => (
              <Pressable
                key={`${item.accountName}-${item.time}`}
                style={styles.historyCard}
                onPress={() => {
                  setSelectedReport(REPORTS[item.platform]);
                  setScreen('report');
                }}
              >
                <Text style={styles.historyName}>{item.accountName}</Text>
                <View style={styles.historyMetaRow}>
                  <View style={[styles.tag, item.platform === '抖音' ? styles.dyTag : styles.xhsTag]}>
                    <Text style={styles.tagText}>{item.platform}</Text>
                  </View>
                  <Text style={styles.historyTime}>{item.time}</Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.bottomBar}>
            <Pressable style={styles.lightButton} onPress={() => setScreen('report')}>
              <Text style={styles.lightButtonText}>上一页</Text>
            </Pressable>
            <Pressable style={styles.primaryButtonSmall} onPress={() => setScreen('compare')}>
              <Text style={styles.primaryButtonText}>下一页</Text>
            </Pressable>
          </View>
        </View>
      ) : null}

      {screen === 'compare' ? (
        <View style={styles.pageWrap}>
          <ScrollView
            contentContainerStyle={[styles.scrollContent, styles.scrollContentWithFooter]}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.titleSmall}>多账号对比</Text>
            <Text style={styles.subtitleSmall}>快速看懂差异，找到更清晰的对标对象</Text>

            <View style={styles.card}>
              <Text style={styles.cardTitleSmall}>当前对比账号</Text>
              <View style={styles.compareAccountRow}>
                <View style={[styles.compareMiniCard, { backgroundColor: '#F7DDE8' }]}>
                  <Text style={styles.compareMiniText}>@美妆实验室{'\n'}小红书</Text>
                </View>
                <View style={[styles.compareMiniCard, { backgroundColor: '#E7F4F2' }]}>
                  <Text style={styles.compareMiniText}>@增长笔记{'\n'}抖音</Text>
                </View>
                <View style={[styles.compareMiniCard, { backgroundColor: '#EAE8FB' }]}>
                  <Text style={styles.compareMiniText}>@开店增长{'\n'}抖音</Text>
                </View>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>核心差异速览</Text>
              <Text style={styles.compareLine}>内容方向  A 护肤避坑  |  B 增长拆解  |  C 变现实操</Text>
              <View style={styles.compareBarTrack}>
                <View style={[styles.compareBar, { width: '34%', backgroundColor: '#E6A8C8' }]} />
                <View style={[styles.compareBar, { width: '28%', backgroundColor: '#9ED3C8' }]} />
                <View style={[styles.compareBar, { width: '24%', backgroundColor: '#B7B4EA' }]} />
              </View>
              <Text style={styles.compareLine}>更新节奏  A 每日1更  |  B 每日2更  |  C 隔日1更</Text>
              <Text style={styles.compareLine}>互动表现  A 收藏强  |  B 评论强  |  C 转化强</Text>
              <Text style={styles.compareStrong}>爆款占比  A 32%  |  B 41%  |  C 27%</Text>
              <View style={styles.compareTip}>
                <Text style={styles.compareTipText}>差异最明显：B 在“更新密度 + 评论互动”领先</Text>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>策略差异解读</Text>
              <Text style={styles.listLine}>定位差异：A 更偏信任建立，B 更偏信息密度，C 更偏结果导向。</Text>
              <Text style={styles.listLine}>选题打法：A 擅长避坑对比，B 擅长结构化拆解，C 擅长场景化成交话术。</Text>
              <Text style={styles.listLine}>爆款驱动：B 更依赖高频更新与评论讨论，A/C 更依赖收藏与转化闭环。</Text>
            </View>

            <View style={[styles.card, styles.summaryCard]}>
              <Text style={styles.cardTitle}>推荐结论</Text>
              <Text style={styles.listLine}>增长对标：优先参考账号 B（更新密度高，互动讨论强）</Text>
              <Text style={styles.listLine}>风格参考：优先参考账号 A（表达稳定，收藏反馈更好）</Text>
              <Text style={styles.listLine}>变现研究：优先参考账号 C（转化链路完整，成交导向明确）</Text>
            </View>
          </ScrollView>

          <View style={styles.bottomBar}>
            <Pressable style={styles.lightButton} onPress={() => setScreen('history')}>
              <Text style={styles.lightButtonText}>上一页</Text>
            </Pressable>
            <Pressable style={styles.primaryButtonSmall} onPress={() => setScreen('poster')}>
              <Text style={styles.primaryButtonText}>下一页</Text>
            </Pressable>
          </View>
        </View>
      ) : null}

      {screen === 'poster' ? (
        <View style={styles.pageWrap}>
          <ScrollView
            contentContainerStyle={[styles.scrollContent, styles.scrollContentWithFooter]}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.titleSmall}>分享海报</Text>
            <Text style={styles.subtitleSmall}>一键生成高可读海报，分享你的 AI 竞品洞察</Text>

            <View style={styles.card}>
              <View style={styles.posterTagRow}>
                <View style={[styles.posterTag, { backgroundColor: '#FFE8DC' }]}><Text style={styles.posterTagText}>增长机会</Text></View>
                <View style={[styles.posterTag, { backgroundColor: '#E8F5EC' }]}><Text style={styles.posterTagText}>策略建议</Text></View>
                <View style={[styles.posterTag, { backgroundColor: '#EAF0FF' }]}><Text style={styles.posterTagText}>重点结论</Text></View>
              </View>

              <View style={styles.posterPreview}>
                <Text style={styles.posterHeadline}>AI竞品增长信号：{'\n'}3 个机会点正在放大</Text>
                <View style={styles.posterMetricCard}>
                  <Text style={styles.posterMetricText}>近7日 增长 +18%</Text>
                  <View style={styles.posterBars}>
                    <View style={[styles.posterBar, { height: 12 }]} />
                    <View style={[styles.posterBar, { height: 16 }]} />
                    <View style={[styles.posterBar, { height: 23 }]} />
                    <View style={[styles.posterBar, { height: 29 }]} />
                  </View>
                </View>
                <Text style={styles.posterBody}>
                  本周监测 12 款同类产品，用户对“结果可视化 + 模板复用”反馈显著提升。
                </Text>
                <View style={styles.posterKeywordRow}>
                  <View style={[styles.posterMiniTag, { backgroundColor: '#FFE8DC' }]}><Text style={styles.posterMiniTagText}>留存提升</Text></View>
                  <View style={[styles.posterMiniTag, { backgroundColor: '#EAF0FF' }]}><Text style={styles.posterMiniTagText}>定价策略</Text></View>
                </View>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitleSmall}>海报模板</Text>
              <View style={styles.templateRow}>
                <View style={[styles.templatePill, styles.templatePillActive]}><Text style={styles.templatePillActiveText}>简约</Text></View>
                <View style={styles.templatePill}><Text style={styles.templatePillText}>数据</Text></View>
                <View style={styles.templatePill}><Text style={styles.templatePillText}>对比</Text></View>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitleSmall}>分享渠道</Text>
              <View style={styles.shareGrid}>
                <View style={[styles.shareButton, { backgroundColor: '#EAF6EE' }]}><Text style={[styles.shareButtonText, { color: '#2F7A4B' }]}>微信</Text></View>
                <View style={[styles.shareButton, { backgroundColor: '#EAF0FF' }]}><Text style={[styles.shareButtonText, { color: '#4563A7' }]}>朋友圈</Text></View>
                <View style={[styles.shareButton, { backgroundColor: '#FFF1E7' }]}><Text style={[styles.shareButtonText, { color: '#B66A3F' }]}>飞书</Text></View>
                <View style={[styles.shareButton, { backgroundColor: '#F3ECFF' }]}><Text style={[styles.shareButtonText, { color: '#6A57A5' }]}>复制链接</Text></View>
              </View>
            </View>
          </ScrollView>

          <View style={styles.bottomBar}>
            <Pressable style={styles.lightButton} onPress={() => setScreen('compare')}>
              <Text style={styles.lightButtonText}>上一页</Text>
            </Pressable>
            <Pressable style={styles.primaryButtonSmall} onPress={() => setScreen('export')}>
              <Text style={styles.primaryButtonText}>下一页</Text>
            </Pressable>
          </View>
        </View>
      ) : null}

      {screen === 'export' ? (
        <View style={styles.pageWrap}>
          <ScrollView
            contentContainerStyle={[styles.scrollContent, styles.scrollContentWithFooter]}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.titleSmall}>导出报告</Text>
            <Text style={styles.subtitleSmall}>一键生成可分享版本，发给同事或客户</Text>

            <View style={styles.card}>
              <Text style={styles.cardTitleSmall}>导出格式</Text>
              <View style={styles.exportFormatRow}>
                <View style={[styles.exportFormatBox, { backgroundColor: '#EAE8FB' }]}><Text style={styles.exportFormatText}>PDF</Text></View>
                <View style={[styles.exportFormatBox, { backgroundColor: '#F7DDE8' }]}><Text style={styles.exportFormatText}>PPT</Text></View>
                <View style={[styles.exportFormatBox, { backgroundColor: '#E7F4F2' }]}><Text style={styles.exportFormatText}>长图</Text></View>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitleSmall}>导出选项</Text>
              <View style={styles.exportOptionRow}>
                <Text style={styles.exportOptionText}>附带核心结论摘要</Text>
                <View style={styles.exportSwitch} />
              </View>
              <View style={styles.exportOptionRow}>
                <Text style={styles.exportOptionText}>附带行动建议清单</Text>
                <View style={styles.exportSwitch} />
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitleSmall}>发送到邮箱</Text>
              <View style={styles.exportInputWrap}>
                <Text style={styles.exportInputText}>name@company.com</Text>
              </View>
              <Text style={styles.exportHint}>导出后将自动发送下载链接</Text>
            </View>
          </ScrollView>

          <View style={styles.bottomBar}>
            <Pressable style={styles.lightButton} onPress={() => setScreen('poster')}>
              <Text style={styles.lightButtonText}>上一页</Text>
            </Pressable>
            <Pressable style={styles.primaryButtonSmall} onPress={() => setScreen('home')}>
              <Text style={styles.primaryButtonText}>回首页</Text>
            </Pressable>
          </View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF9F4',
  },
  pageWrap: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 36,
  },
  scrollContentWithFooter: {
    paddingBottom: 120,
  },
  heroGlow: {
    position: 'absolute',
    top: 24,
    left: 28,
    right: 28,
    height: 220,
    borderRadius: 38,
    backgroundColor: '#EFE4FA',
    opacity: 0.7,
  },
  title: {
    marginTop: 32,
    color: '#3B2B43',
    fontSize: 32,
    lineHeight: 39,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 12,
    color: '#675A74',
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
  },
  card: {
    marginTop: 16,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9DFEF',
    padding: 18,
  },
  cardTitle: {
    color: '#3D2F45',
    fontSize: 18,
    fontWeight: '700',
  },
  cardTitleSmall: {
    color: '#3D2F45',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    marginTop: 14,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#F7F2FA',
    borderWidth: 1,
    borderColor: '#E2D6EB',
    paddingHorizontal: 16,
    color: '#5F546C',
    fontSize: 14,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  tag: {
    minHeight: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    justifyContent: 'center',
    backgroundColor: '#EFE7F6',
  },
  tagText: {
    color: '#5A4B66',
    fontSize: 12,
    fontWeight: '600',
  },
  primaryButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: '#4E395A',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  primaryButtonSmall: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#4E395A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  infoPanel: {
    marginTop: 16,
    borderRadius: 20,
    backgroundColor: '#F8FBFF',
    borderWidth: 1,
    borderColor: '#E6EEF8',
    padding: 12,
    gap: 12,
  },
  infoCard: {
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8EEF6',
    padding: 14,
  },
  infoTitle: {
    color: '#5B6B80',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  infoLine: {
    color: '#4A5A70',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 4,
  },
  secondaryEntry: {
    marginTop: 16,
    alignItems: 'center',
  },
  secondaryEntryText: {
    color: '#6D7F94',
    fontSize: 13,
    fontWeight: '600',
  },
  loadingWrap: {
    flex: 1,
    padding: 24,
    backgroundColor: '#FFF9F4',
  },
  loadingTitle: {
    marginTop: 60,
    color: '#3B2B43',
    fontSize: 32,
    fontWeight: '700',
  },
  loadingSubTitle: {
    marginTop: 10,
    color: '#6A5D77',
    fontSize: 14,
  },
  loadingCard: {
    marginTop: 24,
    borderRadius: 28,
    backgroundColor: '#F7EAF3',
    padding: 22,
  },
  progressNumber: {
    color: '#4E395A',
    fontSize: 42,
    fontWeight: '700',
    textAlign: 'center',
  },
  progressHint: {
    marginTop: 6,
    color: '#5A4B66',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  progressTrack: {
    marginTop: 18,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#EADFF6',
    overflow: 'hidden',
  },
  progressFill: {
    height: 12,
    borderRadius: 6,
    backgroundColor: '#D889C6',
  },
  stepList: {
    marginTop: 20,
    gap: 10,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#C8BFCE',
  },
  stepDotActive: {
    backgroundColor: '#4E8DF7',
  },
  stepText: {
    color: '#8B7F96',
    fontSize: 14,
  },
  stepTextActive: {
    color: '#3B2B43',
    fontWeight: '600',
  },
  accountCard: {
    marginTop: 12,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEE4F3',
    padding: 18,
  },
  accountName: {
    color: '#3B2B43',
    fontSize: 24,
    fontWeight: '700',
  },
  platformBadge: {
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  summaryCard: {
    backgroundColor: '#F7EAF3',
  },
  summaryLabel: {
    color: '#4B3B57',
    fontSize: 14,
    fontWeight: '700',
  },
  summaryText: {
    marginTop: 10,
    color: '#5D506A',
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
  },
  listLine: {
    color: '#625570',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 6,
  },
  listLineSmall: {
    color: '#625570',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  doubleRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  halfCard: {
    flex: 1,
    marginTop: 0,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 18,
  },
  bottomBar: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 20,
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    borderRadius: 22,
    backgroundColor: '#F8FBFF',
    borderWidth: 1,
    borderColor: '#E6EEF8',
  },
  lightButton: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#EEF4FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightButtonText: {
    color: '#5C739A',
    fontSize: 16,
    fontWeight: '700',
  },
  titleSmall: {
    marginTop: 20,
    color: '#3B2B43',
    fontSize: 30,
    fontWeight: '700',
  },
  subtitleSmall: {
    marginTop: 8,
    color: '#6A5D77',
    fontSize: 13,
  },
  historyCard: {
    marginTop: 14,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9DFEF',
    padding: 16,
  },
  historyName: {
    color: '#3B2B43',
    fontSize: 17,
    fontWeight: '700',
  },
  historyMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  historyTime: {
    color: '#8A7E98',
    fontSize: 12,
  },
  dyTag: {
    backgroundColor: '#E7F4F2',
  },
  xhsTag: {
    backgroundColor: '#F7DDE8',
  },
  compareAccountRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  compareMiniCard: {
    flex: 1,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 14,
  },
  compareMiniText: {
    color: '#5A4B66',
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '600',
  },
  compareLine: {
    color: '#4E3E5B',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
    fontWeight: '600',
  },
  compareStrong: {
    color: '#4E3E5B',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
    fontWeight: '700',
  },
  compareBarTrack: {
    marginTop: 10,
    marginBottom: 4,
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
    backgroundColor: '#F1ECF7',
    flexDirection: 'row',
  },
  compareBar: {
    height: 10,
    borderRadius: 5,
  },
  compareTip: {
    marginTop: 12,
    borderRadius: 12,
    backgroundColor: '#F3EAF9',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  compareTipText: {
    color: '#5A4B66',
    fontSize: 11,
    fontWeight: '600',
  },
  posterTagRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  posterTag: {
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  posterTagText: {
    color: '#5A4B66',
    fontSize: 11,
    fontWeight: '600',
  },
  posterPreview: {
    borderRadius: 20,
    backgroundColor: '#FFF4EC',
    padding: 16,
  },
  posterHeadline: {
    color: '#2F2A26',
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
  },
  posterMetricCard: {
    marginTop: 14,
    borderRadius: 14,
    backgroundColor: '#FFF3EA',
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  posterMetricText: {
    color: '#B35C3C',
    fontSize: 11,
    fontWeight: '700',
  },
  posterBars: {
    height: 34,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
  },
  posterBar: {
    width: 5,
    borderRadius: 4,
    backgroundColor: '#F08B59',
  },
  posterBody: {
    marginTop: 12,
    color: '#5E5249',
    fontSize: 11,
    lineHeight: 17,
  },
  posterKeywordRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
  },
  posterMiniTag: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  posterMiniTagText: {
    color: '#5A4B66',
    fontSize: 11,
    fontWeight: '600',
  },
  templateRow: {
    marginTop: 10,
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#F7EDE4',
    borderRadius: 14,
    padding: 4,
  },
  templatePill: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  templatePillActive: {
    backgroundColor: '#FFFFFF',
  },
  templatePillText: {
    color: '#8A7B70',
    fontSize: 13,
    fontWeight: '500',
  },
  templatePillActiveText: {
    color: '#3F352F',
    fontSize: 13,
    fontWeight: '700',
  },
  shareGrid: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  shareButton: {
    width: '47%',
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  exportFormatRow: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 10,
  },
  exportFormatBox: {
    flex: 1,
    height: 74,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exportFormatText: {
    color: '#55486A',
    fontSize: 16,
    fontWeight: '700',
  },
  exportOptionRow: {
    marginTop: 10,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F9F5FC',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  exportOptionText: {
    color: '#5A4B66',
    fontSize: 12,
    fontWeight: '600',
  },
  exportSwitch: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#4E395A',
  },
  exportInputWrap: {
    marginTop: 12,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#F7F2FA',
    borderWidth: 1,
    borderColor: '#E2D6EB',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  exportInputText: {
    color: '#8D84A0',
    fontSize: 14,
    fontWeight: '500',
  },
  exportHint: {
    marginTop: 10,
    color: '#8A7E98',
    fontSize: 12,
  },
});
