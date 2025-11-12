import AdUnitCard from '../AdUnitCard';

export default function AdUnitCardExample() {
  const handleDelete = (id: string) => {
    console.log('Delete ad unit:', id);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <AdUnitCard
        id="unit-1"
        name="Homepage Header Banner"
        size="728x90"
        eCPMGoal={5.50}
        status="Active"
        createdAt={new Date('2024-01-15')}
        onDelete={handleDelete}
      />
      <AdUnitCard
        id="unit-2"
        name="Sidebar Rectangle"
        size="300x250"
        eCPMGoal={4.20}
        status="Active"
        createdAt={new Date('2024-02-01')}
        onDelete={handleDelete}
      />
    </div>
  );
}
