export const metadata = { title: "CRM Ufficio Tecnico" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body style={{fontFamily:"system-ui", padding:16, background:"#fafafa"}}>{children}</body>
    </html>
  );
}
