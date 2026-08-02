import React, { useState } from 'react';
import { Send } from 'lucide-react';
import Button from '../../../components/ui/Button';
import Avatar from '../../../components/ui/Avatar';
import { useAuth } from '../../../hooks/useAuth';
import { useAddCommentMutation } from '../hooks/useComments';

const CommentForm = ({ taskId }) => {
  // console.log(taskId)
  const { user } = useAuth();
  const [comment, setComment] = useState('');
  const addComment = useAddCommentMutation(taskId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    addComment.mutate(comment.trim(), { onSuccess: () => setComment('') });
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-start gap-3">
      <Avatar src={user?.avatar} name={user?.full_name || user?.username} size="sm" />
      <div className="flex-1 flex items-end gap-2">
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder="Write a comment..."
          rows={1}
          className="flex-1 bg-surface-raised border border-surface-border rounded-lg text-sm text-ink placeholder:text-ink-faint px-3 py-2.5 outline-none focus:border-accent-500 resize-none"
        />
        <Button type="submit" size="md" icon={Send} isLoading={addComment.isPending} disabled={!comment.trim()}>
          <span className="hidden sm:inline">Send</span>
        </Button>
      </div>
    </form>
  );
};

export default CommentForm;
