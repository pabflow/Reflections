import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getAllRoutes, generateSitemapXml, Villa, Promotion } from "@shared/sitemap-config";
import * as fs from "fs";
import * as path from "path";

interface Redirect301 {
  from: string;
  to: string;
  note?: string;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Load 301 redirects from JSON
  const redirectsPath = path.join(process.cwd(), 'client/src/seo/redirects301.json');
  let redirects: Redirect301[] = [];
  try {
    redirects = JSON.parse(fs.readFileSync(redirectsPath, 'utf-8'));
  } catch (error) {
    console.error('Error loading redirects:', error);
  }

  // 301 Redirect middleware - must be before other routes
  app.use((req, res, next) => {
    const redirect = redirects.find(r => r.from === req.path);
    if (redirect) {
      const targetUrl = redirect.to.startsWith('http') 
        ? redirect.to 
        : redirect.to;
      return res.redirect(301, targetUrl);
    }
    next();
  });

  // Sitemap.xml - generated dynamically from CMS data
  app.get('/sitemap.xml', (req, res) => {
    try {
      const protocol = req.headers['x-forwarded-proto'] || req.protocol;
      const host = req.headers['x-forwarded-host'] || req.get('host');
      const baseUrl = `${protocol}://${host}`;
      
      // Read CMS data dynamically
      const villasPath = path.join(process.cwd(), 'client/src/cms/villas.json');
      const promotionsPath = path.join(process.cwd(), 'client/src/cms/promotions.json');
      
      const villas: Villa[] = JSON.parse(fs.readFileSync(villasPath, 'utf-8'));
      const promotions: Promotion[] = JSON.parse(fs.readFileSync(promotionsPath, 'utf-8'));
      
      const routes = getAllRoutes(villas, promotions);
      const xml = generateSitemapXml(baseUrl, routes);
      
      res.set('Content-Type', 'application/xml');
      res.set('Cache-Control', 'public, max-age=3600');
      res.send(xml);
    } catch (error) {
      console.error('Error generating sitemap:', error);
      res.status(500).send('Error generating sitemap');
    }
  });

  return httpServer;
}
