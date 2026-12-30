import { Volume2, VolumeX } from "lucide-react";

export function SoundButton({ title, muted, onClick }: {
  title: string;
  muted: boolean;
  onClick: () => void;
}) {
  const label = `${muted ? "Unmute" : "Mute"} ${title}`;
  return (
    <button type="button" className="sound-button" onClick={onClick} aria-label={label} title={label}>
      {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
    </button>
  );
}
