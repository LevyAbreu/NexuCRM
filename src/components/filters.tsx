import { Filter, Grid } from 'lucide-react';

export default function Filters() {
  return (
    <div className="flex gap-4 text-gray-400">
        <Filter size={22} className="cursor-pointer hover:text-white" />
        <Grid size={22} className="cursor-pointer hover:text-white" />
    </div>
  )
}