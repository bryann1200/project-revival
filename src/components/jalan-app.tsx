import { useEffect, useRef, useState } from "react";
import { zoom, zoomIdentity } from "d3-zoom";
import { select } from "d3-selection";
import { jalanMarkup } from "./jalan-markup";

type JalanWindow = Window & { JalanCloud?: unknown; bootJalan?: () => void; attachJalanZoom?: (svg: SVGSVGElement, reset: HTMLButtonElement) => void };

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
      target.attachJalanZoom = (svg, reset) => {
        const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
        group.append(...Array.from(svg.childNodes));
        svg.append(group);
        const behavior = zoom<SVGSVGElement, unknown>().scaleExtent([1, 12]).on("zoom", event => {
          group.setAttribute("transform", event.transform.toString());
        });
        select(svg).call(behavior);
        reset.onclick = () => select(svg).call(behavior.transform, zoomIdentity);
      };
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
