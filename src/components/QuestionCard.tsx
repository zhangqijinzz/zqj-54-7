import { Question, CATEGORY_CONFIG, STRUCTURE_CONFIG, QuestionPracticeInfo } from '@/data/types'
import { Star, Tag, Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react'

interface QuestionCardProps {
  question: Question
  practiceInfo?: QuestionPracticeInfo
}

function formatDaysAgo(days: number): string {
  if (days === 0) return '今天'
  if (days === 1) return '昨天'
  if (days < 30) return `${days}天前`
  if (days < 365) return `${Math.floor(days / 30)}月前`
  return `${Math.floor(days / 365)}年前`
}

export default function QuestionCard({ question, practiceInfo }: QuestionCardProps) {
  const catConfig = CATEGORY_CONFIG[question.category]
  const structConfig = STRUCTURE_CONFIG[question.suggestedStructure]

  return (
    <div className="bg-[#1e1e30] rounded-2xl border border-white/5 overflow-hidden">
      <div className="flex">
        <div className="w-1 shrink-0" style={{ backgroundColor: catConfig.color }} />
        <div className="flex-1 p-5">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium"
              style={{ backgroundColor: `${catConfig.color}15`, color: catConfig.color }}
            >
              <Tag className="w-3 h-3" />
              {catConfig.label}
            </span>
            <span className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60">
              <Star className="w-3 h-3 fill-current text-[#f59e0b]" />
              {'★'.repeat(question.difficulty)}{'☆'.repeat(3 - question.difficulty)}
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#ff6b35]/10 text-[#ff6b35]/80">
              {structConfig.label}
            </span>
            {practiceInfo && practiceInfo.practiceCount === 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#6366f1]/15 text-[#6366f1]">
                <Sparkles className="w-3 h-3" />
                新题
              </span>
            )}
            {practiceInfo && practiceInfo.isMastered && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#00e676]/15 text-[#00e676]">
                <CheckCircle2 className="w-3 h-3" />
                已掌握
              </span>
            )}
            {practiceInfo && practiceInfo.practiceCount > 0 && !practiceInfo.isMastered && (
              <>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/50">
                  <RotateCcw className="w-3 h-3" />
                  练{practiceInfo.practiceCount}次
                </span>
                {practiceInfo.daysSinceLastPractice !== null && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/40">
                    {formatDaysAgo(practiceInfo.daysSinceLastPractice)}
                  </span>
                )}
              </>
            )}
          </div>
          <h2 className="text-white text-lg font-semibold leading-relaxed">{question.text}</h2>
        </div>
      </div>
    </div>
  )
}
