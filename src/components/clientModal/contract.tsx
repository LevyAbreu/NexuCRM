import { FileText } from "lucide-react";
import { EditField } from "./functions";
import { ClientData } from "@/utils/mockData";
import { Dispatch, SetStateAction } from "react";

interface ContractProps {
  formData: ClientData;
  isEditing: boolean;
  setFormData: Dispatch<SetStateAction<ClientData | null>>;
}

export default function Contract({ formData, isEditing, setFormData }: ContractProps) {
  return (
    <section className="pt-6 border-t border-white/5">
      <h3 className="text-brand-yellow font-black uppercase text-xs tracking-widest mb-6 flex items-center gap-2">
        <FileText size={16} /> Dados de Contrato
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <EditField 
          isEditing={isEditing} 
          label="Valor Proposta" 
          value={String(formData.valorProposta || 0)} 
          type="number" 
          onChange={(v) => setFormData({ ...formData, valorProposta: Number(v) })} 
        />
        <EditField 
          isEditing={isEditing} 
          label="Data Entrada" 
          value={formData.dataEntrada || ''} 
          onChange={(v) => setFormData({ ...formData, dataEntrada: v })} 
        />
        <EditField 
          isEditing={isEditing} 
          label="Parcelas" 
          value={formData.parcelas || ''} 
          onChange={(v) => setFormData({ ...formData, parcelas: v })} 
        />
        <EditField 
          isEditing={isEditing} 
          label="Forma Pagamento" 
          value={formData.pagamento || ''} 
          onChange={(v) => setFormData({ ...formData, pagamento: v })} 
        />
      </div>
    </section>
  );
}