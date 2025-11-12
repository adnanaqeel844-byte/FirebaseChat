import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Code, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AdUnitCardProps {
  id: string;
  name: string;
  size: string;
  eCPMGoal: number;
  status: "Active" | "Inactive";
  createdAt?: Date;
  onDelete?: (id: string) => void;
}

export default function AdUnitCard({ id, name, size, eCPMGoal, status, createdAt, onDelete }: AdUnitCardProps) {
  const [showCode, setShowCode] = useState(false);
  const { toast } = useToast();

  const integrationCode = `<div data-ad-unit-id="${id}" data-size="${size}"></div>
<script async src="https://monetize.example.com/ad-loader.js"></script>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(integrationCode).then(() => {
      toast({
        title: "Code copied!",
        description: "Integration code has been copied to clipboard.",
      });
    }).catch(() => {
      toast({
        title: "Failed to copy",
        description: "Please copy the code manually.",
        variant: "destructive",
      });
    });
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(id);
      toast({
        title: "Ad unit deleted",
        description: `${name} has been removed.`,
      });
    }
  };

  return (
    <Card className="p-6 hover-elevate" data-testid={`card-ad-unit-${id}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-foreground" data-testid={`text-ad-unit-name-${id}`}>{name}</h3>
          <Badge variant={status === "Active" ? "default" : "secondary"} className="mt-2" data-testid={`badge-status-${id}`}>
            {status}
          </Badge>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleDelete}
          data-testid={`button-delete-${id}`}
        >
          <Trash2 className="w-5 h-5 text-destructive" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <span className="font-semibold text-muted-foreground">Size:</span>{" "}
          <span className="text-foreground">{size}</span>
        </div>
        <div>
          <span className="font-semibold text-muted-foreground">eCPM Goal:</span>{" "}
          <span className="text-foreground">${eCPMGoal.toFixed(2)}</span>
        </div>
        {createdAt && (
          <div className="col-span-2">
            <span className="font-semibold text-muted-foreground">Created:</span>{" "}
            <span className="text-foreground">{createdAt.toLocaleDateString()}</span>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t">
        <button
          className="flex items-center text-sm font-medium text-primary hover:underline"
          onClick={() => setShowCode(!showCode)}
          data-testid={`button-toggle-code-${id}`}
        >
          <Code className="w-4 h-4 mr-1" />
          {showCode ? "Hide Integration Code" : "Show Integration Code"}
        </button>
        {showCode && (
          <div className="mt-3 p-3 bg-muted rounded-md text-xs font-mono relative overflow-x-auto" data-testid={`code-block-${id}`}>
            <pre className="whitespace-pre-wrap break-all text-foreground">{integrationCode}</pre>
            <Button
              size="sm"
              className="absolute top-2 right-2"
              onClick={copyToClipboard}
              data-testid={`button-copy-code-${id}`}
            >
              Copy
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
