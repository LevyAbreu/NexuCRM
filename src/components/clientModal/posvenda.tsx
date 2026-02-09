import { Activity } from "lucide-react";
import { StatusBadge } from "./functions";
import { ClientData } from "@/utils/mockData";

interface PosVendaProps {
  isEditing: boolean;
  formData: ClientData;
  handleTogglePosVenda: (key: keyof ClientData['posVenda']) => void;
}

export default function PosVenda({ isEditing, formData, handleTogglePosVenda }: PosVendaProps) {
  return (
    <section className="pt-6 border-t border-white/5">
        <h3 className="text-purple-400 font-black uppercase text-xs tracking-widest mb-6 flex items-center gap-2">
            <Activity size={16} /> Pós Venda
        </h3>
        <div className="flex flex-wrap gap-4">
            <StatusBadge 
            isEditing={isEditing} 
            label="Atualização Cadastral" 
            active={formData.posVenda.atualizacaoCadastral} 
            onClick={() => handleTogglePosVenda('atualizacaoCadastral')} 
            />
            <StatusBadge 
            isEditing={isEditing} 
            label="Cadastro Positivo" 
            active={formData.posVenda.cadastroPositivo} 
            onClick={() => handleTogglePosVenda('cadastroPositivo')} 
            />
            <StatusBadge 
            isEditing={isEditing} 
            label="Conexão Bancária" 
            active={formData.posVenda.conexaoBancaria} 
            onClick={() => handleTogglePosVenda('conexaoBancaria')} 
            />
            <StatusBadge 
            isEditing={isEditing} 
            label="Envio de Cartilha" 
            active={formData.posVenda.envioCartilha} 
            onClick={() => handleTogglePosVenda('envioCartilha')} 
            />
            <StatusBadge 
            isEditing={isEditing} 
            label="Entrega de Resultado" 
            active={formData.posVenda.entregaResultado} 
            onClick={() => handleTogglePosVenda('entregaResultado')} 
            />
        </div>
    </section>
    )
}
