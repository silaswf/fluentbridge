/**
 * @file src/hooks/useCommunityHandlers.ts
 * @description Hook de interações da comunidade: criar publicações, responder com sugestões de correção, curtir, reagir, aceitar correção e resgatar desafios mensais.
 * @exports useCommunityHandlers
 */
import type { Dispatch, SetStateAction } from 'react';
import type {
  CEFRLevel,
  CommunityPost,
  LanguageCode,
  PlatformState,
  UserProfile,
} from '../types/learning';
import {
  acceptCorrectionReply,
  togglePostReaction,
} from '../utils/communityActions';
import { getCurrentWeekKey } from '../utils/communityEngine';
import {
  syncCommunityPostToCloud,
  syncCommunityReplyToCloud,
} from '../utils/relationalSync';
import { resolveUserSchoolId } from '../utils/tenantEngine';

export interface UseCommunityHandlersOptions {
  setState: Dispatch<SetStateAction<PlatformState>>;
  currentUser: UserProfile | null;
  updateCurrentUser: (updater: (u: UserProfile) => UserProfile) => void;
  activeLanguage: LanguageCode;
  showToast: (msg: string) => void;
}

export function useCommunityHandlers({
  setState,
  currentUser,
  updateCurrentUser,
  activeLanguage,
  showToast,
}: UseCommunityHandlersOptions) {
  const handleCreateCommunityPost = (payload: {
    languageCode: LanguageCode;
    level: CEFRLevel;
    category: CommunityPost['category'];
    title: string;
    body: string;
    targetSnippet?: string;
  }) => {
    if (!currentUser) return;
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      schoolId: resolveUserSchoolId(currentUser),
      languageCode: payload.languageCode,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatarColor: currentUser.avatarColor,
      authorRole: currentUser.role,
      level: payload.level,
      category: payload.category,
      title: payload.title,
      body: payload.body,
      targetSnippet: payload.targetSnippet,
      likes: [],
      replies: [],
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      communityPosts: [newPost, ...(prev.communityPosts ?? [])],
    }));
    void syncCommunityPostToCloud(newPost);
    showToast('Publicação enviada para o fórum!');
  };

  const handleReplyCommunityPost = (
    postId: string,
    content: string,
    correctionSuggestion?: string,
  ) => {
    if (!currentUser) return;
    const wk = getCurrentWeekKey();
    const newReply = {
      id: `rep-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatarColor: currentUser.avatarColor,
      authorRole: currentUser.role,
      content,
      correctionSuggestion,
      likes: [] as string[],
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      communityPosts: (prev.communityPosts ?? []).map((p) =>
        p.id === postId
          ? {
              ...p,
              replies: [...p.replies, newReply],
            }
          : p,
      ),
    }));
    void syncCommunityReplyToCloud(postId, newReply);
    updateCurrentUser((u) => {
      const prevWeekly =
        u.weeklyXpWeekKey === wk
          ? u.weeklyXpByLanguage?.[activeLanguage] ?? 0
          : 0;
      return {
        ...u,
        xp: u.xp + 5,
        xpByLanguage: {
          ...(u.xpByLanguage ?? {}),
          [activeLanguage]: (u.xpByLanguage?.[activeLanguage] ?? 0) + 5,
        },
        weeklyXpWeekKey: wk,
        weeklyXpByLanguage: {
          ...(u.weeklyXpWeekKey === wk ? u.weeklyXpByLanguage ?? {} : {}),
          [activeLanguage]: prevWeekly + 5,
        },
      };
    });
    showToast('Resposta enviada! +5 XP na comunidade');
  };

  const handleToggleLikePost = (postId: string) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      communityPosts: (prev.communityPosts ?? []).map((p) => {
        if (p.id !== postId) return p;
        const has = p.likes.includes(currentUser.id);
        return {
          ...p,
          likes: has
            ? p.likes.filter((id) => id !== currentUser.id)
            : [...p.likes, currentUser.id],
        };
      }),
    }));
  };

  const handleDeleteCommunityPost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      communityPosts: (prev.communityPosts ?? []).filter((p) => p.id !== postId),
      deletedCommunityPostIds: Array.from(
        new Set([...(prev.deletedCommunityPostIds ?? []), postId]),
      ),
    }));
    showToast('Publicação removida.');
  };

  const handleToggleCommunityReaction = (postId: string, emoji: string) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      communityPosts: togglePostReaction(
        prev.communityPosts ?? [],
        postId,
        emoji,
        currentUser.id,
      ),
    }));
  };

  const handleAcceptCommunityCorrection = (
    postId: string,
    replyId: string,
  ) => {
    if (!currentUser) return;
    setState((prev) => {
      const targetPost = (prev.communityPosts ?? []).find((p) => p.id === postId);
      const targetReply = targetPost?.replies.find((r) => r.id === replyId);
      const alreadyAccepted = targetPost?.acceptedReplyId === replyId;
      const nextPosts = acceptCorrectionReply(
        prev.communityPosts ?? [],
        postId,
        replyId,
      );
      const nextUsers =
        !alreadyAccepted && targetReply
          ? prev.users.map((u) =>
              u.id === targetReply.authorId ? { ...u, xp: u.xp + 10 } : u,
            )
          : prev.users;
      return {
        ...prev,
        communityPosts: nextPosts,
        users: nextUsers,
      };
    });
    showToast('Correção aceita! +10 XP concedidos ao colega.');
  };

  const handleClaimMonthlyChallenge = (
    challengeId: string,
    xpReward: number,
  ) => {
    if (!currentUser) return;
    const claimed = currentUser.claimedChallengeIds ?? [];
    if (claimed.includes(challengeId)) return;
    updateCurrentUser((u) => ({
      ...u,
      xp: u.xp + xpReward,
      claimedChallengeIds: [...(u.claimedChallengeIds ?? []), challengeId],
    }));
    showToast(`Desafio do Mês concluído! +${xpReward} XP!`);
  };

  return {
    handleCreateCommunityPost,
    handleReplyCommunityPost,
    handleToggleLikePost,
    handleDeleteCommunityPost,
    handleToggleCommunityReaction,
    handleAcceptCommunityCorrection,
    handleClaimMonthlyChallenge,
  };
}
