import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link as LinkIcon } from "lucide-react";

export default function WebsitesPage() {
  const websites = [
    { domain: "monetize.example.com", status: "Verified" as const },
    { domain: "new-project.io", status: "Pending" as const },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2 flex items-center" data-testid="heading-websites">
          <LinkIcon className="mr-3 text-primary w-8 h-8" /> Websites & Direct Link
        </h2>
        <p className="text-lg text-muted-foreground">Manage the websites and apps where your ad units are integrated.</p>
      </div>

      <Card className="p-6">
        <div className="space-y-3 mb-6">
          {websites.map((site, index) => (
            <div 
              key={index}
              className="flex justify-between items-center p-4 bg-muted/50 rounded-md hover-elevate"
              data-testid={`website-${index}`}
            >
              <span className="font-semibold">{site.domain}</span>
              <Badge variant={site.status === "Verified" ? "default" : "secondary"}>
                {site.status}
              </Badge>
            </div>
          ))}
        </div>
        <Button className="w-full" data-testid="button-add-website">
          Add New Website
        </Button>
      </Card>
    </div>
  );
}
