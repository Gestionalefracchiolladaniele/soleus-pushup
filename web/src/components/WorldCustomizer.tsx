'use client';

import type { Inhabitant, WorldType } from '@soleup/shared';
import { useState } from 'react';

/**
 * Customise a world: rename the world, give each unlocked inhabitant a nickname,
 * and toggle whether that name floats in the tank. Persists to /api/world.
 * Rendered as a client island inside the (server) World page.
 */
export function WorldCustomizer({
  world,
  initialName,
  unlocked,
  initialNicknames,
  initialShowInTank,
}: {
  world: WorldType;
  initialName: string;
  unlocked: Inhabitant[];
  initialNicknames: Record<string, string>;
  initialShowInTank: Record<string, boolean>;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(initialName);
  const [nicknames, setNicknames] = useState<Record<string, string>>(initialNicknames);
  const [showInTank, setShowInTank] = useState<Record<string, boolean>>(initialShowInTank);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const save = async () => {
    setSaving(true);
    setSaved(false);
    try {
      await fetch('/api/world', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ world, name, nicknames, showInTank }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} type="button" style={triggerStyle}>
        ✏️ Customize
      </button>
    );
  }

  return (
    <div style={panelStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-high)' }}>
          Customize your world
        </h3>
        <button onClick={() => setOpen(false)} type="button" style={closeStyle}>
          ✕
        </button>
      </div>

      <label style={fieldStyle}>
        <span style={labelStyle}>World name</span>
        <input
          value={name}
          maxLength={24}
          onChange={(e) => setName(e.target.value)}
          placeholder="My Aquarium"
          style={inputStyle}
        />
      </label>

      <p style={{ ...labelStyle, marginTop: 4 }}>
        Name your animals · toggle 👁 to show the name in the tank
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
        {unlocked.map((inh) => {
          const shown = showInTank[inh.id] ?? false;
          return (
            <div key={inh.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                value={nicknames[inh.id] ?? ''}
                maxLength={24}
                onChange={(e) => setNicknames({ ...nicknames, [inh.id]: e.target.value })}
                placeholder={inh.label}
                style={{ ...inputStyle, flex: 1 }}
              />
              <button
                type="button"
                onClick={() => setShowInTank({ ...showInTank, [inh.id]: !shown })}
                title={shown ? 'Showing in tank' : 'Hidden in tank'}
                style={{
                  ...eyeStyle,
                  color: shown ? 'var(--teal)' : 'var(--text-low)',
                  borderColor: shown ? 'var(--teal)' : 'var(--border)',
                }}
              >
                {shown ? '👁' : '🚫'}
              </button>
            </div>
          );
        })}
        {unlocked.length === 0 && (
          <p style={{ fontSize: 12, color: 'var(--text-low)' }}>
            Unlock animals by completing exercises, then name them here.
          </p>
        )}
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 14 }}>
        <button onClick={save} disabled={saving} type="button" style={saveBtnStyle}>
          {saving ? 'Saving…' : 'Save'}
        </button>
        {saved && <span style={{ color: 'var(--positive)', fontSize: 13 }}>Saved ✓</span>}
      </div>
    </div>
  );
}

const triggerStyle: React.CSSProperties = {
  background: 'var(--bg-base)',
  border: '1px solid var(--border)',
  borderRadius: 10,
  padding: '7px 14px',
  color: 'var(--text-mid)',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
};
const panelStyle: React.CSSProperties = {
  background: 'var(--bg-elevated)',
  border: '1px solid rgba(45,212,191,0.18)',
  borderRadius: 16,
  padding: 18,
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
};
const closeStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: 'var(--text-low)',
  fontSize: 14,
  cursor: 'pointer',
};
const fieldStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 5, marginTop: 8 };
const labelStyle: React.CSSProperties = { fontSize: 12, color: 'var(--text-mid)', fontWeight: 500 };
const inputStyle: React.CSSProperties = {
  background: 'var(--bg-base)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  padding: '8px 11px',
  color: 'var(--text-high)',
  fontSize: 13,
};
const eyeStyle: React.CSSProperties = {
  background: 'var(--bg-base)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  padding: '6px 10px',
  fontSize: 14,
  cursor: 'pointer',
  flexShrink: 0,
};
const saveBtnStyle: React.CSSProperties = {
  background: 'var(--brand)',
  border: 'none',
  borderRadius: 'var(--radius-md)',
  padding: '8px 20px',
  color: 'var(--bg-deep)',
  fontSize: 13,
  fontWeight: 700,
  cursor: 'pointer',
};
