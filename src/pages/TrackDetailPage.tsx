import { useEffect } from "react";
import { useParams } from "react-router";
import { useAppState } from "../app/state.tsx";
import { Button } from "../design-system/atoms/index.ts";
import { EmptyState } from "../design-system/molecules/index.ts";
import { TrackDetailTemplate } from "../design-system/templates/index.ts";
import styles from "../design-system/templates/layouts.module.css";
import { trackById } from "../data/model.ts";

export function TrackDetailPage() {
  const { trackId } = useParams();
  const track = trackId ? trackById(trackId) : undefined;
  const { range, setRange } = useAppState();
  useEffect(() => {
    document.title = track ? `${track.title} · Loudwave` : "Track · Loudwave";
  }, [track]);
  if (!track) {
    return (
      <div className={styles.page}>
        <EmptyState
          title="Track not found"
          body="That ISRC is not in this catalog. Head back to Library and pick a track that is live."
          action={
            <Button variant="primary" to="/library/tracks">
              Browse tracks
            </Button>
          }
        />
      </div>
    );
  }
  return <TrackDetailTemplate track={track} range={range} onRangeChange={setRange} />;
}
