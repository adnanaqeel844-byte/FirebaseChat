import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AddAdUnitFormProps {
  onAdd?: (data: { name: string; size: string; eCPMGoal: number }) => Promise<void>;
}

const AD_SIZES = [
  { value: "300x250", label: "300x250 (Medium Rectangle)" },
  { value: "728x90", label: "728x90 (Leaderboard)" },
  { value: "320x50", label: "320x50 (Mobile Banner)" },
  { value: "160x600", label: "160x600 (Skyscraper)" },
];

export default function AddAdUnitForm({ onAdd }: AddAdUnitFormProps) {
  const [name, setName] = useState("");
  const [size, setSize] = useState("300x250");
  const [eCPMGoal, setECPMGoal] = useState("5.00");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (onAdd) {
        await onAdd({ name, size, eCPMGoal: parseFloat(eCPMGoal) });
      }
      
      toast({
        title: "Ad unit created!",
        description: `${name} has been successfully added.`,
      });

      setName("");
      setSize("300x250");
      setECPMGoal("5.00");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create ad unit. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="p-6 border-primary/20" data-testid="form-add-ad-unit">
      <h2 className="text-2xl font-extrabold text-primary mb-6 flex items-center">
        <PlusCircle className="mr-2 w-6 h-6" /> Create New Ad Unit
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name">Unit Name</Label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Homepage Footer"
            required
            data-testid="input-ad-unit-name"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="size">Size</Label>
            <Select value={size} onValueChange={setSize} required>
              <SelectTrigger id="size" data-testid="select-ad-unit-size">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {AD_SIZES.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="ecpm">eCPM Goal ($)</Label>
            <Input
              id="ecpm"
              type="number"
              value={eCPMGoal}
              onChange={(e) => setECPMGoal(e.target.value)}
              min="0.01"
              step="0.01"
              required
              data-testid="input-ecpm-goal"
            />
          </div>
        </div>

        <Button 
          type="submit" 
          className="w-full" 
          disabled={isSubmitting}
          data-testid="button-create-ad-unit"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 w-4 h-4 animate-spin" />
              Creating...
            </>
          ) : (
            <>
              <PlusCircle className="mr-2 w-4 h-4" />
              Add Unit
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
