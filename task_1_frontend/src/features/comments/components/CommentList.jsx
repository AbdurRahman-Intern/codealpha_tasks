import React, { useState } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import Avatar from '../../../components/ui/Avatar';
import Loader from '../../../components/ui/Loader';
import EmptyState from '../../../components/ui/EmptyState';
import ConfirmationModal from '../../../components/ui/ConfirmationModal';
import { useAuth } from '../../../hooks/useAuth';
import { formatRelativeTime } from '../../../utils/formatters';
import {
  useCommentsQuery,
  useUpdateCommentMutation,
  useDeleteCommentMutation,
} from '../hooks/useComments';

const CommentItem = ({ comment, taskId }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(comment.comment);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const updateComment = useUpdateCommentMutation(taskId);
  const deleteComment = useDeleteCommentMutation(taskId);

  const isOwner = comment?.username === user?.username;

  const saveEdit = () => {
    if (!draft.trim()) return;
    updateComment.mutate({ commentId: comment.id, comment: draft.trim() }, { onSuccess: () => setIsEditing(false) });
  };

  return (
    <div className="flex items-start gap-3 group">
      <Avatar src={comment.author?.avatar} name={comment.username} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="bg-surface-raised border border-surface-border rounded-lg px-3.5 py-2.5">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-sm font-medium text-ink">
              {comment.username}
            </span>
            <span className="text-xs text-ink-faint shrink-0">{formatRelativeTime(comment.created_at)}</span>
          </div>

          {isEditing ? (
            <div className="space-y-2">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={2}
                className="w-full bg-surface-elevated border border-surface-border rounded-md text-sm text-ink px-2.5 py-2 outline-none focus:border-accent-500 resize-none"
              />
              <div className="flex justify-end gap-1.5">
                <button onClick={() => setIsEditing(false)} className="p-1.5 rounded-md text-ink-faint hover:bg-surface-elevated">
                  <X className="w-3.5 h-3.5" />
                </button>
                <button onClick={saveEdit} className="p-1.5 rounded-md text-accent-400 hover:bg-accent-500/10">
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-ink-muted whitespace-pre-wrap break-words">{comment.comment}</p>
          )}
        </div>

        {isOwner && !isEditing && (
          <div className="flex items-center gap-3 mt-1 ml-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setIsEditing(true)}
              className="text-xs text-ink-faint hover:text-ink flex items-center gap-1"
            >
              <Pencil className="w-3 h-3" /> Edit
            </button>
            <button
              onClick={() => setConfirmDelete(true)}
              className="text-xs text-ink-faint hover:text-priority-urgent flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" /> Delete
            </button>
          </div>
        )}
      </div>

      <ConfirmationModal
        isOpen={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => deleteComment.mutate(comment.id, { onSuccess: () => setConfirmDelete(false) })}
        title="Delete comment"
        message="Delete this comment? This cannot be undone."
        isLoading={deleteComment.isPending}
      />
    </div>
  );
};

const CommentList = ({ taskId }) => {
  const { data: comments = [], isLoading } = useCommentsQuery(taskId);



  if (isLoading) {
    return (
      <div className="py-8 flex justify-center">
        <Loader />
      </div>
    );
  }

  if (comments?.data?.length === 0) {
    return <EmptyState title="No comments yet" description="Be the first to leave a comment on this task." />;
  }


  return (
    <div className="space-y-4">
      {comments?.data?.map((comment) => (
        <CommentItem key={comment.id} comment={comment} taskId={taskId} />
      ))}
    </div>
  );
};

export default CommentList;
