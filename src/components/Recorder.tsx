import React, { useState, useRef, useCallback } from 'react';
import Icon from './Icon';
import ConsentGate from './ConsentGate';

export default function Recorder() {
  const [status, setStatus] = useState<'idle' | 'recording' | 'done'>('idle');
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [uploading, setUploading] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const blobRef = useRef<Blob | null>(null);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported('video/webm') ? 'video/webm' : 'video/mp4',
      });
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];
      setDuration(0);

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mediaRecorder.mimeType });
        blobRef.current = blob;
        setBlobUrl(URL.createObjectURL(blob));
        setStatus('done');
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorder.start(1000);
      setStatus('recording');

      timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
    } catch (err) {
      console.error('Recording failed:', err);
      alert('Could not access camera/microphone. Please check permissions.');
    }
  }, []);

  const stopRecording = useCallback(() => {
    mediaRecorderRef.current?.stop();
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const saveLocal = useCallback(async () => {
    if (!blobRef.current) return;
    const url = URL.createObjectURL(blobRef.current);
    const a = document.createElement('a');
    a.href = url;
    a.download = `practice-${Date.now()}.webm`;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const uploadClip = useCallback(async () => {
    if (!blobRef.current) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', blobRef.current, `practice-${Date.now()}.webm`);

      const res = await fetch('/api/recordings', {
        method: 'POST',
        headers: { 'x-consent-token': 'confirmed' },
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.error || 'Upload failed');
      } else {
        alert('Uploaded successfully!');
      }
    } catch {
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }, []);

  const reset = useCallback(() => {
    if (blobUrl) URL.revokeObjectURL(blobUrl);
    setBlobUrl(null);
    blobRef.current = null;
    setStatus('idle');
    setDuration(0);
  }, [blobUrl]);

  return (
    <ConsentGate feature="recording">
      <div className="card">
        <h3 className="font-semibold text-sea-800 dark:text-sea-200 mb-3 flex items-center gap-2">
          <Icon name="camera" size={20} />
          Practice Recorder
        </h3>

        <div className="bg-sand-50 dark:bg-sand-900/20 rounded-lg p-2 mb-3 text-xs text-sand-700 dark:text-sand-400">
          <Icon name="alert-triangle" size={14} className="inline mr-1" />
          Don't share private info (full name, location, hotel, injuries).
        </div>

        {status === 'idle' && (
          <button onClick={startRecording} className="btn-primary">
            <Icon name="camera" size={18} />
            Start recording (camera + mic)
          </button>
        )}

        {status === 'recording' && (
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-coral-100 dark:bg-coral-900/30 text-coral-700 dark:text-coral-300 rounded-full mb-3">
              <span className="w-2 h-2 bg-coral-500 rounded-full animate-pulse" />
              Recording... {duration}s
            </div>
            <div>
              <button onClick={stopRecording} className="btn-danger">
                <Icon name="x" size={16} />
                Stop recording
              </button>
            </div>
          </div>
        )}

        {status === 'done' && blobUrl && (
          <div className="space-y-3">
            <video src={blobUrl} controls className="w-full rounded-lg" />
            <div className="flex flex-wrap gap-2">
              <button onClick={saveLocal} className="btn-secondary text-sm">
                <Icon name="download" size={16} />
                Save on this device
              </button>
              <ConsentGate feature="upload">
                <button
                  onClick={uploadClip}
                  disabled={uploading}
                  className="btn-secondary text-sm"
                >
                  <Icon name="upload" size={16} />
                  {uploading ? 'Uploading...' : 'Upload clip'}
                </button>
              </ConsentGate>
              <button onClick={reset} className="btn-secondary text-sm">
                <Icon name="x" size={16} />
                Discard
              </button>
            </div>
          </div>
        )}
      </div>
    </ConsentGate>
  );
}
