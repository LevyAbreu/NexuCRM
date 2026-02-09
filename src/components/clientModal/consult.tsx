import { User } from "lucide-react";
import { EditField } from "./functions";
import { ClientData } from "@/utils/mockData";

interface ConsultProps {
  isEditing: boolean;
  formData: ClientData;
  setFormData: (data: ClientData) => void;
  errors: string[];
}

export default function Consult({ isEditing, formData, setFormData, errors }: ConsultProps) {
    return(
        <section>
            <h3 className="text-brand-blue font-black uppercase text-xs tracking-widest mb-6 flex items-center gap-2">
                <User size={16} /> Dados de Consulta
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-y-8 gap-x-6">
                <EditField 
                    isEditing={isEditing} label="Telefone" value={formData.telefone} 
                    onChange={(v) => setFormData({...formData, telefone: v})}
                    hasError={errors.includes('telefone')}
                />
                <EditField 
                    isEditing={isEditing} label="CPF" value={formData.cpf} 
                    onChange={(v) => setFormData({...formData, cpf: v})}
                    hasError={errors.includes('cpf')}
                />
                <EditField 
                    isEditing={isEditing} label="CNPJ" value={formData.cnpj || ''} 
                    onChange={(v) => setFormData({...formData, cnpj: v})}
                    hasError={errors.includes('cnpj')}
                />
                <EditField 
                    isEditing={isEditing} label="Razão Social" value={formData.razaoSocial || ''} 
                    onChange={(v) => setFormData({...formData, razaoSocial: v})}
                    hasError={errors.includes('razaoSocial')}
                />
                <EditField 
                    isEditing={isEditing} label="Serviço" value={formData.servico} 
                    onChange={(v) => setFormData({...formData, servico: v})}
                    hasError={errors.includes('servico')}
                />
                <EditField 
                    isEditing={isEditing} label="Início" value={formData.dataContato} 
                    onChange={(v) => setFormData({...formData, dataContato: v})}
                    hasError={errors.includes('dataContato')}
                />
                <EditField 
                    isEditing={isEditing} label="Valor Consulta" value={String(formData.valorConsulta)} 
                    type="number" onChange={(v) => setFormData({...formData, valorConsulta: Number(v)})}
                    hasError={errors.includes('valorConsulta')}
                />
                <div className="md:col-span-3">
                    <EditField 
                        isEditing={isEditing} label="Objetivo" value={formData.objetivo} 
                        onChange={(v) => setFormData({...formData, objetivo: v})}
                        hasError={errors.includes('objetivo')}
                    />
                </div>
            </div>
        </section>   
    )
}