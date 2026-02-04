import type { ReactNode } from "react";

export const metadata = {
  title: "SaferAI Governance Portal",
  description: "Internal portal for SWAT and developer verification"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <style>{`
          body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; }
          a { color: #FF9900; text-decoration: none; }
          a:hover { text-decoration: underline; }
          input, textarea, select { font-family: inherit; }
          table tr:hover td { background: #FFF7E6; }
        `}</style>
        {children}
      </body>
    </html>
  );
}
