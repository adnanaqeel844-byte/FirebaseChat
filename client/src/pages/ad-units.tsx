import { useState } from "react";
import AdUnitCard from "@/components/AdUnitCard";
import AddAdUnitForm from "@/components/AddAdUnitForm";
import { Code } from "lucide-react";

interface AdUnit {
  id: string;
  name: string;
  size: string;
  eCPMGoal: number;
  status: "Active" | "Inactive";
  createdAt: Date;
}

export default function AdUnitsPage() {
  const [adUnits, setAdUnits] = useState<AdUnit[]>([
    {
      id: "unit-1",
      name: "Homepage Header Banner",
      size: "728x90",
      eCPMGoal: 5.50,
      status: "Active",
      createdAt: new Date("2024-01-15"),
    },
    {
      id: "unit-2",
      name: "Sidebar Rectangle",
      size: "300x250",
      eCPMGoal: 4.20,
      status: "Active",
      createdAt: new Date("2024-02-01"),
    },
  ]);

  const handleAdd = async (data: { name: string; size: string; eCPMGoal: number }) => {
    const newUnit: AdUnit = {
      id: `unit-${Date.now()}`,
      name: data.name,
      size: data.size,
      eCPMGoal: data.eCPMGoal,
      status: "Active",
      createdAt: new Date(),
    };
    setAdUnits([...adUnits, newUnit]);
  };

  const handleDelete = (id: string) => {
    setAdUnits(adUnits.filter(unit => unit.id !== id));
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2 flex items-center" data-testid="heading-ad-units">
          <Code className="mr-3 text-primary w-8 h-8" /> Ad Units
        </h2>
        <p className="text-lg text-muted-foreground">Manage your ad units and integration codes.</p>
      </div>

      <AddAdUnitForm onAdd={handleAdd} />

      {adUnits.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {adUnits.map((unit) => (
            <AdUnitCard key={unit.id} {...unit} onDelete={handleDelete} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-muted-foreground">
          No ad units yet. Create your first one above!
        </div>
      )}
    </div>
  );
}
