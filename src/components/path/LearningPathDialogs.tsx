/**
 * @file src/components/path/LearningPathDialogs.tsx
 * @description Diálogos de confirmação da Trilha de Aprendizagem (pré-requisito recomendado, checkpoint soft/strict e desvinculação de professor).
 * @exports LearningPathDialogs
 */
import type { Topic } from '../../types/learning';
import { ConfirmDialog } from '../ConfirmDialog';

interface LearningPathDialogsProps {
  pendingPrerequisiteTopic: Topic | null;
  recommendedAfterByTopic: Record<string, string>;
  onConfirmPrerequisite: (topic: Topic) => void;
  onCancelPrerequisite: () => void;
  pendingCheckpointTopic: Topic | null;
  checkpointGateMode: 'soft' | 'strict' | 'off';
  onConfirmCheckpoint: (topic: Topic) => void;
  onCancelCheckpoint: () => void;
  confirmUnlinkOpen: boolean;
  assignedTeacherName?: string;
  onConfirmUnlink: () => void;
  onCancelUnlink: () => void;
}

export function LearningPathDialogs({
  pendingPrerequisiteTopic,
  recommendedAfterByTopic,
  onConfirmPrerequisite,
  onCancelPrerequisite,
  pendingCheckpointTopic,
  checkpointGateMode,
  onConfirmCheckpoint,
  onCancelCheckpoint,
  confirmUnlinkOpen,
  assignedTeacherName,
  onConfirmUnlink,
  onCancelUnlink,
}: LearningPathDialogsProps) {
  return (
    <>
      <ConfirmDialog
        open={Boolean(pendingPrerequisiteTopic)}
        title="Pré-requisito recomendado"
        description={
          pendingPrerequisiteTopic
            ? `"${pendingPrerequisiteTopic.titlePt}" é recomendada depois de: ${recommendedAfterByTopic[pendingPrerequisiteTopic.id] ?? 'unidades anteriores'}.`
            : ''
        }
        warningBox="Esta é uma recomendação pedagógica, não um bloqueio. Você pode praticar a unidade agora e revisar o pré-requisito depois."
        confirmLabel="Praticar mesmo assim"
        cancelLabel="Voltar"
        tone="primary"
        onConfirm={() => {
          const topic = pendingPrerequisiteTopic;
          onCancelPrerequisite();
          if (topic) onConfirmPrerequisite(topic);
        }}
        onCancel={onCancelPrerequisite}
      />

      <ConfirmDialog
        open={Boolean(pendingCheckpointTopic)}
        title="Checkpoint recomendado"
        description={
          pendingCheckpointTopic
            ? `Conclua o checkpoint cumulativo do módulo anterior para "${pendingCheckpointTopic.titlePt}".`
            : ''
        }
        warningBox={
          checkpointGateMode === 'strict'
            ? 'Modo estrito: você precisa de checkpoint aprovado para avançar.'
            : 'Recomendação pedagógica. Você pode iniciar a unidade mesmo assim; unidade concluída nunca é bloqueada.'
        }
        confirmLabel={checkpointGateMode === 'strict' ? 'Continuar mesmo assim' : 'Iniciar mesmo assim'}
        cancelLabel="Fazer checkpoint"
        tone="primary"
        onConfirm={() => {
          const topic = pendingCheckpointTopic;
          onCancelCheckpoint();
          if (!topic) return;
          if (checkpointGateMode === 'strict') return;
          onConfirmCheckpoint(topic);
        }}
        onCancel={onCancelCheckpoint}
      />

      <ConfirmDialog
        open={confirmUnlinkOpen}
        title="Desvincular-se do professor atual?"
        description={`Você deixará de estar vinculado(a) a ${assignedTeacherName ?? 'seu professor atual'}.`}
        warningBox="Sem vínculo com um professor ou turma, atividades que exigem validação docente (envio de áudio Speaking para correção, Writing avaliado e tarefas VIP) ficarão bloqueadas até você se vincular novamente."
        confirmLabel="Confirmar desvinculação"
        tone="warning"
        onConfirm={onConfirmUnlink}
        onCancel={onCancelUnlink}
      />
    </>
  );
}
