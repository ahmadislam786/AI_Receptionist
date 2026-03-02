import React, { useEffect } from "react";

export function CalEmbed() {
  useEffect(() => {
    // Only initialize once to prevent duplicate iframes
    if ((window as any).Cal) return;

    // Inject the Cal script provided by external embed code
    (function (C: any, A: string, L: string) {
      const p = function (a: any, ar: any) {
        a.q.push(ar);
      };
      const d = C.document;
      C.Cal =
        C.Cal ||
        function () {
          const cal = C.Cal;
          const ar = arguments;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            const script = d.createElement("script");
            script.src = A;
            d.head.appendChild(script);
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api: any = function () {
              p(api, arguments);
            };
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ["initNamespace", namespace]);
            } else p(cal, ar);
            return;
          }
          p(cal, ar);
        };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    const Cal = (window as any).Cal;
    if (Cal) {
      Cal("init", "30min", { origin: "https://app.cal.com" });

      Cal.ns["30min"]("inline", {
        elementOrSelector: "#my-cal-inline-30min",
        config: { layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "dark" },
        // Reverted to your original functioning link
        calLink: "hvac-ai-receptionist-demo/30min",
      });

      Cal.ns["30min"]("ui", { theme: "dark", hideEventTypeDetails: false, layout: "month_view", styles: { branding: { brandColor: "#22d3ee" } } });
    }
  }, []);

  return (
    <div className="w-full relative mx-auto rounded-xl shadow-2xl">
      <div
        id="my-cal-inline-30min"
        style={{ width: "100%", height: "100%" }}
        className="w-full h-full min-h-[600px] no-scrollbar"
      ></div>
    </div>
  );
}
