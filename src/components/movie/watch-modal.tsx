'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useApp } from '@/context/app-context';
import { useComments } from '@/hooks/use-comments';
import { useRatings } from '@/hooks/use-ratings';
import type { MediaItem, Video } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { ScrollArea } from '../ui/scroll-area';
import { useEffect } from 'react';
import { addToHistory } from '@/lib/firestore';
import { Star } from 'lucide-react';

interface WatchModalProps {
  item: MediaItem;
  trailer: Video | null;
  isOpen: boolean;
  onClose: () => void;
}

export function WatchModal({ item, trailer, isOpen, onClose }: WatchModalProps) {
  const { user } = useApp();
  const { comments } = useComments(String(item.id), item.media_type);
  const { averageRating } = useRatings(String(item.id), item.media_type);
  
  const title = 'title' in item ? item.title : item.name;

  useEffect(() => {
    if (isOpen && user && !trailer) {
      // Record to history if it's not just a trailer
      addToHistory(user.uid, item);
    }
  }, [isOpen, user, item, trailer]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>
            {trailer ? `Trailer: ${title}` : `Watching: ${title}`}
          </DialogTitle>
          {!trailer && <DialogDescription>
            Enjoy the show! Your watch history is being updated.
          </DialogDescription>}
        </DialogHeader>

        <div className="aspect-video w-full bg-black flex items-center justify-center text-white rounded-md overflow-hidden">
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
            <div className="flex flex-col items-center gap-4">
              <span className="text-xl font-medium">Video Player Placeholder</span>
              <p className="text-sm text-muted-foreground">Integrating streaming source...</p>
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col min-h-0">
          <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="space-y-6 py-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">Community Rating</h3>
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                      <span className="text-xl font-bold">{averageRating > 0 ? averageRating.toFixed(1) : item.vote_average.toFixed(1)}</span>
                      <span className="text-sm text-muted-foreground">/ 10</span>
                    </div>
                </div>

              <div className='space-y-4'>
                <h3 className="text-lg font-semibold">Comments ({comments.length})</h3>
                {comments.length === 0 ? (
                  <p className="text-sm text-muted-foreground italic">No comments yet. Be the first to start the conversation!</p>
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
                            <span className="font-semibold text-sm">
                              {comment.userDisplayName}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {comment.createdAt ? formatDistanceToNow(comment.createdAt.toDate(), { addSuffix: true }) : ''}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{comment.comment}</p>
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
