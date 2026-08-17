import React, { useEffect, useMemo, useRef, useState } from "react";

export default function CommandPalette({ onClose, onNavigate }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);

  const commands = [
    {
      id: "work",
      label: "GO TO WORK",
      description: "Explore selected projects",
      key: "01",
    },
    {
      id: "about",
      label: "GO TO ABOUT",
      description: "Discover who I am",
      key: "02",
    },
    {
      id: "lab",
      label: "OPEN THE LAB",
      description: "Explore experiments",
      key: "03",
    },
    {
      id: "tools",
      label: "OPEN TOOLS",
      description: "Creative utilities",
      key: "04",
    },
    {
      id: "contact",
      label: "CONTACT",
      description: "Start a conversation",
      key: "05",
    },
  ];

  const filteredCommands = useMemo(() => {
    const value = query.trim().toLowerCase();

    if (!value) return commands;

    return commands.filter(
      (command) =>
        command.label.toLowerCase().includes(value) ||
        command.description.toLowerCase().includes(value) ||
        command.id.includes(value)
    );
  }, [query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();

        setSelected((current) =>
          filteredCommands.length
            ? (current + 1) % filteredCommands.length
            : 0
        );
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();

        setSelected((current) =>
          filteredCommands.length
            ? (current - 1 + filteredCommands.length) %
              filteredCommands.length
            : 0
        );
      }

      if (event.key === "Enter") {
        event.preventDefault();

        const command = filteredCommands[selected];

        if (command) {
          onNavigate(command.id);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [filteredCommands, selected, onClose, onNavigate]);

  const execute = (id) => {
    onNavigate(id);
  };

  return (
    <div
      className="command-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="command-palette"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="command-top">
          <span>COMMAND / SYSTEM</span>

          <button onClick={onClose}>
            ESC
          </button>
        </div>

        <div className="command-search">
          <span className="command-symbol">
            /
          </span>

          <input
            ref={inputRef}
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
            placeholder="Search the universe..."
            spellCheck="false"
            autoComplete="off"
          />

          <span className="command-shortcut">
            CTRL K
          </span>
        </div>

        <div className="command-list">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((command, index) => (
              <button
                key={command.id}
                className={
                  selected === index
                    ? "command-item active"
                    : "command-item"
                }
                onMouseEnter={() =>
                  setSelected(index)
                }
                onClick={() =>
                  execute(command.id)
                }
              >
                <span className="command-number">
                  {command.key}
                </span>

                <span className="command-info">
                  <strong>
                    {command.label}
                  </strong>

                  <small>
                    {command.description}
                  </small>
                </span>

                <span className="command-arrow">
                  ↗
                </span>
              </button>
            ))
          ) : (
            <div className="command-empty">
              NO COMMAND FOUND
            </div>
          )}
        </div>

        <div className="command-footer">
          <span>↑ ↓ NAVIGATE</span>
          <span>ENTER OPEN</span>
          <span>ESC CLOSE</span>
        </div>
      </div>
    </div>
  );
}