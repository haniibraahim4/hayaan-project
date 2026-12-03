// import { useEffect } from "react";
// import { useLocation } from "react-router-dom";

// export default function ScrollToTop() {
//   const { pathname } = useLocation();
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [pathname]);
//   return null;
// }

// import { useEffect } from "react";
// import { useLocation } from "react-router-dom";

// export default function ScrollToTop() {
//   const { pathname, hash } = useLocation();

//   useEffect(() => {
//     if (hash) {
//       const t = setTimeout(() => {
//         document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
//       }, 100);
//       return () => clearTimeout(t);
//     }
//     window.scrollTo(0, 0);
//   }, [pathname, hash]);

//   return null;
// }

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let timer;

    const scrollToTarget = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else if (tries < 10) {
        tries += 1;
        timer = setTimeout(scrollToTarget, 100);
      }
    };

    timer = setTimeout(scrollToTarget, 50);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
