import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import redirects from "@/seo/redirects301.json";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowRight } from "lucide-react";
import { SEO } from "@/components/seo/SEO";

export default function RedirectsDashboard() {
  return (
    <>
      <SEO title="Redirects Dashboard - Admin" noindex={true} />
      <Section spacing="large">
        <Container>
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-serif">301 Redirects Manager</h1>
            <div className="text-sm text-muted-foreground">
              Total Redirects: {redirects.length}
            </div>
          </div>
          
          <div className="rounded-md border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Source URL (From)</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                  <TableHead>Target URL (To)</TableHead>
                  <TableHead>Reason / Note</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {redirects.map((r, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-mono text-sm">{r.from}</TableCell>
                    <TableCell>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </TableCell>
                    <TableCell className="font-mono text-sm text-primary font-medium">
                      {r.to}
                    </TableCell>
                    <TableCell className="text-muted-foreground italic">
                      {r.note}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-8 p-4 bg-muted/30 rounded-lg border border-border/50 text-sm font-mono">
            <h3 className="font-sans font-bold mb-2 text-base">Export Instructions</h3>
            <p className="mb-2 text-muted-foreground">// For Netlify _redirects</p>
            {redirects.map(r => (
              <div key={r.from} className="opacity-70">
                {r.from}  {r.to}  301
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
