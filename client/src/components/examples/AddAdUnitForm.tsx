import AddAdUnitForm from '../AddAdUnitForm';

export default function AddAdUnitFormExample() {
  const handleAdd = async (data: { name: string; size: string; eCPMGoal: number }) => {
    console.log('Adding ad unit:', data);
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  return (
    <div className="max-w-2xl p-6">
      <AddAdUnitForm onAdd={handleAdd} />
    </div>
  );
}
