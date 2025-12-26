import { useEffect } from "react";

function TawkTo() {
  useEffect(() => {
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    window.Tawk_API.onLoad = function () {
      window.Tawk_API.setAttributes(
        { position: "bottom-right" },
        function (error) {}
      );
    };

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://embed.tawk.to/69405716b690c5197ee9d15c/1jchl8cnc";
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return null;
}

export default TawkTo;
