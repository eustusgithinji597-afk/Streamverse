'use client';

import { useEffect, useRef, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { MessageSquare, Star } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useApp } from '@/context/app-context';
import { useComments } from '@/hooks/use-comments';
import { useRatings } from '@/hooks/use-ratings';
import { addToHistory } from '@/lib/firestore';
import type { MediaItem, Video } from '@/lib/types';
import { StarRating } from './star-rating';

interface WatchModalProps {
  item: MediaItem;
  trailer: Video | null;
  isOpen: boolean;
  onClose: () => void;
}

export function WatchModal({
  item,
  trailer,
  isOpen,
  onClose,
}: WatchModalProps) {
  const { user } = useApp();
  const { comments, postComment } = useComments(String(item.id), item.media_type);
  const { averageRating, userRating, postRating } = useRatings(
    String(item.id),
    item.media_type
  );
  const [commentText, setCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const historyLoggedRef = useRef(false);

  const title = 'title' in item ? item.title : item.name;

  useEffect(() => {
    if (!isOpen) {
      historyLoggedRef.current = false;
      return;
    }

    if (user && !historyLoggedRef.current) {
      historyLoggedRef.current = true;
      addToHistory(user.uid, item);
    }
  }, [isOpen, user?.uid, item?.id]);

  const handleCommentSubmit = async () => {
    setIsSubmittingComment(true);
    const posted = await postComment(commentText);
    if (posted) {
      setCommentText('');
    }
    setIsSubmittingComment(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex h-[90vh] max-w-4xl flex-col">
        <DialogHeader>
          <DialogTitle>{trailer ? `Trailer: ${title}` : `Watch Room: ${title}`}</DialogTitle>
          <DialogDescription>
            {trailer
              ? 'Watch the trailer, rate the title, and join the conversation.'
              : 'No trailer is available yet, but the community watch room is live for ratings, reactions, and discussion.'}
          </DialogDescription>
        </DialogHeader>

        <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-md bg-black text-white">
          {trailer ? (
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
              title={trailer.name}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="flex max-w-xl flex-col items-center gap-4 px-6 text-center">
              <div className="rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/70">
                Streamverse Watch Room
              </div>
              <span className="text-2xl font-semibold">{title}</span>
              <p className="text-sm text-white/70">
                We do not embed unlicensed streams. Use the title page for provider links, then come
                back here to rate it and trade reactions with other viewers.
              </p>
            </div>
          )}
        </div>

        <div className="flex min-h-0 flex-1 flex-col">
          <ScrollArea className="-mx-6 flex-1 px-6">
            <div className="space-y-6 py-4">
              <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
                <div className="rounded-lg bg-muted/50 p-4">
                  <h3 className="mb-2 text-lg font-semibold">Community Rating</h3>
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-xl font-bold">
                      {averageRating > 0 ? averageRating.toFixed(1) : item.vote_average.toFixed(1)}
                    </span>
                    <span className="text-sm text-muted-foreground">/ 10</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {ratingsLabel(comments.length, averageRating)}
                  </p>
                </div>

                <div className="rounded-lg border p-4">
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    Your Rating
                  </h3>
                  <StarRating
                    value={userRating ?? 0}
                    onChange={(rating) => {
                      void postRating(rating);
                    }}
                  />
                  <p className="mt-3 text-sm text-muted-foreground">
                    {user
                      ? userRating
                        ? `You rated this ${userRating}/10. Tap a star to update it.`
                        : 'Tap a star to score this title.'
                      : 'Log in to add your own rating.'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Comments ({comments.length})</h3>
                <div className="rounded-lg border bg-card p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-medium">
                    <MessageSquare className="h-4 w-4 text-primary" />
                    Add your reaction
                  </div>
                  <Textarea
                    value={commentText}
                    onChange={(event) => setCommentText(event.target.value)}
                    placeholder={
                      user
                        ? 'What stood out to you? Performances, twists, visuals, pacing...'
                        : 'Log in to join the discussion.'
                    }
                    className="min-h-24"
                    disabled={!user || isSubmittingComment}
                  />
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <p className="text-xs text-muted-foreground">
                      Keep it thoughtful and spoiler-aware.
                    </p>
                    <Button
                      onClick={() => void handleCommentSubmit()}
                      disabled={!user || isSubmittingComment || commentText.trim().length < 3}
                    >
                      {isSubmittingComment ? 'Posting...' : 'Post Comment'}
                    </Button>
                  </div>
                </div>

                {comments.length === 0 ? (
                  <p className="text-sm italic text-muted-foreground">
                    No comments yet. Be the first to start the conversation.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {comments.map((comment) => (
                      <div key={comment.id} className="flex gap-3">
                        <Avatar>
                          <AvatarImage src={comment.userPhotoURL ?? undefined} />
                          <AvatarFallback>
                            {comment.userDisplayName?.charAt(0).toUpperCase() || '?'}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold">{comment.userDisplayName}</span>
                            <span className="text-xs text-muted-foreground">
                              {comment.createdAt
                                ? formatDistanceToNow(comment.createdAt.toDate(), {
                                    addSuffix: true,
                                  })
                                : ''}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">{comment.comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ratingsLabel(commentCount: number, averageRating: number) {
  if (averageRating === 0 && commentCount === 0) {
    return 'No community activity yet. Be the first to put this title on the board.';
  }

  if (averageRating === 0) {
    return `${commentCount} comment${commentCount === 1 ? '' : 's'} posted so far.`;
  }

  return `${commentCount} comment${commentCount === 1 ? '' : 's'} and live community scoring.`;
}
