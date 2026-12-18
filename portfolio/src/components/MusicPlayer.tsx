import { useEffect } from "react";
import Amplitude from "amplitudejs";

const songs = [
  {
    name: "Welcome To The Black Parade",
    artist: "My Chemical Romance",
    album: "The Black Parade",
    url: "/assets/music/Welcome to the Black Parade.mp3",
    cover_art_url: "/assets/photos/the-black-parade.jpg",
  },
];

export default function MyspaceMusicPlayer() {
  useEffect(() => {
    Amplitude.init({
      bindings: {
        37: "prev",
        39: "next",
        32: "play_pause",
      },
      songs,
    });

    return () => {
      if (typeof Amplitude.stop === "function") {
        Amplitude.stop();
      }
    };
  }, []);

  return (
    <section
      className="myspace-music-widget"
      aria-label="RusselSpace music player"
    >
      <div id="song-player" className="mono">
        <div className="control-container">
          <div
            className="amplitude-play-pause mono"
            id="play-pause"
          >
            <button
              type="button"
              className="player mono"
              aria-label="Play or pause music"
            >
              <i className="icon-pause mono" aria-hidden="true" />
              <i
                className="icon-pause mono shadow"
                aria-hidden="true"
              />
              <i className="icon-play mono" aria-hidden="true" />
              <i
                className="icon-play mono shadow"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="meta-container">
            <div id="song-meta">
              <div className="meta-left">
                <img
                  src="/assets/music/the-black-parade.jpg"
                  data-amplitude-song-info="cover_art_url"
                  amplitude-main-song-info="true"
                  className="album"
                  alt=""
                />

                <div className="song-text">
                  <span
                    data-amplitude-song-info="name"
                    className="song-name"
                  />

                  <span data-amplitude-song-info="artist" />

                  <div className="time-container">
                    <span className="current-time">
                      <span className="amplitude-current-minutes" />
                      :
                      <span className="amplitude-current-seconds" />
                    </span>

                    <span className="divider">/</span>

                    <span className="duration">
                      <span className="amplitude-duration-minutes" />
                      :
                      <span className="amplitude-duration-seconds" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="mmp-eq-container">
                <img
                  src="/assets/photos/eq_pause.png"
                  alt=""
                />

                <img
                  className="eq-playing"
                  src="/assets/photos/eq_play.gif"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}