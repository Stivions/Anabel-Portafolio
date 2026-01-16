"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Music, Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, X, Shuffle, Repeat, List } from "lucide-react"
import { youtubePlaylistUrl, musicPlayerConfig } from "@/lib/portfolio-data"

function extractPlaylistId(url: string): string | null {
  const patterns = [/[?&]list=([a-zA-Z0-9_-]+)/, /playlist\?list=([a-zA-Z0-9_-]+)/]

  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return match[1]
  }
  return null
}

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string,
        options: {
          height?: string
          width?: string
          playerVars?: {
            listType?: string
            list?: string
            autoplay?: number
            controls?: number
            loop?: number
            shuffle?: number
          }
          events?: {
            onReady?: (event: { target: YTPlayer }) => void
            onStateChange?: (event: { data: number; target: YTPlayer }) => void
            onError?: (event: { data: number }) => void
          }
        },
      ) => YTPlayer
      PlayerState: {
        PLAYING: number
        PAUSED: number
        ENDED: number
        BUFFERING: number
      }
    }
    onYouTubeIframeAPIReady: () => void
  }
}

interface YTPlayer {
  playVideo: () => void
  pauseVideo: () => void
  nextVideo: () => void
  previousVideo: () => void
  mute: () => void
  unMute: () => void
  isMuted: () => boolean
  getVideoData: () => { title: string; author: string; video_id: string }
  getPlaylistIndex: () => number
  getPlaylist: () => string[]
  setShuffle: (shuffle: boolean) => void
  setLoop: (loop: boolean) => void
  destroy: () => void
}

export function MusicPlayer() {
  const [isOpen, setIsOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(musicPlayerConfig.startMuted)
  const [isShuffled, setIsShuffled] = useState(musicPlayerConfig.shuffle)
  const [isLooping, setIsLooping] = useState(true)
  const [currentTrack, setCurrentTrack] = useState({ title: "Cargando...", artist: "", videoId: "" })
  const [playlistLength, setPlaylistLength] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isReady, setIsReady] = useState(false)
  const [showInfo, setShowInfo] = useState(false)

  const playerRef = useRef<YTPlayer | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const playlistId = extractPlaylistId(youtubePlaylistUrl)

  useEffect(() => {
    if (!playlistId) return

    const tag = document.createElement("script")
    tag.src = "https://www.youtube.com/iframe_api"
    const firstScriptTag = document.getElementsByTagName("script")[0]
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag)

    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player("youtube-player", {
        height: "0",
        width: "0",
        playerVars: {
          listType: "playlist",
          list: playlistId,
          autoplay: musicPlayerConfig.autoplay ? 1 : 0,
          controls: 0,
          loop: 1,
          shuffle: musicPlayerConfig.shuffle ? 1 : 0,
        },
        events: {
          onReady: (event) => {
            setIsReady(true)
            if (musicPlayerConfig.startMuted) {
              event.target.mute()
            }
            // Obtener info de la playlist después de un momento
            setTimeout(() => {
              updateTrackInfo()
              const playlist = event.target.getPlaylist()
              if (playlist) {
                setPlaylistLength(playlist.length)
              }
            }, 1000)
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true)
              updateTrackInfo()
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              setIsPlaying(false)
            } else if (event.data === window.YT.PlayerState.ENDED) {
              // Auto-next handled by playlist
            }
          },
          onError: (event) => {
            console.log("[v0] YouTube Player Error:", event.data)
          },
        },
      })
    }

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy()
      }
    }
  }, [playlistId])

  const updateTrackInfo = () => {
    if (playerRef.current) {
      try {
        const videoData = playerRef.current.getVideoData()
        const index = playerRef.current.getPlaylistIndex()
        setCurrentTrack({
          title: videoData.title || "Sin título",
          artist: videoData.author || "Artista desconocido",
          videoId: videoData.video_id || "",
        })
        setCurrentIndex(index)
      } catch {
        // Player not ready yet
      }
    }
  }

  const handlePlayPause = () => {
    if (!playerRef.current || !isReady) return

    if (isPlaying) {
      playerRef.current.pauseVideo()
    } else {
      playerRef.current.playVideo()
    }
  }

  const handleNext = () => {
    if (!playerRef.current || !isReady) return
    playerRef.current.nextVideo()
    setTimeout(updateTrackInfo, 500)
  }

  const handlePrev = () => {
    if (!playerRef.current || !isReady) return
    playerRef.current.previousVideo()
    setTimeout(updateTrackInfo, 500)
  }

  const handleMute = () => {
    if (!playerRef.current || !isReady) return

    if (isMuted) {
      playerRef.current.unMute()
    } else {
      playerRef.current.mute()
    }
    setIsMuted(!isMuted)
  }

  const handleShuffle = () => {
    if (!playerRef.current || !isReady) return
    playerRef.current.setShuffle(!isShuffled)
    setIsShuffled(!isShuffled)
  }

  const handleLoop = () => {
    if (!playerRef.current || !isReady) return
    playerRef.current.setLoop(!isLooping)
    setIsLooping(!isLooping)
  }

  if (!isOpen) {
    return (
      <>
        <div id="youtube-player" className="hidden" />
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-foreground text-background rounded-full flex items-center justify-center shadow-lg hover:bg-accent transition-colors duration-300"
          aria-label="Abrir reproductor de música"
        >
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 3, repeat: isPlaying ? Number.POSITIVE_INFINITY : 0, ease: "linear" }}
          >
            <Music size={24} />
          </motion.div>
          {isPlaying && (
            <motion.div
              className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
            />
          )}
        </motion.button>
      </>
    )
  }

  return (
    <>
      <div id="youtube-player" className="hidden" />
      <AnimatePresence>
        <motion.div
          ref={containerRef}
          initial={{ y: 100, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 100, opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-6 right-6 z-50 w-80 bg-card border border-border shadow-2xl rounded-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-gradient-to-r from-muted/50 to-transparent">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={{ duration: 3, repeat: isPlaying ? Number.POSITIVE_INFINITY : 0, ease: "linear" }}
              >
                <Music size={16} className="text-accent" />
              </motion.div>
              <span className="text-xs tracking-widest uppercase text-muted-foreground font-medium">Playlist</span>
              {playlistLength > 0 && (
                <span className="text-xs text-muted-foreground">
                  ({currentIndex + 1}/{playlistLength})
                </span>
              )}
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors p-1 hover:bg-muted rounded-full"
              aria-label="Cerrar reproductor"
            >
              <X size={18} />
            </button>
          </div>

          {/* Current Track Info */}
          <div className="px-4 py-4">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{
                  scale: isPlaying ? [1, 1.05, 1] : 1,
                  rotate: isPlaying ? [0, 2, -2, 0] : 0,
                }}
                transition={{ duration: 2, repeat: isPlaying ? Number.POSITIVE_INFINITY : 0 }}
                className="relative w-14 h-14 rounded-xl overflow-hidden shadow-md flex-shrink-0"
              >
                {currentTrack.videoId ? (
                  <img
                    src={`https://img.youtube.com/vi/${currentTrack.videoId}/mqdefault.jpg`}
                    alt={currentTrack.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center">
                    <Music size={20} className="text-accent" />
                  </div>
                )}
                {isPlaying && (
                  <motion.div
                    className="absolute inset-0 bg-black/20"
                    animate={{ opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  />
                )}
              </motion.div>
              <div className="flex-1 min-w-0">
                <motion.p
                  key={currentTrack.title}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-medium text-sm text-foreground line-clamp-2 leading-tight"
                >
                  {currentTrack.title}
                </motion.p>
                <motion.p
                  key={currentTrack.artist}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-xs text-muted-foreground mt-1 truncate"
                >
                  {currentTrack.artist}
                </motion.p>
              </div>
            </div>

            {/* Animated Sound Waves */}
            {isPlaying && (
              <div className="flex items-end justify-center gap-1 h-4 mt-4">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-accent/60 rounded-full"
                    animate={{
                      height: ["4px", `${Math.random() * 12 + 4}px`, "4px"],
                    }}
                    transition={{
                      duration: 0.5 + Math.random() * 0.5,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.05,
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Main Controls */}
          <div className="px-4 pb-2 flex items-center justify-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleShuffle}
              className={`p-2 rounded-full transition-colors ${
                isShuffled ? "text-accent bg-accent/10" : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
              aria-label="Aleatorio"
            >
              <Shuffle size={16} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handlePrev}
              disabled={!isReady}
              className="p-2 text-muted-foreground hover:text-foreground disabled:opacity-50 transition-colors rounded-full hover:bg-muted"
              aria-label="Anterior"
            >
              <SkipBack size={20} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePlayPause}
              disabled={!isReady}
              className="w-14 h-14 bg-foreground text-background rounded-full flex items-center justify-center hover:bg-accent disabled:opacity-50 transition-all shadow-lg"
              aria-label={isPlaying ? "Pausar" : "Reproducir"}
            >
              <AnimatePresence mode="wait">
                {isPlaying ? (
                  <motion.div
                    key="pause"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 90 }}
                  >
                    <Pause size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="play"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 90 }}
                  >
                    <Play size={24} className="ml-1" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNext}
              disabled={!isReady}
              className="p-2 text-muted-foreground hover:text-foreground disabled:opacity-50 transition-colors rounded-full hover:bg-muted"
              aria-label="Siguiente"
            >
              <SkipForward size={20} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleLoop}
              className={`p-2 rounded-full transition-colors ${
                isLooping ? "text-accent bg-accent/10" : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
              aria-label="Repetir"
            >
              <Repeat size={16} />
            </motion.button>
          </div>

          {/* Secondary Controls */}
          <div className="px-4 pb-4 flex items-center justify-between">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleMute}
              className={`p-2 rounded-full transition-colors ${
                isMuted ? "text-red-400 bg-red-400/10" : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
              aria-label={isMuted ? "Activar sonido" : "Silenciar"}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowInfo(!showInfo)}
              className="flex items-center gap-2 px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-muted rounded-full transition-colors"
            >
              <List size={14} />
              <span>Info</span>
            </motion.button>
          </div>

          {/* Info Panel */}
          <AnimatePresence>
            {showInfo && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-border overflow-hidden"
              >
                <div className="p-4 bg-muted/30">
                  <p className="text-xs text-muted-foreground mb-2">Reproduce automáticamente la playlist de YouTube</p>
                  <div className="text-xs space-y-1">
                    <p>
                      <span className="text-muted-foreground">Estado:</span> {isReady ? "Listo" : "Cargando..."}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Canción:</span> {currentIndex + 1} de {playlistLength}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Aleatorio:</span> {isShuffled ? "Sí" : "No"}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Repetir:</span> {isLooping ? "Sí" : "No"}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Loading State */}
          {!isReady && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-card/80 backdrop-blur-sm flex items-center justify-center"
            >
              <div className="flex flex-col items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full"
                />
                <span className="text-xs text-muted-foreground">Cargando playlist...</span>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  )
}
