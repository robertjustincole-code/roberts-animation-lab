import React, { useState } from 'react';
import './RobertLab.css';

const challenges = [
  ['Make it move', 'Move a toy a tiny amount between each picture. Capture 24 frames at 8 FPS for a three-second movie.'],
  ['The bouncing ball', 'Move a clay ball up and down. Use smaller movements near the top of each bounce.'],
  ['The disappearing act', 'Capture an object, remove it without moving the camera, then capture the empty scene.'],
  ['Tell a story', 'Make a short movie with a beginning, a problem and an ending. Aim for 80 frames at 8 FPS.'],
];

export default function RobertLab({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="robert-lab">
      <header className="robert-lab-header">
        <strong>Robert's Animation Lab</strong>
        <button type="button" aria-expanded={open} aria-controls="robert-academy" onClick={() => setOpen(!open)}>
          {open ? 'Close challenges' : 'Animation challenges'}
        </button>
      </header>
      {open && <section id="robert-academy" className="robert-academy" aria-label="Animation challenges">
        <h2>Animation Academy</h2>
        <p>Pick a challenge, then create a movie using the studio below.</p>
        <div className="robert-challenges">
          {challenges.map(([title, instructions], index) => <article key={title}>
            <h3>{index + 1}. {title}</h3><p>{instructions}</p>
          </article>)}
        </div>
      </section>}
      <div className="robert-lab-workspace">{children}</div>
    </div>
  );
}
