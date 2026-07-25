import React from 'react';
import { StudyPlanResult } from '../../types';
import { ResponseCard } from './ResponseCard';
import { formatStudyPlanAsMarkdown } from '../../utils/exportUtils';
import { Calendar, Clock, CheckSquare, RefreshCw, Award, Rocket, Sparkles } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface StudyPlanViewProps {
  data: StudyPlanResult;
  onRegenerate?: () => void;
  onAskFollowUp?: (text: string) => void;
  onToast?: (title: string, message?: string, type?: 'success' | 'error' | 'info') => void;
  isRegenerating?: boolean;
}

export const StudyPlanView: React.FC<StudyPlanViewProps> = ({
  data,
  onRegenerate,
  onAskFollowUp,
  onToast,
  isRegenerating,
}) => {
  const markdown = formatStudyPlanAsMarkdown(data);

  return (
    <ResponseCard
      title={data.planTitle || 'Personalized Study Plan'}
      badgeText="Custom Study Schedule"
      markdownContent={markdown}
      onRegenerate={onRegenerate}
      onAskFollowUp={onAskFollowUp}
      onToast={onToast}
      isRegenerating={isRegenerating}
    >
      <div className="space-y-6">
        {/* Overview Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/40">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div>
              <span className="text-xs text-slate-500 dark:text-slate-400 block">Exam Date</span>
              <span className="font-semibold text-sm text-slate-900 dark:text-white">{data.examDate}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div>
              <span className="text-xs text-slate-500 dark:text-slate-400 block">Daily Target</span>
              <span className="font-semibold text-sm text-slate-900 dark:text-white">{data.dailyHours} Hours/Day</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-emerald-500 shrink-0" />
            <div>
              <span className="text-xs text-slate-500 dark:text-slate-400 block">Schedule Duration</span>
              <span className="font-semibold text-sm text-slate-900 dark:text-white">{data.totalDays || 7} Days Roadmap</span>
            </div>
          </div>
        </div>

        {/* Strategy Overview */}
        {data.overview && (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 leading-relaxed text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <span className="font-semibold text-indigo-600 dark:text-indigo-400 block mb-1">
              Strategic Roadmap Overview:
            </span>
            {data.overview}
          </div>
        )}

        {/* Day-by-Day Schedule List */}
        <div>
          <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            Day-By-Day Action Plan
          </h4>

          <div className="space-y-3">
            {data.dailySchedule?.map((day, idx) => (
              <div
                key={day.dayNumber || idx}
                className="p-4 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      D{day.dayNumber}
                    </span>
                    <h5 className="font-heading font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
                      {day.title}
                    </h5>
                  </div>
                  <Badge variant="indigo" size="sm" icon={<Clock className="w-3 h-3" />}>
                    {day.estimatedHours} hrs
                  </Badge>
                </div>

                {/* Topics to cover */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide mr-1">Topics:</span>
                  {day.topicsToCover?.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action Items */}
                <div className="space-y-1.5 pt-1">
                  {day.actionItems?.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <CheckSquare className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones: Revision & Practice Quiz Days */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40">
            <h5 className="font-heading font-semibold text-amber-900 dark:text-amber-200 text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-amber-600 shrink-0" />
              Dedicated Revision Days
            </h5>
            <ul className="space-y-1.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100/90">
              {data.revisionDays?.map((rev, rIdx) => (
                <li key={rIdx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                  <span>{rev}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/40">
            <h5 className="font-heading font-semibold text-emerald-900 dark:text-emerald-200 text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-600 shrink-0" />
              Practice Quiz Milestones
            </h5>
            <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100/90">
              {data.practiceQuizDays?.map((qDay, qIdx) => (
                <li key={qIdx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                  <span>{qDay}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Final Revision Strategy */}
        <div className="p-5 rounded-xl bg-gradient-to-r from-indigo-900 to-indigo-950 text-white shadow-md">
          <div className="flex items-center gap-2 mb-2 font-heading font-semibold text-indigo-200 text-sm uppercase tracking-wider">
            <Rocket className="w-4 h-4 text-indigo-400" />
            24-Hour Pre-Exam Strategy
          </div>
          <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
            {data.finalRevisionStrategy}
          </p>
        </div>
      </div>
    </ResponseCard>
  );
};
