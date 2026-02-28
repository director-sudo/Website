/* ============================================================
   Market8 LTD — Chat Widget Component
   Design: Crisp Chat integration with automated B2C/B2B qualification
   ============================================================ */

import { useEffect } from "react";

declare global {
  interface Window {
    $crisp: any[];
    CRISP_WEBSITE_ID: string;
  }
}

export default function ChatWidget() {
  useEffect(() => {
    // Initialize Crisp Chat with Market8 LTD branding and qualification logic
    if (window.$crisp) {
      // Set custom colors to match Market8 brand
      window.$crisp.push(["set", "color:primary", "#E8A020"]); // Amber accent

      // Detect visitor segment based on page and behavior
      const currentPage = window.location.pathname;
      const isBusinessPage = currentPage.includes("business") || currentPage === "/";
      const referrer = document.referrer;
      
      // Determine initial segment
      let initialSegment = "website_visitor";
      if (isBusinessPage) {
        initialSegment = "potential_b2b";
      }

      // Set session data for tracking
      window.$crisp.push([
        "set",
        "session:data",
        {
          company: "Market8 LTD",
          segment: initialSegment,
          page: currentPage,
          entry_point: referrer || "direct",
          timestamp: new Date().toISOString(),
        },
      ]);

      // Set custom welcome message with qualification
      window.$crisp.push([
        "set",
        "message:text",
        "Welcome to Market8 LTD! 👋 Are you shopping for yourself or your business?",
      ]);

      // Optional: Set user data if available (for returning visitors)
      // window.$crisp.push(["set", "user:email", "user@example.com"]);
      // window.$crisp.push(["set", "user:nickname", "Visitor"]);

      // Show widget after a brief delay to ensure proper initialization
      window.$crisp.push(["do", "trigger:show"]);

      // Track page changes for multi-page qualification
      trackPageChanges();
    }
  }, []);

  const trackPageChanges = () => {
    // Monitor when visitors navigate to B2B section
    const observer = new MutationObserver(() => {
      const currentPage = window.location.pathname;
      if (window.$crisp) {
        window.$crisp.push([
          "set",
          "session:data",
          {
            current_page: currentPage,
            last_updated: new Date().toISOString(),
          },
        ]);
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  };

  return null; // Crisp Chat renders its own widget
}
