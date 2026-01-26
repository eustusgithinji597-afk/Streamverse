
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

interface WatchModalProps {
  item: MediaItem;
  trailer: Video | null;
  isOpen: boolean;
  onClose: () => void;
}

export function WatchModal({ item, trailer, isOpen, onClose }: WatchModalProps) {
  const { user } = useApp();
  // Fetch comments and ratings
  const { comments } = useComments(String(item.id), item.media_type);
  const { averageRating } = useRatings(String(item.id), item.media_type);
  
  const title = 'title' in item ? item.title : item.name;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>
            {trailer ? `Trailer: ${title}` : `Watching: ${title}`}
          </DialogTitle>
          {!trailer && <DialogDescription>
            This is a placeholder for the video player.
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
            'Video Player Placeholder'
          )}
        </div>

        <div className="flex-1 flex flex-col min-h-0">
          <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="space-y-6 py-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">Rate this {item.media_type}</h3>
                    <p className="text-sm text-muted-foreground">
                      {user ? 'Rating functionality is coming soon.' : 'Please log in to rate this item.'}
                    </p>
                    <div className="text-sm text-muted-foreground mt-2">
                        Average rating: {averageRating.toFixed(1)} / 10
                    </div>
                </div>

              <div className='space-y-4'>
                <h3 className="text-lg font-semibold">Comments ({comments.length})</h3>
                <p className="text-sm text-muted-foreground">
                  {user ? 'Commenting functionality is coming soon.' : 'Please log in to post a comment.'}
                </p>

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
              </div>
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
