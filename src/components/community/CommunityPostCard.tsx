/**
 * @file src/components/community/CommunityPostCard.tsx
 * @description Cartão de publicação do Fórum da Comunidade com áudio neural, curtidas, reações rápidas, respostas e sugestões de correção com diff.
 * @exports CommunityPostCard
 */
import { Heart, MessageSquare, Pin, Send, Trash2 } from 'lucide-react';
import type { CommunityPost, LanguageCode, UserProfile } from '../../types/learning';
import { DualAudioButtons } from '../DualAudioButtons';
import { isRtlLanguage } from '../../utils/platform';
import { toBcp47Lang } from '../../utils/i18n';

interface CommunityPostCardProps {
  post: CommunityPost;
  currentUser: UserProfile;
  activeLanguageCode: LanguageCode;
  isModerator: boolean;
  categoryLabel: string;
  quickReactions: readonly string[];
  replyDraft: string;
  correctionDraft: string;
  onChangeReplyDraft: (value: string) => void;
  onChangeCorrectionDraft: (value: string) => void;
  onToggleLike: () => void;
  onToggleReaction?: (emoji: string) => void;
  onAcceptCorrection?: (replyId: string) => void;
  onSendReply: () => void;
  onDelete: () => void;
}

export function CommunityPostCard({
  post,
  currentUser,
  activeLanguageCode,
  isModerator,
  categoryLabel,
  quickReactions,
  replyDraft,
  correctionDraft,
  onChangeReplyDraft,
  onChangeCorrectionDraft,
  onToggleLike,
  onToggleReaction,
  onAcceptCorrection,
  onSendReply,
  onDelete,
}: CommunityPostCardProps) {
  const likedByMe = post.likes.includes(currentUser.id);
  const canDelete =
    !post.id.startsWith('starter-') &&
    (post.authorId === currentUser.id || isModerator);

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-extrabold text-white"
            style={{ backgroundColor: post.authorAvatarColor }}
          >
            {post.authorName.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
              {post.authorName}{' '}
              {post.authorRole === 'teacher' && (
                <span className="ml-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                  Professor
                </span>
              )}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {post.createdAt} · Nível {post.level} · {categoryLabel} ·{' '}
              <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                {post.studyGroup ?? 'Geral'}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {post.pinned && (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              <Pin className="h-3 w-3" /> Fixado
            </span>
          )}
          {canDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
              title="Excluir publicação"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-slate-100">
        {post.title}
      </h3>
      <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        {post.body}
      </p>

      {post.targetSnippet && (
        <div
          dir={isRtlLanguage(activeLanguageCode) ? 'rtl' : 'ltr'}
          lang={toBcp47Lang(activeLanguageCode)}
          className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/60 px-3.5 py-2.5 text-sm font-semibold text-indigo-950 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200"
        >
          <span>“{post.targetSnippet}”</span>
          <DualAudioButtons
            text={post.targetSnippet}
            languageCode={post.languageCode}
            size="xs"
          />
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
        <button
          type="button"
          onClick={onToggleLike}
          className={`inline-flex items-center gap-1 text-xs font-bold cursor-pointer ${
            likedByMe ? 'text-rose-600' : 'text-slate-500 hover:text-rose-600 dark:text-slate-400'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${likedByMe ? 'fill-current' : ''}`} />
          <span>{post.likes.length}</span>
        </button>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <MessageSquare className="h-3.5 w-3.5" />
          <span>{post.replies.length} respostas</span>
        </span>
        {onToggleReaction && (
          <div className="flex flex-wrap items-center gap-1">
            {quickReactions.map((emoji) => {
              const usersForEmoji = post.reactions?.[emoji] ?? [];
              const activeReact = usersForEmoji.includes(currentUser.id);
              return (
                <button
                  key={emoji}
                  type="button"
                  data-testid={`reaction-btn-${emoji}`}
                  onClick={() => onToggleReaction(emoji)}
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold transition cursor-pointer ${
                    activeReact
                      ? 'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <span>{emoji}</span>
                  {usersForEmoji.length > 0 && <span>{usersForEmoji.length}</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Replies */}
      {post.replies.length > 0 && (
        <div className="mt-3 space-y-2 border-l-2 border-slate-200 pl-3 dark:border-slate-700">
          {post.replies.map((rep) => {
            const isAccepted = post.acceptedReplyId === rep.id;
            return (
              <div key={rep.id} className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800/60">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    {rep.authorName}
                    {rep.authorRole === 'teacher' ? ' (Prof.)' : ''}
                    {isAccepted && (
                      <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                        Aceita ✓
                      </span>
                    )}
                  </span>
                  <span className="text-[10px] text-slate-400">{rep.createdAt}</span>
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-300">{rep.content}</p>
                {rep.correctionSuggestion && (
                  <div className="mt-1.5 space-y-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-200">
                    {post.targetSnippet && (
                      <p className="text-[11px] text-rose-700 line-through dark:text-rose-300">
                        {post.targetSnippet}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold">
                        ✍️ Sugestão: {rep.correctionSuggestion}
                      </p>
                      {onAcceptCorrection && post.authorId === currentUser.id && !isAccepted && (
                        <button
                          type="button"
                          onClick={() => onAcceptCorrection(rep.id)}
                          className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-emerald-800 cursor-pointer"
                        >
                          Aceitar correção (+10 XP)
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Reply */}
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={replyDraft}
          onChange={(e) => onChangeReplyDraft(e.target.value)}
          placeholder="Escreva uma resposta amigável (+5 XP)..."
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
        <input
          type="text"
          value={correctionDraft}
          onChange={(e) => onChangeCorrectionDraft(e.target.value)}
          placeholder="Sugestão de correção (opcional)..."
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
        <button
          type="button"
          onClick={onSendReply}
          className="inline-flex items-center justify-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Responder</span>
        </button>
      </div>
    </article>
  );
}
