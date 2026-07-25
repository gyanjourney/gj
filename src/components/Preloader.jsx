"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    function reveal() {
      setTimeout(() => setHidden(true), 350);
    }
    if (document.readyState === "complete") {
      reveal();
    } else {
      window.addEventListener("load", reveal);
      return () => window.removeEventListener("load", reveal);
    }
  }, []);

  return (
    <div id="preloader" className={hidden ? "gj-hidden" : ""}>
      <div className="preloader-mark">
        <Image
          src="/images/gj_logo.png"
          alt="Gyan Journey logo"
          width={96}
          height={96}
          className="preloader-logo"
          priority
        />
      </div>
    </div>
  );
}
