import { Upload01Icon } from "@hugeicons/core-free-icons";
import { useState } from "react";
import type { DraftRelease } from "../../data/model.ts";
import { releases } from "../../data/model.ts";
import { Button, Input } from "../atoms/index.ts";
import { EmptyState, FormField, ListRow, Tabs } from "../molecules/index.ts";
import { Header, Modal, ReleaseBoard } from "../organisms/index.ts";
import { Text } from "../sub-atoms/index.ts";
import styles from "./layouts.module.css";

type Props = {
  drafts: DraftRelease[];
  onCreate: (draft: Omit<DraftRelease, "id">) => void;
  onRemove: (id: string) => void;
};

export function StudioTemplate({ drafts, onCreate, onRemove }: Props) {
  const [tab, setTab] = useState("drafts");
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [type, setType] = useState<DraftRelease["type"]>("Single");
  const [error, setError] = useState("");
  const [delivering, setDelivering] = useState<string | null>(null);

  const submit = () => {
    if (!title.trim() || !artist.trim()) {
      setError("Title and artist are required.");
      return;
    }
    onCreate({ title: title.trim(), artist: artist.trim(), type, note: "Ready to deliver" });
    setTitle("");
    setArtist("");
    setError("");
    setOpen(false);
  };

  return (
    <div className={styles.page}>
      <Header
        title="Studio"
        description="Prepare a release, then deliver it to the platforms you selected."
        actions={
          <Button variant="primary" icon={Upload01Icon} onClick={() => setOpen(true)}>
            New release
          </Button>
        }
      />
      <div className={styles.drop}>
        <Text variant="heading">Drop masters here</Text>
        <Text variant="body" tone="secondary">
          WAV or AIFF, 44.1 or 48 kHz. Artwork can follow in the release form.
        </Text>
        <Button
          variant="secondary"
          onClick={() => {
            setTitle("Untitled master");
            setArtist("Mara Venn");
            setOpen(true);
          }}
        >
          Choose files
        </Button>
      </div>
      <Tabs
        label="Studio sections"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "drafts", label: "Drafts" },
          { id: "distribution", label: "In distribution" },
          { id: "scheduled", label: "Scheduled" },
        ]}
      />
      {tab === "drafts" ? (
        <div>
          {drafts.map((draft) => (
            <ListRow
              key={draft.id}
              title={draft.title}
              meta={`${draft.artist} · ${draft.type} · ${delivering === draft.id ? "Delivering" : draft.note}`}
              trailing={
                <Button
                  size="small"
                  variant="secondary"
                  disabled={delivering === draft.id}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    setDelivering(draft.id);
                    window.setTimeout(() => {
                      onRemove(draft.id);
                      setDelivering(null);
                    }, 700);
                  }}
                >
                  {delivering === draft.id ? "Delivering" : "Deliver"}
                </Button>
              }
            />
          ))}
          {drafts.length === 0 ? (
            <EmptyState
              title="No drafts"
              body="Start a release when the master and the split sheet are ready."
              action={
                <Button variant="primary" onClick={() => setOpen(true)}>
                  New release
                </Button>
              }
            />
          ) : null}
        </div>
      ) : null}
      {tab === "distribution" ? <ReleaseBoard releases={releases} /> : null}
      {tab === "scheduled" ? (
        <EmptyState
          title="Nothing scheduled"
          body="Set a release date on a draft to hold delivery until that morning."
        />
      ) : null}
      <Modal
        open={open}
        title="New release"
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={submit}>
              Save draft
            </Button>
          </>
        }
      >
        <div className={styles.form}>
          <FormField label="Title" htmlFor="release-title" error={error && !title.trim() ? error : undefined}>
            <Input id="release-title" value={title} onChange={(event) => setTitle(event.target.value)} />
          </FormField>
          <FormField label="Artist" htmlFor="release-artist" error={error && !artist.trim() ? error : undefined}>
            <Input
              id="release-artist"
              value={artist}
              onChange={(event) => setArtist(event.target.value)}
            />
          </FormField>
          <FormField label="Type" htmlFor="release-type" hint="Single, EP, or album.">
            <Input
              id="release-type"
              value={type}
              onChange={(event) => setType(event.target.value as DraftRelease["type"])}
            />
          </FormField>
        </div>
      </Modal>
    </div>
  );
}
