import React, { useState } from 'react';
import soundService from '../services/soundService';
import './SoundControl.css';

function SoundControl() {
  const [soundEnabled, setSoundEnabled] = useState(soundService.soundEnabled);
  const [volume, setVolume] = useState(soundService.masterVolume);
  const [showVolume, setShowVolume] = useState(false);

  const handleToggleSound = () => {
    const newState = soundService.toggleSound();
    setSoundEnabled(newState);
    if (newState) {
      soundService.playNotificationSound();
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    soundService.setVolume(newVolume);
    soundService.playClickSound();
  };

  return (
    <div className="sound-control">
      <button
        className={`sound-toggle-btn ${soundEnabled ? 'enabled' : 'disabled'}`}
        onClick={handleToggleSound}
        title={soundEnabled ? 'Sound enabled' : 'Sound disabled'}
        onMouseEnter={() => setSoundEnabled && soundService.playHoverSound()}
      >
        {soundEnabled ? '🔊' : '🔇'}
      </button>

      {soundEnabled && (
        <div className="volume-control">
          <button
            className="volume-show-btn"
            onClick={() => setShowVolume(!showVolume)}
            title="Adjust volume"
          >
            ⚙️
          </button>
          
          {showVolume && (
            <div className="volume-slider-container">
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={handleVolumeChange}
                className="volume-slider"
                title="Master volume"
              />
              <span className="volume-percentage">{Math.round(volume * 100)}%</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SoundControl;
