import { useEffect, useRef, useState } from "react";
import { jalanMarkup } from "./jalan-markup";

type JalanWindow = Window & { JalanCloud?: unknown; bootJalan?: () => void };

export function JalanApp() {
  const started = useRef(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const boot = async () => {
      const { supabase } = await import("@/integrations/supabase/client");
      const target = window as JalanWindow;
      target.JalanCloud = supabase;
      await new Promise<void>((resolve, reject) => {
        if (target.bootJalan) { resolve(); return; }
        const script = document.createElement("script");
        script.src = "/jalan/runtime.js";
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Jalan could not load"));
        document.body.append(script);
      });
      target.bootJalan?.();
    };
    boot().catch(() => setError(true));
  }, []);
  return <>
    <div id="jalan-app" dangerouslySetInnerHTML={{ __html: jalanMarkup }} />
    {error && <div className="boot-error" role="alert">Jalan couldn’t load. <button onClick={() => window.location.reload()}>Try again</button></div>}
  </>;
}
