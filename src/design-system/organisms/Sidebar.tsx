import {
  Analytics01Icon,
  ChevronDownIcon,
  ChevronRightIcon,
  InboxIcon,
  LibraryIcon,
  MusicNote01Icon,
  Settings01Icon,
} from "@hugeicons/core-free-icons";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useAppState } from "../../app/state.tsx";
import { inbox, searchCatalog } from "../../data/model.ts";
import { cn } from "../cn.ts";
import { Avatar, Button } from "../atoms/index.ts";
import { NavItem, SearchField } from "../molecules/index.ts";
import { Icon, Mark, Text } from "../sub-atoms/index.ts";
import styles from "./Sidebar.module.css";

export function Sidebar({ open = false, onNavigate }: { open?: boolean; onNavigate?: () => void }) {
  const { navOpen, setNavOpen, inboxState } = useAppState();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeHit, setActiveHit] = useState(0);
  const hits = searchCatalog(query);
  const unread = inbox.filter((message) => !inboxState[message.id]?.read && !inboxState[message.id]?.archived)
    .length;

  const go = (to: string) => {
    navigate(to);
    setQuery("");
    onNavigate?.();
  };

  return (
    <aside className={cn(styles.sidebar, open && styles.open)}>
      <div className={styles.brand}>
        <Mark />
        <div className={styles.identity}>
          <Text variant="name">Loudwave</Text>
          <Text variant="label" tone="secondary">
            hello@loudwave.fm
          </Text>
        </div>
      </div>
      <div className={styles.search}>
        <SearchField
          id="sidebar-search"
          label="Search the catalog"
          value={query}
          onChange={(value) => {
            setQuery(value);
            setActiveHit(0);
          }}
          onSubmit={() => {
            const hit = hits[activeHit] ?? hits[0];
            if (hit) go(hit.to);
          }}
        />
        {query && hits.length > 0 ? (
          <div className={styles.results} role="listbox">
            {hits.map((hit, index) => (
              <Button
                key={hit.id}
                variant="ghost"
                className={styles.result}
                data-active={index === activeHit}
                onMouseEnter={() => setActiveHit(index)}
                onClick={() => go(hit.to)}
              >
                <Text variant="label">{hit.label}</Text>
                <Text variant="caption" tone="secondary">
                  {hit.meta}
                </Text>
              </Button>
            ))}
          </div>
        ) : null}
        {query && hits.length === 0 ? (
          <div className={styles.results}>
            <div className={styles.result}>
              <Text variant="label">No matches</Text>
              <Text variant="caption" tone="secondary">
                Try a track, release, or page name.
              </Text>
            </div>
          </div>
        ) : null}
      </div>
      <nav className={styles.nav} aria-label="Primary">
        <div className={styles.group}>
          <span className={styles.groupLink}>
            <NavItem to="/" label="Analytics" icon={Analytics01Icon} end quiet />
          </span>
          <Button
            variant="ghost"
            className={styles.chevron}
            aria-expanded={navOpen.analytics}
            aria-label="Show Analytics sections"
            onClick={() => setNavOpen("analytics", !navOpen.analytics)}
          >
            <Icon icon={navOpen.analytics ? ChevronDownIcon : ChevronRightIcon} size={16} />
          </Button>
        </div>
        {navOpen.analytics ? (
          <>
            <NavItem to="/" label="Overview" nested end />
            <NavItem to="/insights" label="Insights" nested />
          </>
        ) : null}
        <NavItem to="/studio" label="Studio" icon={MusicNote01Icon} />
        <div className={styles.group}>
          <span className={styles.groupLink}>
            <NavItem to="/library" label="Library" icon={LibraryIcon} quiet />
          </span>
          <Button
            variant="ghost"
            className={styles.chevron}
            aria-expanded={navOpen.library}
            aria-label="Show Library sections"
            onClick={() => setNavOpen("library", !navOpen.library)}
          >
            <Icon icon={navOpen.library ? ChevronDownIcon : ChevronRightIcon} size={16} />
          </Button>
        </div>
        {navOpen.library ? (
          <>
            <NavItem to="/library" label="Releases" nested end />
            <NavItem to="/library/tracks" label="Tracks" nested />
          </>
        ) : null}
        <NavItem
          to="/inbox"
          label="Inbox"
          icon={InboxIcon}
          badge={unread > 0 ? String(unread) : undefined}
        />
      </nav>
      <div className={styles.footer}>
        <div className={styles.account}>
          <Avatar name="Alexandra" size={32} />
          <div className={styles.identity}>
            <Text variant="label">Alexandra</Text>
            <Text variant="caption" tone="secondary">
              hello@loudwave.fm
            </Text>
          </div>
        </div>
        <NavItem to="/settings" label="Settings" icon={Settings01Icon} />
      </div>
    </aside>
  );
}
