import React, { useEffect, useRef, useState } from 'react';

interface YouTubeAutoPlayerProps {
  videoId: string;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { target: YTPlayer; data: number }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (volume: number) => void;
  setPlaybackQuality: (suggestedQuality: string) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

export const YouTubeAutoPlayer = React.memo(function YouTubeAutoPlayer({ videoId }: YouTubeAutoPlayerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const hasUserInteractedRef = useRef(false);
  const isInViewRef = useRef(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  // Track first user interaction from the moment the page opens so audio unlocks cleanly
  useEffect(() => {
    const unlockAudio = () => {
      hasUserInteractedRef.current = true;
      const player = playerRef.current;
      if (player && isInViewRef.current) {
        try {
          if (player.isMuted()) {
            player.unMute();
            player.setVolume(100);
          }
          player.setPlaybackQuality('hd720');
          if (player.getPlayerState() !== 1) {
            player.playVideo();
          }
        } catch {
          // Ignore if player isn't ready yet
        }
      }
    };

    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('click', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, []);

  // Lazy-load YouTube only near viewport and auto-pause when scrolled away
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    preloadObserver.observe(el);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        isInViewRef.current = visible;
        const player = playerRef.current;
        if (!player) return;
        try {
          if (visible) {
            if (hasUserInteractedRef.current && player.isMuted()) {
              player.unMute();
              player.setVolume(100);
            }
            player.playVideo();
          } else {
            player.pauseVideo();
          }
        } catch {
          // Ignore if not ready
        }
      },
      { threshold: 0.15 }
    );
    visibilityObserver.observe(el);

    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;

    let isMounted = true;
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

    const initPlayer = () => {
      if (!isMounted || !containerRef.current || !window.YT?.Player) return;

      containerRef.current.innerHTML = '';
      const mountEl = document.createElement('div');
      mountEl.className = 'w-full h-full';
      containerRef.current.appendChild(mountEl);

      playerRef.current = new window.YT.Player(mountEl, {
        videoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          loop: 1,
          playlist: videoId,
          iv_load_policy: 3,
          disablekb: 1,
          fs: 0,
          vq: 'hd720',
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            const player = event.target;
            try {
              player.setPlaybackQuality('hd720');
              player.setVolume(100);

              if (!isInViewRef.current) {
                player.mute();
                player.pauseVideo();
                return;
              }

              player.unMute();
              player.playVideo();

              fallbackTimer = setTimeout(() => {
                if (!isMounted) return;
                try {
                  const state = player.getPlayerState();
                  if (state !== 1 && state !== 3 && !hasUserInteractedRef.current) {
                    player.mute();
                    player.playVideo();
                  }
                } catch {
                  // Ignore
                }
              }, 600);
            } catch {
              // Ignore
            }
          },
          onStateChange: (event) => {
            const player = event.target;
            if (event.data === 1 || event.data === 3) {
              try {
                player.setPlaybackQuality('hd720');
                if (hasUserInteractedRef.current && player.isMuted()) {
                  player.unMute();
                  player.setVolume(100);
                }
              } catch {
                // Ignore
              }
            }
            if (event.data === 0 && isInViewRef.current) {
              try {
                player.playVideo();
              } catch {
                // Ignore
              }
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        initPlayer();
      };

      if (!existingScript) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.body.appendChild(script);
      }
    }

    return () => {
      isMounted = false;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore
        }
        playerRef.current = null;
      }
    };
  }, [shouldLoad, videoId]);

  return (
    <div ref={wrapperRef} className="absolute inset-0 w-full h-full">
      <div
        ref={containerRef}
        className="w-full h-full scale-[1.14] pointer-events-none [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
      />
    </div>
  );
});
