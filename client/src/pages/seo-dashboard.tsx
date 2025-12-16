import { Section } from "@/components/layout/system/Section";
import { Container } from "@/components/layout/system/Container";
import seoConfig from "@/seo/seoConfig.json";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/seo/SEO";

export default function SeoDashboard() {
  return (
    <>
      <SEO title="SEO Dashboard - Admin" noindex={true} />
      <Section spacing="large">
        <Container>
          <h1 className="text-3xl font-serif mb-8">SEO Master Table</h1>
          <div className="rounded-md border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>URL Slug</TableHead>
                  <TableHead>Meta Title</TableHead>
                  <TableHead>Meta Description</TableHead>
                  <TableHead>Keywords</TableHead>
                  <TableHead>Schema Type</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {seoConfig.map((page) => (
                  <TableRow key={page.slug}>
                    <TableCell className="font-medium">{page.slug}</TableCell>
                    <TableCell className="max-w-[200px] truncate" title={page.metaTitle}>
                      {page.metaTitle || "-"}
                    </TableCell>
                    <TableCell className="max-w-[300px] truncate" title={page.metaDescription}>
                      {page.metaDescription || "-"}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {page.metaTags.map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{page.schemaJSON?.["@type"] || "WebPage"}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Container>
      </Section>
    </>
  );
}
