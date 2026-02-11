import { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import { usePrivacy } from '../contexts/PrivacyContext';

type AuraVisionProps = {
  onStateChange: (state: { stress: number; focus: number }) => void;
  isEnabled: boolean;
};

export function AuraVision({ onStateChange, isEnabled }: AuraVisionProps) {
  const { canUseCamera } = usePrivacy();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const detectionIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Load face-api.js models
  useEffect(() => {
    if (!isEnabled) {
      setModelsLoaded(false);
      return;
    }

    // Check camera privacy settings
    if (!canUseCamera()) {
      setError('Camera usage is disabled in privacy settings.');
      return;
    }

    const loadModels = async () => {
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
          faceapi.nets.faceExpressionNet.loadFromUri('/models'),
        ]);
        setModelsLoaded(true);
      } catch (err) {
        console.error('Error loading models:', err);
        setError('Failed to load face detection models');
      }
    };

    loadModels();
  }, [isEnabled]);

  // Start webcam
  useEffect(() => {
    if (!isEnabled) {
      setIsDetecting(false);
      setError(null);
      // Cleanup when disabled
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      return;
    }

    const startVideo = async () => {
      if (!modelsLoaded || !videoRef.current) return;

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480 },
        });
        streamRef.current = stream;
        videoRef.current.srcObject = stream;
        setIsDetecting(true);
      } catch (err) {
        console.error('Error accessing webcam:', err);
        setError('Failed to access webcam. Please grant camera permissions.');
      }
    };

    startVideo();

    return () => {
      // Cleanup: stop video stream
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [modelsLoaded, isEnabled]);

  // Detect faces and expressions
  useEffect(() => {
    if (!isDetecting || !videoRef.current) return;

    const detectEmotions = async () => {
      if (!videoRef.current || videoRef.current.paused || videoRef.current.ended) {
        return;
      }

      try {
        const detections = await faceapi
          .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
          .withFaceExpressions();

        if (detections && detections.expressions) {
          const expressions = detections.expressions;

          let stress = 5;
          let focus = 5;

          // Translate expressions to stress and focus metrics
          if (expressions.surprised > 0.5 || expressions.fearful > 0.5 || expressions.angry > 0.5) {
            stress = 8;
            focus = 4;
          } else if (expressions.sad > 0.4) {
            stress = 6;
            focus = 3;
          } else if (expressions.neutral > 0.7) {
            stress = 3;
            focus = 7;
          } else if (expressions.happy > 0.5) {
            stress = 2;
            focus = 5;
          } else if (expressions.disgusted > 0.3) {
            stress = 7;
            focus = 4;
          } else {
            // Default moderate state
            stress = 5;
            focus = 6;
          }

          onStateChange({ stress, focus });
        }
      } catch (err) {
        console.error('Error detecting face:', err);
      }
    };

    // Run detection every 2 seconds
    detectionIntervalRef.current = setInterval(detectEmotions, 2000);

    return () => {
      if (detectionIntervalRef.current) {
        clearInterval(detectionIntervalRef.current);
      }
    };
  }, [isDetecting, onStateChange]);

  return (
    <div className="animate-fadeIn">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 w-2 h-8 rounded-full"></span>
          Aura Vision
        </h3>
        <p className="text-sm text-gray-400 font-light">
          AI-powered emotion detection from your webcam
        </p>
      </div>
      {!isEnabled ? (
        <div className="text-center py-16 bg-gradient-to-br from-white/5 to-transparent rounded-xl border border-white/5">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-500/10 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-purple-500/20" />
          </div>
          <p className="text-sm text-gray-400 font-medium">
            Enable Aura Vision above to start emotion detection
          </p>
        </div>
      ) : error ? (
        <div className="text-center py-8 bg-red-500/10 rounded-xl border border-red-500/20">
          <p className="text-sm text-red-400 font-medium">{error}</p>
        </div>
      ) : !modelsLoaded ? (
        <div className="text-center py-12 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-xl border border-purple-500/10">
          <div className="relative w-16 h-16 mx-auto mb-4">
            <div className="absolute inset-0 border-4 border-purple-500/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-t-purple-500 rounded-full animate-spin"></div>
          </div>
          <p className="text-sm text-gray-300 font-medium">Loading AI models...</p>
          <p className="text-xs text-gray-500 mt-1">Preparing emotion detection</p>
        </div>
      ) : (
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl opacity-20 group-hover:opacity-30 blur transition-all duration-500"></div>
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="relative w-full rounded-xl border-2 border-white/10 shadow-2xl"
            style={{ transform: 'scaleX(-1)' }}
          />
          <div className="mt-4 text-center">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${isDetecting ? 'bg-green-500/20 border border-green-500/30' : 'bg-gray-500/20 border border-gray-500/30'}`}>
              <div className={`w-2 h-2 rounded-full ${isDetecting ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
              <p className="text-xs font-semibold text-gray-200">
                {isDetecting ? 'Detecting emotions' : 'Initializing'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
