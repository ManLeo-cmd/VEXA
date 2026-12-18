import React, { useState } from "react";

export function Logo() {
  const [visible, setVisible] = useState(true);
  return visible
    ? <img className="brand-logo" src="/assets/logo.svg" alt="Vexa — Moda inteligente" onError={() => setVisible(false)} />
    : <span className="brand-mark" aria-label="Vexa">V</span>;
}
